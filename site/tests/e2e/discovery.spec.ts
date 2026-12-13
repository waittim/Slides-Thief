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

test("mobile guidance opens with the keyboard and leads to bilingual guides", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/v1", (route) => route.abort());
  await page.goto("/zh-cn/");
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
  await expect(page.locator(".analyticsConsentBanner")).toBeVisible();
  await page.locator(".settingsMenuToggle").click();
  await page.locator(".settingsMenuLanguage select").click({ trial: true });
  await page.locator(".settingsMenuToggle").click();
  await page.locator(".productInfo summary").click();
  await expect(page.locator(".productInstructions")).toBeVisible();
  await page.locator(".productInfo summary").press("Enter");
  await expect(page.locator(".productInstructions")).toBeHidden();
  await page.locator(".productInfo summary").press("Enter");
  await expect(page.locator(".productInstructions ol li")).toHaveCount(3);
  await expect(page.locator(".productInstructions")).toBeVisible();
  await page.getByRole("link", { name: "使用教程" }).click();
  await expect(page).toHaveURL(/\/zh-cn\/guides\/$/);
  await page.getByRole("link", { name: /HEIC/ }).click();
  await expect(page.locator("h1")).toContainText("iPhone");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/heic-to-pdf\/$/);
  await expect(page.locator("h1")).toContainText("Convert iPhone");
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
    await page.locator(".productInfo summary").click();
    await page.getByRole("link", { name: "简体中文" }).click();
    await expect(page).toHaveURL(/\/zh-cn\/$/);
    await page.getByRole("link", { name: "使用教程" }).click();
    await expect(page.locator("h1")).toContainText("PDF");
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
