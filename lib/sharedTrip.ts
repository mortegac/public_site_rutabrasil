// Shared trips created from /planner and stored in AppSync (SharedTrip model).
// The share URL is /viaje/<hash> where hash = base64url(trip id).
// The API key is the public client key from the backend's amplify_outputs.json
// (public-by-design: the model only allows create/read via API key, no PII stored).

const API_URL =
  "https://gw6nml3nzfgqfo3ffyb3jqj3rm.appsync-api.us-east-2.amazonaws.com/graphql";
const API_KEY = "da2-uyubpmighzbqji4ilhprcfoyby";

export interface SharedActivity {
  title: string;
  time: string;
  cost: number | null; // null = precio desconocido (no es gratis)
  note?: string;
}

export interface SharedDay {
  dia: number;
  tema: string;
  actividades: SharedActivity[];
}

export interface SharedTrip {
  id: string;
  destino: string;
  dias: number;
  paisOrigen?: string | null;
  fechaInicio?: string | null;
  adultos?: number | null;
  ninos?: number | null;
  intereses: string[];
  ritmo?: string | null;
  nivelPresupuesto?: string | null;
  presupuestoTotalBRL?: number | null;
  itinerario: SharedDay[];
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function decodeTripHash(hash: string): string | null {
  try {
    const id = Buffer.from(hash, "base64url").toString("utf8");
    return UUID_RE.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function encodeTripId(id: string): string {
  return Buffer.from(id, "utf8").toString("base64url");
}

const QUERY = `query($id:ID!){getSharedTrip(id:$id){id destino dias paisOrigen fechaInicio adultos ninos interesesJson ritmo nivelPresupuesto presupuestoTotalBRL itinerarioJson}}`;

function parseJsonArray<T>(raw: string | null | undefined): T[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export async function fetchSharedTrip(id: string): Promise<SharedTrip | null> {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": API_KEY },
      body: JSON.stringify({ query: QUERY, variables: { id } }),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    const t = json?.data?.getSharedTrip;
    if (!t?.destino || !t?.itinerarioJson) return null;
    return {
      id: t.id,
      destino: t.destino,
      dias: t.dias,
      paisOrigen: t.paisOrigen,
      fechaInicio: t.fechaInicio,
      adultos: t.adultos,
      ninos: t.ninos,
      intereses: parseJsonArray<string>(t.interesesJson),
      ritmo: t.ritmo,
      nivelPresupuesto: t.nivelPresupuesto,
      presupuestoTotalBRL: t.presupuestoTotalBRL,
      itinerario: parseJsonArray<SharedDay>(t.itinerarioJson),
    };
  } catch {
    return null;
  }
}

export function formatBRL(value: number): string {
  return `R$ ${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
