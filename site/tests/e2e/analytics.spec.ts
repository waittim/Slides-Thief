import type { Page } from "@playwright/test";
import { test, expect, openApp } from "./fixtures";

const key = "slides_thief_user_preferences";
const tag = "script[data-analytics-id]";
const readCalls = (page: Page) => page.evaluate(() => {
  const layer: IArguments[] = Reflect.get(window, "dataLayer") ?? [];
  return layer.map((item) => Array.from(item));
});

test("the consent bar keeps both choices visible and leaves the editor usable without a choice", async ({ page }) => {
  await page.route("**/v1", (route) => route.abort());
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/zh-cn/");
  await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true", { timeout: 15000 });
  const bar = page.locator(".analyticsConsentBanner");
  const toggle = bar.locator(".analyticsConsentToggle");
  const reject = bar.getByRole("button", { name: "拒绝" });
  const accept = bar.getByRole("button", { name: "接受" });
  await expect(reject).toBeInViewport({ ratio: 1 });
  await expect(accept).toBeInViewport({ ratio: 1 });
  expect((await reject.boundingBox())?.y).toBe((await accept.boundingBox())?.y);
  await expect(bar.locator("p button")).toHaveCount(0);
  const details = bar.getByRole("button", { name: "查看详情" });
  expect((await details.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await toggle.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(accept).toBeHidden();
  await expect(toggle).toContainText("不使用 Cookie");
  await toggle.press("Enter");
  await expect(reject).toBeVisible();
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull();
  expect((await readCalls(page)).filter(([cmd, action]) => cmd === "consent" && action === "update")).toHaveLength(0);

  await page.locator(".emptySampleBtn").click();
  await page.getByRole("button", { name: "自动校正", exact: true }).click();
  await expect(page.locator(".cornerHandle")).toHaveCount(4);
  for (const selector of [".exportPdfButton", ".exportJpgButton", ".dropzone", ".slideDeleteButton", ".inspectorToggle"]) {
    await page.locator(selector).first().click({ trial: true });
  }
  await expect(accept).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 1280, height: 720 });
  await expect(page.locator(".prefsBar")).toBeVisible();
  await expect.poll(async () => {
    const canvas = await page.locator(".canvasWrap canvas").first().boundingBox();
    const banner = await bar.boundingBox();
    return canvas && banner && canvas.y + canvas.height <= banner.y;
  }).toBe(true);
  await expect(reject).toBeInViewport({ ratio: 1 });
});

test("a late policy response leaves the article in place and its footer reachable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  let release!: () => void;
  const pending = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/v1", async (route) => {
    await pending;
    await route.abort();
  });
  await page.goto("/docs/", { waitUntil: "domcontentloaded" });
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible();
  const top = (await heading.boundingBox())!.y;
  release();
  const panel = page.locator(".readingAnalytics");
  const reject = panel.getByRole("button", { name: "Reject" });
  const accept = panel.getByRole("button", { name: "Accept" });
  await expect(accept).toBeInViewport({ ratio: 1 });
  await expect(reject).toBeInViewport({ ratio: 1 });
  expect((await heading.boundingBox())!.y).toBeCloseTo(top, 0);
  expect((await reject.boundingBox())?.y).toBe((await accept.boundingBox())?.y);
  await page.locator(".readingFooter a").last().click({ trial: true });
  await expect(accept).toBeInViewport({ ratio: 1 });
  await expect(page.locator("[data-analytics-settings]")).toBeHidden();
  await panel.locator("summary").click();
  await expect(panel.locator("summary")).toBeInViewport();
  await panel.locator("summary").click();
  await expect(accept).toBeVisible();
});

test("default-on analytics uses a footer control without reserving a status bar", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/zh-cn/guides/");
  const panel = page.locator(".readingAnalytics");
  const settings = page.locator(".readingFooter").getByRole("button", { name: "使用统计" });
  await expect(settings).toBeVisible();
  await expect(settings).not.toBeInViewport();
  await expect(panel).toBeHidden();
  expect(await page.locator(".readingContent").evaluate((el) => el.clientHeight)).toBe(844);
  await settings.click();
  await expect(panel.locator("summary")).toHaveText("使用统计 · 已启用");
  await expect(settings).toHaveAttribute("aria-expanded", "true");
  await panel.locator("summary").press("Enter");
  await expect(panel).toBeHidden();
  await expect(settings).toBeFocused();
  await expect(settings).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull();
  await settings.press("Enter");
  await panel.getByRole("button", { name: "拒绝" }).click();
  await expect(panel).toBeHidden();
  await expect(settings).toBeFocused();
  await settings.click();
  await expect(panel.locator("summary")).toContainText("已禁用");
});

