// Elección de país en el navegador.
import { LOCALE_COOKIE } from "./locales.ts";

export const readLocaleCookie = () => new RegExp(`(?:^|; )${LOCALE_COOKIE}=([a-z-]+)`).exec(document.cookie)?.[1];

export const LOCALE_EVENT = "rb-locale-change";

export function saveLocaleCookie(value: string) {
  document.cookie = `${LOCALE_COOKIE}=${value}; path=/; max-age=${365 * 86_400}; SameSite=Lax; Secure`;
  window.dispatchEvent(new Event(LOCALE_EVENT));
}

let geo: Promise<string> | undefined;

/** País de la IP ("" si no se conoce); se pide una sola vez por documento. */
export function geoCountry(): Promise<string> {
  geo ??= fetch("/api/pais").then(async (r) => (r.ok ? ((await r.json()) as { country?: string }).country ?? "" : "")).catch(() => "");
  return geo;
}
