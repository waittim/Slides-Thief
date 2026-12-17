import { guideExample, type Page } from "./catalog";
import { homeSchema, ogLocale } from "./home";
import { localUrl, publicUrl } from "./paths";

const themeScript = `try{var p=JSON.parse(localStorage.getItem("slides_thief_user_preferences")||"{}");if(p.theme==="dark"||p.theme==="light"||p.theme==="auto"){document.documentElement.dataset.theme=p.theme;}}catch(e){}`;
const viewport = "width=device-width, initial-scale=1, viewport-fit=cover";

export function DocumentHead({ page, staticBuild = false, urlFor = localUrl }: { page: Page; staticBuild?: boolean; urlFor?: typeof localUrl }) {
  const { title, locale, description, path, alternates, markdown } = page;
  const url = publicUrl(path);
  const isApp = page.kind === "home";
  const cover = page.kind === "guide" ? guideExample(page).after : { path: "og-image.png", width: 1024, height: 537, alt: "Slides Thief" };
  const image = publicUrl(cover.path);
  const schema = isApp ? homeSchema(locale) : {
    "@context": "https://schema.org",
    "@type": page.kind === "guide" ? "TechArticle" : "WebPage",
    name: page.heading, headline: page.heading, url, description, inLanguage: locale,
    image: page.kind === "guide" ? image : undefined,
    ...(page.kind === "privacy" ? {
      dateModified: "2026-12-16",
      isPartOf: { "@id": publicUrl("#software") },
      publisher: { "@type": "Person", name: "Zekun Wang" },
    } : { about: { "@id": publicUrl("#software") } }),
    author: { "@type": "Person", name: "Zekun Wang" },
  };

  return (
    <>
      {staticBuild ? (
        <>
          <meta charSet="utf-8" />
          <meta name="viewport" content={viewport} />
        </>
      ) : (
        <script dangerouslySetInnerHTML={{ __html: `document.querySelector('meta[name="viewport"]')?.setAttribute("content", ${JSON.stringify(viewport)});` }} />
      )}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="application-name" content="Slides Thief" />
      <meta name="author" content="Zekun Wang" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />
      {Object.entries(alternates).map(([lang, alternate]) =>
        <link key={lang} rel="alternate" hrefLang={lang} href={publicUrl(alternate)} />
      )}
      <link rel="alternate" hrefLang="x-default" href={publicUrl(alternates.en)} />
      {markdown && <link rel="alternate" href={urlFor(markdown)} type="text/markdown" title="Markdown" />}
      <link rel="describedby" href={urlFor("llms.txt")} type="text/plain" title="LLM site index" />
      <link rel="service-doc" href={urlFor("llms-full.txt")} type="text/plain" title="Full agent reference" />
      <link rel="sitemap" href={urlFor("sitemap.xml")} type="application/xml" />
      <link rel="icon" href={urlFor("favicon.svg")} />
      <link rel="apple-touch-icon" href={urlFor("apple-touch-icon.png")} />
      <link rel="mask-icon" href={urlFor("safari-pinned-tab.svg")} color="#20211f" />
      {isApp ? (
        <>
          <link rel="manifest" href={urlFor("manifest.webmanifest")} />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
          <meta name="apple-mobile-web-app-title" content="Slides Thief" />
        </>
      ) : (
        <>
          {staticBuild && <link rel="stylesheet" href={urlFor("ui.css")} />}
          <link rel="stylesheet" href={urlFor("reading.css")} />
          <script defer src={urlFor("reading-preferences.js")} />
        </>
      )}
      <meta name="theme-color" content="#20211f" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Slides Thief" />
      <meta property="og:locale" content={ogLocale[locale]} />
      <meta property="og:type" content={page.kind === "guide" ? "article" : "website"} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(cover.width)} />
      <meta property="og:image:height" content={String(cover.height)} />
      <meta property="og:image:alt" content={cover.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {page.kind === "guide" && <meta name="twitter:image:alt" content={cover.alt} />}
      <script type="application/ld+json" id={isApp ? "app-schema" : undefined}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    </>
  );
}
