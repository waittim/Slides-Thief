import { Marked, Renderer, type Tokens } from "marked";
import { guideExample, guideRoutes, pageByPath, pages, readingCopy, type Page } from "./catalog";
import { homePath, localeOptions, localUrl, publicUrl } from "./paths";
import { analyticsConsentCopy, copy } from "./i18n";

// Only checked-in documents enter the renderer. Never render user input here.
const docs = import.meta.glob<string>("../../docs/{index,cli,examples,faq,output-schema}.md", { eager: true, query: "?raw", import: "default" });
const articles = import.meta.glob<string>("../content/**/*.md", { eager: true, query: "?raw", import: "default" });

class DocRenderer extends Renderer {
  private readonly locale: Page["locale"];

  constructor(locale: Page["locale"]) {
    super();
    this.locale = locale;
  }

  heading(token: Tokens.Heading) {
    // Translated headings can keep published fragment URLs with a trailing {#id}.
    const anchor = token.text.match(/\s+\{#([a-z0-9-]+)\}$/);
    const id = anchor?.[1] ?? token.text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/-$/, "");
    const html = super.heading(token);
    return (anchor ? html.replace(anchor[0], "") : html).replace(">", ' id="' + id + '">');
  }

  link(token: Tokens.Link) {
    const link = new URL(token.href, publicUrl("docs/"));
    if (!["https:", "mailto:"].includes(link.protocol)) return this.parser.parseInline(token.tokens);
    if (link.origin === new URL(publicUrl("")).origin) {
      const path = link.pathname.slice(1);
      const target = pageByPath.get(path) ?? pages.find((entry) => entry.markdown === path);
      const file = path === "metadata/product.json" ? "product-metadata.json" : path;
      token.href = localUrl(target?.alternates[this.locale] ?? (path === "docs/privacy.md" ? "privacy.html" : file)) + link.hash;
    }
    return super.link(token);
  }

  html() { return ""; }
}

function bodyHtml(page: Page) {
  const markdown = new Marked().setOptions({ renderer: new DocRenderer(page.locale) });
  const name = page.alternates.en === "docs/" ? page.path + "index" : page.path.slice(0, -1);
  const source = page.markdown ? docs["../../" + page.markdown] : articles["../content/" + name + ".md"];
  if (!source) throw new Error("Missing content for " + page.path);
  const body = source.replace(/^# [^\n]+\n/, "").replace(/<!-- .*? -->\n/g, "");
  return markdown.parse(body, { async: false });
}

function Example({ page }: { page: Page }) {
  const labels = readingCopy[page.locale];
  const { before, after, caption, pdf } = guideExample(page);
  const columns = [before, after].map(({ width, height }) => width / height + "fr").join(" ");
  return (
    <figure className={before.height > before.width * 1.3 ? "comparison portrait" : "comparison"}
      style={{ gridTemplateColumns: columns }}>
      {[before, after].map(({ path, width, height, alt }, i) => (
        <div key={path}>
          <a href={localUrl(path)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={localUrl(path)} width={width} height={height} alt={alt} />
          </a>
          <span>{i === 0 ? labels.before : labels.after}</span>
        </div>
      ))}
      <figcaption>
        {caption}
        {pdf && <> <a href={localUrl(pdf)} type="application/pdf">{labels.samplePdf}</a></>}
      </figcaption>
    </figure>
  );
}

function ReadingContent({ page }: { page: Page }) {
  const { locale, heading, kind, alternates } = page;
  const text = copy[locale];
  const labels = readingCopy[locale];
  const home = localUrl(homePath(locale));
  const language = localeOptions.find((item) => item.value === locale)?.label;
  const navigation = [
    ["guides/", text.guides], ["docs/", text.docs], ["docs/faq/", text.faq], ["docs/cli/", "CLI"],
  ];
  return (
    <div className="readingContent">
      <header className="siteHeader">
        <div className="siteHeaderInner">
          <a className="brand" href={home}><span className="brandMark" aria-hidden="true">ST</span>Slides Thief</a>
          <details className="readingLanguages">
            <summary aria-label={text.language + " · " + language}>{language}</summary>
            <nav aria-label={text.language}>
              {localeOptions.map(({ value, label }) => (
                <a key={value} href={localUrl(alternates[value])} hrefLang={value} lang={value}
                  aria-current={locale === value ? "page" : undefined}>{label}</a>
              ))}
            </nav>
          </details>
          <a className="backLink" href={home}>{labels.open}</a>
        </div>
      </header>
      <main className="readingMain">
        <nav className="readingNav" aria-label={labels.navigation}>
          {navigation.map(([path, label]) => (
            <a key={path} href={home + path} aria-current={alternates.en === path ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <article>
          <h1>{heading}</h1>
          {kind !== "doc" && <p className="readingLead">{page.description}</p>}
          {kind !== "doc" && <Example page={page} />}
          {kind === "guides" ? (
            <ul className="guideIndex">
              {guideRoutes.map((route) => pageByPath.get(homePath(locale) + route)!).map((entry) => (
                <li key={entry.path}>
                  <h2><a href={localUrl(entry.path)}>{entry.heading}</a></h2>
                  <p>{entry.description}</p>
                </li>
              ))}
            </ul>
          ) : <div className="readingBody" dangerouslySetInnerHTML={{ __html: bodyHtml(page) }} />}
        </article>
        <footer className="readingFooter">
          <a href={home}>{labels.start}</a>
          {page.markdown && <a href={localUrl(page.markdown)} type="text/markdown">Markdown</a>}
          <a href={localUrl("privacy.html")} hrefLang="en">{labels.privacy}</a>
          <button type="button" hidden data-analytics-settings="" aria-controls="reading-analytics" aria-expanded="false">
            {analyticsConsentCopy[locale].title}
          </button>
        </footer>
      </main>
    </div>
  );
}

export function ReadingPage({ page }: { page: Page }) {
  const text = copy[page.locale];
  const analytics = analyticsConsentCopy[page.locale];
  return (
    <div className="readingLayout">
      <ReadingContent page={page} />
      <details id="reading-analytics" className="readingAnalytics" hidden data-analytics-path={page.path}
        data-full={text.telemetryEnabled} data-off={text.telemetryDisabled} data-cookieless={analytics.limited}>
        <summary>{analytics.title} · <span /></summary>
        <p>{readingCopy[page.locale].notice}</p>
        <div>
          <a href={localUrl("privacy.html")} hrefLang="en" title={analytics.privacyNotice}>{readingCopy[page.locale].privacy}</a>
          <button type="button" data-reject="">{analytics.reject}</button>
          <button type="button" data-accept="">{analytics.accept}</button>
        </div>
      </details>
    </div>
  );
}
