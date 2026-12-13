import { copy, type LocaleValue } from "./i18n.ts";
import { homeLocales, homePath } from "./paths.ts";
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
  kind: "home" | "doc" | "guides" | "guide";
  locale: LocaleValue;
  path: string;
  title: string;
  description: string;
  alternates: Record<LocaleValue, string>;
  markdown?: string;
  heading: string;
};

type ReadingCopy = {
  [K in keyof typeof en]: K extends "pages"
    ? Record<keyof typeof en.pages, readonly [string, string]>
    : string;
};

export const readingCopy: Record<LocaleValue, ReadingCopy> = {
  en, "zh-CN": zhCN, "zh-TW": zhTW, es, fr, de, ja, ko, "pt-BR": ptBR,
};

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
