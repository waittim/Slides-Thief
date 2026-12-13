import assert from "node:assert/strict";
import test from "node:test";

const {
  PREFERENCES_STORAGE_KEY,
  loadStoredPreferences,
  saveStoredPreferences,
  clearStoredPreferences,
  sanitizeSettings,
  sanitizeStoredPreferences,
  resolveAnalyticsMode,
  ANALYTICS_CONSENT_VERSION,
  ANALYTICS_CONSENT_EXPIRATION_DAYS,
  ANALYTICS_CONSENT_EXPIRATION_MS,
  isAnalyticsConsentExpired,
} = await import(
  new URL("../app/lib/preferenceStorage.ts", import.meta.url).href
);
const { defaultSettings } = await import(
  new URL("../app/lib/types.ts", import.meta.url).href
);

// Helper to mock window.localStorage
function mockLocalStorage(store = {}) {
  const storage = {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
    },
    setItem(key, value) {
      store[key] = String(value);
    },
    removeItem(key) {
      delete store[key];
    },
    clear() {
      for (const k of Object.keys(store)) delete store[k];
    },
  };
  globalThis.window = { localStorage: storage };
  return storage;
}

function restoreWindow() {
  delete globalThis.window;
}

test("analytics distinguishes pending, cookieless, full and previously rejected visitors", () => {
  const now = Date.now();
  const consent = { version: ANALYTICS_CONSENT_VERSION, granted: true, decidedAt: new Date(now).toISOString() };
  for (const stored of [null, {}, { version: 2, telemetry: true }]) {
    assert.equal(resolveAnalyticsMode(stored, null), null);
    assert.equal(resolveAnalyticsMode(stored, false), "full");
    assert.equal(resolveAnalyticsMode(stored, true), "cookieless");
  }
  for (const policy of [null, false, true]) {
    assert.equal(resolveAnalyticsMode({ analyticsConsent: consent }, policy), "full");
    for (const stored of [
      { version: 2, telemetry: false },
      { version: 3, telemetry: false, analyticsConsent: consent },
      { telemetry: true, analyticsConsent: { ...consent, granted: false } },
      sanitizeStoredPreferences({ analyticsConsent: { granted: false, decidedAt: "broken" } }),
    ]) assert.equal(resolveAnalyticsMode(stored, policy), "off");
  }
});

test("only affirmative consent expires after 180 days, refusals stay off", () => {
  const start = Date.parse("2026-09-27T00:00:00Z");
  const consent = { version: 1, granted: true, decidedAt: new Date(start).toISOString() };
  const end = start + ANALYTICS_CONSENT_EXPIRATION_MS;
  assert.equal(ANALYTICS_CONSENT_EXPIRATION_DAYS, 180);
  assert.equal(ANALYTICS_CONSENT_EXPIRATION_MS, 180 * 24 * 60 * 60 * 1000);
  assert.equal(isAnalyticsConsentExpired(undefined, start), true);
  assert.equal(isAnalyticsConsentExpired({ decidedAt: "invalid" }, start), true);
  assert.equal(isAnalyticsConsentExpired(consent, start - 1000), true);
  for (const policy of [null, true, false]) {
    assert.equal(resolveAnalyticsMode({ analyticsConsent: consent }, policy, end), "full");
    assert.equal(resolveAnalyticsMode({ analyticsConsent: consent }, policy, end + 1), "cookieless");
    assert.equal(resolveAnalyticsMode({ analyticsConsent: { ...consent, granted: false } }, policy, end + 1), "off");
  }
});

test("sanitizeSettings handles empty or non-object input by returning defaultSettings", () => {
  assert.deepEqual(sanitizeSettings(null), defaultSettings);
  assert.deepEqual(sanitizeSettings(undefined), defaultSettings);
  assert.deepEqual(sanitizeSettings("invalid"), defaultSettings);
  assert.deepEqual(sanitizeSettings(42), defaultSettings);
});

test("sanitizeSettings clamps out-of-range dimensions and quality", () => {
  const clamped = sanitizeSettings({
    width: 99999,
    height: 100,
    quality: 0.1,
    sourceCustomRatio: 10,
  });

  assert.equal(clamped.width, 6000);
  assert.equal(clamped.height, 600);
  assert.equal(clamped.quality, 0.6);
  assert.equal(clamped.sourceCustomRatio, 5);

  const clampedLow = sanitizeSettings({
    width: 200,
    height: null,
    quality: 1.5,
    sourceCustomRatio: 0.05,
  });

  assert.equal(clampedLow.width, 800);
  assert.equal(clampedLow.height, null);
  assert.equal(clampedLow.quality, 0.98);
  assert.equal(clampedLow.sourceCustomRatio, 0.2);
});

