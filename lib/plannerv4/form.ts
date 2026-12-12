import { LIMITS, type Prefs, type TripPrefs } from "./types";

export type FieldId = "destination" | "days" | "adults" | "kids" | "startDate";
export type Errors = Partial<Record<FieldId, string>>;

function range(value: string, [min, max]: readonly [number, number], label: string): string | undefined {
  const n = Number(value);
  if (value.trim() && Number.isInteger(n) && n >= min && n <= max) return undefined;
  return `${label}: escribe un número entero entre ${min} y ${max}.`;
}

/** Claves en el orden visual, para enfocar el primer campo con error. */
export function validate(p: Prefs, today: string): Errors {
  const found: [FieldId, string | undefined][] = [
    ["destination", p.destId ? undefined : p.unsure
      ? "Destino: elige una de las recomendaciones o busca un destino en la lista."
      : "Destino: escribe y elige uno de la lista, o marca «Todavía no lo sé»."],
    ["days", range(p.days, LIMITS.days, "Días")],
    ["adults", range(p.adults, LIMITS.adults, "Adultos")],
    ["kids", range(p.kids, LIMITS.kids, "Niños")],
    ["startDate", p.startDate && p.startDate < today
      ? "Fecha de inicio: la fecha ya pasó; elige hoy o una posterior, o deja el campo vacío." : undefined],
  ];
  return Object.fromEntries(found.filter(([, message]) => message));
}

export const tripPrefs = (p: Prefs): TripPrefs => ({
  days: Number(p.days), adults: Number(p.adults), kids: Number(p.kids), group: p.group, startDate: p.startDate,
  origin: p.origin, pace: p.pace, level: p.level, transport: p.transport, interests: p.interests,
});
