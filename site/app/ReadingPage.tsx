import { ReadingHeader } from "./ReadingHeader";
import { CorrectionDiagram, WorkflowIcon } from "./components/DocsIllustrations";
import { GuideIllustration } from "./components/GuideIllustration";
import { Icon } from "./components/ui/Icon";
import { Button, ButtonLink } from "./components/ui/Button";
import { Marked, Renderer, type Tokens } from "marked";
import { guideExample, guideRoutes, pageByPath, pages, readingCopy, type Page } from "./catalog";
import { homePath, localUrl, privacyPath, publicUrl } from "./paths";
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
      token.href = localUrl(target?.alternates[this.locale] ?? (path === "docs/privacy.md" ? privacyPath(this.locale) : file)) + link.hash;
    }
    return super.link(token);
  }

  html() { return ""; }
}

function bodySource(page: Page) {
  const name = page.alternates.en === "docs/" ? page.path + "index" : page.path.slice(0, -1);
  const source = page.markdown ? docs["../../" + page.markdown] : articles["../content/" + name + ".md"];
  if (!source) throw new Error("Missing content for " + page.path);
  return source.replace(/^# [^\n]+\n/, "").replace(/<!-- .*? -->\n/g, "");
}

function renderMarkdown(page: Page, source = bodySource(page)) {
  const markdown = new Marked().setOptions({ renderer: new DocRenderer(page.locale) });
  return { __html: markdown.parse(source, { async: false }) };
}

function docsIndex(page: Page) {
  // Keep the published Markdown as the source of localized headings, anchors and links.
  const sections = bodySource(page).split(/^(?=## )/m);
  if (sections.length !== 4) return null; // Use the regular article layout for a different structure.
  const [intro, browser, python, product] = sections;
  return {
    intro: renderMarkdown(page, intro),
    browser: renderMarkdown(page, browser),
    python: renderMarkdown(page, python),
    product: renderMarkdown(page, product),
  };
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
            {page.kind === "guides" && i === 0 && <Icon name="arrow.right" size={20} />}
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

function GuideIndex({ page }: { page: Page }) {
  const { locale, heading, description } = page;
  const text = copy[locale];
  const labels = readingCopy[locale];
  return (
    <>
      <header className="guideIntro">
        <div>
          <h1>{heading}</h1>
          <p className="readingLead">{description}</p>
        </div>
        <Example page={page} />
      </header>
      <ul className="guideIndex">
        {guideRoutes.map((route) => {
          const [title, summary] = labels.guideCards?.[route] ?? labels.pages[route];
          return (
            <li key={route}>
              <h2><a href={localUrl(homePath(locale) + route)}>{title}</a></h2>
              <p>{summary}</p>
              <GuideIllustration route={route} />
              <Icon name="arrow.right" size={18} />
            </li>
          );
        })}
      </ul>
      <section className="guideTips">
        <h2>{text.tipsHeading}</h2>
        <ul>
          <li><strong>{text.tipCornersTitle}</strong> {text.tipCornersDesc}</li>
          <li><strong>{text.tipOcclusionTitle}</strong> {text.tipOcclusionDesc}</li>
          <li><strong>{text.tipContrastTitle}</strong> {text.tipContrastDesc}</li>
        </ul>
      </section>
    </>
  );
}

function ReadingContent({ page }: { page: Page }) {
  const { locale, heading, kind, alternates } = page;
  const text = copy[locale];
  const labels = readingCopy[locale];
  const home = localUrl(homePath(locale));
  const index = alternates.en === "docs/" ? docsIndex(page) : null;
  const navigation = [
    ["guides/", text.guides], ["docs/", text.docs], ["docs/faq/", text.faq], ["docs/cli/", "CLI"],
  ];
  return (
    <div className="readingContent" data-reading-index={index ? "docs" : kind === "guides" ? "guides" : undefined}>
      <ReadingHeader page={page} />
      <main className="readingMain">
        <nav className="readingNav" aria-label={labels.navigation}>
          {navigation.map(([path, label]) => (
            <a key={path} href={home + path} aria-current={alternates.en === path ? "page" : undefined}>{label}</a>
          ))}
        </nav>
        <article>
          {index ? (
            <>
              <header className="docsIntro">
                <h1>{heading}</h1>
                <div className="readingBody" dangerouslySetInnerHTML={index.intro} />
                <CorrectionDiagram />
              </header>
              <div className="docsWorkflows">
                {(["browser", "python"] as const).map((workflow) => (
                  <section key={workflow}>
                    <WorkflowIcon workflow={workflow} />
                    <div dangerouslySetInnerHTML={index[workflow]} />
                  </section>
                ))}
              </div>
            </>
          ) : kind === "guides" ? <GuideIndex page={page} /> : (
            <>
              <h1>{heading}</h1>
              {kind === "guide" && <p className="readingLead">{page.description}</p>}
              {kind === "guide" && <Example page={page} />}
              <div className="readingBody" dangerouslySetInnerHTML={renderMarkdown(page)} />
            </>
          )}
        </article>
        <footer className="readingFooter">
          {index ? <div className="docsProduct" dangerouslySetInnerHTML={index.product} />
            : <ButtonLink href={home}>{labels.start}</ButtonLink>}
          {page.markdown && <a href={localUrl(page.markdown)} type="text/markdown">Markdown</a>}
          {!index && <a href={localUrl(privacyPath(locale))} hrefLang={locale}>{labels.privacy}</a>}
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
          <a href={localUrl(privacyPath(page.locale))} hrefLang={page.locale} title={analytics.privacyNotice}>{readingCopy[page.locale].privacy}</a>
          <Button size="touch" data-reject="">{analytics.reject}</Button>
          <Button size="touch" variant="accent" data-accept="">{analytics.accept}</Button>
        </div>
      </details>
    </div>
  );
}
