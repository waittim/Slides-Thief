import type { LocaleValue } from "./i18n.ts";
import { PRODUCT_METADATA } from "./product-metadata.ts";

export const localeOptions: { value: LocaleValue; label: string }[] = [
  { value: "zh-CN", label: "简体中文" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "ja", label: "日本語" },
  { value: "ko", label: "한국어" },
  { value: "pt-BR", label: "Português (Brasil)" },
];

// Paths are relative to the deployment root. Metadata always uses the public domain.
export const homePath = (locale: LocaleValue) => locale === "en" ? "" : locale.toLowerCase() + "/";
export const publicUrl = (path: string) => PRODUCT_METADATA.website + path;
export const localUrl = (path: string) => (import.meta.env?.BASE_URL || "/") + path;
export const homeLocales = localeOptions.map(({ value }) => value);
export const localeForPath = (path: string) => homeLocales.find((locale) => homePath(locale) === path);
export const guidePath = (locale: LocaleValue) => homePath(locale) + "guides/";
export const privacyPath = (locale: LocaleValue) => homePath(locale) + "privacy.html";
