import { expect, test } from "./fixtures";

test("direct language URLs take priority, and switching keeps the imported deck", async ({ page }) => {
  const failures: string[] = [];
  page.on("pageerror", (error) => failures.push(error.message));
  await page.goto("/zh-cn/");
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator(".emptyTitle")).toContainText("PPT");
  await page.getByRole("button", { name: "尝试示例图片" }).click();
  const sample = page.locator('button.slideSelectButton[title="sample-presentation-slide.jpg"]');
  await expect(sample).toBeVisible({ timeout: 15000 });
  await page.locator("label.languageSetting select:visible").first().selectOption("ja");
  await expect(page).toHaveURL(/\/ja\/$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://slidesthief.com/ja/");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /四隅/);
  await expect(sample).toBeVisible();
  page.on("dialog", (dialog) => void dialog.accept());
  await page.goto("/de/");
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.locator(".emptyTitle")).toContainText("Folienfotos");
  expect(failures).toEqual([]);
});

test("long translations fit the editor toolbar and settings on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  for (const path of ["/fr/", "/pt-br/"]) {
    await page.goto(path);
    await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
    await expect(page.locator(".reviewBar")).toBeInViewport({ ratio: 1 });
    await page.locator(".settingsMenuToggle").click();
    const menu = page.locator(".settingsMenuBody");
    await expect(menu.locator(".settingsMenuLanguage select")).toBeVisible();
    expect(await menu.evaluate((el) => el.scrollWidth - el.clientWidth), path).toBeLessThanOrEqual(1);
  }
});

test("mobile home links directly to localized guides with the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/v1", (route) => route.abort());
  await page.goto("/zh-cn/");
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
  await expect(page.locator(".analyticsConsentBanner")).toBeVisible();
  await page.locator(".settingsMenuToggle").click();
  await page.locator(".settingsMenuLanguage select").click({ trial: true });
  await page.locator(".settingsMenuToggle").click();
  await expect(page.locator(".emptyUploadBtn")).toHaveAccessibleDescription("支持 JPG、PNG、WebP、HEIC/HEIF");
  await expect(page.locator(".canvasEmptyState a")).toHaveText(["使用教程", "常见问题", "文档"]);
  await page.getByRole("link", { name: "使用教程" }).press("Enter");
  await expect(page.getByRole("heading", { name: "怎样拍更容易校正" })).toBeVisible();
  await expect(page).toHaveURL(/\/zh-cn\/guides\/$/);
  await page.getByRole("link", { name: /HEIC/ }).click();
  await expect(page.locator("h1")).toContainText("iPhone");
  await expect(page.getByRole("link", { name: "打开示例 PDF" })).toHaveAttribute("href", "/examples/moon.pdf");
  await page.getByRole("combobox", { name: "语言" }).selectOption("en");
  await expect(page).toHaveURL(/\/heic-to-pdf\/$/);
  await expect(page.locator("h1")).toContainText("Convert iPhone");
  await expect(page.getByRole("link", { name: "Open sample PDF" })).toHaveAttribute("href", "/examples/moon.pdf");
  await page.getByRole("link", { name: "Open editor" }).click();
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
});

test("prerendered navigation works before editor controls become interactive", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto("/");
    await expect(page.locator(".prefsBar .themeSetting select")).toBeDisabled();
    await expect(page.locator("#pdf-base-name-input")).toBeDisabled();
    await expect(page.locator(".emptyUploadBtn")).toBeDisabled();
    await expect(page.getByRole("link", { name: "Site privacy notice" })).toHaveAttribute("href", "/privacy.html");
    await page.getByRole("link", { name: "简体中文" }).click();
    await expect(page).toHaveURL(/\/zh-cn\/$/);
    await page.getByRole("link", { name: "使用教程" }).click();
    await expect(page.locator("h1")).toContainText("PDF");
  } finally {
    await page.close();
  }
});

