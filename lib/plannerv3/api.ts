// Consultas propias de v3 al AppSync público (misma URL y API key que lib/plannerv2/api.ts).
import { ApiError } from "../plannerv2/api";
import type { PlannerRate } from "./types";

const API_URL = "https://gw6nml3nzfgqfo3ffyb3jqj3rm.appsync-api.us-east-2.amazonaws.com/graphql";
const API_KEY = "da2-uyubpmighzbqji4ilhprcfoyby";

async function gql<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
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

export async function fetchPlannerRates(): Promise<PlannerRate[]> {
  const d = await gql<{ listPlannerRates: { items: PlannerRate[] } }>(
    `{listPlannerRates{items{id nombre alojamientoHabNoche comidaPpDia transportePpDia imprevistosPct orden}}}`,
  );
  const items = [...d.listPlannerRates.items].sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
  if (!items.length) throw new ApiError("Sin tarifas");
  return items;
}

export async function createSharedTrip(input: object): Promise<string> {
  const d = await gql<{ createSharedTrip: { id: string } | null }>(
    `mutation($input:CreateSharedTripInput!){createSharedTrip(input:$input){id}}`,
    { input },
  );
  if (!d.createSharedTrip) throw new ApiError("Sin id");
  return d.createSharedTrip.id;
}
