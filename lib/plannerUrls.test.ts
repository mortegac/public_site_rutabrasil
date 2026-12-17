import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  plannerCreateUrl, plannerHomeUrl, plannerLandingUrl, resolvePlannerOrigin, resolvePlannerPrefill, parsePlannerDays,
} from "./plannerUrls.ts";
import { myTripHref, createHref, infoHref } from "./plannerLinks.ts";

const fx = JSON.parse(readFileSync(new URL("../tests/fixtures/planner-contract.json", import.meta.url), "utf8"));

for (const c of fx.build) {
  test(`construcción ${c.id}`, () => assert.equal(plannerCreateUrl(c.prefill, fx.origin), c.url));
}
for (const c of fx.parse) {
  test(`recepción ${c.id}`, () => {
    const known: string[] | undefined = c.knownDestinations;
    const catalog = known ? { hasDestination: (s: string) => known.includes(s) } : undefined;
    assert.deepEqual(resolvePlannerPrefill(c.search, catalog), c.expected);
  });
}

test("raíz y landing", () => {
  assert.equal(plannerHomeUrl(fx.origin), "https://planner.rutabrasil.co/");
  assert.equal(plannerLandingUrl(), "https://www.rutabrasil.co/planner");
});

test("origen configurable validado", () => {
  assert.equal(resolvePlannerOrigin(undefined), fx.origin);
  assert.equal(resolvePlannerOrigin("https://staging.planner.rutabrasil.co"), "https://staging.planner.rutabrasil.co");
  assert.equal(resolvePlannerOrigin("http://localhost:3005"), "http://localhost:3005");
  for (const bad of ["http://planner.rutabrasil.co", "javascript:alert(1)", "https://u:p@evil.com", "https://evil.com/x", "https://evil.com/?a=1", "no-url"]) {
    assert.equal(resolvePlannerOrigin(bad), fx.origin, bad);
  }
});

test("días: solo enteros decimales en rango", () => {
  assert.equal(parsePlannerDays("7"), 7);
  for (const bad of ["07", "0", "-1", "1e1", "7.0", " 7", "0x7", "16", "", "٣"]) assert.equal(parsePlannerDays(bad), undefined, bad);
  assert.equal(parsePlannerDays(NaN), undefined);
  assert.equal(parsePlannerDays(Infinity), undefined);
});

test("destinos de los CTAs", () => {
  assert.equal(infoHref(), "/planner");
  assert.match(myTripHref(), /^https:\/\/.+\/$/);
  assert.match(createHref({ destino: "maragogi" }), /\/crear\?destino=maragogi$/);
  assert.match(createHref(), /\/crear$/);
});

import { plannerInstallUrl } from "./plannerUrls.ts";
import { buildPlannerEvent } from "./plannerAnalytics.ts";

test("eventos: listas cerradas y sin PII", () => {
  assert.deepEqual(buildPlannerEvent({ name: "planner_cta_click", placement: "home_hero", intent: "create" }), {
    event: "planner_cta_click", placement: "home_hero", intent: "create",
  });
  assert.equal(buildPlannerEvent({ name: "planner_cta_click", placement: "x@y.com" as never, intent: "create" }), null);
  assert.deepEqual(
    buildPlannerEvent({ name: "planner_cta_click", placement: "blog", intent: "discover", destination_id: "Ma ragogi?x=1" }),
    { event: "planner_cta_click", placement: "blog", intent: "discover" },
  );
  assert.equal(buildPlannerEvent({ name: "planner_form_submit", placement: "home_quick_form", origin_country: "cl", destination_id: "maragogi", days: 7.5 }), null);
  assert.deepEqual(buildPlannerEvent({ name: "planner_cta_click", placement: "planner_landing", intent: "install" }), {
    event: "planner_cta_click", placement: "planner_landing", intent: "install",
  });
});

test("URL de instalación de la PWA", () => {
  assert.equal(plannerInstallUrl("https://planner.rutabrasil.co"), "https://planner.rutabrasil.co/?instalar=1");
});
