import { DEFAULT_PREFS, STEP, type Prefs } from "./types";

const KEY = "rb-plannerv2";
const VERSION = 1;
const TTL_MS = 30 * 24 * 60 * 60 * 1000;
/** Nunca se restaura más allá del correo: nombre y teléfono no se guardan. */
const MAX_STEP = STEP.email;

export interface Draft {
  prefs: Prefs;
  step: number;
}

export function parseDraft(raw: string | null, now: number): Draft {
  const empty: Draft = { prefs: DEFAULT_PREFS, step: 0 };
  if (!raw) return empty;
  try {
    const d = JSON.parse(raw);
    if (d?.v !== VERSION || typeof d.savedAt !== "number" || now - d.savedAt > TTL_MS || !d.prefs) return empty;
    // Solo claves conocidas y con el tipo esperado.
    const entries = Object.entries(DEFAULT_PREFS).map(([key, fallback]) => {
      const value = d.prefs[key];
      const ok = Array.isArray(fallback)
        ? Array.isArray(value) && value.every((x) => typeof x === "string")
        : typeof value === "string";
      return [key, ok ? value : fallback];
    });
    const step = Number.isInteger(d.step) ? Math.min(Math.max(d.step, 0), MAX_STEP) : 0;
    return { prefs: Object.fromEntries(entries) as Prefs, step };
  } catch {
    return empty;
  }
}

export function loadDraft(): Draft {
  try {
    return parseDraft(localStorage.getItem(KEY), Date.now());
  } catch {
    return parseDraft(null, 0);
  }
}

export function saveDraft({ prefs, step }: Draft): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, savedAt: Date.now(), step: Math.min(step, MAX_STEP), prefs }));
  } catch {
    // Almacenamiento bloqueado o lleno: el planificador funciona igual, sin recuperación.
  }
}

export function clearDraft(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Sin almacenamiento no hay nada que borrar.
  }
}
