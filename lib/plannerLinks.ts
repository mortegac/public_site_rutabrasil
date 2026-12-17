// Destinos de los CTAs según el feature flag NEXT_PUBLIC_PLANNER_PWA_HANDOFF.
// Apagado: comportamiento previo (wizard legado /plannerv2). Encendido: PWA y landing /planner.
import { plannerCreateUrl, plannerHomeUrl, type PlannerPrefill } from "./plannerUrls.ts";

const FLAG = process.env.NEXT_PUBLIC_PLANNER_PWA_HANDOFF;
export const isHandoffOn = (flag: string | undefined = FLAG): boolean => flag !== "false" && flag !== "0";

export const LEGACY_PLANNER_PATH = "/plannerv2";

/** "Mi viaje": raíz de la PWA (misma pestaña). */
export const myTripHref = (on = isHandoffOn()): string => (on ? plannerHomeUrl() : LEGACY_PLANNER_PATH);
/** Crear un viaje: PWA /crear con prefill ya validado. */
export const createHref = (prefill: PlannerPrefill = {}, legacyHref = LEGACY_PLANNER_PATH, on = isHandoffOn()): string =>
  on ? plannerCreateUrl(prefill) : legacyHref;
/** Información del producto: landing pública. */
export const infoHref = (on = isHandoffOn()): string => (on ? "/planner" : LEGACY_PLANNER_PATH);
