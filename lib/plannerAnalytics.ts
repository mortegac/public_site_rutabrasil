// Eventos del embudo web → PWA (sección 6 de la especificación). Sin PII ni query completa.
// Usa el dataLayer de GTM que ya carga el sitio (components/RootDocument.tsx); el consentimiento lo gobierna GTM.
import { bridge } from "./tracking/index.ts";

export const PLANNER_PLACEMENTS = [
  "header_my_trip", "home_hero", "home_quick_form", "tools_card", "planner_landing", "destination_guide", "blog", "locale_home",
] as const;
export const PLANNER_INTENTS = ["discover", "create", "resume", "install"] as const;
export const PLANNER_ERROR_CODES = ["invalid_origin", "invalid_destination", "invalid_days", "catalog_unavailable"] as const;

export type PlannerPlacement = (typeof PLANNER_PLACEMENTS)[number];
export type PlannerIntent = (typeof PLANNER_INTENTS)[number];
export type PlannerErrorCode = (typeof PLANNER_ERROR_CODES)[number];

export type PlannerEvent =
  | { name: "planner_landing_view"; page_type: "planner_landing"; locale: string }
  | { name: "planner_cta_click"; placement: PlannerPlacement; intent: PlannerIntent; destination_id?: string }
  | { name: "planner_form_submit"; placement: "home_quick_form"; origin_country: string; destination_id: string; days: number }
  | { name: "planner_error"; stage: "home_quick_form"; error_code: PlannerErrorCode };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Devuelve el payload listo para el dataLayer, o null si algún valor sale de las listas cerradas. */
export function buildPlannerEvent(e: PlannerEvent): Record<string, string | number> | null {
  switch (e.name) {
    case "planner_landing_view":
      return { event: e.name, page_type: e.page_type, locale: e.locale.slice(0, 10) };
    case "planner_cta_click": {
      if (!PLANNER_PLACEMENTS.includes(e.placement) || !PLANNER_INTENTS.includes(e.intent)) return null;
      const dest: Record<string, string> = e.destination_id && SLUG.test(e.destination_id) ? { destination_id: e.destination_id } : {};
      return { event: e.name, placement: e.placement, intent: e.intent, ...dest };
    }
    case "planner_form_submit":
      if (!/^([a-z]{2}|other)$/.test(e.origin_country) || !SLUG.test(e.destination_id) || !Number.isInteger(e.days)) return null;
      return { event: e.name, placement: e.placement, origin_country: e.origin_country, destination_id: e.destination_id, days: e.days };
    case "planner_error":
      if (!PLANNER_ERROR_CODES.includes(e.error_code)) return null;
      return { event: e.name, stage: e.stage, error_code: e.error_code };
  }
}

export function trackPlanner(e: PlannerEvent): void {
  if (typeof window === "undefined") return;
  const payload = buildPlannerEvent(e);
  if (!payload) return;
  // Respeta señales de privacidad del navegador (Global Privacy Control / No Rastrear).
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl || nav.doNotTrack === "1") return;
  const w = window as Window & { dataLayer?: object[] };
  (w.dataLayer ??= []).push(payload);
  bridge(String(payload.event), payload);
}
