// Trae el catálogo real de un destino desde AppSync (API key pública):
// Destination → Place → Activity → PriceEntry y FoodVenue. Alimenta /destinos/<slug>.

import { cacheLife } from "next/cache";
import { extraPhoto } from "./destinationPhotos";
import { ALL_DESTINATIONS } from "./destinations";

export const API_URL =
  "https://gw6nml3nzfgqfo3ffyb3jqj3rm.appsync-api.us-east-2.amazonaws.com/graphql";
export const API_KEY = "da2-uyubpmighzbqji4ilhprcfoyby";

export interface CatalogPrice {
  temporada?: string | null;
  precioBRL: number;
  fechaInicio?: string | null;
  fechaFin?: string | null;
  diasGratis?: string | null;
  descuentos?: string | null;
}
export interface CatalogActivity {
  id: string;
  nombre: string;
  tipo: string;
  descripcion?: string | null;
  duracion?: string | null;
  prices: CatalogPrice[];
}
export interface CatalogPlace {
  id: string;
  nombre: string;
  tipo: string;
  zona?: string | null;
  descripcion?: string | null;
  destacado?: string | null;
  costoAccesoBRL?: number | null;
  orden?: number | null;
  lat?: number | null;
  lon?: number | null;
  activities: CatalogActivity[];
}
export interface FoodVenue {
  id: string;
  nombre: string;
  tipo?: string | null;
  cocina?: string | null;
  sector?: string | null;
  rangoPrecio?: string | null;
  descripcion?: string | null;
  horarios?: string | null;
  sitioWeb?: string | null;
  reservaUrl?: string | null;
  menuUrl?: string | null;
  lat?: number | null;
  lon?: number | null;
  verificadoEn?: string | null;
  orden?: number | null;
}

// Destino listo para /destinos/<slug>: catálogo de la API, enriquecido (imagen,
// tagline) con lib/destinations.ts, que además es el respaldo si la API falla.
export interface DestinationInfo {
  id?: string;
  slug: string;
  name: string;
  state: string;
  stateCode: string;
  macro: string;
  lat?: number | null;
  lon?: number | null;
  airport?: string | null;
  days?: string | null;
  price?: string | null;
  styles: string[];
  bestSeason?: string | null;
  tagline?: string;
  image?: string;
  resumen?: string | null;
  comoLlegar?: string | null;
  loQueNadieTeCuenta?: string | null;
}

async function gql<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": API_KEY },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  // Se lanza para que "use cache" no guarde un fallo.
  if (json.errors) throw new Error(json.errors[0]?.message ?? "Error de AppSync");
  return json.data as T;
}

async function listAll<T>(field: string, args: string, selection: string, destinoId?: string): Promise<T[]> {
  const items: T[] = [];
  let nextToken: string | null = null;
  do {
    const data: Record<string, { items: T[]; nextToken: string | null }> = await gql(
      `query($t:String${destinoId ? ",$d:ID!" : ""}){ ${field}(${args}limit:200,nextToken:$t){nextToken items{${selection}}} }`,
      { t: nextToken, d: destinoId }
    );
    items.push(...data[field].items);
    nextToken = data[field].nextToken;
  } while (nextToken);
  return items;
}

// Regla editorial: nombres de ciudad siempre completos en el texto corrido.
const fullNames = (t?: string | null) =>
  t
    ?.replace(/\bRio de Janeiro\b/g, "Río de Janeiro")
    .replace(/(?<![\p{L}]|Veja )R[ií]o(?![\p{L}-]| (?:de|da|das|do|dos)(?![\p{L}])| \p{Lu})/gu, "Río de Janeiro")
    .replace(/\bFloripa\b/g, "Florianópolis");

const MACRO: Record<string, string> = {
  NORTE: "Norte", NORDESTE: "Nordeste", SUDESTE: "Sudeste", SUL: "Sul", CENTRO_OESTE: "Centro-Oeste",
};
const PRICE: Record<string, string> = { BARATO: "$", MEDIO: "$$", CARO: "$$$" };

const STATIC_INFO: DestinationInfo[] = ALL_DESTINATIONS;

interface ApiDestination {
  id: string; slug: string; nombre: string; estado: string; estadoSigla: string; macroregion: string;
  lat?: number | null; lon?: number | null; aeropuerto?: string | null; diasIdeales?: number | null;
  nivelPrecios?: string | null; estilosJson?: string | null; mejorEpoca?: string | null;
  resumen?: string | null; comoLlegar?: string | null; loQueNadieTeCuenta?: string | null;
}

