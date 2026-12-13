// Recreate the public before/after pair from the app's built-in example, never user files.
import { chromium } from "@playwright/test";
import { createServer } from "vite";
import { writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const server = await createServer({
  configFile: false,
  server: { host: "127.0.0.1", port: 0, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath: existsSync(chrome) ? chrome : undefined });
try {
  await server.listen();
  const page = await browser.newPage();
  const origin = server.resolvedUrls.local[0];
  await page.route(origin, (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
  await page.goto(origin);
  const examples = await page.evaluate(async () => {
    const { generateSampleSlideFile, SAMPLE_SLIDE_QUAD } = await import("/app/lib/sample-slide.ts");
    const { renderPerspectivePage } = await import("/app/lib/perspective-render.ts");
    const bitmap = await createImageBitmap(await generateSampleSlideFile());
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    context.drawImage(bitmap, 0, 0);
    const output = renderPerspectivePage(context.getImageData(0, 0, bitmap.width, bitmap.height), SAMPLE_SLIDE_QUAD, {
      outputWidth: 960, outputHeight: 540, sourceRatio: 16 / 9,
      fillColor: "auto", enhancement: "original", interpolation: "bilinear",
    });
    canvas.width = 960;
    canvas.height = 640;
    context.drawImage(bitmap, 0, 0, 960, 640);
    const angled = canvas.toDataURL("image/webp", 0.9);
    canvas.height = 540;
    context.putImageData(new ImageData(output.data, 960, 540), 0, 0);
    return { angled, corrected: canvas.toDataURL("image/webp", 0.9) };
  });
  for (const [name, url] of Object.entries(examples)) {
    await writeFile(new URL("../public/examples/" + name + ".webp", import.meta.url), Buffer.from(url.split(",")[1], "base64"));
  }
} finally {
  await browser.close();
  await server.close();
}
