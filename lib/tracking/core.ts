// Piezas puras de la captura de métricas (sin navegador). Ver core.test.ts.
// core.ts, index.ts y schema.ts son idénticos en la PWA (plannerPWA/lib/tracking).
// schema.ts es copia de rutabrasil-backend/amplify/functions/metrics/tracking-schema.ts.
import { looksPersonal, type Envelope, type EventName } from "./schema.ts";

export type Props = Record<string, string | number | boolean>;
export interface Consent { analytics: boolean; marketing: boolean }

export function parseConsent(raw: string | null): Consent | null {
  try {
    const c = JSON.parse(raw ?? "") as { a?: unknown; m?: unknown };
    return typeof c.a === "boolean" && typeof c.m === "boolean" ? { analytics: c.a, marketing: c.m } : null;
  } catch { return null; }
}

/** La elección viaja en una cookie de .rutabrasil.co para valer también en planner.rutabrasil.co. */
export function consentFromCookie(cookies: string): Consent | null {
  const m = /(?:^|; )rb_consent=([01])\.([01])(?:;|$)/.exec(cookies);
  return m ? { analytics: m[1] === "1", marketing: m[2] === "1" } : null;
}

export const consentCookie = (c: Consent) => `${+c.analytics}.${+c.marketing}`;

/** Ruta sin parámetros; los enlaces de viaje compartido no exponen su identificador. */
export const cleanPath = (path: string) => (path.split(/[?#]/)[0] ?? "/").replace(/^(\/es-[a-z]{2})?\/viaje\/[^/]+/, "$1/viaje/:id").slice(0, 120) || "/";

const UTM = { utm_source: "utmSource", utm_medium: "utmMedium", utm_campaign: "utmCampaign", utm_content: "utmContent" } as const;

export function touchFrom(search: string): Envelope["touch"] {
  const q = new URLSearchParams(search);
  const touch: Record<string, string> = {};
  for (const [param, key] of Object.entries(UTM)) {
    const v = q.get(param)?.slice(0, 120);
    if (v && !looksPersonal(key, v)) touch[key] = v;
  }
  return Object.keys(touch).length ? touch : undefined;
}

/** Traduce los eventos que ya emite el sitio al contrato del ERP. null = no se envía. */
export function toErp(event: string, p: Props): { name: EventName; props: Props } | null {
  const text = (v: unknown) => (typeof v === "string" && v ? v : undefined);
  const destination = text(p.destination) ?? text(p.destination_id);
  const trip: Props = { ...(destination && { destination }), ...(typeof p.days === "number" && { days: p.days }) };
  switch (event) {
    case "planner_cta_click": return { name: "cta_clicked", props: { position: String(p.placement) } };
    case "planner_form_submit":
    case "planner_started":
    case "destination_selected": return { name: "trip_started", props: trip };
    case "trip_edited":
    case "itinerary_edited": return { name: "trip_personalized", props: { field: text(p.action) ?? "itinerario" } };
    case "trip_setting_changed": return { name: "trip_personalized", props: { field: text(p.field) ?? "ajuste" } };
    case "trip_shared":
    case "share_clicked": return { name: "trip_shared", props: { method: text(p.channel) ?? "enlace" } };
    case "trip_generation_failed": return { name: "trip_generation_failed", props: {} };
    case "rutapass_offer_viewed": return { name: "offer_viewed", props: { product: "rutapass" } };
    default: return null;
  }
}
