// Captura de métricas en el navegador: consentimiento, identidad anónima, UTM y envío por lotes.
// Sin consentimiento de analítica no se crea rb_aid ni se envía nada.
import { cleanPath, consentCookie, consentFromCookie, parseConsent, toErp, touchFrom, type Consent, type Props } from "./core.ts";
import { parseEvent, type Envelope, type EventName, MAX_BATCH } from "./schema.ts";

// CloudFront con AWS WAF delante de la API (rutabrasil-backend/infra/metrics-edge.yaml).
const API_URL = "https://ddolhk4wobdnp.cloudfront.net";
const CONSENT_KEY = "rb-consent";
const TOUCH_KEY = "rb-touch";
const THIRTY_DAYS = 30 * 86_400_000;
export const CONSENT_EVENT = "rb-consent-change";

const browser = typeof window !== "undefined";
const enabled = () => browser && /(^|\.)rutabrasil\.co$/.test(location.hostname);
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch {} };

/** La señal de privacidad del navegador (GPC) pesa más que lo guardado. */
export function getConsent(): Consent | null {
  if (!browser) return null;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return { analytics: false, marketing: false };
  return consentFromCookie(document.cookie) ?? parseConsent(read(CONSENT_KEY));
}

// La llegada se recuerda en memoria: solo se guarda si luego hay consentimiento.
const landingTouch = browser ? touchFrom(location.search) : undefined;
if (browser && !landingTouch && document.referrer && !/^https?:\/\/([\w-]+\.)*rutabrasil\.co(\/|$)/.test(document.referrer)) {
  try { localStorage.removeItem(TOUCH_KEY); } catch {}
}

function touch(): Envelope["touch"] {
  if (landingTouch) {
    write(TOUCH_KEY, JSON.stringify({ t: landingTouch, at: Date.now() }));
    return landingTouch;
  }
  try {
    const saved = JSON.parse(read(TOUCH_KEY) ?? "") as { t: Envelope["touch"]; at: number };
    return Date.now() - saved.at < THIRTY_DAYS ? saved.t : undefined;
  } catch { return undefined; }
}

const cookie = (value: string, maxAge: number, name = "rb_aid") =>
  `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax; Secure${location.hostname.endsWith("rutabrasil.co") ? "; domain=.rutabrasil.co" : ""}`;

/** Identificador anónimo; undefined sin consentimiento de analítica. */
export function anonymousId(): string | undefined {
  if (!getConsent()?.analytics) return undefined;
  const found = /(?:^|; )rb_aid=([0-9a-f-]{36})/.exec(document.cookie)?.[1];
  const id = found ?? crypto.randomUUID();
  if (!found) document.cookie = cookie(id, 365 * 86_400);
  return id;
}

let queue: Envelope[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
let delay = 5000;

const schedule = () => { timer ??= setTimeout(flush, delay); };

export function flush(): void {
  clearTimeout(timer);
  timer = undefined;
  if (!queue.length) return;
  const events = queue.slice(0, MAX_BATCH);
  queue = queue.slice(MAX_BATCH);
  const retry = () => { if (!getConsent()?.analytics) return; queue = [...events, ...queue].slice(0, 100); delay = Math.min(delay * 2, 60_000); schedule(); };
  fetch(`${API_URL}/v1/events`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ events }), keepalive: true })
    .then((r) => {
      if (r.status === 429 || r.status >= 500) return retry();
      delay = 5000;
      if (queue.length) schedule();
    })
    .catch(retry);
}

export function track(name: EventName, props: Props = {}, tripId?: string): void {
  const consent = getConsent();
  if (!enabled() || !consent?.analytics) return;
  const t = touch();
  try {
    // El mismo validador del servidor: descarta lo que parezca correo o teléfono.
    queue.push(parseEvent({
      eventId: crypto.randomUUID(), name, version: 1, occurredAt: new Date().toISOString(), channel: location.hostname.startsWith("planner.") ? "pwa" : "web",
      anonymousId: anonymousId(), ...(tripId && { tripId }), ...(t && { touch: t }), consent, props,
    }, ["browser"]));
    schedule();
  } catch (e) {
    console.warn("tracking: evento descartado", name, e instanceof Error ? e.message : "");
  }
}

