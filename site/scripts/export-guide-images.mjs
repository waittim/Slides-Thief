// Recreate the public examples from checked-in teaching fixtures, never user photos.
import { chromium } from "@playwright/test";
import { createServer } from "vite";
import { writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { PDFDocument } from "pdf-lib";

const server = await createServer({
  configFile: false,
  server: { host: "127.0.0.1", port: 0, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: ["pdf-lib", "fflate"] },
});
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath: existsSync(chrome) ? chrome : undefined });
try {
  await server.listen();
  const page = await browser.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") console.error(msg.text());
  });
  page.on("pageerror", (error) => console.error(error));
  const origin = server.resolvedUrls.local[0];
  await page.route(origin, (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
  await page.goto(origin);
  const examples = await page.evaluate(async () => {
    const { projectArtworkOntoQuad, generateSampleSlideFile, SAMPLE_SLIDE_QUAD } =
      await import("/app/lib/sample-slide.ts");
    const { normalizeImageFile, canvasToJpegBlob } = await import("/app/lib/slide-utils.ts");
    const { renderPerspectivePage } = await import("/app/lib/perspective-render.ts");
    const { adaptQuadToDimensions } = await import("/app/lib/slide-transitions.ts");
    const { defaultSettings } = await import("/app/lib/types.ts");

    const files = {};
    function canvas(w, h) {
      const element = document.createElement("canvas");
      element.width = w;
      element.height = h;
      return element.getContext("2d", { willReadFrequently: true });
    }
    const pixels = (ctx) => ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    const save = (name, ctx) => {
      files[name + ".webp"] = ctx.canvas.toDataURL("image/webp", 0.9);
    };
    async function decode(file) {
      const image = await createImageBitmap(file);
      const ctx = canvas(image.width, image.height);
      ctx.drawImage(image, 0, 0);
      image.close();
      return ctx;
    }
    function resize(ctx, w, h) {
      const out = canvas(w, h);
      out.imageSmoothingQuality = "high";
      out.drawImage(ctx.canvas, 0, 0, w, h);
      return out;
    }
    function correct(ctx, quad, width = 960, height = 540, enhancement = "original") {
      const output = renderPerspectivePage(pixels(ctx), quad, {
        outputWidth: width,
        outputHeight: height,
        sourceRatio: width / height,
        enhancement,
        fillColor: "#ffffff",
        interpolation: "bilinear",
      });
      const out = canvas(width, height);
      out.putImageData(new ImageData(output.data, width, height), 0, 0);
      return out;
    }
    async function fixture(name, type = "image/jpeg") {
      const response = await fetch("/scripts/guide-inputs/" + name);
      if (!response.ok) throw Error(name);
      return normalizeImageFile(new File([await response.blob()], name, { type }));
    }
    // The real application worker converts the selected originals and corner sets to PDF.
    async function exportPdf(name, items) {
      const worker = new Worker("/app/slides-export-worker.ts", { type: "module" });
      try {
        const pdf = await new Promise((resolve, reject) => {
          worker.onerror = (e) => reject(Error(e.message || "Failed to load the PDF worker"));
          worker.onmessage = ({ data }) => {
            if (data.type === "error") reject(Error(data.error));
            if (data.type === "export-complete") resolve(new Blob([data.pdf], { type: "application/pdf" }));
          };
          const jobs = items.map(({ file }, i) => ({ file, name: file.name, id: String(i) }));
          const slides = jobs.map(({ name, id }, i) => ({ name, id, quad: items[i].quad }));
          worker.postMessage({ type: "export", files: jobs, slides, settings: { ...defaultSettings, width: 1280 } });
        });
        files[name + ".pdf"] = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(pdf);
        });
      } finally {
        worker.terminate();
      }
    }

    const sample = await decode(await generateSampleSlideFile());
    save("angled", resize(sample, 960, 640));
    save("corrected", correct(sample, SAMPLE_SLIDE_QUAD));

    const paper = await decode(await fixture("paper.jpg"));
    save("paper", resize(paper, 680, 961));
    save(
      "scan",
      correct(
        paper,
        [
          [35, 145],
          [884, 102],
          [1085, 1372],
          [72, 1465],
        ],
        680,
        962,
        "bw",
      ),
    );

    const board = await decode(await fixture("board.jpg"));
    save("board", resize(board, 960, 640));
    save(
      "ink",
      correct(
        board,
        [
          [80, 43],
          [1471, 245],
          [1445, 824],
          [82, 928],
        ],
        960,
        480,
      ),
    );

    const photo = await fixture("lecture.heic", "image/heic");
    const projection = [
      [190, 42],
      [1337, 200],
      [1338, 820],
      [182, 852],
    ];
    const moon = await decode(photo);
    save("heic", resize(moon, 960, 640));
    save("moon", correct(moon, projection));
    await exportPdf("moon", [{ file: photo, quad: projection }]);

    // Deterministic lecture slides. Two exposures share a camera position, the third shifts.
    function plot(n, corners) {
      const art = canvas(1280, 720);
      art.fillStyle = "#f9faf5";
      art.fillRect(0, 0, 1280, 720);
      art.fillStyle = "#152e42";
      art.font = "bold 72px Georgia";
      art.fillText(["y = sin x", "y = sin 2x", "y = sin 3x"][n - 1], 84, 131);
      art.font = "bold 54px Helvetica";
      const color = ["#007f76", "#4357c1", "#bb4a2d"][n - 1];
      art.fillStyle = color;
      art.fillText("0" + n, 1110, 128);
      for (let i = 0; i <= 12; i++) {
        art.fillStyle = "#dce2e1";
        art.fillRect(88 + i * 92, 196, 2, 440);
      }
      art.fillStyle = "#6c7b86";
      art.fillRect(88, 414, 1104, 3);
      art.fillRect(638, 196, 3, 440);
      art.beginPath();
      for (let x = 0; x <= 1104; x++) art.lineTo(88 + x, 416 - 188 * Math.sin((x / 552 - 1) * Math.PI * n));
      art.lineWidth = 14;
      art.strokeStyle = color;
      art.stroke();
      const scene = canvas(1440, 960);
      const wall = scene.createLinearGradient(0, 0, 0, 960);
      wall.addColorStop(0, "#384453");
      wall.addColorStop(1, "#0f1721");
      scene.fillStyle = wall;
      scene.fillRect(0, 0, 1440, 960);
      projectArtworkOntoQuad(scene, pixels(art), corners, 1440, 960);
      return scene;
    }
    function mark(ctx, points, missing = false) {
      ctx.save();
      ctx.lineWidth = 10;
      ctx.strokeStyle = "#028078";
      ctx.setLineDash(missing ? [20, 10] : []);
      ctx.beginPath();
      for (const point of points) ctx.lineTo(...point);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      points.forEach(([x, y], i) => {
        ctx.beginPath();
        ctx.arc(x, y, 40, 0, 2 * Math.PI);
        ctx.fillStyle = missing && i === 3 ? "#bd4920" : "#006862";
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.font = "bold 46px Helvetica";
        ctx.fillText(String(i + 1), x, y + 16);
      });
      ctx.restore();
    }
    const fixed = [
      [126, 93],
      [1332, 170],
      [1305, 792],
      [145, 876],
    ];
    const shifted = [
      [253, 191],
      [1204, 120],
      [1270, 837],
      [225, 734],
    ];
    const outlines = [fixed, adaptQuadToDimensions(fixed, 1440, 960, 1440, 960), shifted];
    const shots = outlines.map((points, index) => plot(index + 1, points));
    const corrected = shots.map((ctx, i) => correct(ctx, outlines[i]));
    const items = await Promise.all(
      shots.map(async (ctx, i) => ({
        file: new File([await canvasToJpegBlob(ctx.canvas, 0.95)], "0" + (i + 1) + ".jpg", { type: "image/jpeg" }),
        quad: outlines[i],
      })),
    );
    await exportPdf("waves", items);

    // Layout only. No output slide is redrawn after processing.
    function sheet(scenes, height, positions) {
      const ctx = canvas(960, height);
      ctx.fillStyle = "#e3e9ec";
      ctx.fillRect(0, 0, 960, height);
      ctx.imageSmoothingQuality = "high";
      scenes.forEach((scene, i) => ctx.drawImage(scene.canvas, ...positions[i]));
      return ctx;
    }
    save(
      "class",
      sheet(shots, 971, [
        [16, 16, 928, 619],
        [16, 651, 456, 304],
        [488, 651, 456, 304],
      ]),
    );
    save(
      "pages",
      sheet(corrected, 827, [
        [16, 16, 928, 522],
        [16, 554, 456, 257],
        [488, 554, 456, 257],
      ]),
    );
    const annotated = shots.map((scene, i) => {
      const ctx = resize(scene, 1440, 960);
      mark(ctx, outlines[i]);
      return ctx;
    });
    function stack(list, height) {
      const ctx = canvas(960, height * 3 + 32);
      ctx.fillStyle = "#dde6e6";
      ctx.fillRect(0, 0, 960, ctx.canvas.height);
      list.forEach((item, i) => ctx.drawImage(item.canvas, 0, i * (height + 16), 960, height));
      return ctx;
    }
    save("positions", stack(annotated, 640));
    save("batch", stack(corrected, 540));
    // The shaded strip indicates the area outside the photo. Only the three visible corners are known.
    const missing = [
      [214, 103],
      [1364, 175],
      [1314, 762],
      [175, 858],
    ];
    const scene = plot(1, missing);
    scene.fillStyle = "#263644";
    scene.fillRect(0, 814, 1440, 146);
    const cropped = canvas(1440, 814);
    cropped.drawImage(scene.canvas, 0, 0);
    mark(scene, missing, true);
    save("corners", resize(scene, 960, 640));
    save("estimate", correct(cropped, missing));
    return files;
  });
  for (const [name, url] of Object.entries(examples)) {
    const bytes = Buffer.from(url.split(",")[1], "base64");
    if (name.endsWith(".pdf")) {
      const pdf = await PDFDocument.load(bytes);
      if (pdf.getPageCount() !== (name === "waves.pdf" ? 3 : 1)) throw Error("Unexpected page count");
    }
    await writeFile(new URL("../public/examples/" + name, import.meta.url), bytes);
  }
} finally {
  await browser.close();
  await server.close();
}
