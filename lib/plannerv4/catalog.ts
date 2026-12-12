// Catálogo desde la API pública. Sin datos de respaldo: los errores se propagan.
import { ApiError, fetchPlaces } from "../plannerv2/api";
import { toCatalog } from "../plannerv3/itinerary";
import type { CatalogPlace } from "../destinationCatalog";
import type { Activity } from "./types";

const API_URL = "https://gw6nml3nzfgqfo3ffyb3jqj3rm.appsync-api.us-east-2.amazonaws.com/graphql";
const API_KEY = "da2-uyubpmighzbqji4ilhprcfoyby";

export interface Destination {
  id: string;
  nombre: string;
  estado: string;
  estilos: string[];
  mejorEpoca: string;
  nivelPrecios: string;
}

function parseStyles(raw: unknown): string[] {
  try {
    const v: unknown = JSON.parse(typeof raw === "string" ? raw : "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

type Raw = { id: string; nombre: string; estado?: string | null; estilosJson?: string | null; mejorEpoca?: string | null; nivelPrecios?: string | null };

export async function fetchDestinationsV4(): Promise<Destination[]> {
  const out: Destination[] = [];
  let token: string | null = null;
  do {
    const res: Response = await fetch(API_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": API_KEY },
      body: JSON.stringify({
        query: `query($t:String){listDestinations(limit:300,nextToken:$t){nextToken items{id nombre estado estilosJson mejorEpoca nivelPrecios}}}`,
        variables: { t: token },
      }),
      signal: AbortSignal.timeout(30_000),
    });
    const json = await res.json();
    if (!res.ok || json.errors?.length || !json.data) throw new ApiError("No pudimos cargar los destinos");
    const page = json.data.listDestinations as { nextToken: string | null; items: (Raw | null)[] };
    for (const d of page.items) {
      if (d) out.push({
        id: d.id, nombre: d.nombre, estado: d.estado ?? "", estilos: parseStyles(d.estilosJson),
        mejorEpoca: d.mejorEpoca ?? "", nivelPrecios: d.nivelPrecios ?? "",
      });
    }
    token = page.nextToken;
  } while (token);
  if (!out.length) throw new ApiError("Sin destinos");
  return out.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}

export const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase();

/** Actividades sin nombres repetidos, con la zona del lugar. */
export function toActivities(places: CatalogPlace[], date: string): Activity[] {
  const zones = new Map<string, string>();
  for (const p of places) {
    const zone = [p.nombre, p.zona?.trim()].filter(Boolean).join(", ");
    zones.set(`p:${p.id}`, zone);
    for (const a of p.activities) zones.set(`a:${a.id}`, zone);
  }
  const seen = new Set<string>();
  return toCatalog(places, date).flatMap((c) => {
    const name = normalize(c.name);
    if (seen.has(name)) return [];
    seen.add(name);
    return [{ ...c, zone: zones.get(c.key) ?? "" }];
  });
}

export const loadActivities = async (destId: string, date: string) => toActivities(await fetchPlaces(destId), date);