function parseStyles(json?: string | null): string[] {
  try {
    const v: unknown = JSON.parse(json ?? "[]");
    return Array.isArray(v) ? v.map((s) => String(s).toLowerCase().replace("romantico", "romántico")) : [];
  } catch {
    return [];
  }
}

async function cachedDestinations(): Promise<DestinationInfo[]> {
  "use cache";
  cacheLife("hours");
  const items = await listAll<ApiDestination>(
    "listDestinations",
    "",
    "id slug nombre estado estadoSigla macroregion lat lon aeropuerto diasIdeales nivelPrecios estilosJson mejorEpoca resumen comoLlegar loQueNadieTeCuenta"
  );
  if (!items.length) throw new Error("Catálogo de destinos vacío");
  return items.map((d) => {
    const extra = ALL_DESTINATIONS.find((x) => x.slug === d.slug);
    return {
      id: d.id,
      slug: d.slug,
      name: d.nombre,
      state: d.estado === "Rio de Janeiro" ? "Río de Janeiro" : d.estado,
      stateCode: d.estadoSigla,
      macro: MACRO[d.macroregion] ?? d.macroregion,
      lat: d.lat,
      lon: d.lon,
      airport: d.aeropuerto,
      days: d.diasIdeales ? String(d.diasIdeales) : null,
      price: d.nivelPrecios ? PRICE[d.nivelPrecios] : null,
      styles: parseStyles(d.estilosJson),
      bestSeason: d.mejorEpoca,
      tagline: extra?.tagline,
      image: extra?.image ?? extraPhoto(d.slug),
      resumen: fullNames(d.resumen),
      comoLlegar: fullNames(d.comoLlegar),
      loQueNadieTeCuenta: fullNames(d.loQueNadieTeCuenta),
    };
  });
}

export async function fetchDestinationList(): Promise<DestinationInfo[]> {
  try {
    return await cachedDestinations();
  } catch {
    return STATIC_INFO;
  }
}

export async function fetchDestination(slug: string): Promise<DestinationInfo | undefined> {
  const list = await fetchDestinationList();
  // Slugs que solo existen en el archivo estático siguen respondiendo.
  return list.find((d) => d.slug === slug) ?? STATIC_INFO.find((d) => d.slug === slug);
}

type ApiPlace = Omit<CatalogPlace, "activities"> & {
  activities?: { items: (Omit<CatalogActivity, "prices"> & { prices?: { items: CatalogPrice[] } })[] };
};

async function cachedPlaces(destinoId: string): Promise<CatalogPlace[]> {
  "use cache";
  cacheLife("hours");
  const items = await listAll<ApiPlace>(
    "placesByDestino",
    "destinoId:$d,",
    "id nombre tipo zona descripcion destacado costoAccesoBRL orden lat lon activities{items{ id nombre tipo descripcion duracion prices{items{temporada precioBRL fechaInicio fechaFin diasGratis descuentos}} }}",
    destinoId
  );
  return items
    .map((pl) => ({
      ...pl,
      descripcion: fullNames(pl.descripcion),
      activities: (pl.activities?.items ?? []).map((a) => ({ ...a, prices: a.prices?.items ?? [] })),
    }))
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
}

async function cachedFood(destinoId: string): Promise<FoodVenue[]> {
  "use cache";
  cacheLife("hours");
  const items = await listAll<FoodVenue>(
    "foodVenuesByDestino",
    "destinoId:$d,",
    "id nombre tipo cocina sector rangoPrecio descripcion horarios sitioWeb reservaUrl menuUrl lat lon verificadoEn orden",
    destinoId
  );
  // Solo locales verificados.
  return items
    .filter((v) => v.verificadoEn)
    .map((v) => ({ ...v, descripcion: fullNames(v.descripcion) }))
    .sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999) || a.nombre.localeCompare(b.nombre, "es"));
}

export const fetchPlacesByDestino = (id: string) => cachedPlaces(id).catch(() => [] as CatalogPlace[]);
export const fetchFoodByDestino = (id: string) => cachedFood(id).catch(() => [] as FoodVenue[]);

// Precio BRL de referencia de una actividad (temporada baja o el menor > 0)
export function refPrice(a: CatalogActivity): number {
  const baja = a.prices.find((x) => x.temporada === "BAJA");
  if (baja) return Number(baja.precioBRL);
  const nums = a.prices.map((x) => Number(x.precioBRL)).filter((v) => v >= 0);
  return nums.length ? Math.min(...nums) : 0;
}

export const formatBRLs = (n: number): string =>
  "R$ " + Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
