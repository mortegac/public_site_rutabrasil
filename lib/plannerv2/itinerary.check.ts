// npx tsx lib/plannerv2/itinerary.check.ts
import { strict as assert } from "node:assert";
import type { CatalogPlace } from "../destinationCatalog";
import { generatePlan, moveItem, priceOn, reorderItem, swapItem, toItineraryJson, totals, type PlanOptions } from "./itinerary";
import { parseDraft } from "./storage";

const prices = [
  { precioBRL: 50, fechaInicio: "2026-12-01", fechaFin: "2027-02-28" },
  { precioBRL: 30, fechaInicio: "2026-03-01", fechaFin: "2026-11-30" },
];
const act = (id: string, tipo: string, p = prices) => ({ id, nombre: id, tipo, prices: p });
const places: CatalogPlace[] = [
  { id: "1", nombre: "Norte A", tipo: "PLAYA", zona: "Norte", costoAccesoBRL: 0, activities: [] },
  { id: "2", nombre: "Centro", tipo: "MUSEO", zona: "Centro", activities: [act("museo", "ENTRADA", [])] },
  { id: "3", nombre: "Norte B", tipo: "ATRACCION", zona: "Norte", activities: [act("buceo", "AVENTURA"), act("barco", "TOUR")] },
  { id: "4", nombre: "Sin dato", tipo: "PARQUE", zona: "Sur", costoAccesoBRL: null, activities: [] },
];
const base: PlanOptions = { days: 4, travelers: 2, pace: "Relajado", interests: ["Aventura"], budget: "No sé", startDate: "", today: "2026-12-12" };

assert.equal(priceOn(prices, "2026-12-12"), 50);
assert.equal(priceOn(prices, "2026-07-01"), 30);
assert.equal(priceOn(prices, "2030-01-01"), null, "precio vencido = desconocido");

const plan = generatePlan(places, base);
const keys = plan.days.flatMap((d) => d.items.map((i) => i.key));
assert.equal(new Set(keys).size, keys.length, "sin repetidos");
assert.equal(keys.length, 5);
assert.ok(plan.days.every((d) => d.items.length <= 2));
assert.equal(plan.freeDays, 1);
assert.equal(plan.days[3]!.tema, "Día libre");
assert.deepEqual(plan.days[0]!.items.map((i) => i.zona), ["Norte", "Norte"], "agrupa por zona y prioriza intereses");
assert.equal(plan.days[0]!.items[0]!.cost, 100, "precio x viajeros");

const t = totals(plan);
assert.equal(t.unknown, 2, "museo sin precios y parque sin dato");
assert.equal(t.total, 200);
assert.equal(plan.days.flatMap((d) => d.items).find((i) => i.key === "p:1")!.cost, 0, "0 = gratis");
assert.ok(toItineraryJson(plan).includes('"cost":null'));
assert.equal(generatePlan(places, { ...base, startDate: "2026-07-01" }).days[0]!.items[0]!.cost, 60);
assert.equal(generatePlan(places, { ...base, pace: "Intenso" }).days[0]!.items.length, 4);
assert.equal(generatePlan(places, { ...base, pace: "Equilibrado" }).days[0]!.items.length, 3);

const short = generatePlan(places, { ...base, days: 1 });
const swapped = swapItem(short, 0, 0, 2);
assert.notEqual(swapped.days[0]!.items[0]!.key, short.days[0]!.items[0]!.key);
assert.equal(swapped.unused.length, short.unused.length);
assert.equal(short.days[0]!.items[0]!.key, keys[0], "no muta el original");
assert.equal(moveItem(short, 0, 0, 1).days[0]!.items[1]!.key, keys[0]);
assert.equal(moveItem(short, 0, 0, -1), short);
assert.deepEqual(reorderItem(short, 0, 0, 1).days[0]!.items, moveItem(short, 0, 0, 1).days[0]!.items);
assert.equal(reorderItem(short, 0, 0, 0), short);

assert.equal(parseDraft("{corrupto", 0).step, 0);
const saved = JSON.stringify({ v: 1, savedAt: 1000, step: 7, prefs: { origin: "Chile", email: "a@b.cl" } });
assert.equal(parseDraft(saved, 2000).step, 5);
assert.ok(!("email" in parseDraft(saved, 2000).prefs));
assert.equal(parseDraft(saved, 1000 + 31 * 86_400_000).prefs.origin, "", "expira");

console.log("itinerary OK");
