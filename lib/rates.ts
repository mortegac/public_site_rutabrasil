// Tasa de referencia vigente (ExchangeRate en AppSync, API key pública).
import { cacheLife } from "next/cache";
import { API_KEY, API_URL } from "./destinationCatalog";

export interface Rate { valorPorBRL: number; fechaActualizacion: string }

async function cachedRate(moneda: string): Promise<Rate> {
  "use cache";
  cacheLife("hours");
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": API_KEY },
    body: JSON.stringify({
      query: "query($m:String!){ratesByMoneda(moneda:$m,sortDirection:DESC,limit:1){items{valorPorBRL fechaActualizacion}}}",
      variables: { m: moneda },
    }),
    signal: AbortSignal.timeout(8000),
  });
  const rate = ((await res.json()) as { data?: { ratesByMoneda?: { items: Rate[] } } }).data?.ratesByMoneda?.items[0];
  if (!rate || !(rate.valorPorBRL > 0)) throw new Error(`Sin tasa para ${moneda}`);
  return rate;
}

/** null si la tasa no está disponible: la portada se muestra sin ella. */
export async function fetchRate(moneda: string): Promise<Rate | null> {
  try {
    return await cachedRate(moneda);
  } catch (e) {
    console.warn("tasa no disponible", moneda, e instanceof Error ? e.message : "");
    return null;
  }
}