test("guide comparisons keep their proportions without scripts on narrow screens", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL, viewport: { width: 320, height: 640 } });
  try {
    for (const path of ["/de/batch-slide-correction/", "/ja/document-scanner/", "/zh-cn/slide-photos-to-pdf/", "/zh-cn/guides/"]) {
      await page.goto(path);
      const images = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLImageElement>(".comparison img"), (img) => ({
        width: img.naturalWidth, height: img.naturalHeight, displayed: img.clientHeight,
        expected: [Number(img.getAttribute("width")), Number(img.getAttribute("height"))],
      })));
      expect(images).toHaveLength(2);
      for (const image of images) expect([image.width, image.height]).toEqual(image.expected);
      expect(Math.abs(images[0].displayed - images[1].displayed)).toBeLessThanOrEqual(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
    const cards = page.locator(".guideIndex li");
    await expect(cards).toHaveCount(6);
    expect(await page.locator(".readingContent").evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
    await cards.first().click({ position: { x: 10, y: 10 } });
    await expect(page).toHaveURL(/\/zh-cn\/slide-photos-to-pdf\/$/);
  } finally {
    await page.close();
  }
});

test("the docs index keeps both workflows and their links usable without scripts", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto("/zh-cn/docs/");
    const browserGroup = page.locator("section:has(#edit-photos-in-the-browser)");
    const pythonGroup = page.locator("section:has(#process-a-folder-with-python)");
    await expect(browserGroup.getByRole("link")).toHaveCount(3);
    await expect(pythonGroup.getByRole("link")).toHaveCount(3);
    expect((await browserGroup.boundingBox())!.y).toBe((await pythonGroup.boundingBox())!.y);
    await page.setViewportSize({ width: 320, height: 640 });
    const first = (await browserGroup.boundingBox())!;
    expect((await pythonGroup.boundingBox())!.y).toBeGreaterThanOrEqual(first.y + first.height);
    expect(await page.locator(".readingContent").evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
    await expect(page.locator("footer #product-information")).toBeVisible();
    await expect(page.getByRole("link", { name: "隐私说明" })).toHaveAttribute("href", "/zh-cn/privacy.html");
    await pythonGroup.getByRole("link", { name: "批处理示例" }).click();
    await expect(page).toHaveURL(/\/zh-cn\/docs\/examples\/$/);
  } finally {
    await page.close();
  }
});

test("documentation links reach their HTML sections without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL, viewport: { width: 360, height: 760 } });
  try {
    await page.goto("/docs/cli/");
    await expect(page.getByRole("table")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    await page.getByRole("link", { name: "filename stem" }).click();
    await expect(page).toHaveURL(/\/docs\/output-schema\/#manual-corner-input$/);
    await expect(page.locator("#manual-corner-input")).toBeVisible();
  } finally {
    await page.close();
  }
});

test("localized reading pages keep the current topic and work without scripts on mobile", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL, viewport: { width: 320, height: 640 } });
  try {
    await page.goto("/ja/");
    await page.locator('.helpLinks a[href="/ja/docs/"]').click();
    await expect(page.locator("h1")).toHaveText("ドキュメント");
    await page.locator('.readingNav a[href="/ja/docs/faq/"]').click();
    await expect(page.locator("h1")).toHaveText("よくある質問");
    await page.locator(".readingNav").getByText("CLI", { exact: true }).click();
    await expect(page.locator("#ratios")).toBeVisible();
    await expect(page.locator(".readingLanguages summary")).toHaveText("日本語");
    await page.locator(".readingLanguages summary").click();
    await page.getByRole("link", { name: "Deutsch" }).click();
    await expect(page).toHaveURL(/\/de\/docs\/cli\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(page.locator(".readingNav [aria-current]")).toHaveText("CLI");
    expect(await page.locator(".readingContent").evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await page.locator('a[href$="#manual-corner-input"]').click();
    await expect(page).toHaveURL(/\/de\/docs\/output-schema\/#manual-corner-input$/);
    await expect(page.locator("#manual-corner-input")).toBeInViewport();
  } finally {
    await page.close();
  }
});

test("shared controls preserve the theme, original article, and saved editor settings", async ({ page }) => {
  const key = "slides_thief_user_preferences";
  await page.goto("/zh-cn/");
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
  const logo = await page.locator(".brand .mark svg").innerHTML();
  await page.locator("#pdf-base-name-input").fill("lecture");
  await page.locator(".prefsBar .themeSetting select").selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const darkAccent = "rgb(50, 200, 186)";
  await expect(page.locator(".emptyUploadBtn")).toHaveCSS("background-color", darkAccent);
  await page.getByRole("link", { name: "常见问题" }).click();
  await expect(page.locator(".brandText")).toHaveText("Slides Thief · PPT捕手");
  expect(await page.locator(".brand .mark svg").innerHTML()).toEqual(logo);
  await expect(page.locator(".backLink")).toHaveCSS("background-color", darkAccent);
  await expect(page.locator(".themeSetting select")).toHaveValue("dark");
  await page.locator(".languageSetting select").selectOption("fr");
  await expect(page).toHaveURL(/\/fr\/docs\/faq\/$/);
  await expect(page.locator(".themeSetting select")).toHaveValue("dark");
  await page.locator(".themeSetting select").selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator('.readingFooter a[href="/fr/privacy.html"]').click();
  await expect(page.locator("h1")).toHaveText("Avis de confidentialité");
  await expect(page.locator(".themeSetting select")).toHaveValue("light");
  await page.locator(".themeSetting select").selectOption("dark");
  await page.locator(".backLink").click();
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator(".prefsBar .themeSetting select")).toHaveValue("dark");
  expect(await page.evaluate(k => JSON.parse(localStorage.getItem(k)!).pdfBaseName, key)).toBe("lecture");
});

