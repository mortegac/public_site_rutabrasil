// Helper central de URLs hacia RutaPlanner (PWA) y su landing pública.
// Contrato: docs/planner-integracion.md (sección 3 de la especificación).
// Sin dependencias: se prueba con `npm test` (node --test) y no concatena texto del usuario.

export type PlannerPrefill = { origen?: string; destino?: string; dias?: number };
export type PlannerPrefillField = keyof PlannerPrefill;

export const PLANNER_DEFAULT_ORIGIN = "https://planner.rutabrasil.co";
export const PLANNER_LANDING = "https://www.rutabrasil.co/planner";
// Mismo rango que el generador de la PWA (LIMITS.days en plannerPWA/lib/engine/types.ts).
export const PLANNER_DAYS = { min: 1, max: 15 } as const;
const SLUG_MAX = 60;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DAYS_RE = /^[1-9][0-9]*$/;

// Orígenes que ofrece el formulario de la home (ISO 3166-1 alfa-2, minúsculas).
export const PLANNER_ORIGINS: ReadonlyArray<{ code: string; name: string }> = [
  { code: "ar", name: "Argentina" },
  { code: "cl", name: "Chile" },
  { code: "uy", name: "Uruguay" },
  { code: "py", name: "Paraguay" },
  { code: "bo", name: "Bolivia" },
  { code: "pe", name: "Perú" },
  { code: "co", name: "Colombia" },
  { code: "ec", name: "Ecuador" },
  { code: "ve", name: "Venezuela" },
  { code: "mx", name: "México" },
  { code: "us", name: "Estados Unidos" },
  { code: "es", name: "España" },
];

/** Origen de la PWA: solo https (http solo en localhost para pruebas), sin ruta, query ni credenciales. */
export function resolvePlannerOrigin(raw: string | undefined | null): string {
  if (!raw) return PLANNER_DEFAULT_ORIGIN;
  try {
    const u = new URL(raw.trim());
    const local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
    const protocolOk = u.protocol === "https:" || (u.protocol === "http:" && local);
    const clean = !u.username && !u.password && !u.search && !u.hash && (u.pathname === "/" || u.pathname === "");
    return protocolOk && clean ? u.origin : PLANNER_DEFAULT_ORIGIN;
  } catch {
    return PLANNER_DEFAULT_ORIGIN;
  }
}

// Referencia literal para que Next inlinee la variable en el cliente.
export const PLANNER_ORIGIN = resolvePlannerOrigin(process.env.NEXT_PUBLIC_PLANNER_ORIGIN);

export const isPlannerOrigin = (v: unknown): v is string =>
  typeof v === "string" && PLANNER_ORIGINS.some((o) => o.code === v);
export const isPlannerSlug = (v: unknown): v is string =>
  typeof v === "string" && v.length <= SLUG_MAX && SLUG_RE.test(v);
export const isPlannerDays = (v: unknown): v is number =>
  typeof v === "number" && Number.isSafeInteger(v) && v >= PLANNER_DAYS.min && v <= PLANNER_DAYS.max;

/** Interpreta días escritos: solo enteros decimales positivos dentro del rango; devuelve undefined si no. */
export function parsePlannerDays(raw: string | number | null | undefined): number | undefined {
  if (typeof raw === "number") return isPlannerDays(raw) ? raw : undefined;
  if (typeof raw !== "string" || !DAYS_RE.test(raw) || raw.length > 3) return undefined;
  const n = Number(raw);
  return isPlannerDays(n) ? n : undefined;
}

/** Descarta los campos inválidos (nunca lanza ni concatena texto): solo viaja lo validado. */
export function sanitizePlannerPrefill(prefill: PlannerPrefill = {}): PlannerPrefill {
  const out: PlannerPrefill = {};
  if (isPlannerOrigin(prefill.origen)) out.origen = prefill.origen;
  if (isPlannerSlug(prefill.destino)) out.destino = prefill.destino;
  if (isPlannerDays(prefill.dias)) out.dias = prefill.dias;
  return out;
}

export function plannerCreateUrl(prefill: PlannerPrefill = {}, origin: string = PLANNER_ORIGIN): string {
  const url = new URL("/crear", origin);
  const clean = sanitizePlannerPrefill(prefill);
  if (clean.origen) url.searchParams.set("origen", clean.origen);
  if (clean.destino) url.searchParams.set("destino", clean.destino);
  if (clean.dias !== undefined) url.searchParams.set("dias", String(clean.dias));
  return url.toString();
}

export const plannerHomeUrl = (origin: string = PLANNER_ORIGIN): string => new URL("/", origin).toString();
/** Abre la PWA con la hoja de instalación (`?instalar=1`). */
export const plannerInstallUrl = (origin: string = PLANNER_ORIGIN): string => new URL("/?instalar=1", origin).toString();
export const plannerLandingUrl = (): string => PLANNER_LANDING;

/** Referencia del contrato (lado receptor): un valor repetido invalida solo ese campo; lo desconocido se ignora. */
export function resolvePlannerPrefill(
  search: string,
  catalog: { hasDestination: (slug: string) => boolean } = { hasDestination: isPlannerSlug },
): PlannerPrefill {
  const q = new URLSearchParams(search.slice(0, 2000));
  const unique = (k: string) => {
    const all = q.getAll(k);
    return all.length === 1 ? all[0] : undefined;
  };
  const out: PlannerPrefill = {};
  const origen = unique("origen");
  if (isPlannerOrigin(origen)) out.origen = origen;
  const destino = unique("destino");
  if (isPlannerSlug(destino) && catalog.hasDestination(destino)) out.destino = destino;
  const dias = parsePlannerDays(unique("dias"));
  if (dias !== undefined) out.dias = dias;
  return out;
}
