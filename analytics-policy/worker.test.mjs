import assert from "node:assert/strict";
import test from "node:test";
import worker, { defaultAnalyticsAllowed } from "./worker.mjs";

test("the EEA, UK and Switzerland require consent for analytics cookies", () => {
  const eea = "AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IS IT LI LT LU LV MT NL NO PL PT RO SE SI SK";
  const territories = "AX GF GP MF MQ RE YT";
  for (const country of [...eea.split(" "), ...territories.split(" "), "GB", "CH"]) {
    assert.equal(defaultAnalyticsAllowed(country), false, country);
  }
});

test("other identified regions default to full analytics", () => {
  for (const country of ["SG", "HK", "CN", "KR", "JP", "TW", "TR", "US", "AU", "NZ", "BR", "CA", "ZA", "IN", "XK"]) {
    assert.equal(defaultAnalyticsAllowed(country), true, country);
  }
});

test("missing, special and unrecognized codes stay cookieless", () => {
  for (const country of [undefined, null, "", "XX", "T1", "ZZ", "AA", "EU", "UK", "sg", "SG ", "USA", 42, ["SG"]]) {
    assert.equal(defaultAnalyticsAllowed(country), false, String(country));
  }
});

async function policy(country, origin = "https://slidesthief.com") {
  const request = new Request("https://analytics-policy.slidesthief.com/v1", {
    headers: { Origin: origin },
  });
  Object.defineProperty(request, "cf", { value: { country } });
  return worker.fetch(request);
}

test("response is a non-cacheable decision without location details", async () => {
  const allowed = await policy("SG");
  assert.deepEqual(await allowed.json(), { version: 1, defaultAllowed: true });
  assert.equal(allowed.headers.get("Cache-Control"), "no-store, max-age=0");
  assert.equal(allowed.headers.get("Access-Control-Allow-Origin"), "https://slidesthief.com");
  const blocked = await policy("FR");
  assert.deepEqual(await blocked.json(), { version: 1, defaultAllowed: false });
  const sites = await policy("HK", "https://slides-thief.waittim.chatgpt.site");
  assert.deepEqual(await sites.json(), { version: 1, defaultAllowed: true });
  assert.equal(sites.headers.get("Access-Control-Allow-Origin"), "https://slides-thief.waittim.chatgpt.site");
});

test("unknown location, unapproved origin, and other paths never allow default analytics", async () => {
  assert.deepEqual(await (await policy(undefined)).json(), { version: 1, defaultAllowed: false });
  assert.equal((await policy("US", "https://evil.example")).status, 403);
  assert.equal((await worker.fetch(new Request("https://analytics-policy.slidesthief.com/other"))).status, 404);
});
