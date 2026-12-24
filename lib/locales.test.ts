import test from "node:test";
import assert from "node:assert/strict";
import { homeFor, localeByPath, localeRedirects, LOCALES } from "./locales.ts";
import { isPlannerOrigin } from "./plannerUrls.ts";

test("cada país tiene su portada y el resto usa la general", () => {
  assert.deepEqual(LOCALES.map((l) => homeFor(l.country)), ["/es-cl", "/es-ar", "/es-co", "/es-us", "/es-mx"]);
  assert.equal(homeFor("PE"), "/");
  assert.equal(localeByPath("/es-ar")?.country, "AR");
  assert.equal(localeByPath("/blog/es-ar"), undefined);
  for (const l of LOCALES) assert.ok(isPlannerOrigin(l.country.toLowerCase()), `el planificador no conoce ${l.country}`);
});

test("la elección guardada manda sobre la IP y todo es temporal desde /", () => {
  const rules = localeRedirects();
  assert.equal(rules.length, 10);
  assert.ok(rules.every((r) => r.source === "/" && !r.permanent));
  assert.ok(rules.slice(5).every((r) => r.missing.some((m) => m.key === "rb_locale")));
});