test("static articles and editor share the choice without leaking URLs or overriding editor settings", async ({ page }) => {
  let scripts = 0;
  await page.route("**/v1", (route) => route.abort());
  await page.route("https://www.googletagmanager.com/**", (route) => {
    scripts++;
    return route.fulfill({ contentType: "application/javascript", body: "" });
  });
  await page.goto("/zh-cn/guides/?name=private.jpg#personal");
  const panel = page.locator(".readingAnalytics");
  await expect(panel.locator("summary")).toContainText("不使用 Cookie");
  await expect(panel.getByRole("button", { name: "接受" })).toBeVisible();
  await expect.poll(() => scripts).toBe(1);
  const before = await readCalls(page);
  expect(before[0][2].analytics_storage).toBe("denied");
  expect(before.find(([cmd]) => cmd === "config")?.[2].page_location).toBe("https://slidesthief.com/zh-cn/guides/");
  expect(JSON.stringify(before)).not.toMatch(/private|#personal/);
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull();
  await panel.getByRole("button", { name: "接受" }).click();
  await expect(panel).toBeHidden();
  await expect(page.locator(".readingFooter [data-analytics-settings]")).toBeVisible();
  const after = await readCalls(page);
  expect(after.filter(([cmd]) => cmd === "config")).toHaveLength(1);
  expect(after.at(-1)?.[2].analytics_storage).toBe("granted");

  await openApp(page);
  await expect(page.locator(tag)).toHaveCount(1);
  expect((await readCalls(page))[0][2].analytics_storage).toBe("granted");
  await page.locator(".prefsBar .themeSetting select").selectOption("dark");
  await page.goto("/docs/cli/");
  const settings = page.locator(".readingFooter [data-analytics-settings]");
  await expect(settings).toBeVisible();
  await expect(panel).toBeHidden();
  await settings.click();
  await expect(panel.locator("summary")).toContainText("Enabled");
  expect((await readCalls(page)).find(([cmd]) => cmd === "config")?.[2].page_location).toBe("https://slidesthief.com/docs/cli/");
  await panel.getByRole("button", { name: "Reject" }).click();
  await expect(panel).toBeHidden();
  const beforeReturn = scripts;
  await openApp(page);
  await expect(page.locator(".prefsBar .themeSetting select")).toHaveValue("dark");
  await expect(page.locator(tag)).toHaveCount(0);
  await page.goto("/heic-to-pdf/");
  await settings.click();
  await expect(panel.locator("summary")).toContainText("Disabled");
  await expect(page.locator(tag)).toHaveCount(0);
  expect(scripts).toBe(beforeReturn);
});

test("stored refusal beats the region even after 180 days, and privacy has no analytics", async ({ page }) => {
  let attempts = 0;
  await page.route(/googletagmanager\.com|google-analytics\.com|\/v1$/, (route) => {
    attempts++;
    return route.abort();
  });
  await page.goto("/privacy.html");
  await expect(page.locator("h1")).toHaveText("Privacy notice");
  await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({
    version: 3, analyticsConsent: { version: 1, granted: false, decidedAt: "2020-01-01T00:00:00Z" },
  })), key);
  await openApp(page);
  await expect(page.locator(tag)).toHaveCount(0);
  await expect(page.locator(".analyticsConsentBanner")).toHaveCount(0);
  await page.goto("/docs/");
  await expect(page.locator(".readingFooter [data-analytics-settings]")).toBeVisible();
  await expect(page.locator(".readingAnalytics")).toBeHidden();
  await page.locator(".readingFooter [data-analytics-settings]").click();
  await expect(page.locator(".readingAnalytics summary")).toContainText("Disabled");
  expect(attempts).toBe(0);
});

test("declining in another tab turns off the editor and persists across later preference saves", async ({ page, context, baseURL }) => {
  await context.route(/googletagmanager\.com|google-analytics\.com/, (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
  await context.route("**/v1", (route) => route.abort());
  await openApp(page);
  await expect(page.locator(tag)).toHaveCount(1);
  const other = await context.newPage();
  try {
    await other.goto(new URL("/guides/", baseURL).href);
    await other.locator(".readingAnalytics").getByRole("button", { name: "Reject" }).click();
    await expect.poll(() => page.evaluate(() => Reflect.get(window, "ga-disable-G-74RGGMV3PH"))).toBe(true);
    await page.locator(".prefsBar .themeSetting select").selectOption("dark");
    await page.reload();
    await expect(page.locator(".app")).toHaveAttribute("data-hydrated", "true");
    await expect(page.locator(tag)).toHaveCount(0);
  } finally {
    await other.close();
  }
});
