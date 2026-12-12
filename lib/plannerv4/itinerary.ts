// Funciones puras: generar, regenerar respetando bloqueos, editar y presupuestar.
import { PACES, type Interest, type LevelId, type PaceId, type PlannerRate, type Slot } from "../plannerv3/types";
import type { Activity, Item, Plan } from "./types";

export interface GenerateOptions {
  days: number;
  pace: PaceId;
  level: LevelId;
  interests: Interest[];
}

/** Mañana y tarde son intercambiables; la noche (comidas y eventos) no. */
const fits = (a: Slot, b: Slot) => (a === "e") === (b === "e");

function scoreOf(a: Activity, slot: Slot, index: number, o: GenerateOptions): number {
  let score = a.tags.filter((t) => o.interests.includes(t)).length * 3 + (a.slot === slot ? 1 : 0) - index * 0.01;
  if (o.level === "eco" && (a.cost ?? 0) > 200) score -= 4;
  if (o.level === "mid" && (a.cost ?? 0) > 500) score -= 3;
  return score;
}

const toItem = (a: Activity, slot: Slot, time: string, locked = false): Item => ({
  key: a.key, name: a.name, note: a.note, zone: a.zone, cost: a.cost, time, slot, locked, free: false,
});

const freeItem = (day: number, k: number, slot: Slot, time: string): Item => ({
  key: `free-${day}-${k}`, name: "Tiempo libre", note: "", zone: "", cost: 0, time, slot, locked: false, free: true,
});

/** `previous` debe ser del mismo destino. `dropped` = fijadas que ya no caben por haber menos días. */
export function generate(catalog: Activity[], o: GenerateOptions, previous?: Plan): { plan: Plan; dropped: Item[] } {
  const pace = PACES[o.pace];
  const removed = previous?.removed ?? [];
  const oldDays = previous?.days ?? [];
  const dropped = oldDays.slice(o.days).flat().filter((i) => i.locked);
  const used = new Set([...removed, ...oldDays.slice(0, o.days).flat().filter((i) => i.locked).map((i) => i.key)]);

  const days = Array.from({ length: o.days }, (_, day): Item[] => {
    const locked = (oldDays[day] ?? []).map((item, index) => ({ item, index })).filter((l) => l.item.locked);
    const size = Math.max(pace.slots.length, locked.length);
    const slots: (Item | null)[] = Array.from({ length: size }, () => null);
    for (const { item, index } of locked) {
      // Primero un horario compatible (una cena sigue de noche); la posición solo desempata.
      const open = slots.map((s, i) => (s ? -1 : i)).filter((i) => i >= 0);
      const same = open.filter((i) => fits(item.slot, pace.slots[i] ?? item.slot));
      const at = (same.length ? same : open).sort((a, b) => Math.abs(a - index) - Math.abs(b - index))[0]!;
      const fresh = catalog.find((a) => a.key === item.key);
      slots[at] = fresh ? { ...toItem(fresh, item.slot, item.time, true) } : item;
    }
    return slots.map((kept, k) => {
      const slot = pace.slots[k] ?? kept?.slot ?? "a";
      const time = pace.times[k] ?? kept?.time ?? "";
      if (kept) return { ...kept, time };
      const best = catalog
        .map((a, index) => ({ a, score: scoreOf(a, slot, index, o) }))
        .filter((c) => !used.has(c.a.key) && fits(c.a.slot, slot))
        .sort((x, y) => y.score - x.score)[0];
      if (!best) return freeItem(day, k, slot, time);
      used.add(best.a.key);
      return toItem(best.a, slot, time);
    });
  });
  return { plan: { days, removed }, dropped };
}

const withDay = (plan: Plan, day: number, items: Item[]): Plan => ({
  ...plan, days: plan.days.map((d, i) => (i === day ? items : d)),
});

/** Siguiente alternativa sin usar (recorre el catálogo en orden); null si no queda ninguna. */
export function replaceItem(plan: Plan, day: number, index: number, catalog: Activity[]): Plan | null {
  const current = plan.days[day]?.[index];
  if (!current) return null;
  const used = new Set(plan.days.flat().map((i) => i.key));
  const from = catalog.findIndex((a) => a.key === current.key) + 1;
  const ordered = [...catalog.slice(from), ...catalog.slice(0, from)];
  const next = ordered.find((a) => !used.has(a.key) && fits(a.slot, current.slot));
  if (!next) return null;
  const items = plan.days[day]!.map((it, i) => (i === index ? toItem(next, current.slot, current.time, true) : it));
  return { ...withDay(plan, day, items), removed: plan.removed.filter((k) => k !== next.key) };
}

export function removeItem(plan: Plan, day: number, index: number): Plan {
  const item = plan.days[day]?.[index];
  if (!item || item.free) return plan;
  return { ...withDay(plan, day, plan.days[day]!.filter((_, i) => i !== index)), removed: [...plan.removed, item.key] };
}

/** Intercambia con la vecina (las horas quedan en su posición) y fija la movida. */
export function moveItem(plan: Plan, day: number, index: number, delta: -1 | 1): Plan {
  const items = plan.days[day] ?? [];
  const a = items[index];
  const b = items[index + delta];
  if (!a || !b) return plan;
  return withDay(plan, day, items.map((it, i) =>
    i === index ? { ...b, time: a.time, slot: a.slot }
      : i === index + delta ? { ...a, time: b.time, slot: b.slot, locked: true } : it));
}

export const toggleLock = (plan: Plan, day: number, index: number): Plan =>
  withDay(plan, day, (plan.days[day] ?? []).map((it, i) => (i === index ? { ...it, locked: !it.locked } : it)));

const cents = (n: number) => Math.round(n * 100) / 100;

export const unknownCount = (plan: Plan) => plan.days.flat().filter((i) => !i.free && i.cost === null).length;

/** Sin tarifas infantiles en el catálogo: cada niño se calcula como un adulto. */
export function budget(plan: Plan, people: number, rate: PlannerRate) {
  const nDays = plan.days.length;
  const rooms = Math.ceil(people / 2);
  const nights = Math.max(1, nDays - 1);
  const lodging = rate.alojamientoHabNoche * rooms * nights;
  const food = rate.comidaPpDia * people * nDays;
  const transport = rate.transportePpDia * people * nDays;
  const activities = cents(plan.days.flat().reduce((sum, i) => sum + (i.cost ?? 0), 0) * people);
  const subtotal = lodging + food + transport + activities;
  const extra = cents(subtotal * rate.imprevistosPct);
  return { lodging, food, transport, activities, extra, total: cents(subtotal + extra), rooms, nights };
}
