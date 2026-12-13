import { copy, type LocaleValue } from "./i18n.ts";
import { PRODUCT_METADATA } from "./product-metadata.ts";
import { homePath, localUrl, publicUrl } from "./paths.ts";

export const ogLocale: Record<LocaleValue, string> = {
  en: "en_US", "zh-CN": "zh_CN", "zh-TW": "zh_TW", es: "es_ES", de: "de_DE",
  fr: "fr_FR", ja: "ja_JP", ko: "ko_KR", "pt-BR": "pt_BR",
};

export function homeSchema(locale: LocaleValue) {
  const text = copy[locale];
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": publicUrl("#software"),
    name: PRODUCT_METADATA.name,
    alternateName: PRODUCT_METADATA.alternate_names,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    url: publicUrl(homePath(locale)),
    inLanguage: locale,
    description: text.appDescription,
    sameAs: [PRODUCT_METADATA.repository, PRODUCT_METADATA.blog],
    isAccessibleForFree: true,
    license: "https://opensource.org/license/mit",
    author: { "@type": "Person", name: "Zekun Wang", url: "https://github.com/waittim" },
    featureList: [text.workflowStep2Desc, text.workflowStep3Desc, text.dropSubtitle, text.infoPrivacy],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}

// Switching languages must preserve the active deck, including unsaved corner adjustments.
export function syncHomeLanguage(locale: LocaleValue) {
  const path = homePath(locale);
  const url = publicUrl(path);
  const text = copy[locale];
  const { pathname, search, hash } = window.location;
  if (pathname !== localUrl(path)) {
    window.history.replaceState(window.history.state, "", localUrl(path) + search + hash);
  }
  document.documentElement.lang = locale;
  document.title = text.appTitle;
  const head = document.head;
  head.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
  head.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
  head.querySelector('meta[property="og:locale"]')?.setAttribute("content", ogLocale[locale]);
  for (const tag of head.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')) {
    tag.setAttribute("content", text.appTitle);
  }
  for (const tag of head.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')) {
    tag.setAttribute("content", text.appDescription);
  }
  const alternate = head.querySelector('link[rel="alternate"][type="text/markdown"]');
  if (locale !== "en") alternate?.remove();
  else if (!alternate) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.type = "text/markdown";
    link.title = "Markdown";
    link.href = localUrl("index.md");
    head.append(link);
  }
  const schema = head.querySelector("#app-schema");
  if (schema) schema.textContent = JSON.stringify(homeSchema(locale));
}
