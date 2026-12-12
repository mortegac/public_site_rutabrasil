// Comprobación del motor: npx tsx lib/plannerv4/itinerary.check.ts (datos sintéticos; la UI usa la API).
import assert from "node:assert/strict";
import { budget, generate, moveItem, removeItem, replaceItem, toggleLock, unknownCount } from "./itinerary";
import { inSeason } from "./recommend";
import type { Activity, Plan } from "./types";

const catalog: Activity[] = Array.from({ length: 12 }, (_, i) => ({
  key: `a${i}`, name: `Actividad ${i}`, slot: (["m", "a", "e"] as const)[i % 3]!, tags: i % 2 ? ["cultura"] : ["playas"],
  cost: i === 0 ? null : i * 10, note: "", zone: "",
}));
const keys = (p: Plan) => p.days.flat().filter((i) => !i.free).map((i) => i.key);
const unique = (p: Plan) => assert.equal(new Set(keys(p)).size, keys(p).length, "actividad repetida");
const options = { days: 3, pace: "eq", level: "mid", interests: ["playas"] } as const;
const opts = { ...options, interests: [...options.interests] };

const first = generate(catalog, opts).plan;
unique(first);
assert.equal(first.days.flat().length, 9);

// Catálogo agotado: tiempo libre, sin repetir ni inventar.
const long = generate(catalog, { ...opts, days: 14 }).plan;
unique(long);
assert.equal(keys(long).length, 12);
assert.ok(long.days.flat().some((i) => i.free && i.cost === 0));
assert.equal(replaceItem(long, 0, 0, catalog), null);

// Fijadas, reemplazos y eliminadas sobreviven a la regeneración.
let plan = toggleLock(first, 2, 1);
plan = replaceItem(plan, 1, 0, catalog)!;
const gone = plan.days[0]![0]!.key;
plan = removeItem(plan, 0, 0);
const locked = [plan.days[2]![1]!.key, plan.days[1]![0]!.key];
const again = generate(catalog, { ...opts, pace: "int", interests: ["cultura"] }, plan).plan;
unique(again);
assert.equal(again.days[2]![1]!.key, locked[0]);
assert.equal(again.days[1]![0]!.key, locked[1]);
assert.ok(!keys(again).includes(gone));

// Una actividad nocturna fijada no cae en horario de día al cambiar de ritmo.
const night = toggleLock(first, 0, 2);
const intense = generate(catalog, { ...opts, pace: "int" }, night).plan.days[0]!;
assert.equal(intense.find((i) => i.locked)!.time, "20:00");

// Menos días: se informan las fijadas que no caben.
assert.deepEqual(generate(catalog, { ...opts, days: 2 }, plan).dropped.map((i) => i.key), [locked[0]]);

const moved = moveItem(first, 0, 0, 1);
assert.equal(moved.days[0]![1]!.key, first.days[0]![0]!.key);
assert.equal(moved.days[0]![1]!.locked, true);
assert.equal(moved.days[0]![0]!.time, first.days[0]![0]!.time);
assert.equal(first.days[0]![0]!.locked, false, "mutación");

const rate = { id: "mid" as const, nombre: "x", alojamientoHabNoche: 100, comidaPpDia: 10, transportePpDia: 5, imprevistosPct: 0.1 };
const b = budget(first, 3, rate);
assert.equal(b.lodging, 400);
assert.equal(b.food, 90);
assert.equal(unknownCount(first), 1);

assert.equal(inSeason("Abril-Junio y Agosto-Noviembre", 7), false);
assert.equal(inSeason("Noviembre-Abril", 1), true);
assert.equal(inSeason("Todo el año", 1), null);

console.log("OK: sin repetidos, fijadas conservadas, tiempo libre al agotar el catálogo");
