// Destinos de los CTAs hacia RutaPlanner (PWA) y su landing pública.
import { plannerCreateUrl, plannerHomeUrl, type PlannerPrefill } from "./plannerUrls.ts";

/** "Mi viaje": raíz de la PWA (misma pestaña). */
export const myTripHref = (): string => plannerHomeUrl();
/** Crear un viaje: PWA /crear con prefill ya validado. */
export const createHref = (prefill: PlannerPrefill = {}): string => plannerCreateUrl(prefill);
/** Información del producto: landing pública. */
export const infoHref = (): string => "/planner";
