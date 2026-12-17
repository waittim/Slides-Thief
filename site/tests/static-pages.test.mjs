import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

test("emits a GitHub Pages compatible static app", async () => {
  const html = await readFile(new URL("../dist-pages/index.html", import.meta.url), "utf8");
  const assets = await readdir(new URL("../dist-pages/assets/", import.meta.url));
  const robots = await readFile(new URL("../dist-pages/robots.txt", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../dist-pages/sitemap.xml", import.meta.url), "utf8");
  const privacy = await readFile(new URL("../dist-pages/privacy.html", import.meta.url), "utf8");
  const mainScriptName = assets.find((name) => /^index-.*\.js$/.test(name));
  assert.ok(mainScriptName, "expected the main static JavaScript bundle");
  const mainScript = await readFile(new URL(`../dist-pages/assets/${mainScriptName}`, import.meta.url), "utf8");

  assert.match(html, /<html lang="en">/i);
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/i);
  assert.match(html, /<title>Slide Photos to PDF – Free Perspective Correction \| Slides Thief<\/title>/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/slidesthief\.com\/"/i);
  assert.match(html, /<link rel="alternate" href="\/index\.md" type="text\/markdown"/i);
  assert.match(html, /<link rel="describedby" href="\/llms\.txt"[^>]*type="text\/plain"/i);
  assert.match(html, /<link rel="service-doc" href="\/llms-full\.txt"[^>]*type="text\/plain"/i);
  assert.match(html, /<link rel="sitemap" href="\/sitemap\.xml"[^>]*type="application\/xml"/i);
  assert.match(html, /property="og:title" content="Slide Photos to PDF – Free Perspective Correction \| Slides Thief"/i);
  assert.match(html, /"alternateName":\["PPT捕手"/);
  assert.match(html, /"featureList":\[/);
  assert.match(html, /<h1 class="emptyTitle">Straighten slide photos and combine them into a PDF<\/h1>/i);
  assert.match(html, /\/assets\//);
  assert.match(html, /type="module"/);
  assert.doesNotMatch(html, /_next|__next|vinext/i);
  assert.match(robots, /Sitemap: https:\/\/slidesthief\.com\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/slidesthief\.com\/<\/loc>/);
  assert.doesNotMatch(sitemap, /\.(json|txt|md)<\/loc>/);
  assert.match(sitemap, /https:\/\/slidesthief\.com\/privacy\.html/);
  assert.match(privacy, /Zekun Wang/);
  assert.match(privacy, /mailto:support@slidesthief\.com/);
  assert.match(privacy, /<link rel="alternate" href="\.\/privacy\.md" type="text\/markdown"/i);
  assert.match(privacy, /<link rel="describedby" href="\.\/llms\.txt"[^>]*type="text\/plain"/i);
  assert.doesNotMatch(privacy, /googletagmanager|reading-analytics|data-analytics-path|type="module"/i);
  assert.match(privacy, /<h1>Privacy notice<\/h1>/);

  const llms = await readFile(new URL("../dist-pages/llms.txt", import.meta.url), "utf8");
  const cliDoc = await readFile(new URL("../dist-pages/docs/cli.md", import.meta.url), "utf8");
  const homeMarkdown = await readFile(new URL("../dist-pages/index.md", import.meta.url), "utf8");
  const privacyMarkdown = await readFile(new URL("../dist-pages/privacy.md", import.meta.url), "utf8");
  assert.match(llms, /\[CLI contract\]\(https:\/\/slidesthief\.com\/docs\/cli\.md\)/);
  assert.doesNotMatch(llms, /github\.com\/[^)\s]+\/blob\//);
  assert.match(cliDoc, /slides-thief INPUT_DIRECTORY/);
  assert.match(homeMarkdown, /without uploading source photos/);
  assert.match(privacyMarkdown, /does not upload source photos/);

  assert.ok(assets.some((name) => name.endsWith(".js")), "expected static JavaScript output");
  assert.ok(assets.some((name) => name.endsWith(".css")), "expected static CSS output");
  assert.ok(assets.some((name) => /slides-worker/i.test(name) && name.endsWith(".js")), "expected bundled worker");
  assert.ok(
    assets.some((name) => /slides-export-worker/i.test(name) && name.endsWith(".js")),
    "expected bundled PDF export worker",
  );
  assert.match(mainScript, /\/assets\/slides-worker-[A-Za-z0-9_-]+\.js/);
  assert.match(mainScript, /\/assets\/slides-export-worker-[A-Za-z0-9_-]+\.js/);
});

test("the sitemap lists readable pages with working links, unique metadata and reciprocal languages", async () => {
  const { pages, privacyPages } = await import("../app/catalog.ts");
  const allPages = [...pages, ...privacyPages];
  const { copy } = await import("../app/i18n.ts");
  const { homeLocales, homePath, publicUrl } = await import("../app/paths.ts");
  const root = new URL("../dist-pages/", import.meta.url);
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(homeLocales.length, 9);
  assert.equal(pages.filter((p) => p.kind === "guide").length, 6 * homeLocales.length);
  assert.equal(pages.filter((p) => p.kind === "doc").length, 5 * homeLocales.length);
  assert.equal(pages.filter((p) => p.kind === "guides").length, homeLocales.length);
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(privacyPages.length, homeLocales.length);
  assert.deepEqual(urls.sort(), allPages.map((page) => publicUrl(page.path)).sort());

  const titles = new Set();
  const contents = new Map();
  const links = new Map();
  for (const url of urls) {
    const relative = new URL(url).pathname.slice(1);
    const html = await readFile(new URL(relative.endsWith(".html") ? relative : relative + "index.html", root), "utf8");
    contents.set(url, html);
    assert.doesNotMatch(html, /<script[^>]+src="https:\/\/www\.googletagmanager\.com/);
    assert.equal(html.match(/<h1\b/g)?.length, 1, url);
    assert.equal(html.match(/rel="canonical"/g)?.length, 1, url);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'), url);
    assert.doesNotMatch(html, /noindex/i);
    const page = allPages.find((entry) => entry.path === relative);
    assert.ok(page, url);
    assert.ok(html.includes('<html lang="' + page.locale + '"'), url);
    assert.ok(html.includes("<title>" + page.title + "</title>"), url);
    assert.ok(!titles.has(page.title), url);
    titles.add(page.title);
    assert.ok(html.includes('name="description" content="' + page.description + '"'), url);
    assert.ok(html.includes(page.heading), url);
    assert.ok(html.includes('class="brandText">' + copy[page.locale].brandName + '</'), url);
    assert.match(html, /class="mark"[^>]*>\s*<svg/);
    assert.ok(html.includes('property="og:url" content="' + url + '"'), url);
    assert.match(html, /property="og:image" content="https:\/\/slidesthief\.com\//);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);
    assert.equal(schema.url, url);
    assert.equal(schema.inLanguage, page.locale);
    if (page.kind === "guide") {
      const images = [...html.matchAll(/<img src="\/(examples\/[^"]+)" width="(\d+)" height="(\d+)" alt="([^"]+)"/g)];
      assert.equal(images.length, 2, url);
      const [, path, width, height, alt] = images[1];
      assert.equal(schema.image, publicUrl(path), url);
      for (const [key, value] of [["", schema.image], [":width", width], [":height", height], [":alt", alt]]) {
        assert.ok(html.includes('property="og:image' + key + '" content="' + value + '"'), url);
      }
      assert.ok(html.includes('name="twitter:image:alt" content="' + alt + '"'), url);
    }
    const langs = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], m[2]]));
    assert.equal(Object.keys(langs).length, homeLocales.length + 1);
    assert.equal(langs[page.locale], url);
    assert.equal(langs["x-default"], langs.en);
    for (const locale of homeLocales) {
      assert.equal(langs[locale], publicUrl(homePath(locale) + page.alternates.en), url);
    }
    const prefix = "/" + homePath(page.locale);
    if (page.kind === "privacy") {
      assert.doesNotMatch(html, /googletagmanager|reading-analytics|data-analytics|type="module"|\{(?:email|policy|about|analytics)\}/i);
      assert.equal(schema.description, page.description);
      assert.equal(schema["@type"], "WebPage");
      assert.match(schema.dateModified, /^\d{4}-\d{2}-\d{2}$/);
      assert.equal(html.match(/<section>/g)?.length, 5, url);
      assert.match(html, /mailto:support@slidesthief\.com/);
      assert.match(html, /https:\/\/policies.google.com\/privacy/);
      assert.match(html, /180/);
      assert.match(html, /HEIC\/HEIF/);
      const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map(m => new URL(m[1], url).href);
      assert.deepEqual(scripts, [publicUrl("reading-preferences.js")], url);
      const switcher = html.match(/<details class="readingLanguages".*?<\/details>/s)[0];
      const destinations = [...switcher.matchAll(/<a href="([^"]+)"/g)].map(m => new URL(m[1], url).href);
      assert.deepEqual(destinations.sort(), privacyPages.map(entry => publicUrl(entry.path)).sort(), url);
    } else if (page.kind === "home") {
      assert.equal(schema.description, page.description, url);
      assert.ok(schema.featureList.includes(copy[page.locale].dropSubtitle), url);
      assert.match(html, /class="emptyFormats"[^>]*>[^<]*HEIC\/HEIF/);
      assert.doesNotMatch(html, /class="productInstructions"/);
      const fallback = html.match(/<noscript>(.*?)<\/noscript>/s)[1];
      for (const locale of homeLocales) {
        assert.ok(fallback.includes('href="/' + homePath(locale) + '"'), url);
      }
      assert.ok(fallback.includes('href="' + prefix + 'privacy.html"'), url);
      const help = html.match(/<nav class="helpLinks".*?<\/nav>/s)[0];
      for (const path of ["guides/", "docs/", "docs/faq/"]) assert.ok(help.includes('href="' + prefix + path + '"'), url);
      assert.match(html, /class="emptyWorkflow"/);
    } else {
      assert.match(html, /<script type="module"[^>]*src="\/assets\/reading-analytics-[\w-]+\.js"/);
      assert.ok(html.includes('data-analytics-path="' + page.path + '"'));
      const privacyLinks = [...html.matchAll(/<a href="([^"]*privacy\.html)"/g)];
      assert.ok(privacyLinks.length >= 2, url);
      for (const [, href] of privacyLinks) assert.equal(href, prefix + "privacy.html", url);
      assert.doesNotMatch(html, /src="\/assets\/index-[\w-]+\.js"/);
      assert.match(html, /href="\/ui.css"/);
      assert.match(html, /src="\/reading-preferences.js"/);
      assert.match(html, /class="readingPrefs".*?class="themeSetting".*?class="languageSetting"/s);
      const switcher = html.match(/<details class="readingLanguages".*?<\/details>/s)[0];
      for (const locale of homeLocales) {
        assert.ok(switcher.includes('href="/' + page.alternates[locale] + '"'), url);
      }
      const main = html.match(/<main class="readingMain".*?<\/main>/s)[0];
      assert.doesNotMatch(main, /\{#[\w-]+\}/);
      for (const [, href] of main.matchAll(/<a href="(\/[^"]*\/)(?:#[^"]+)?"/g)) {
        assert.equal(pages.find((target) => target.path === href.slice(1))?.locale, page.locale, url + " -> " + href);
      }
      if (page.kind === "guides") {
        const text = copy[page.locale];
        for (const tip of [text.tipsHeading, text.tipCornersTitle, text.tipOcclusionTitle, text.tipContrastTitle]) {
          assert.ok(main.includes(tip), url);
        }
        const guideLinks = [...main.matchAll(/<li><h2><a href="([^"]+)"/g)].map((m) => m[1]);
        assert.equal(guideLinks.length, 6, url);
        assert.deepEqual(guideLinks.slice(0, 3), ["slide-photos-to-pdf/", "perspective-correction/", "batch-slide-correction/"]
          .map((path) => prefix + path), url);
      }
      if (page.alternates.en === "docs/faq/") assert.ok(main.match(/<h2 /g).length >= 13, url);
    }
    links.set(url, langs);
  }
  for (const [url, langs] of links) {
    for (const alternate of Object.values(langs)) assert.deepEqual(links.get(alternate), langs, url);
  }
  const sectionIds = (html) => [...html.matchAll(/<h2 id="([^"]+)"/g)].map(([, id]) => id);
  for (const page of pages.filter((entry) => entry.kind === "doc")) {
    assert.deepEqual(sectionIds(contents.get(publicUrl(page.path))),
      sectionIds(contents.get(publicUrl(page.alternates.en))), page.path);
  }
  const reachable = new Set([publicUrl("")]);
  for (const url of reachable) {
    const html = contents.get(url);
    for (const [, href] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
      const target = new URL(href, url);
      if (target.origin !== "https://slidesthief.com") continue;
      const hash = target.hash;
      target.hash = "";
      if (contents.has(target.href)) {
        if (html.includes('<a href="' + href + '"')) reachable.add(target.href);
        if (hash) assert.ok(contents.get(target.href).includes('id="' + hash.slice(1) + '"'), url + " -> " + href);
      } else {
        assert.ok(!target.pathname.endsWith("/"), url + " -> " + href);
        await readFile(new URL(target.pathname.slice(1), root));
      }
    }
  }
  assert.equal(reachable.size, urls.length);
});

test("each guide has a distinct comparison and the sample PDFs open with the advertised page counts", async () => {
  const { pages, guideExample } = await import("../app/catalog.ts");
  const root = new URL("../dist-pages/", import.meta.url);
  const guides = pages.filter((page) => page.kind === "guide" && page.locale === "en");
  const images = guides.flatMap((page) => [guideExample(page).before.path, guideExample(page).after.path]);
  assert.equal(new Set(images).size, 12);
  const { PDFDocument } = await import("pdf-lib");
  for (const [name, count] of [["waves.pdf", 3], ["moon.pdf", 1]]) {
    const pdf = await PDFDocument.load(await readFile(new URL("examples/" + name, root)));
    assert.equal(pdf.getPageCount(), count);
  }
});

test("localized guides use the editor's button and enhancement labels", async () => {
  const { guideRoutes, readingCopy } = await import("../app/catalog.ts");
  const { copy } = await import("../app/i18n.ts");
  const { homeLocales, homePath } = await import("../app/paths.ts");
  const controls = {
    "slide-photos-to-pdf/": ["generatePdf"],
    "batch-slide-correction/": ["applyCorners", "applyToSelected"],
    "document-scanner/": ["enhancementOriginal", "enhancementClean", "enhancementBw"],
    "whiteboard-to-pdf/": ["enhancementOriginal", "enhancementClean"],
  };
  for (const locale of homeLocales) {
    const text = copy[locale];
    assert.ok(readingCopy[locale].caption.includes(text.trySample), locale + " sample caption");
    for (const route of guideRoutes) {
      const path = "../content/" + homePath(locale) + route.slice(0, -1) + ".md";
      const guide = await readFile(new URL(path, import.meta.url), "utf8");
      for (const key of ["runAuto", ...(controls[route] ?? [])]) {
        assert.ok(guide.includes(text[key]), path + " should mention " + text[key]);
      }
    }
  }
});

test("translated references keep CLI examples, options and defaults in sync", async () => {
  const { homeLocales, homePath } = await import("../app/paths.ts");
  const { parseManualQuadsJson, validateManualQuadForImage } = await import("../app/schemas/validators.ts");
  for (const slug of ["cli", "examples", "output-schema"]) {
    const source = await readFile(new URL("../../docs/" + slug + ".md", import.meta.url), "utf8");
    const commands = (text) => text.match(/```(?:bash|powershell|json)[\s\S]*?```/g);
    if (slug === "output-schema") {
      const example = parseManualQuadsJson(source.match(/```json\n([\s\S]*?)```/)[1]);
      validateManualQuadForImage(example["001.jpg"], "001.jpg", 1000, 600);
    }
    const options = (text) => text.match(/^\| `[^|]+\| [^|]+\|/gm);
    for (const locale of homeLocales.filter((value) => value !== "en")) {
      const path = "../content/" + homePath(locale) + "docs/" + slug + ".md";
      const translation = await readFile(new URL(path, import.meta.url), "utf8");
      assert.ok(translation.includes("manual_review_images/"), path);
      assert.deepEqual(commands(translation), commands(source), path);
      if (slug === "cli") assert.deepEqual(options(translation), options(source), path);
    }
  }
});
