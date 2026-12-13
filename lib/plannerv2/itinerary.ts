import type { CatalogActivity, CatalogPlace, CatalogPrice } from "../destinationCatalog";

export interface Candidate {
  key: string;
  title: string;
  placeName: string;
  zona: string;
  tipo: string;
  score: number;
  /** Actividad con precios por vigencia, o acceso al lugar (precio por persona). */
  prices: CatalogPrice[];
  accessBRL: number | null | undefined;
  isPlace: boolean;
}

export interface PlanItem extends Candidate {
  /** Costo del grupo en BRL; null = precio no disponible (nunca 0). */
  cost: number | null;
}

export interface PlanDay {
  dia: number;
  date: string;
  tema: string;
  items: PlanItem[];
}

export interface Plan {
  days: PlanDay[];
  unused: Candidate[];
  freeDays: number;
}

export interface PlanOptions {
  days: number;
  travelers: number;
  pace: string;
  interests: string[];
  budget: string;
  startDate: string;
  today: string;
}

export const TIPO_LABEL: Record<string, string> = {
  PLAYA: "Playa", SECTOR: "Sector", MUSEO: "Museo", ATRACCION: "Atracción", PARQUE: "Parque",
  ENTRADA: "Entrada", TOUR: "Tour", AVENTURA: "Aventura", GASTRONOMIA: "Gastronomía", EVENTO: "Evento",
};

const PER_DAY: Record<string, number> = { Relajado: 2, Equilibrado: 3, Intenso: 4 };
export const activitiesPerDay = (pace: string) => PER_DAY[pace] ?? 3;

// Interés → tipos de lugar (1 punto) y de actividad (2 puntos).
const INTEREST_MAP: Record<string, { places: string[]; activities: string[] }> = {
  Playas: { places: ["PLAYA"], activities: [] },
  Naturaleza: { places: ["PARQUE", "PLAYA"], activities: ["TOUR"] },
  Cultura: { places: ["MUSEO", "SECTOR"], activities: ["ENTRADA"] },
  "Gastronomía": { places: [], activities: ["GASTRONOMIA"] },
  Aventura: { places: [], activities: ["AVENTURA", "TOUR"] },
  Relax: { places: ["PLAYA", "PARQUE"], activities: [] },
  Fiesta: { places: [], activities: ["EVENTO"] },
};

function scoreOf(placeTipo: string, activityTipo: string | null, interests: string[]): number {
  return interests.reduce((sum, i) => {
    const m = INTEREST_MAP[i];
    if (!m) return sum;
    return sum + (m.places.includes(placeTipo) ? 1 : 0) + (activityTipo && m.activities.includes(activityTipo) ? 2 : 0);
  }, 0);
}

export function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Precio por persona vigente en la fecha; si hay varios, el de inicio más reciente. */
export function priceOn(prices: CatalogPrice[], date: string): number | null {
  const valid = prices
    .filter((p) => (p.fechaInicio ?? "") <= date && (!p.fechaFin || date <= p.fechaFin))
    .sort((a, b) => (b.fechaInicio ?? "").localeCompare(a.fechaInicio ?? ""));
  const value = valid[0]?.precioBRL;
  return typeof value === "number" && value >= 0 ? value : null;
}

export function costOf(c: Candidate, date: string, travelers: number): number | null {
  const unit = c.isPlace ? (c.accessBRL ?? null) : priceOn(c.prices, date);
  return unit === null ? null : Math.round(unit * travelers * 100) / 100;
}

export function buildCandidates(places: CatalogPlace[], interests: string[]): Candidate[] {
  return places.flatMap((p): Candidate[] => {
    const base = { placeName: p.nombre, zona: p.zona?.trim() || p.nombre, accessBRL: p.costoAccesoBRL };
    if (!p.activities.length) {
      return [{ ...base, key: `p:${p.id}`, title: p.nombre, tipo: p.tipo, isPlace: true, prices: [], score: scoreOf(p.tipo, null, interests) }];
    }
    return p.activities.map((a: CatalogActivity) => ({
      ...base, key: `a:${a.id}`, title: a.nombre, tipo: a.tipo, isPlace: false, prices: a.prices,
      score: scoreOf(p.tipo, a.tipo, interests),
    }));
  });
}

