import { analyticsConsentCopy, type LocaleCopy } from "./i18n";
import { guidePath, homePath, localeOptions, localUrl, privacyPath } from "./paths";

export function ProductInfo({ text }: { text: LocaleCopy }) {
  const locale = text.locale;
  return (
    <>
      <nav className="helpLinks" aria-label={text.docs}>
        <a href={localUrl(guidePath(locale))} hrefLang={locale}>{text.guides}</a>
        <a href={localUrl(homePath(locale) + "docs/faq/")} hrefLang={locale}>{text.faq}</a>
        <a href={localUrl(homePath(locale) + "docs/")} hrefLang={locale}>{text.docs}</a>
      </nav>
      {/* Preferences and the About dialog require JavaScript. */}
      <noscript>
        <nav className="helpLinks" aria-label={text.language}>
          {localeOptions.map(({ value, label }) => (
            <a key={value} href={localUrl(homePath(value))} hrefLang={value} lang={value}
              aria-current={locale === value ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <a href={localUrl(privacyPath(locale))} hrefLang={locale}>{analyticsConsentCopy[locale].privacyNotice}</a>
      </noscript>
    </>
  );
}
