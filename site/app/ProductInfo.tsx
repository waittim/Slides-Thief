import { analyticsConsentCopy, localeOptions, type LocaleCopy, type LocaleValue } from "./i18n";
import { guidePath, homePath, localUrl } from "./paths";
import { Icon } from "./components/ui/Icon";

type Props = {
  text: LocaleCopy;
  setLocale?: (locale: LocaleValue) => void;
};

export function ProductInfo({ text, setLocale }: Props) {
  const locale = text.locale;
  return (
    <div className="productInfo">
      <details>
        <summary>
          <Icon name="chevron.down" size={14} />
          {text.howTo}
        </summary>
        <div className="productInstructions">
          <p>{text.appDescription}</p>
          <ol className="mobileWorkflow">
            <li>{text.workflowStep1Desc}</li>
            <li>{text.workflowStep2Desc}</li>
            <li>{text.workflowStep3Desc}</li>
          </ol>
          <p>{text.enhancement} · {[text.enhancementOriginal, text.enhancementClean, text.enhancementHighContrast, text.enhancementBw].join(" / ")}</p>
          <a href={localUrl("privacy.html")} hrefLang="en">{analyticsConsentCopy[locale].privacyNotice}</a>
          <nav aria-label={text.language}>
            {localeOptions.map(({ value, label }) => (
              <a key={value} href={localUrl(homePath(value))} hrefLang={value} lang={value}
                aria-current={locale === value ? "page" : undefined}
                onClick={(event) => {
                  if (setLocale && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    event.preventDefault();
                    setLocale(value);
                  }
                }}>{label}</a>
            ))}
          </nav>
        </div>
      </details>
      <nav className="helpLinks" aria-label={text.docs}>
        <a href={localUrl(guidePath(locale))} hrefLang={locale}>{text.guides}</a>
        <a href={localUrl(homePath(locale) + "docs/faq/")} hrefLang={locale}>{text.faq}</a>
        <a href={localUrl(homePath(locale) + "docs/")} hrefLang={locale}>{text.docs}</a>
      </nav>
    </div>
  );
}