/** Mayor afinidad primero; con presupuesto "Económico", lo gratis o barato desempata. */
function rank(list: Candidate[], o: PlanOptions): Candidate[] {
  const date = o.startDate || o.today;
  const price = (c: Candidate) => costOf(c, date, 1) ?? Number.MAX_SAFE_INTEGER;
  return [...list].sort((a, b) => b.score - a.score || (o.budget === "Económico" ? price(a) - price(b) : 0));
}

const priced = (c: Candidate, date: string, travelers: number): PlanItem => ({ ...c, cost: costOf(c, date, travelers) });

export function themeOf(items: Candidate[]): string {
  return items.length ? [...new Set(items.map((i) => i.zona))].join(" y ") : "Día libre";
}

export function generatePlan(places: CatalogPlace[], o: PlanOptions): Plan {
  const perDay = activitiesPerDay(o.pace);
  let pool = rank(buildCandidates(places, o.interests), o);
  const days: PlanDay[] = [];
  for (let i = 0; i < o.days; i++) {
    const date = o.startDate ? addDays(o.startDate, i) : o.today;
    const seed = pool[0];
    // Primero la misma zona que la mejor opción disponible; se completa con el resto.
    const picked = seed
      ? [...pool.filter((c) => c.zona === seed.zona), ...pool.filter((c) => c.zona !== seed.zona)].slice(0, perDay)
      : [];
    pool = pool.filter((c) => !picked.includes(c));
    days.push({ dia: i + 1, date, tema: themeOf(picked), items: picked.map((c) => priced(c, date, o.travelers)) });
  }
  return { days, unused: pool, freeDays: days.filter((d) => !d.items.length).length };
}

/** Cambia una actividad por otra sin usar (misma zona si hay). No muta el plan. */
export function swapItem(plan: Plan, day: number, index: number, travelers: number): Plan {
  const current = plan.days[day]?.items[index];
  const next = plan.unused.find((c) => c.zona === current?.zona) ?? plan.unused[0];
  if (!current || !next) return plan;
  const days = plan.days.map((d, di) => {
    if (di !== day) return d;
    const items = d.items.map((it, i) => (i === index ? priced(next, d.date, travelers) : it));
    return { ...d, items, tema: themeOf(items) };
  });
  // La actividad retirada vuelve al final de la lista de disponibles.
  return { ...plan, days, unused: [...plan.unused.filter((c) => c !== next), current] };
}

export function moveItem(plan: Plan, day: number, index: number, delta: -1 | 1): Plan {
  const items = plan.days[day]?.items;
  const to = index + delta;
  if (!items || to < 0 || to >= items.length) return plan;
  const moved = items.map((it, i) => (i === index ? items[to]! : i === to ? items[index]! : it));
  return { ...plan, days: plan.days.map((d, i) => (i === day ? { ...d, items: moved, tema: themeOf(moved) } : d)) };
}

/** Arrastrar y soltar dentro del mismo día. No muta el plan. */
export function reorderItem(plan: Plan, day: number, from: number, to: number): Plan {
  const items = plan.days[day]?.items;
  if (!items?.[from] || !items[to] || from === to) return plan;
  const moved = items.filter((_, i) => i !== from);
  moved.splice(to, 0, items[from]);
  return { ...plan, days: plan.days.map((d, i) => (i === day ? { ...d, items: moved, tema: themeOf(moved) } : d)) };
}

export function totals(plan: Plan) {
  const items = plan.days.flatMap((d) => d.items);
  const known = items.filter((i) => i.cost !== null);
  return {
    total: Math.round(known.reduce((s, i) => s + (i.cost ?? 0), 0) * 100) / 100,
    known: known.length,
    unknown: items.length - known.length,
    count: items.length,
  };
}

/** Formato compatible con SharedDay (lib/sharedTrip.ts); cost null = sin precio. */
export function toItineraryJson(plan: Plan): string {
  return JSON.stringify(
    plan.days.map((d) => ({
      dia: d.dia,
      tema: d.tema,
      actividades: d.items.map((i) => ({
        title: i.title,
        time: "",
        cost: i.cost,
        note: [i.isPlace ? "" : i.placeName, TIPO_LABEL[i.tipo] ?? i.tipo, i.cost === null ? "Precio no disponible (no confirmado como gratis)" : ""]
          .filter(Boolean)
          .join(" · "),
      })),
    })),
  );
}
