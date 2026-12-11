// Inyecta itinerarios curados (DAYS/TIPS de rutabrasil-backend/scripts/seed-data/*.mjs)
// en el objeto `catalog` de public/planner.html. Idempotente: salta destinos ya presentes.
// El select de destinos del planner se construye desde Object.keys(catalog), así que
// cada entrada nueva queda seleccionable igual que Florianópolis.
//
// Uso:  node scripts/inject-planner-days.mjs

import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const PLANNER = "public/planner.html";
const DATA_DIR = "../rutabrasil-backend/scripts/seed-data";

const html = readFileSync(PLANNER, "utf8");
const START = "const catalog={";
const i = html.indexOf(START);
const j = html.indexOf("const defaults=", i);
if (i < 0 || j < 0) throw new Error("No se encontró el objeto catalog en planner.html");
// El catálogo termina en "};" justo antes de defaults
const endBrace = html.lastIndexOf("};", j);
if (endBrace < i) throw new Error("No se encontró el cierre del catalog");

const segment = html.slice(i, endBrace);

const mods = [];
for (const f of readdirSync(DATA_DIR).filter((x) => x.endsWith(".mjs")).sort()) {
  mods.push(await import(pathToFileURL(join(DATA_DIR, f)).href));
}

let added = 0, skipped = 0, inject = "";
for (const m of mods.sort((a, b) => a.DESTINO.localeCompare(b.DESTINO, "es"))) {
  if (segment.includes(`'${m.DESTINO}':`)) { skipped++; continue; }
  if (!m.DAYS || m.DAYS.length !== 7) throw new Error(`${m.DESTINO}: DAYS inválido`);
  const tips = (m.TIPS && m.TIPS.length)
    ? m.TIPS
    : m.PLACES.map((p) => p.notas).filter(Boolean).slice(0, 2);
  const entry = JSON.stringify({ days: m.DAYS.map((d) => ({ t: d.t, a: d.a })), tips });
  inject += `,\n'${m.DESTINO}':${entry}`;
  added++;
}

if (!added) { console.log(`Sin cambios (${skipped} ya presentes)`); process.exit(0); }

const out = html.slice(0, endBrace) + inject + html.slice(endBrace);
writeFileSync(PLANNER, out);
console.log(`Inyectados ${added} destinos al planner (${skipped} ya existían)`);
