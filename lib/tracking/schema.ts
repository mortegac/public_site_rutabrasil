// tracking-schema: único contrato de eventos (web, PWA y Lambdas). Sin dependencias para poder copiarlo.
export type Origin = "browser" | "server" | "assistant";
type PropType = "string" | "number" | "boolean";
interface EventDef { stage?: number; origin: Origin[]; props: Record<string, PropType | `${PropType}?`> }

const b = (props: EventDef["props"], stage?: number): EventDef => ({ stage, origin: ["browser"], props });
const s = (props: EventDef["props"], stage?: number): EventDef => ({ stage, origin: ["server"], props });
const a = (props: EventDef["props"], stage?: number): EventDef => ({ stage, origin: ["assistant"], props });

export const EVENTS = {
  page_viewed: b({ path: "string", referrerHost: "string?" }, 1),
  conversation_started: a({ entry: "string" }, 1),
  cta_clicked: b({ position: "string" }, 2),
  trip_started: b({ destination: "string?", days: "number?" }, 2),
  lead_qualified: a({ destination: "string", days: "number?" }, 2),
  trip_personalized: b({ field: "string" }, 3),
  quote_sent: a({ destination: "string" }, 3),
  trip_saved: s({ tripId: "string", destination: "string", days: "number" }, 4),
  waitlist_joined: s({ plan: "string" }, 4),
  contact_opted_in: a({ purpose: "string" }, 4),
  offer_viewed: b({ product: "string" }, 5),
  checkout_started: s({ product: "string", amountMinor: "number", currency: "string" }, 5),
  payment_link_sent: a({ product: "string" }, 5),
  payment_confirmed: s({ transactionId: "string", product: "string", amountMinor: "number", currency: "string" }, 6),
  payment_refunded: s({ transactionId: "string", amountMinor: "number" }),
  trip_shared: b({ method: "string?" }),
  message_received: a({}),
  message_status: a({ status: "string", country: "string?", category: "string?", billable: "boolean?" }),
  handoff_requested: a({}),
  handoff_closed: a({}),
  consent_changed: { origin: ["browser", "server", "assistant"], props: { purpose: "string", granted: "boolean" } },
  trip_generation_failed: b({ reason: "string?" }),
  sync_conflict: b({}),
} satisfies Record<string, EventDef>;

export type EventName = keyof typeof EVENTS;
export const CHANNELS = ["web", "pwa", "whatsapp", "instagram", "email"] as const;
export type Channel = (typeof CHANNELS)[number];
const TOUCH_KEYS = ["utmSource", "utmMedium", "utmCampaign", "utmContent", "ctwaClid", "ref"] as const;

export interface Envelope {
  eventId: string;
  name: EventName;
  version: 1;
  occurredAt: string;
  channel: Channel;
  anonymousId?: string;
  contactId?: string;
  sessionId?: string;
  tripId?: string;
  experiment?: { id: string; variant: string };
  touch?: Partial<Record<(typeof TOUCH_KEYS)[number], string>>;
  consent: { analytics: boolean; marketing: boolean };
  props: Record<string, string | number | boolean>;
}

export const MAX_BATCH = 20;
export const MAX_BYTES = 32 * 1024;
const MAX_TEXT = 120;
const ENVELOPE_KEYS = ["eventId", "name", "version", "occurredAt", "channel", "anonymousId", "contactId", "sessionId", "tripId", "experiment", "touch", "consent", "props"];
// Identificadores numéricos legítimos (campañas de Meta, transacciones): solo se revisa que no sean correos.
const NUMERIC_IDS = ["transactionId", "utmCampaign", "utmContent", "ctwaClid", "ref"];
const EMAIL = /[^\s@/]+(@|%40)[^\s@/]+\.[a-z]{2,}/i;
const PHONE = /^\+?[\d\s().-]{8,}$|\+\d[\d\s().-]{7,}\d|wa\.me\/\d/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function looksPersonal(key: string, value: string): boolean {
  if (EMAIL.test(value)) return true;
  return !NUMERIC_IDS.includes(key) && !DATE.test(value) && PHONE.test(value);
}

const fail = (msg: string): never => { throw new Error(msg); };
const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

function text(key: string, v: unknown, max = MAX_TEXT): string {
  if (typeof v !== "string" || !v || v.length > max) fail(`${key}: texto de 1 a ${max} caracteres`);
  if (looksPersonal(key, v as string)) fail(`${key}: parece un correo o teléfono`);
  return v as string;
}
export const isValidId = (v: unknown): v is string => typeof v === "string" && /^[\w:.=+/-]{8,200}$/.test(v) && !/^\+?\d+$/.test(v);

