import type { Interest, LevelId, PaceId, Slot } from "../plannerv3/types";

export const LIMITS = { days: [1, 14], adults: [1, 12], kids: [0, 10] } as const;
export const GROUPS = { Solo: [1, 0], Pareja: [2, 0], Familia: [2, 2], Amigos: [3, 0] } as const;
export type Group = keyof typeof GROUPS;
export const CURRENCIES = ["BRL", "USD", "CLP", "ARS", "UYU", "PYG", "COP", "PEN", "MXN"] as const;
export const ORIGINS = ["Chile", "Argentina", "Uruguay", "Paraguay", "Colombia", "Perú", "México", "Otro país"] as const;
export const TRANSPORTS = ["Sin automóvil", "Automóvil", "Por decidir"] as const;
export const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"] as const;

export interface Prefs {
  destId: string;
  destText: string;
  unsure: boolean;
  days: string;
  adults: string;
  kids: string;
  group: Group;
  startDate: string;
  /** "" = sin definir; "1".."12". */
  month: string;
  origin: string;
  currency: (typeof CURRENCIES)[number];
  pace: PaceId;
  level: LevelId;
  transport: (typeof TRANSPORTS)[number];
  interests: Interest[];
}

export const DEFAULT_PREFS: Prefs = {
  destId: "", destText: "", unsure: false, days: "7", adults: "2", kids: "0", group: "Pareja",
  startDate: "", month: "", origin: "", currency: "BRL", pace: "eq", level: "mid",
  transport: "Sin automóvil", interests: ["playas", "cultura"],
};

export interface Activity {
  key: string;
  name: string;
  slot: Slot;
  tags: Interest[];
  /** BRL por persona; null = precio por confirmar. */
  cost: number | null;
  /** Lugar y duración. */
  note: string;
  zone: string;
}

export interface Item {
  /** Clave de la actividad, o "free-día-posición". */
  key: string;
  name: string;
  note: string;
  zone: string;
  cost: number | null;
  time: string;
  slot: Slot;
  locked: boolean;
  free: boolean;
}

export interface Plan {
  days: Item[][];
  /** Actividades que la persona quitó: no vuelven al regenerar. */
  removed: string[];
}

/** Preferencias con las que se generó el itinerario. */
export interface TripPrefs {
  days: number;
  adults: number;
  kids: number;
  group: Group;
  startDate: string;
  origin: string;
  pace: PaceId;
  level: LevelId;
  transport: string;
  interests: Interest[];
}

export interface Trip {
  destId: string;
  destination: string;
  prefs: TripPrefs;
  plan: Plan;
  catalog: Activity[];
}
