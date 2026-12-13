import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { DocumentHead } from "../app/DocumentHead";
import { pages } from "../app/catalog";
import { ReadingPage } from "../app/ReadingPage";
import { SlidesThiefApp } from "../app/SlidesThiefApp";

export async function prerender(directory: string, assets: string, readingScript: string) {
  const readingAssets = renderToStaticMarkup(<script type="module" defer src={readingScript} />);
  for (const page of pages) {
    const isApp = page.kind === "home";
    const head = renderToStaticMarkup(<DocumentHead page={page} staticBuild />);
    const body = isApp
      ? renderToString(<div id="root"><SlidesThiefApp initialLocale={page.locale} /></div>)
      : renderToStaticMarkup(<ReadingPage page={page} />);
    const html = `<!doctype html>
<html lang="${page.locale}"${isApp ? "" : ' class="reading"'}>
  <head>${head}${isApp ? assets : readingAssets}</head>
  <body>${body}</body>
</html>
`;
    const target = join(directory, page.path);
    await mkdir(target, { recursive: true });
    await writeFile(join(target, "index.html"), html);
  }
}
