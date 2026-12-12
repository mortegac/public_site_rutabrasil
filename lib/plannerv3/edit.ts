import type { Days, Item } from "./types";

export interface Draft {
  name: string;
  time: string;
  cost: string;
  note: string;
  /** El precio de origen no se conoce: dejar el campo vacío no lo convierte en gratis. */
  unknown: boolean;
}

export type DraftField = "name" | "time" | "cost";

export const EMPTY_DRAFT: Draft = { name: "", time: "10:00", cost: "", note: "", unknown: false };

export function validateDraft(d: Draft): { field: DraftField; message: string } | null {
  if (!d.name.trim()) return { field: "name", message: "Escribe un nombre para la actividad." };
  if (!/^\d{2}:\d{2}$/.test(d.time)) return { field: "time", message: "Elige una hora, por ejemplo 15:30." };
  const cost = Number(d.cost.trim() || 0);
  if (!Number.isFinite(cost) || cost < 0 || cost > 20000) {
    return { field: "cost", message: "El costo debe ser un número entre 0 y 20.000. Usa 0 si es gratis." };
  }
  return null;
}

const withDay = (days: Days, day: number, items: Item[]): Days => days.map((d, i) => (i === day ? items : d));
const byTime = (items: Item[]) => [...items].sort((a, b) => a.time.localeCompare(b.time));

/** Agrega (id nuevo) o reemplaza la actividad `id` y reordena el día por hora. */
export function saveItem(days: Days, day: number, id: string, draft: Draft, adding: boolean): Days {
  const cost = draft.cost.trim();
  const fields = {
    name: draft.name.trim(), time: draft.time, note: draft.note.trim(),
    cost: cost === "" && draft.unknown ? null : Math.round(Number(cost || 0)),
  };
  const items = days[day] ?? [];
  return withDay(days, day, byTime(adding
    ? [...items, { id, ...fields, mine: true }]
    : items.map((it) => (it.id === id ? { ...it, ...fields, fill: false } : it))));
}

/** Intercambia con la vecina, incluidas las horas. */
export function moveItem(days: Days, day: number, index: number, delta: -1 | 1): Days {
  const items = days[day] ?? [];
  const a = items[index];
  const b = items[index + delta];
  if (!a || !b) return days;
  return withDay(days, day, items.map((it, i) =>
    i === index ? { ...b, time: a.time } : i === index + delta ? { ...a, time: b.time } : it));
}

/** No deja un día vacío. */
export function removeItem(days: Days, day: number, id: string): Days {
  const items = days[day] ?? [];
  return items.length > 1 ? withDay(days, day, items.filter((it) => it.id !== id)) : days;
}

export function insertItem(days: Days, day: number, index: number, item: Item): Days {
  const items = days[day];
  if (!items || items.some((it) => it.id === item.id)) return days;
  return withDay(days, day, [...items.slice(0, index), item, ...items.slice(index)]);
}
