import test from "node:test";
import assert from "node:assert/strict";
import { cleanPath, consentCookie, consentFromCookie, parseConsent, toErp, touchFrom } from "./core.ts";
import { parseEvent } from "./schema.ts";

test("consentimiento: solo un valor bien formado cuenta", () => {
  assert.deepEqual(parseConsent('{"a":true,"m":false}'), { analytics: true, marketing: false });
  for (const bad of [null, "", "{}", '{"a":"true","m":1}', "no"]) assert.equal(parseConsent(bad), null);
});

test("rutas y UTM sin datos personales", () => {
  assert.equal(cleanPath("/viaje/abc-123?x=1#y"), "/viaje/:id");
  assert.equal(cleanPath("/es-cl/viaje/abc-123"), "/es-cl/viaje/:id");
  assert.equal(cleanPath("/destinos?correo=a@b.co"), "/destinos");
  assert.deepEqual(touchFrom("?utm_source=instagram&utm_campaign=verano&utm_content=a%40b.co"), { utmSource: "instagram", utmCampaign: "verano" });
  assert.equal(touchFrom("?q=1"), undefined);
});

test("cada evento traducido cumple el contrato del servidor", () => {
  const samples: [string, Record<string, string | number>][] = [
    ["planner_cta_click", { placement: "home_hero" }], ["planner_form_submit", { destination_id: "salvador", days: 5 }],
    ["planner_started", {}], ["destination_selected", { destination: "Salvador" }], ["trip_edited", { action: "add" }],
    ["itinerary_edited", { action: "remove", day: 1 }], ["trip_setting_changed", { field: "days", value: 3 }],
    ["trip_shared", { channel: "copy" }], ["share_clicked", { channel: "whatsapp" }], ["trip_generation_failed", { destination: "x" }],
    ["rutapass_offer_viewed", {}],
  ];
  for (const [name, props] of samples) {
    const erp = toErp(name, props)!;
    parseEvent({
      eventId: "11111111-1111-4111-8111-111111111111", name: erp.name, version: 1, occurredAt: new Date().toISOString(),
      channel: "web", consent: { analytics: true, marketing: false }, props: erp.props,
    }, ["browser"]);
  }
  assert.equal(toErp("pdf_export_clicked", {}), null);
});

test("la cookie compartida conserva la elección y rechaza valores ajenos", () => {
  const c = { analytics: true, marketing: false };
  assert.deepEqual(consentFromCookie(`x=1; rb_consent=${consentCookie(c)}; y=2`), c);
  for (const bad of ["", "rb_consent=2.0", "rb_consent=1.01", "xrb_consent=1.1"]) assert.equal(consentFromCookie(bad), null);
});
