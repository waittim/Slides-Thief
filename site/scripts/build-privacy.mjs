import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { privacyPages } from "../app/catalog.ts";

const renderer = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { renderPrivacyPage } = await renderer.ssrLoadModule("/scripts/privacy-page.tsx");
  for (const page of privacyPages) {
    const file = new URL("../public/" + page.path, import.meta.url);
    const html = renderPrivacyPage(page);
    if (process.argv.includes("--check")) {
      if (await readFile(file, "utf8") !== html) throw new Error("Run npm run privacy to regenerate " + page.path);
    } else {
      await mkdir(new URL(".", file), { recursive: true });
      await writeFile(file, html);
    }
  }
} finally {
  await renderer.close();
}
