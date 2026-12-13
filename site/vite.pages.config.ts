import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";
import { createServer, defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

function githubPagesBase() {
  if (process.env.GITHUB_PAGES_BASE) return process.env.GITHUB_PAGES_BASE;

  const repository = process.env.GITHUB_REPOSITORY || "waittim/Slides-Thief";
  const repoName = repository.split("/").at(-1) || "Slides-Thief";
  if (repoName.toLowerCase().endsWith(".github.io")) return "/";

  return `/${repoName}/`;
}

const base = githubPagesBase();
const outDir = resolve(projectRoot, "dist-pages");

export default defineConfig({
  root: resolve(projectRoot, "pages"),
  base,
  publicDir: resolve(projectRoot, "public"),
  plugins: [react(), {
    name: "prerender-pages",
    apply: "build",
    async writeBundle(_options, bundle) {
      // Vite has resolved the hashed entry and its CSS. Only workspaces need them.
      const entry = await readFile(resolve(outDir, "index.html"), "utf8");
      const assets = entry.match(/<head>([\s\S]+?)<\/head>/)?.[1];
      if (!assets?.includes('type="module"')) throw new Error("Missing Vite entry");
      const reading = Object.values(bundle).find((asset) =>
        asset.type === "chunk" && asset.isEntry && asset.name === "reading-analytics");
      if (!reading) throw new Error("Missing reading analytics entry");
      const renderer = await createServer({
        configFile: false,
        root: projectRoot,
        base,
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      });
      try {
        const { prerender } = await renderer.ssrLoadModule("/scripts/prerender.tsx");
        await prerender(outDir, assets, base + reading.fileName);
      } finally {
        await renderer.close();
      }
    },
  }],
  build: {
    rollupOptions: {
      input: {
        index: resolve(projectRoot, "pages/index.html"),
        "reading-analytics": resolve(projectRoot, "app/reading-main.ts"),
      },
    },
    outDir,
    emptyOutDir: true,
    sourcemap: true,
  },
});
