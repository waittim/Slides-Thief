import { Brand } from "./components/Brand";
import { PreferenceFields } from "./components/PreferenceFields";
import { ButtonLink } from "./components/ui/Button";
import { readingCopy, type Page } from "./catalog";
import { copy } from "./i18n";
import { homePath, localeOptions, localUrl } from "./paths";

export function ReadingHeader({ page, urlFor = localUrl }: { page: Page; urlFor?: typeof localUrl }) {
  const { locale, alternates } = page;
  const text = copy[locale];
  const labels = readingCopy[locale];
  const home = urlFor(homePath(locale));
  const language = localeOptions.find((item) => item.value === locale)?.label;
  return (
    <header className="siteHeader">
      <div className="siteHeaderInner" suppressHydrationWarning>
        <Brand text={text} href={home} />
        <div className="readingPrefs">
          <PreferenceFields text={text} themeProps={{ defaultValue: "auto" }} languageProps={{ defaultValue: locale }} />
        </div>
        <details className="readingLanguages">
          <summary aria-label={text.language + " · " + language}>{language}</summary>
          <nav aria-label={text.language}>
            {localeOptions.map(({ value, label }) => (
              <a key={value} href={urlFor(alternates[value])} hrefLang={value} lang={value}
                aria-current={locale === value ? "page" : undefined}>{label}</a>
            ))}
          </nav>
        </details>
        <ButtonLink className="backLink" href={home}>{labels.open}</ButtonLink>
      </div>
    </header>
  );
}
