// Criterios de aceptación 1, 4 y 5 de la especificación: npx tsx lib/plannerv3/itinerary.check.ts
// El catálogo y las tarifas de abajo son los de la especificación (secciones 13 y 8.1); la UI usa la API.
import assert from "node:assert/strict";
import { EMPTY_DRAFT, saveItem } from "./edit";
import { budgetOf, generate } from "./itinerary";
import { DEFAULT_SETTINGS, type CatalogItem, type Interest, type PlannerRate, type Slot } from "./types";

const a = (slot: Slot, name: string, tags: string, cost: number): CatalogItem =>
  ({ key: name, name, slot, tags: tags.split(" ") as Interest[], cost, note: "" });

const ilha = [
  a("m", "Sendero a la cascada Feiticeira", "naturaleza aventura", 0),
  a("m", "Trekking al Pico do Papagaio", "aventura naturaleza", 400),
  a("m", "Lopes Mendes en barco-taxi", "playas naturaleza", 45),
  a("m", "Lagoa Azul en escuna", "playas naturaleza", 180),
  a("a", "Praia Preta y ruinas del Lazareto", "cultura playas", 0),
  a("a", "Bautismo de buceo", "aventura", 680),
  a("a", "Tarde tranquila en Abraãozinho", "playas relax", 0),
  a("a", "Paseo Super Sur en lancha", "aventura playas", 280),
  a("e", "Atardecer en el muelle de Abraão", "relax", 0),
  a("e", "Cena caiçara: peixe com banana", "gastronomia cultura", 0),
  a("e", "Moqueca con vista al muelle", "gastronomia", 0),
];

const rate = (id: PlannerRate["id"], lodging: number, food: number, transport: number): PlannerRate =>
  ({ id, nombre: id, alojamientoHabNoche: lodging, comidaPpDia: food, transportePpDia: transport, imprevistosPct: 0.1 });
const mid = rate("mid", 320, 140, 45);
const eco = rate("eco", 150, 80, 25);

const days = generate(ilha, DEFAULT_SETTINGS);
assert.equal(days.length, 7);
assert.equal(days.flat().length, 21);
const total = Math.round(budgetOf(days, DEFAULT_SETTINGS, mid).total);
assert.equal(total, 8448);

const cheap = { ...DEFAULT_SETTINGS, level: "eco" as const };
assert.equal(Math.round(budgetOf(generate(ilha, cheap), cheap, eco).total), 6094);

const added = saveItem(days, 0, "mine", { ...EMPTY_DRAFT, name: "Surf", time: "08:00", cost: "150" }, true);
assert.equal(added[0]![0]!.id, "mine");
assert.equal(added[0]![0]!.mine, true);
assert.equal(Math.round(budgetOf(added, DEFAULT_SETTINGS, mid).total) - total, 330);

console.log("OK: 21 actividades, R$ 8448, Económico R$ 6094, agregar +R$ 330");
