import type { CatalogPlace } from "../destinationCatalog";
import { priceOn } from "../plannerv2/itinerary";
import { PACES, type CatalogItem, type Days, type Interest, type Item, type PlannerRate, type Settings, type Slot } from "./types";

// Interés → tipos de lugar y de actividad (mismo criterio que lib/plannerv2/itinerary.ts).
const TAGS: Record<Interest, { places: string[]; activities: string[] }> = {
  playas: { places: ["PLAYA"], activities: [] },
  naturaleza: { places: ["PARQUE", "PLAYA"], activities: ["TOUR"] },
  cultura: { places: ["MUSEO", "SECTOR"], activities: ["ENTRADA"] },
  gastronomia: { places: [], activities: ["GASTRONOMIA"] },
  aventura: { places: [], activities: ["AVENTURA", "TOUR"] },
  relax: { places: ["PLAYA", "PARQUE"], activities: [] },
};

const tagsOf = (placeTipo: string, activityTipo: string): Interest[] =>
  (Object.keys(TAGS) as Interest[]).filter((k) => TAGS[k].places.includes(placeTipo) || TAGS[k].activities.includes(activityTipo));

const isEvening = (tipo: string) => tipo === "GASTRONOMIA" || tipo === "EVENTO";

/** Catálogo del destino: cada actividad, o el lugar mismo si no tiene actividades. */
export function toCatalog(places: CatalogPlace[], today: string): CatalogItem[] {
  let daytime = 0;
  const slotOf = (tipo: string): Slot => (isEvening(tipo) ? "e" : daytime++ % 2 === 0 ? "m" : "a");
  return places.flatMap((p): CatalogItem[] => {
    if (!p.activities.length) {
      const cost = p.costoAccesoBRL;
      return [{
        key: `p:${p.id}`, name: p.nombre, slot: slotOf(p.tipo), tags: tagsOf(p.tipo, ""),
        cost: typeof cost === "number" && cost >= 0 ? cost : null, note: p.zona?.trim() ?? "",
      }];
    }
    return p.activities.map((a) => ({
      key: `a:${a.id}`, name: a.nombre, slot: slotOf(a.tipo), tags: tagsOf(p.tipo, a.tipo),
      cost: priceOn(a.prices, today), note: [p.nombre, a.duracion].filter(Boolean).join(" · "),
    }));
  });
}

const FILL: Record<Slot, { name: string; note: string }> = {
  m: { name: "Mañana libre", note: "Tiempo sin agenda para descansar o repetir lo que más te gustó." },
  a: { name: "Tarde libre", note: "Pasea sin horario o vuelve a tu playa favorita." },
  e: { name: "Cena libre", note: "Elige un restaurante del barrio. La comida se cuenta en Alimentación." },
};

function scoreOf(item: CatalogItem, index: number, s: Settings): number {
  let score = item.tags.filter((t) => s.interests.includes(t)).length * 3 - index * 0.01;
  if (s.level === "eco" && (item.cost ?? 0) > 200) score -= 4;
  if (s.level === "mid" && (item.cost ?? 0) > 500) score -= 3;
  return score;
}

export function generate(catalog: CatalogItem[], s: Settings): Days {
  const used = new Set<number>();
  const pace = PACES[s.pace];
  return Array.from({ length: s.days }, (_, day) =>
    pace.slots.map((slot, k): Item => {
      const best = catalog
        .map((item, index) => ({ item, index, score: scoreOf(item, index, s) }))
        .filter((c) => c.item.slot === slot && !used.has(c.index))
        .sort((a, b) => b.score - a.score)[0];
      const base = { id: `d${day}-${k}`, time: pace.times[k]! };
      if (!best) return { ...base, ...FILL[slot], cost: 0, fill: true };
      used.add(best.index);
      return { ...base, name: best.item.name, note: best.item.note, cost: best.item.cost };
    }),
  );
}

export const paxOf = (s: Settings) => s.adults + s.kids * 0.5;
export const peopleOf = (s: Settings) => s.adults + s.kids;
const cents = (n: number) => Math.round(n * 100) / 100;
export const groupCost = (cost: number | null, s: Settings) => (cost === null ? null : cents(cost * paxOf(s)));
export const dayCost = (items: Item[], s: Settings) => cents(items.reduce((sum, i) => sum + (i.cost ?? 0), 0) * paxOf(s));
export const unknownCount = (days: Days) => days.flat().filter((i) => i.cost === null).length;

export const perPersonDay = (r: PlannerRate) => r.alojamientoHabNoche / 2 + r.comidaPpDia + r.transportePpDia;

export function budgetOf(days: Days, s: Settings, rate: PlannerRate) {
  const pax = paxOf(s);
  const lodging = rate.alojamientoHabNoche * Math.ceil(peopleOf(s) / 2) * Math.max(1, s.days - 1);
  const food = rate.comidaPpDia * pax * s.days;
  const transport = rate.transportePpDia * pax * s.days;
  const activities = days.reduce((sum, d) => sum + dayCost(d, s), 0);
  const subtotal = lodging + food + transport + activities;
  const extra = subtotal * rate.imprevistosPct;
  const total = subtotal + extra;
  return { lodging, food, transport, activities, extra, total, perPerson: total / peopleOf(s) };
}

export const money = (n: number) => `R$ ${Math.round(n).toLocaleString("de-DE")}`;
