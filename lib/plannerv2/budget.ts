import type { PlannerRate } from "@/lib/plannerv3/types";
import { totals, type Plan } from "./itinerary";
import type { Prefs } from "./types";

// "No sé" y cualquier valor desconocido usan el nivel intermedio.
const LEVEL: Record<string, PlannerRate["id"]> = { "Económico": "eco", Intermedio: "mid", Confort: "prem" };

export interface Budget {
  lines: [label: string, amount: number][];
  total: number;
  perPerson: number;
  travelers: number;
  unknownActivities: number;
  imprevistosPct: number;
}

/** Mismas fórmulas del planificador 3: alojamiento por habitación doble, niños al 50 % en comida y transporte. */
export function budgetOf(prefs: Prefs, plan: Plan | null, rates: PlannerRate[] | null): Budget | null {
  const days = Number(prefs.days);
  const adults = Number(prefs.adults);
  const kids = Number(prefs.children) || 0;
  if (!plan || !rates?.length || !Number.isInteger(days) || days < 1 || !(adults >= 1)) return null;
  const rate = rates.find((r) => r.id === (LEVEL[prefs.budget] ?? "mid")) ?? rates[0]!;
  const people = adults + kids;
  const pax = adults + kids * 0.5;
  const t = totals(plan);
  const lodging = rate.alojamientoHabNoche * Math.ceil(people / 2) * Math.max(1, days - 1);
  const food = rate.comidaPpDia * pax * days;
  const transport = rate.transportePpDia * pax * days;
  const subtotal = lodging + food + transport + t.total;
  const extra = subtotal * rate.imprevistosPct;
  const total = subtotal + extra;
  return {
    lines: [["Alojamiento", lodging], ["Alimentación", food], ["Transporte", transport], ["Actividades", t.total], [`Imprevistos (${Math.round(rate.imprevistosPct * 100)}%)`, extra]],
    total, perPerson: total / people, travelers: people, unknownActivities: t.unknown, imprevistosPct: rate.imprevistosPct,
  };
}
