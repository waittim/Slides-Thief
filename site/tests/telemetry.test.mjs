import assert from "node:assert/strict";
import test from "node:test";

const {
  GA_MEASUREMENT_ID,
  isTelemetryOptedOut,
  setTelemetryMode,
  trackEvent,
} = await import(new URL("../app/lib/telemetry.ts", import.meta.url).href);

test("GA_MEASUREMENT_ID is defined as expected", () => {
  assert.equal(GA_MEASUREMENT_ID, "G-74RGGMV3PH");
});

test("isTelemetryOptedOut handles missing window gracefully", () => {
  const originalWindow = globalThis.window;
  delete globalThis.window;
  try {
    assert.equal(isTelemetryOptedOut(), true);
  } finally {
    globalThis.window = originalWindow;
  }
});

test("analytics stays inactive until preferences are checked and the enabled tag loads", () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  const mockWindow = {};
  const appended = [];
  globalThis.window = mockWindow;
  globalThis.document = {
    querySelector: () => appended[0] ?? null,
    createElement: () => ({ dataset: {} }),
    head: { append: (script) => appended.push(script) },
  };

  try {
    assert.equal(isTelemetryOptedOut(), true);
    trackEvent("image_import", { count: 1, has_heif: false });
    assert.equal(appended.length, 0);

    setTelemetryMode("full");
    assert.equal(mockWindow[`ga-disable-${GA_MEASUREMENT_ID}`], false);
    assert.equal(isTelemetryOptedOut(), false);
    assert.equal(appended.length, 1);
    assert.match(appended[0].src, /googletagmanager\.com\/gtag\/js/);
    assert.equal(Array.isArray(mockWindow.dataLayer), true);
    assert.equal(Object.prototype.toString.call(mockWindow.dataLayer[0]), "[object Arguments]");

    setTelemetryMode("off");
    assert.equal(isTelemetryOptedOut(), true);
    setTelemetryMode("full");
    assert.equal(appended.length, 1, "re-enabling must not inject the script twice");
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
  }
});

test("full mode configures the tag after the consent default", () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  const events = [];
  const mockWindow = {
    gtag: (command, action, params) => {
      events.push({ command, action, params });
    },
    [`ga-disable-${GA_MEASUREMENT_ID}`]: true,
  };
  globalThis.window = mockWindow;
  globalThis.document = {
    querySelector: () => ({}),
  };

  try {
    setTelemetryMode("full");
    assert.equal(mockWindow[`ga-disable-${GA_MEASUREMENT_ID}`], false);
    assert.deepEqual(events.at(-1), {
      command: "config",
      action: GA_MEASUREMENT_ID,
      params: {
        page_location: "https://slidesthief.com/",
        page_title: "Slides Thief",
        page_referrer: "",
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      },
    });
    assert.deepEqual(events[0], {
      command: "consent",
      action: "default",
      params: {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      },
    });
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
  }
});

test("page views use only allowlisted workspace URLs, never raw paths, queries or referrers", () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  try {
    globalThis.document = { querySelector: () => ({}), referrer: "https://example.org/private" };
    for (const [pathname, path] of [["/ja/", "ja/"], ["/zh-cn/", "zh-cn/"], ["/private.jpg", ""], ["/ko/x", ""]]) {
      const calls = [];
      globalThis.window = {
        location: { pathname, search: "?filename=private.jpg", hash: "#private" },
        gtag: (...args) => calls.push(args),
      };
      setTelemetryMode("full");
      assert.equal(calls.at(-1)[2].page_location, "https://slidesthief.com/" + path);
      assert.equal(calls.at(-1)[2].page_referrer, "");
      assert.doesNotMatch(JSON.stringify(calls), /private/);
    }
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
  }
});

test("opting out clears accessible GA cookies without deleting other cookies", () => {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  const assignments = [];
  globalThis.window = { [`ga-disable-${GA_MEASUREMENT_ID}`]: false };
  globalThis.document = {
    get cookie() { return "_ga=one; _ga_ABCD=two; session=three"; },
    set cookie(value) { assignments.push(value); },
  };
  try {
    setTelemetryMode("off");
    assert.equal(globalThis.window[`ga-disable-${GA_MEASUREMENT_ID}`], true);
    assert.equal(assignments.length, 4);
    assert.ok(assignments.every((value) => value.startsWith("_ga")));
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
  }
});

