import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { Page } from "@playwright/test";
import { PDFDocument } from "pdf-lib";
import { test, expect, openApp } from "./fixtures";

const sample = (name: string) => fileURLToPath(
  new URL(`../../../tests/fixtures/detection/synthetic/${name}.png`, import.meta.url),
);
const first = sample("light-slide-dark-wall");
const second = sample("dark-slide-light-wall");
const photoInput = (page: Page) => page.locator('input[type="file"][accept*="image"]');

async function reportedPages(page: Page, format: "pdf" | "jpg") {
  return page.evaluate((event) => {
    const entries = (window as Window & { dataLayer?: ArrayLike<unknown>[] }).dataLayer ?? [];
    return entries
      .filter((entry) => entry[0] === "event" && entry[1] === event)
      .map((entry) => (entry[2] as { page_count: number }).page_count);
  }, `${format}_export_success`);
}

test("appending a photo requires a choice before PDF export and keeps unexported work protected", async ({ page }) => {
  await openApp(page);
  await photoInput(page).setInputFiles(first);
  await page.locator(".runAutoButton").click();
  await expect(page.locator(".exportPdfButton")).toBeEnabled();
  await photoInput(page).setInputFiles(second);
  await expect(page.locator(".slideSelectButton")).toHaveCount(2);

  await page.keyboard.press("Control+Enter");
  const prompt = page.getByRole("dialog");
  await expect(prompt).toContainText("PDF export will include only 1 of 2 photos");
  await page.keyboard.press("Escape");
  await expect(prompt).toHaveCount(0);
  expect(await reportedPages(page, "pdf")).toEqual([]);

  await page.locator(".exportPdfButton").click();
  const firstDownload = page.waitForEvent("download");
  await prompt.getByRole("button", { name: "Export ready photos only" }).click();
  const partial = await PDFDocument.load(await readFile(await (await firstDownload).path()));
  expect(partial.getPageCount()).toBe(1);
  await expect(page.locator(".app")).toHaveAttribute("data-has-unsaved-work", "true");
  expect(await reportedPages(page, "pdf")).toEqual([1]);

  await page.locator(".exportPdfButton").click();
  await prompt.getByRole("button", { name: "Straighten pending photos" }).click();
  await expect(page.locator(".exportPdfButton")).toBeEnabled();
  const secondDownload = page.waitForEvent("download");
  await page.locator(".exportPdfButton").click();
  const complete = await PDFDocument.load(await readFile(await (await secondDownload).path()));
  expect(complete.getPageCount()).toBe(2);
  await expect(page.locator(".app")).not.toHaveAttribute("data-has-unsaved-work");
  expect(await reportedPages(page, "pdf")).toEqual([1, 2]);
});

test("JPG export after review still asks before skipping a failed image", async ({ page }) => {
  await openApp(page);
  await photoInput(page).setInputFiles([
    { name: "a.png", mimeType: "image/png", buffer: await readFile(sample("fallback-solid")) },
    { name: "b.png", mimeType: "image/png", buffer: Buffer.from("bad image") },
  ]);
  await page.locator(".runAutoButton").click();
  await page.locator(".exportJpgButton").click();
  const prompt = page.getByRole("dialog");
  await prompt.getByRole("button", { name: "Review slides" }).click();
  await page.locator(".reviewModeBanner").getByRole("button", { name: "Looks good" }).click();

  await expect(prompt).toContainText("JPG export will include only 1 of 2 photos");
  await expect(prompt.getByRole("button", { name: "Cancel" })).toBeVisible();
  const download = page.waitForEvent("download");
  await prompt.getByRole("button", { name: "Export ready photos only" }).click();
  expect((await download).suggestedFilename()).toMatch(/\.jpg$/);
  expect(await reportedPages(page, "jpg")).toEqual([1]);
  await expect(page.locator(".app")).toHaveAttribute("data-has-unsaved-work", "true");
});