export function pageViewed(path: string): void {
  let referrerHost: string | undefined;
  try { referrerHost = document.referrer ? new URL(document.referrer).hostname : undefined; } catch {}
  track("page_viewed", { path: cleanPath(path), ...(referrerHost && { referrerHost }) });
}

const once = new Set<string>();
let personalizedField: string | undefined;

/** Puente desde los eventos que el sitio ya manda al dataLayer. */
export function bridge(event: string, props: Props = {}): void {
  const erp = toErp(event, props);
  if (!erp) return;
  if (erp.name === "trip_personalized") personalizedField = String(erp.props.field);
  // Cuentan una vez por visita (y por campo o destino).
  if (["trip_started", "trip_personalized", "offer_viewed", "trip_shared"].includes(erp.name)) {
    const key = `${erp.name}:${erp.props.field ?? erp.props.destination ?? ""}`;
    if (once.has(key) || !getConsent()?.analytics) return;
    once.add(key);
  }
  track(erp.name, erp.props);
}

/** Tras guardar: une la personalización con el viaje (el guardado lo registra el servidor). */
export function tripSaved(tripId: string): void {
  if (personalizedField) track("trip_personalized", { field: personalizedField }, tripId);
  // El siguiente viaje empieza sin personalizar.
  personalizedField = undefined;
  for (const key of once) if (key.startsWith("trip_personalized:")) once.delete(key);
  flush();
}

/** Código RB para continuar la conversación por WhatsApp. */
export async function refCode(): Promise<string | null> {
  const id = enabled() ? anonymousId() : undefined;
  if (!id) return null;
  try {
    const r = await fetch(`${API_URL}/v1/ref-codes`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ anonymousId: id }) });
    return r.ok ? ((await r.json()) as { code?: string }).code ?? null : null;
  } catch { return null; }
}

/** Guarda la elección en este dominio y en la cookie que comparten la web y el planner. */
function remember(c: Consent): void {
  write(CONSENT_KEY, JSON.stringify({ a: c.analytics, m: c.marketing }));
  document.cookie = cookie(consentCookie(c), 365 * 86_400, "rb_consent");
}

export function setConsent(next: Consent): void {
  remember(next);
  applyConsent(next);
}

/** Aplica la elección: borra lo que ya no está permitido y avisa a Google y a la interfaz. */
function applyConsent(chosen: Consent): void {
  // Con GPC activo la elección efectiva sigue siendo "no".
  const next = getConsent() ?? chosen;
  if (!next.analytics) {
    queue = [];
    once.clear();
    try { localStorage.removeItem(TOUCH_KEY); } catch {}
    document.cookie = cookie("", 0);
  }
  const state = (ok: boolean) => (ok ? "granted" : "denied");
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", {
    analytics_storage: state(next.analytics), ad_storage: state(next.marketing),
    ad_user_data: state(next.marketing), ad_personalization: state(next.marketing),
  });
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** El píxel ya cargado solo se retira recargando; sin píxel no se toca la pantalla. */
const reloadIfPixel = () => { if ((window as Window & { fbq?: unknown }).fbq) location.reload(); };

/** Entre dominios no hay aviso: al volver a la pestaña se aplica lo elegido en el otro sitio. */
function sync(): void {
  const next = consentFromCookie(document.cookie);
  const prev = parseConsent(read(CONSENT_KEY));
  if (!next || (prev && consentCookie(prev) === consentCookie(next))) return;
  remember(next);
  applyConsent(next);
  if (prev?.marketing && !next.marketing) reloadIfPixel();
}

if (browser) {
  // La cookie manda (pudo cambiar en el otro dominio); sin cookie se crea desde lo ya guardado.
  const known = consentFromCookie(document.cookie) ?? parseConsent(read(CONSENT_KEY));
  if (known) remember(known);
  if (known && !known.analytics) { try { localStorage.removeItem(TOUCH_KEY); } catch {} }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); else sync(); });
  // Cambio hecho en otra pestaña. El píxel ya cargado solo se retira recargando.
  window.addEventListener("storage", (e) => {
    const next = e.key === CONSENT_KEY ? parseConsent(e.newValue) : null;
    if (!next) return;
    applyConsent(next);
    if (!next.marketing && parseConsent(e.oldValue)?.marketing) reloadIfPixel();
  });
}