test("sanitizeSettings validates enhancement mode and fillColor", () => {
  const invalid = sanitizeSettings({
    enhancement: "hyper-saturated",
    fillColor: "invalid-color",
  });
  assert.equal(invalid.enhancement, "original");
  assert.equal(invalid.fillColor, "auto");

  const valid = sanitizeSettings({
    enhancement: "clean",
    fillColor: "#ff0080",
  });
  assert.equal(valid.enhancement, "clean");
  assert.equal(valid.fillColor, "#ff0080");
});

test("sanitizeStoredPreferences validates theme and explicitLocale", () => {
  assert.deepEqual(sanitizeStoredPreferences(null), {});
  assert.deepEqual(sanitizeStoredPreferences("not an object"), {});

  const invalid = sanitizeStoredPreferences({
    theme: "neon",
    explicitLocale: "klingon",
    pdfBaseName: "bad\u0000/name?.pdf",
  });
  assert.equal(invalid.theme, undefined);
  assert.equal(invalid.explicitLocale, null);
  assert.equal(invalid.pdfBaseName, "badname");

  const valid = sanitizeStoredPreferences({
    theme: "dark",
    explicitLocale: "zh-CN",
    pdfBaseName: "my_presentation",
  });
  assert.equal(valid.theme, "dark");
  assert.equal(valid.explicitLocale, "zh-CN");
  assert.equal(valid.pdfBaseName, "my_presentation");

  const autoLocale = sanitizeStoredPreferences({
    explicitLocale: null,
  });
  assert.equal(autoLocale.explicitLocale, null);

  const telemetryFalse = sanitizeStoredPreferences({ telemetry: false });
  assert.equal(telemetryFalse.telemetry, false);

  const telemetryTrue = sanitizeStoredPreferences({ telemetry: true });
  assert.equal(telemetryTrue.telemetry, true);

  const telemetryInvalid = sanitizeStoredPreferences({ telemetry: "false" });
  assert.equal(telemetryInvalid.telemetry, undefined);

  const consent = sanitizeStoredPreferences({ version: 3, analyticsConsent: { version: 1, granted: true, decidedAt: "2026-09-27T00:00:00.000Z" } });
  assert.equal(consent.analyticsConsent.granted, true);
  assert.equal(sanitizeStoredPreferences({ analyticsConsent: { version: 1, granted: true } }).analyticsConsent, undefined);
  assert.equal(sanitizeStoredPreferences({ analyticsConsent: { version: 2, granted: true, decidedAt: "2026-09-27T00:00:00.000Z" } }).analyticsConsent, undefined);
});

test("loadStoredPreferences and saveStoredPreferences round-trip with localStorage", () => {
  const store = {};
  mockLocalStorage(store);

  try {
    assert.equal(loadStoredPreferences(), null);

    const prefs = {
      version: 1,
      theme: "dark",
      explicitLocale: "ja",
      pdfBaseName: "conf_slides",
      telemetry: false,
      settings: sanitizeSettings({
        width: 1920,
        quality: 0.88,
        enhancement: "high-contrast",
      }),
    };

    saveStoredPreferences(prefs);
    assert.ok(store[PREFERENCES_STORAGE_KEY]);

    const loaded = loadStoredPreferences();
    assert.equal(loaded.theme, "dark");
    assert.equal(loaded.explicitLocale, "ja");
    assert.equal(loaded.pdfBaseName, "conf_slides");
    assert.equal(loaded.telemetry, false);
    assert.equal(loaded.settings.width, 1920);
    assert.equal(loaded.settings.quality, 0.88);
    assert.equal(loaded.settings.enhancement, "high-contrast");

    clearStoredPreferences();
    assert.equal(store[PREFERENCES_STORAGE_KEY], undefined);
    assert.equal(loadStoredPreferences(), null);
  } finally {
    restoreWindow();
  }
});

test("loadStoredPreferences returns null on corrupt JSON", () => {
  mockLocalStorage({
    [PREFERENCES_STORAGE_KEY]: "{ corrupt JSON !!!",
  });

  try {
    assert.equal(loadStoredPreferences(), null);
  } finally {
    restoreWindow();
  }
});

test("loadStoredPreferences and saveStoredPreferences handle Storage exceptions gracefully", () => {
  // Simulates Safari Private Browsing SecurityError or quota exceeded
  globalThis.window = {
    get localStorage() {
      throw new Error("SecurityError: The operation is insecure.");
    },
  };

  try {
    assert.doesNotThrow(() => {
      const res = loadStoredPreferences();
      assert.equal(res, null);
    });

    assert.doesNotThrow(() => {
      saveStoredPreferences({ theme: "light" });
    });

    assert.doesNotThrow(() => {
      clearStoredPreferences();
    });
  } finally {
    restoreWindow();
  }
});
