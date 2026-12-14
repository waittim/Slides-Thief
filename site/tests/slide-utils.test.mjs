import test from "node:test";
import assert from "node:assert/strict";

const { isIOSUserAgent, triggerDownload, confidenceSummary, formatBytes, formatDecimal } = await import(
  new URL("../app/lib/slide-utils.ts", import.meta.url).href
);

test("isIOSUserAgent accurately identifies iPhone, iPad, and iPod", () => {
  const iPhoneUA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1";
  const iPadUA =
    "Mozilla/5.0 (iPad; CPU OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1";
  const iPodUA =
    "Mozilla/5.0 (iPod touch; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15";

  assert.equal(isIOSUserAgent(iPhoneUA, "iPhone", 5), true);
  assert.equal(isIOSUserAgent(iPadUA, "iPad", 5), true);
  assert.equal(isIOSUserAgent(iPodUA, "iPod", 5), true);
});

test("isIOSUserAgent identifies iPadOS desktop-class Safari (MacIntel with touch points)", () => {
  const iPadOSDesktopUA =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";

  // iPadOS reports MacIntel platform but has maxTouchPoints > 1
  assert.equal(isIOSUserAgent(iPadOSDesktopUA, "MacIntel", 5), true);
  assert.equal(isIOSUserAgent(iPadOSDesktopUA, "MacIntel", 2), true);
});

test("isIOSUserAgent returns false for macOS desktop (MacIntel with 0 or 1 touch points)", () => {
  const macDesktopUA =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15";

  assert.equal(isIOSUserAgent(macDesktopUA, "MacIntel", 0), false);
  assert.equal(isIOSUserAgent(macDesktopUA, "MacIntel", 1), false);
});

test("isIOSUserAgent returns false for Android, Windows, and Linux", () => {
  const androidUA =
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36";
  const windowsUA =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
  const linuxUA =
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

  assert.equal(isIOSUserAgent(androidUA, "Linux armv8l", 5), false);
  assert.equal(isIOSUserAgent(windowsUA, "Win32", 0), false);
  assert.equal(isIOSUserAgent(linuxUA, "Linux x86_64", 0), false);
});

test("triggerDownload handles iOS and non-iOS branches", () => {
  let openedUrl = null;
  let openedTarget = null;
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;

  let createdElement = null;
  let appendedChild = null;
  let removed = false;
  let clicked = false;

  try {
    globalThis.window = {
      open: (url, target) => {
        openedUrl = url;
        openedTarget = target;
        return {};
      },
    };

    globalThis.document = {
      body: {
        appendChild: (el) => {
          appendedChild = el;
        },
      },
      createElement: (tag) => {
        createdElement = {
          tagName: tag,
          href: "",
          download: "",
          rel: "",
          click: () => {
            clicked = true;
          },
          remove: () => {
            removed = true;
          },
        };
        return createdElement;
      },
    };

    // On iOS: calls window.open with _blank
    triggerDownload("blob:http://localhost/test.pdf", "test.pdf", true);
    assert.equal(openedUrl, "blob:http://localhost/test.pdf");
    assert.equal(openedTarget, "_blank");

    // On non-iOS: clicks the download link before removing it
    triggerDownload("blob:http://localhost/test.pdf", "test.pdf", false);
    assert.ok(createdElement);
    assert.equal(createdElement.download, "test.pdf");
    assert.equal(createdElement.href, "blob:http://localhost/test.pdf");
    assert.equal(createdElement.rel, "noopener noreferrer");
    assert.equal(appendedChild, createdElement);
    assert.equal(clicked, true);
    assert.equal(removed, true);
  } finally {
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
  }
});

test("sizes, ratios and confidence scores follow the selected language", () => {
  for (const locale of ["fr", "es", "de", "pt-BR"]) {
    assert.equal(formatDecimal(16 / 9, 3, locale), "1,778");
    assert.equal(formatBytes(1536, locale), locale === "fr" ? "1,5 ko" : "1,5 KB");
  }
  for (const locale of ["en", "ja", "ko", "zh-CN", "zh-TW"]) {
    assert.equal(formatDecimal(16 / 9, 3, locale), "1.778");
    assert.equal(formatBytes(1536, locale), "1.5 KB");
  }
  assert.equal(formatBytes(1048576, "fr"), "1,0 Mo");
  assert.equal(confidenceSummary(
    { status: "ready", confidence: 0.9 },
    { locale: "de", confidence: "Zuverlässigkeit" },
    { confidenceGood: "Gut" },
  ).label, "0,90 (Gut)");
});

test("confidenceSummary formats score and status label correctly", () => {
  const text = { confidence: "置信度" };
  const reviewText = { reviewSuggested: "建议复查", confidenceGood: "良好" };

  assert.deepEqual(
    confidenceSummary({ status: "pending" }, text, reviewText),
    { label: "-", tooltip: undefined },
  );

  assert.deepEqual(
    confidenceSummary({ status: "ready", confidence: 0.95, needsReview: false }, text, reviewText),
    { label: "0.95 (良好)", tooltip: "置信度: 0.95" },
  );

  assert.deepEqual(
    confidenceSummary({ status: "ready", confidence: 0.65, needsReview: true }, text, reviewText),
    { label: "0.65 (建议复查)", tooltip: "置信度: 0.65" },
  );
});
