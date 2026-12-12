export const INTERESTS = [
  ["playas", "Playas"], ["naturaleza", "Naturaleza"], ["cultura", "Cultura"],
  ["gastronomia", "Gastronomía"], ["relax", "Relax"], ["aventura", "Aventura"],
] as const;
export type Interest = (typeof INTERESTS)[number][0];
export type Slot = "m" | "a" | "e";

export const PACES = {
  rel: { name: "Relajado", slots: ["m", "e"], times: ["10:00", "19:30"] },
  eq: { name: "Equilibrado", slots: ["m", "a", "e"], times: ["09:30", "14:00", "19:30"] },
  int: { name: "Intenso", slots: ["m", "a", "a", "e"], times: ["09:00", "13:00", "16:30", "20:00"] },
} as const;
export type PaceId = keyof typeof PACES;
export type LevelId = "eco" | "mid" | "prem";

export const SLOT_TIME: Record<Slot, string> = { m: "09:30", a: "14:00", e: "19:30" };
export const LIMITS = { days: [2, 10], adults: [1, 8], kids: [0, 6] } as const;
export const MAX_INTERESTS = 3;

export interface CatalogItem {
  key: string;
  name: string;
  slot: Slot;
  tags: Interest[];
  /** BRL por persona; null = precio por confirmar (nunca es "gratis"). */
  cost: number | null;
  note: string;
}

export interface Item {
  id: string;
  name: string;
  time: string;
  note: string;
  cost: number | null;
  fill?: boolean;
  mine?: boolean;
}

export type Days = Item[][];

export interface Settings {
  /** "" = destino por defecto. */
  destId: string;
  days: number;
  adults: number;
  kids: number;
  interests: Interest[];
  level: LevelId;
  pace: PaceId;
}

export const DEFAULT_SETTINGS: Settings = {
  destId: "", days: 7, adults: 2, kids: 0, interests: ["playas", "gastronomia"], level: "mid", pace: "eq",
};

export interface PlannerRate {
  id: LevelId;
  nombre: string;
  alojamientoHabNoche: number;
  comidaPpDia: number;
  transportePpDia: number;
  /** Fracción: 0.1 = 10 %. */
  imprevistosPct: number;
  orden?: number | null;
}
