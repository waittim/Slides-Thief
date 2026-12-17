import { readFile, writeFile } from "node:fs/promises";
import { pages, privacyPages } from "../app/catalog.ts";
import { publicUrl } from "../app/paths.ts";

const paths = [...pages, ...privacyPages].map((page) => page.path);
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map((path) => "  <url><loc>" + publicUrl(path) + "</loc></url>"),
  "</urlset>",
  "",
].join("\n");

const file = new URL("../public/sitemap.xml", import.meta.url);
if (process.argv.includes("--check")) {
  if (await readFile(file, "utf8") !== xml) throw new Error("Run npm run sitemap to regenerate public/sitemap.xml");
} else {
  await writeFile(file, xml);
}