// El navegador solo puede usar UUID: así nunca suplanta el identificador de un contacto.
export const isUuid = (v: unknown): v is string => typeof v === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v);

// Los IDs son UUID o claves deterministas: se validan por forma, no por "parece teléfono".
function id(key: string, v: unknown): string {
  if (!isValidId(v)) fail(`${key}: identificador no válido`);
  return v as string;
}
function strictKeys(label: string, obj: Record<string, unknown>, allowed: readonly string[]) {
  for (const k of Object.keys(obj)) if (!allowed.includes(k)) fail(`${label}: propiedad desconocida "${k.slice(0, 40)}"`);
}

/** Valida estrictamente un evento. `origins` = quién puede estar enviándolo. */
export function parseEvent(input: unknown, origins: Origin[]): Envelope {
  if (!isObject(input)) return fail("evento: se esperaba un objeto");
  strictKeys("evento", input, ENVELOPE_KEYS);
  const name = input.name as EventName;
  if (typeof name !== "string" || !Object.hasOwn(EVENTS, name)) fail("name: evento no permitido");
  const def: EventDef = EVENTS[name];
  if (!def.origin.some((o) => origins.includes(o))) fail(`name: "${name}" no se puede enviar desde este origen`);
  const browser = origins.length === 1 && origins[0] === "browser";
  if (browser && input.contactId !== undefined) fail("contactId: solo lo asigna el servidor");
  if (input.version !== 1) fail("version: debe ser 1");
  if (!CHANNELS.includes(input.channel as Channel)) fail("channel: no válido");
  if (browser && input.channel !== "web" && input.channel !== "pwa") fail("channel: el navegador solo envía web o pwa");
  const at = input.occurredAt;
  if (typeof at !== "string" || Number.isNaN(Date.parse(at))) fail("occurredAt: fecha ISO 8601 no válida");
  const consent = input.consent;
  if (!isObject(consent) || typeof consent.analytics !== "boolean" || typeof consent.marketing !== "boolean") fail("consent: faltan analytics y marketing");
  const c = consent as Envelope["consent"];
  if (browser && !c.analytics) fail("consent: sin consentimiento de analítica no se registran eventos");

  if (!isObject(input.props)) fail("props: se esperaba un objeto");
  const raw = input.props as Record<string, unknown>;
  strictKeys("props", raw, Object.keys(def.props));
  const props: Envelope["props"] = {};
  for (const [key, spec] of Object.entries(def.props)) {
    const type = spec.replace("?", "") as PropType;
    const v = raw[key];
    if (v === undefined) { if (spec.endsWith("?")) continue; fail(`props.${key}: es obligatorio`); }
    if (type === "string") props[key] = text(key, v);
    else if (typeof v !== type || (type === "number" && (!Number.isSafeInteger(v) || (v as number) < 0))) fail(`props.${key}: debe ser ${type === "number" ? "un entero positivo" : type}`);
    else props[key] = v as number | boolean;
  }
  if (name === "page_viewed" && !/^\/[^?#]*$/.test(String(props.path))) fail("props.path: ruta sin parámetros, que empiece con /");

  const out: Envelope = {
    eventId: id("eventId", input.eventId), name, version: 1, occurredAt: new Date(at as string).toISOString(),
    channel: input.channel as Channel, consent: { analytics: c.analytics, marketing: c.marketing }, props,
  };
  for (const key of ["anonymousId", "contactId", "sessionId", "tripId"] as const) {
    if (input[key] !== undefined) out[key] = id(key, input[key]);
  }
  if (browser && out.anonymousId !== undefined && !isUuid(out.anonymousId)) fail("anonymousId: debe ser un UUID");
  if (input.experiment !== undefined) {
    const e = input.experiment;
    if (!isObject(e)) return fail("experiment: se esperaba un objeto");
    strictKeys("experiment", e, ["id", "variant"]);
    out.experiment = { id: text("experiment.id", e.id), variant: text("experiment.variant", e.variant) };
  }
  if (input.touch !== undefined) {
    const t = input.touch;
    if (!isObject(t)) return fail("touch: se esperaba un objeto");
    strictKeys("touch", t, TOUCH_KEYS);
    out.touch = Object.fromEntries(Object.entries(t).map(([k, v]) => [k, text(k, v)]));
  }
  return out;
}
