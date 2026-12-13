import { Marked, Renderer, type Tokens } from "marked";
import { pages, type Page } from "./catalog";
import { guidePath, homePath, localUrl, publicUrl } from "./paths";
import { analyticsConsentCopy, copy } from "./i18n";

// Only checked-in documents enter the renderer. Never render user input here.
const docs = import.meta.glob<string>("../../docs/{index,cli,examples,faq,output-schema}.md", { eager: true, query: "?raw", import: "default" });
const articles = import.meta.glob<string>("../content/**/*.md", { eager: true, query: "?raw", import: "default" });

class DocRenderer extends Renderer {
  heading(token: Tokens.Heading) {
    const id = token.text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/-$/, "");
    return super.heading(token).replace(">", ' id="' + id + '">');
  }

  link(token: Tokens.Link) {
    const link = new URL(token.href, publicUrl("docs/"));
    if (!["https:", "mailto:"].includes(link.protocol)) return this.parser.parseInline(token.tokens);
    if (link.origin === new URL(publicUrl("")).origin) {
      const path = link.pathname.slice(1);
      const target = pages.find((entry) => entry.markdown === path)?.path;
      const file = path === "metadata/product.json" ? "product-metadata.json" : path;
      token.href = localUrl(target ?? (path === "docs/privacy.md" ? "privacy.html" : file)) + link.hash;
    }
    return super.link(token);
  }

  html() { return ""; }
}

const markdown = new Marked().setOptions({ renderer: new DocRenderer() });

function bodyHtml(page: Page) {
  const source = page.markdown ? docs["../../" + page.markdown] : articles["../content/" + page.path.slice(0, -1) + ".md"];
  if (!source) throw new Error("Missing content for " + page.path);
  const body = source.replace(/^# [^\n]+\n/, "").replace(/<!-- .*? -->\n/g, "");
  return markdown.parse(body, { async: false });
}

function Example({ zh }: { zh: boolean }) {
  return (
    <figure className="comparison">
      <div>
        {/* Static examples are exported by the same browser pipeline as the editor. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={localUrl("examples/angled.webp")} width="960" height="640"
          alt={zh ? "斜拍的投影画面呈梯形，四周有深色背景" : "An angled projection with a dark border around the slide"} />
        <span>{zh ? "校正前" : "Before"}</span>
      </div>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={localUrl("examples/corrected.webp")} width="960" height="540"
          alt={zh ? "四边已对齐的 16:9 幻灯片，图表和文字恢复正常比例" : "The same slide straightened to 16:9 with level text and charts"} />
        <span>{zh ? "校正后" : "After"}</span>
      </div>
      <figcaption>{zh ? "内置示例图经四角校正后的效果。打开工具，选择“尝试示例图片”即可练习。" :
        "The built-in sample after four-corner correction. Choose Try Sample Image in the editor to practice."}</figcaption>
    </figure>
  );
}

function ReadingContent({ page }: { page: Page }) {
  const { locale, heading, kind, alternates } = page;
  const text = copy[locale];
  const zh = locale === "zh-CN";
  const other = zh ? "en" : "zh-CN";
  const home = localUrl(homePath(locale));
  const open = zh ? "打开工具" : "Open editor";
  const isGuide = kind === "guide";
  return (
    <div className="readingContent">
      <header className="siteHeader">
        <div className="siteHeaderInner">
          <a className="brand" href={home}><span className="brandMark" aria-hidden="true">ST</span>Slides Thief</a>
          {alternates[other] && <a href={localUrl(alternates[other])} hrefLang={other} lang={other}>{zh ? "English" : "简体中文"}</a>}
          <a className="backLink" href={home}>{open}</a>
        </div>
      </header>
      <main className="readingMain">
        <nav className="readingNav" aria-label={zh ? "站内导航" : "Site navigation"}>
          <a href={localUrl(guidePath(locale))} aria-current={kind === "guides" ? "page" : undefined}>{text.guides}</a>
          <a href={localUrl("docs/")} hrefLang="en" aria-current={page.path === "docs/" ? "page" : undefined}>{text.docs}</a>
          <a href={localUrl("docs/faq/")} hrefLang="en" aria-current={page.path === "docs/faq/" ? "page" : undefined}>{text.faq}</a>
          <a href={localUrl("docs/cli/")} hrefLang="en" aria-current={page.path === "docs/cli/" ? "page" : undefined}>CLI</a>
        </nav>
        <article>
          <h1>{heading}</h1>
          {kind !== "doc" && <p className="readingLead">{page.description}</p>}
          {(kind === "guides" || isGuide) && <Example zh={zh} />}
          {kind === "guides" ? (
            <ul className="guideIndex">
              {pages.filter((entry) => entry.kind === "guide" && entry.locale === locale).map((entry) => (
                <li key={entry.path}>
                  <h2><a href={localUrl(entry.path)}>{entry.heading}</a></h2>
                  <p>{entry.description}</p>
                </li>
              ))}
            </ul>
          ) : <div className="readingBody" dangerouslySetInnerHTML={{ __html: bodyHtml(page) }} />}
        </article>
        <footer className="readingFooter">
          <a href={home}>{zh ? "开始校正照片" : "Straighten your photos"}</a>
          {page.markdown && <a href={localUrl(page.markdown)} type="text/markdown">Markdown</a>}
          <a href={localUrl("privacy.html")} hrefLang="en">{zh ? "隐私说明" : "Privacy"}</a>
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
  const zh = page.locale === "zh-CN";
  return (
    <div className="readingLayout">
      <ReadingContent page={page} />
      <details id="reading-analytics" className="readingAnalytics" hidden data-analytics-path={page.path}
        data-full={text.telemetryEnabled} data-off={text.telemetryDisabled} data-cookieless={analytics.limited}>
        <summary>{analytics.title} · <span /></summary>
        <p>{zh
          ? "接受后 Google Analytics 可使用统计 Cookie。美国、澳大利亚和新西兰默认开启，其他及未知地区选择前仅向 Google 发送无 Cookie 访问测量信号。拒绝后停止统计。"
          : "Accept to allow Google Analytics cookies. They are on by default in the US, Australia and New Zealand. Elsewhere, including unknown locations, Google receives only cookieless visit signals until you choose. Reject to stop analytics."}
        </p>
        <div>
          <a href={localUrl("privacy.html")} hrefLang="en">{analytics.privacyNotice}</a>
          <button type="button" data-reject="">{analytics.reject}</button>
          <button type="button" data-accept="">{analytics.accept}</button>
        </div>
      </details>
    </div>
  );
}
