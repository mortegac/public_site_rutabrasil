// Trae el catálogo real de un destino desde AppSync (API key pública):
// Destination → Place → Activity → PriceEntry. Alimenta /destinos/<slug>.

const API_URL =
  "https://gw6nml3nzfgqfo3ffyb3jqj3rm.appsync-api.us-east-2.amazonaws.com/graphql";
const API_KEY = "da2-uyubpmighzbqji4ilhprcfoyby";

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
  activities: CatalogActivity[];
}
export interface DestinationCatalog {
  id: string;
  nombre: string;
  slug: string;
  resumen?: string | null;
  places: CatalogPlace[];
}

async function gql<T>(query: string, variables?: Record<string, unknown>): Promise<T | null> {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": API_KEY },
      body: JSON.stringify({ query, variables }),
      // catálogo estable: cachea 1h en el servidor
      next: { revalidate: 3600 },
    });
    const json = await res.json();
    if (json.errors) return null;
    return json.data as T;
  } catch {
    return null;
  }
}

export async function fetchDestinationBySlug(slug: string): Promise<DestinationCatalog | null> {
  // Nota: en DynamoDB un filter con limit bajo escanea pocos ítems y los
  // descarta; listamos todos (son ~38) y filtramos por slug en memoria.
  const d = await gql<{ listDestinations: { items: { id: string; nombre: string; slug: string; resumen?: string | null }[] } }>(
    `query{ listDestinations(limit:300){items{id nombre slug resumen}} }`
  );
  const dest = (d?.listDestinations?.items ?? []).find((x) => x.slug === slug);
  if (!dest) return null;

  const p = await gql<{
    placesByDestino: {
      items: {
        id: string; nombre: string; tipo: string; zona?: string | null;
        descripcion?: string | null; destacado?: string | null;
        costoAccesoBRL?: number | null; orden?: number | null;
        activities: { items: {
          id: string; nombre: string; tipo: string; descripcion?: string | null; duracion?: string | null;
          prices: { items: CatalogPrice[] };
        }[] };
      }[];
    };
  }>(
    `query($d:ID!){ placesByDestino(destinoId:$d,limit:200){items{
      id nombre tipo zona descripcion destacado costoAccesoBRL orden
      activities{items{ id nombre tipo descripcion duracion prices{items{temporada precioBRL fechaInicio fechaFin diasGratis descuentos}} }}
    }} }`,
    { d: dest.id }
  );

  const places: CatalogPlace[] = (p?.placesByDestino?.items ?? [])
    .map((pl) => ({
      id: pl.id, nombre: pl.nombre, tipo: pl.tipo, zona: pl.zona,
      descripcion: pl.descripcion, destacado: pl.destacado,
      costoAccesoBRL: pl.costoAccesoBRL, orden: pl.orden ?? 0,
      activities: (pl.activities?.items ?? []).map((a) => ({
        id: a.id, nombre: a.nombre, tipo: a.tipo, descripcion: a.descripcion,
        duracion: a.duracion, prices: a.prices?.items ?? [],
      })),
    }))
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));

  return { id: dest.id, nombre: dest.nombre, slug: dest.slug, resumen: dest.resumen, places };
}

// Precio BRL de referencia de una actividad (temporada baja o el menor > 0)
export function refPrice(a: CatalogActivity): number {
  const baja = a.prices.find((x) => x.temporada === "BAJA");
  if (baja) return Number(baja.precioBRL);
  const nums = a.prices.map((x) => Number(x.precioBRL)).filter((v) => v >= 0);
  return nums.length ? Math.min(...nums) : 0;
}

export const formatBRLs = (n: number): string =>
  "R$ " + Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
