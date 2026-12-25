import test from "node:test";
import assert from "node:assert/strict";
import { homeFor, localeByPath, localeRedirects, localHref, LOCALES, pageLanguages, stripLocale } from "./locales.ts";
import { isPlannerOrigin } from "./plannerUrls.ts";

test("cada país tiene su portada y el resto usa la general", () => {
  assert.deepEqual(LOCALES.map((l) => homeFor(l.country)), ["/es-cl", "/es-ar", "/es-co", "/es-us", "/es-mx"]);
  assert.equal(homeFor("PE"), "/");
  assert.equal(localeByPath("/es-ar")?.country, "AR");
  assert.equal(localeByPath("/blog/es-ar"), undefined);
  for (const l of LOCALES) assert.ok(isPlannerOrigin(l.country.toLowerCase()), `el planificador no conoce ${l.country}`);
});

test("la elección guardada manda sobre la IP, para la portada y el resto de las páginas", () => {
  const rules = localeRedirects();
  assert.equal(rules.length, 20);
  assert.ok(rules.every((r) => !r.permanent));
  assert.ok([...rules.slice(5, 10), ...rules.slice(15)].every((r) => r.missing.some((m) => m.key === "rb_locale")));
});

test("los enlaces internos conservan el locale", () => {
  assert.equal(stripLocale("/es-cl/blog"), "/blog");
  assert.equal(stripLocale("/es"), "/");
  assert.equal(stripLocale("/es-cl//evil.com"), "/evil.com");
  assert.equal(stripLocale("//evil.com"), "/evil.com");
  assert.equal(stripLocale("/\\evil.com"), "/evil.com");
  assert.equal(stripLocale("/estados"), "/estados");
  assert.equal(localHref("/blog", "/es-cl"), "/es-cl/blog");
  assert.equal(localHref("/", "/es-cl/blog"), "/es-cl");
  assert.equal(localHref("/#inicio", "/es-cl/blog"), "/es-cl#inicio");
  for (const same of ["/es-ar/blog", "/planner.html#trip=1", "https://planner.rutabrasil.co", "#top"]) assert.equal(localHref(same, "/es-cl"), same);
  assert.equal(localHref("/blog", "/blog"), "/blog");
  assert.equal(pageLanguages("/blog")["es-MX"], "/es-mx/blog");
  assert.equal(pageLanguages("/")["es-AR"], "/es-ar");
});