test("all privacy translations switch in place without analytics or region requests", async ({ page, baseURL }) => {
  const requests: string[] = [];
  const origin = new URL(baseURL!).origin;
  const assets = new Set(["/ui.css", "/reading.css", "/reading-preferences.js", "/favicon.svg"]);
  page.on("request", (request) => {
    const url = new URL(request.url());
    const notice = request.isNavigationRequest() && url.pathname.endsWith("/privacy.html");
    if (url.origin !== origin || url.search || !(notice || assets.has(url.pathname))) {
      requests.push(request.url());
    }
  });
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/privacy.html");
  await expect(page.locator("h1")).toHaveText("Privacy notice");
  const languages = page.locator(".languageSetting select");
  const locales = await languages.locator("option").evaluateAll(options => options.map(option => option.getAttribute("value")!));
  expect(locales).toHaveLength(9);
  for (const locale of [...locales.filter(lang => lang !== "en"), "en"]) {
    const path = (locale === "en" ? "/" : "/" + locale.toLowerCase() + "/") + "privacy.html";
    await languages.selectOption(locale);
    await expect(page).toHaveURL(new URL(path, baseURL!).href);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(languages).toHaveValue(locale);
    await expect(page.locator(".privacyCard h2")).toHaveCount(5);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://slidesthief.com" + path);
    await expect(page.locator(".backLink")).toHaveJSProperty("href", new URL(".", page.url()).href);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(await page.evaluate(() => "dataLayer" in window)).toBe(false);
  }
  expect(requests).toEqual([]);
});

test("privacy text and language navigation work with scripts disabled", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL, viewport: { width: 320, height: 640 } });
  try {
    await page.goto("/zh-cn/docs/faq/");
    await page.locator('.readingBody a[href="/zh-cn/privacy.html"]').click();
    await expect(page.locator("h1")).toHaveText("隐私说明");
    await expect(page.locator(".privacyCard")).toContainText("照片和 PDF");
    await page.locator(".readingLanguages summary").click();
    await page.getByRole("link", { name: "日本語" }).click();
    await expect(page).toHaveURL(/\/ja\/privacy\.html$/);
    await expect(page.locator("h1")).toHaveText("プライバシーに関する説明");
    await expect(page.locator(".privacyCard")).toContainText("利用者の権利");
  } finally {
    await page.close();
  }
});