test("trackEvent blocks event reporting when telemetry is opted out", () => {
  const originalWindow = globalThis.window;
  const events = [];
  const mockWindow = {
    gtag: (command, action, params) => {
      events.push({ command, action, params });
    },
    [`ga-disable-${GA_MEASUREMENT_ID}`]: true,
  };
  globalThis.window = mockWindow;

  try {
    trackEvent("image_import", { count: 5 });
    assert.equal(events.length, 0);
  } finally {
    globalThis.window = originalWindow;
  }
});

test("trackEvent forwards events to gtag when telemetry is enabled", () => {
  const originalWindow = globalThis.window;
  const events = [];
  const mockWindow = {
    [`ga-disable-${GA_MEASUREMENT_ID}`]: false,
    gtag: (command, action, params) => {
      events.push({ command, action, params });
    },
  };
  globalThis.window = mockWindow;

  const oldDoc = globalThis.document;
  globalThis.document = { querySelector: () => ({}) };
  try {
    setTelemetryMode("full");
    events.length = 0;
    trackEvent("image_import", { count: 3, has_heif: false });
    assert.equal(events.length, 1);
    assert.deepEqual(events[0], {
      command: "event",
      action: "image_import",
      params: { count: 3, has_heif: false },
    });
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = oldDoc;
  }
});

test("trackEvent strips filenames, error text, and unknown parameters", () => {
  const originalWindow = globalThis.window;
  const events = [];
  globalThis.window = {
    [`ga-disable-${GA_MEASUREMENT_ID}`]: false,
    gtag: (command, action, params) => events.push({ command, action, params }),
  };
  const oldDoc = globalThis.document;
  globalThis.document = { querySelector: () => ({}) };
  try {
    setTelemetryMode("full");
    events.length = 0;
    trackEvent("corner_adjusted", { slide_id: "private-name.heic" });
    trackEvent("processing_error", {
      error_type: "slide_error",
      error_code: "private-name.heic",
      error_message: "Could not open private-name.heic",
    });
    trackEvent("image_import", { count: 1, has_heif: true, filename: "private-name.heic" });
    trackEvent("pdf_export_success", { page_count: 2, file_size_bytes: 12345, filename: "private-name.heic" });
    trackEvent("download_started", { filename: "private-name.heic", file_size_bytes: 12345 });
    trackEvent("arbitrary_event", { filename: "private-name.heic" });
    assert.deepEqual(events, [
      { command: "event", action: "corner_adjusted", params: undefined },
      { command: "event", action: "processing_error", params: { error_type: "slide_error", error_code: "unknown" } },
      { command: "event", action: "image_import", params: { count: 1, has_heif: true } },
      { command: "event", action: "pdf_export_success", params: { page_count: 2 } },
      { command: "event", action: "download_started", params: undefined },
    ]);
    assert.doesNotMatch(JSON.stringify(events), /private-name/);
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = oldDoc;
  }
});

test("cookieless signals precede consent, custom app events require full mode and config runs only once", () => {
  const oldWindow = globalThis.window;
  const oldDoc = globalThis.document;
  const scripts = [];
  const calls = [];
  globalThis.window = { gtag: (...args) => calls.push(args), location: { pathname: "/ko/" } };
  globalThis.document = {
    querySelector: () => scripts[0] ?? null,
    createElement: () => ({ dataset: {} }),
    head: { append: (script) => scripts.push(script) },
  };
  try {
    setTelemetryMode("cookieless");
    setTelemetryMode("cookieless");
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].referrerPolicy, "no-referrer");
    assert.deepEqual(calls[0], ["consent", "default", {
      analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    }]);
    assert.deepEqual(calls[1], ["set", "ads_data_redaction", true]);
    assert.equal(calls.at(-1)[2].page_location, "https://slidesthief.com/ko/");
    trackEvent("download_started");
    assert.equal(calls.some(([cmd]) => cmd === "event"), false);
    setTelemetryMode("full");
    assert.deepEqual(calls.at(-1), ["consent", "update", { ...calls[0][2], analytics_storage: "granted" }]);
    trackEvent("download_started");
    assert.equal(calls.at(-1)[1], "download_started");
    setTelemetryMode("off");
    trackEvent("download_started");
    assert.equal(isTelemetryOptedOut(), true);
    assert.deepEqual(calls.at(-1), ["consent", "update", calls[0][2]]);
    setTelemetryMode("full");
    assert.equal(scripts.length, 1);
    assert.equal(calls.filter(([cmd]) => cmd === "config").length, 1);
    assert.equal(calls.filter(([cmd]) => cmd === "event").length, 1);
  } finally {
    globalThis.window = oldWindow;
    globalThis.document = oldDoc;
  }
});
