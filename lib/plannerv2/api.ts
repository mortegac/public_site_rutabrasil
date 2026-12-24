// Cliente del AppSync público (misma URL y API key que lib/destinationCatalog.ts
// y lib/sharedTrip.ts, que no las exportan). Aquí los errores se propagan para
// mostrar un estado de error con reintento; nunca hay datos de respaldo.
import { anonymousId, tripSaved } from "../tracking/index.ts";
import type { CatalogActivity, CatalogPlace, CatalogPrice } from "../destinationCatalog";

const API_URL = "https://gw6nml3nzfgqfo3ffyb3jqj3rm.appsync-api.us-east-2.amazonaws.com/graphql";
const API_KEY = "da2-uyubpmighzbqji4ilhprcfoyby";

export class ApiError extends Error {}

export async function gql<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": API_KEY },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(30_000),
  });
  const json = await res.json();
  if (json.errors?.length) throw new ApiError(String(json.errors[0].message));
  if (!res.ok || !json.data) throw new ApiError(`HTTP ${res.status}`);
  return json.data as T;
}

interface Page<T> {
  items: (T | null)[];
  nextToken?: string | null;
}

/** Recorre todas las páginas; `first` permite continuar una conexión anidada. */
async function all<T>(query: string, field: string, variables: Record<string, unknown>, first?: Page<T>): Promise<T[]> {
  let page = first ?? (await gql<Record<string, Page<T>>>(query, variables))[field]!;
  const items: T[] = page.items.filter((x): x is Awaited<T> => x !== null);
  while (page.nextToken) {
    page = (await gql<Record<string, Page<T>>>(query, { ...variables, t: page.nextToken }))[field]!;
    items.push(...page.items.filter((x): x is Awaited<T> => x !== null));
  }
  return items;
}

export interface DestinationSummary {
  id: string;
  nombre: string;
  slug: string;
  macroregion?: string | null;
  estado?: string | null;
  resumen?: string | null;
  estilos: string[];
}

function parseStyles(raw: string | null | undefined): string[] {
  try {
    const v = JSON.parse(raw ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export async function fetchDestinations(): Promise<DestinationSummary[]> {
  const items = await all<Omit<DestinationSummary, "estilos"> & { estilosJson?: string | null }>(
    `query($t:String){listDestinations(limit:300,nextToken:$t){nextToken items{id nombre slug macroregion estado resumen estilosJson}}}`,
    "listDestinations",
    {},
  );
  return items
    .map(({ estilosJson, ...d }) => ({ ...d, estilos: parseStyles(estilosJson) }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}

const PRICE = "temporada precioBRL fechaInicio fechaFin";
const ACTIVITY = `id nombre tipo duracion prices{nextToken items{${PRICE}}}`;

type RawActivity = Omit<CatalogActivity, "prices"> & { prices: Page<CatalogPrice> };
type RawPlace = Omit<CatalogPlace, "activities"> & { activities: Page<RawActivity> };

/** Lugares → actividades → precios en una consulta; solo pagina lo que venga cortado. */
export async function fetchPlaces(destinoId: string): Promise<CatalogPlace[]> {
  const raw = await all<RawPlace>(
    `query($d:ID!,$t:String){placesByDestino(destinoId:$d,limit:200,nextToken:$t){nextToken items{id nombre tipo zona costoAccesoBRL orden activities{nextToken items{${ACTIVITY}}}}}}`,
    "placesByDestino",
    { d: destinoId },
  );
  const places: CatalogPlace[] = [];
  // Secuencial a propósito: limita la concurrencia en los casos paginados.
  for (const place of raw) {
    const acts = await all<RawActivity>(
      `query($p:ID!,$t:String){activitiesByPlace(placeId:$p,nextToken:$t){nextToken items{${ACTIVITY}}}}`,
      "activitiesByPlace",
      { p: place.id },
      place.activities,
    );
    const activities: CatalogActivity[] = [];
    for (const a of acts) {
      const prices = await all<CatalogPrice>(
        `query($a:ID!,$t:String){pricesByActivity(activityId:$a,nextToken:$t){nextToken items{${PRICE}}}}`,
        "pricesByActivity",
        { a: a.id },
        a.prices,
      );
      activities.push({ ...a, prices });
    }
    places.push({ ...place, activities });
  }
  return places.sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
}

export interface Rate {
  moneda: string;
  valorPorBRL: number;
  fechaActualizacion: string;
}

export async function fetchRate(moneda: string): Promise<Rate | null> {
  const d = await gql<{ ratesByMoneda: { items: Rate[] } }>(
    `query($m:String!){ratesByMoneda(moneda:$m,sortDirection:DESC,limit:1){items{moneda valorPorBRL fechaActualizacion}}}`,
    { m: moneda },
  );
  const rate = d.ratesByMoneda.items[0];
  return rate && rate.valorPorBRL > 0 ? rate : null;
}

export interface Submitted {
  tripId: string;
  /** Ya se envió el máximo de correos del día a esa dirección. */
  emailLimitReached?: boolean | null;
}

export const emailLimitMessage = (email: string) =>
  `Ya te enviamos el máximo de 3 correos de hoy a ${email}. Tu viaje quedó guardado: puedes abrirlo desde aquí. Mañana podrás recibir correos de nuevo.`;

/** Solo con consentimiento de analítica: une la visita con el viaje guardado. */
function withAnonymousId(dataJson: string): string {
  const id = anonymousId();
  return id ? JSON.stringify({ ...(JSON.parse(dataJson) as object), anonymousId: id }) : dataJson;
}

export async function submitTrip(requestId: string, dataJson: string, captchaToken: string): Promise<Submitted> {
  const d = await gql<{ submitPlannerTrip: Submitted | null }>(
    `mutation($requestId:String!,$dataJson:String!,$captchaToken:String){submitPlannerTrip(requestId:$requestId,dataJson:$dataJson,captchaToken:$captchaToken){tripId emailLimitReached}}`,
    { requestId, dataJson: withAnonymousId(dataJson), captchaToken },
  );
  if (!d.submitPlannerTrip) throw new ApiError("Envío: no recibimos confirmación; vuelve a intentarlo.");
  tripSaved(d.submitPlannerTrip.tripId);
  return d.submitPlannerTrip;
}

export async function registerInterest(tripId: string): Promise<boolean> {
  const d = await gql<{ registerTripInterest: boolean | null }>(
    `mutation($tripId:String!){registerTripInterest(tripId:$tripId)}`,
    { tripId },
  );
  return d.registerTripInterest === true;
}
