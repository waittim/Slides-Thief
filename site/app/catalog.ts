import { copy, type LocaleValue } from "./i18n.ts";
import { homeLocales, homePath, privacyPath } from "./paths.ts";
import { privacyNotices } from "../content/privacy/index.ts";
import en from "../content/en.ts";
import zhCN from "../content/zh-cn.ts";
import zhTW from "../content/zh-tw.ts";
import es from "../content/es.ts";
import fr from "../content/fr.ts";
import de from "../content/de.ts";
import ja from "../content/ja.ts";
import ko from "../content/ko.ts";
import ptBR from "../content/pt-br.ts";

export type Page = {
  kind: "home" | "doc" | "guides" | "guide" | "privacy";
  locale: LocaleValue;
  path: string;
  title: string;
  description: string;
  alternates: Record<LocaleValue, string>;
  markdown?: string;
  heading: string;
};

export type GuideRoute = Exclude<keyof typeof en.pages, "guides/" | `docs/${string}`>;
type ImageSpec = readonly [file: string, width: number, height: number];
type ExampleSpec = { before: ImageSpec; after: ImageSpec; pdf?: string };

// The guide index starts with the three core slide workflows.
const examples: Record<GuideRoute, ExampleSpec> = {
  "slide-photos-to-pdf/": { before: ["class", 960, 971], after: ["pages", 960, 827], pdf: "waves.pdf" },
  "perspective-correction/": { before: ["corners", 960, 640], after: ["estimate", 960, 540] },
  "batch-slide-correction/": { before: ["positions", 960, 1952], after: ["batch", 960, 1652] },
  "heic-to-pdf/": { before: ["heic", 960, 640], after: ["moon", 960, 540], pdf: "moon.pdf" },
  "whiteboard-to-pdf/": { before: ["board", 960, 640], after: ["ink", 960, 480] },
  "document-scanner/": { before: ["paper", 680, 961], after: ["scan", 680, 962] },
};
export const guideRoutes = Object.keys(examples) as GuideRoute[];
const sample: ExampleSpec = { before: ["angled", 960, 640], after: ["corrected", 960, 540] };

type ReadingCopy = {
  [K in Exclude<keyof typeof en, "guideCards">]: K extends "pages"
    ? Record<keyof typeof en.pages, readonly [string, string]>
    : K extends "examples"
      ? Record<GuideRoute, readonly [beforeAlt: string, afterAlt: string, caption: string]>
      : string;
} & {
  guideCards?: Partial<Record<GuideRoute, readonly [title: string, summary: string]>>;
};

export const readingCopy: Record<LocaleValue, ReadingCopy> = {
  en, "zh-CN": zhCN, "zh-TW": zhTW, es, fr, de, ja, ko, "pt-BR": ptBR,
};

export function guideExample(page: Page) {
  const labels = readingCopy[page.locale];
  const route = guideRoutes.find((suffix) => suffix === page.alternates.en);
  const spec = route ? examples[route] : sample;
  const [beforeAlt, afterAlt, caption] = route ? labels.examples[route] : [labels.beforeAlt, labels.afterAlt, labels.caption];
  const picture = ([file, width, height]: ImageSpec, alt: string) => ({ path: "examples/" + file + ".webp", width, height, alt });
  return {
    before: picture(spec.before, beforeAlt), after: picture(spec.after, afterAlt), caption,
    pdf: spec.pdf && "examples/" + spec.pdf,
  };
}

function variants(suffix: string) {
  return Object.fromEntries(homeLocales.map((locale) => [locale, homePath(locale) + suffix])) as Page["alternates"];
}

const homes = variants("");
export const pages: Page[] = [];
for (const locale of homeLocales) {
  const text = copy[locale];
  pages.push({
    kind: "home", locale, path: homePath(locale), alternates: homes, heading: text.emptyTitle,
    title: text.appTitle, description: text.appDescription, markdown: locale === "en" ? "index.md" : undefined,
  });
}
// Keep route suffixes and fragment identifiers identical across languages.
for (const suffix of Object.keys(en.pages) as (keyof typeof en.pages)[]) {
  const alternates = variants(suffix);
  const kind = suffix === "guides/" ? "guides" : suffix.startsWith("docs/") ? "doc" : "guide";
  for (const locale of homeLocales) {
    const [heading, description] = readingCopy[locale].pages[suffix];
    const markdown = kind === "doc" && locale === "en"
      ? (suffix === "docs/" ? "docs/index" : suffix.slice(0, -1)) + ".md"
      : undefined;
    pages.push({
      kind, locale, path: alternates[locale], alternates, heading, description,
      title: heading + " | Slides Thief", markdown,
    });
  }
}

export const pageByPath = new Map(pages.map((page) => [page.path, page]));

// Static files stay outside the router so they never inherit a reading analytics client.
export const privacyPages: Page[] = homeLocales.map((locale) => {
  const { heading, description } = privacyNotices[locale];
  return {
    kind: "privacy", locale, path: privacyPath(locale), alternates: variants(privacyPath("en")),
    title: heading + " | Slides Thief", heading, description,
    markdown: locale === "en" ? "privacy.md" : undefined,
  };
});
