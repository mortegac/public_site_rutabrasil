import type { Rate } from "./api";

const LOCALES: Record<string, string> = {
  CLP: "es-CL", ARS: "es-AR", UYU: "es-UY", PEN: "es-PE", COP: "es-CO", BOB: "es-BO", PYG: "es-PY", MXN: "es-MX",
  VES: "es-VE", USD: "en-US", EUR: "es-ES",
};

export const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const local = (n: number, rate: Rate | null): string =>
  rate && n > 0 ? `≈ ${Math.round(n * rate.valorPorBRL).toLocaleString(LOCALES[rate.moneda] ?? "es-CL")} ${rate.moneda}` : "";

export function priceLabel(cost: number | null, rate: Rate | null): string {
  if (cost === null) return "Precio no disponible";
  if (cost === 0) return "Gratis";
  const converted = local(cost, rate);
  return converted ? `${brl(cost)} (${converted})` : brl(cost);
}

export const longDate = (iso: string) =>
  new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleDateString("es-CL", { day: "2-digit", month: "long", year: "numeric" });

/** Fecha local YYYY-MM-DD. */
export function todayISO(): string {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

/** base64url(id), igual que encodeTripId de lib/sharedTrip.ts (sin Buffer en el navegador). */
export const tripPath = (tripId: string) => `/viaje/${btoa(tripId).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}`;
