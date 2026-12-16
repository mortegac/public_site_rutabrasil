"use client";

import { useEffect, useRef } from "react";
import { trackPlanner } from "@/lib/plannerAnalytics";

const LEGACY_QUERY = ["desde", "destino", "dias"];

/**
 * Emite planner_landing_view una vez por vista y conserva enlaces antiguos de /planner:
 * #trip=… y ?desde/destino/dias pertenecían al planificador estático, hoy en /planner.html.
 */
export default function LandingViewTracker() {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    const { search, hash } = window.location;
    const q = new URLSearchParams(search);
    if (hash.startsWith("#trip=") || LEGACY_QUERY.some((k) => q.has(k))) {
      window.location.replace(`/planner.html${search}${hash}`);
      return;
    }
    trackPlanner({ name: "planner_landing_view", page_type: "planner_landing", locale: document.documentElement.lang || "es" });
  }, []);
  return null;
}
