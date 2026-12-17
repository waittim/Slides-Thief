# Slides Thief Web

Slides Thief Web is the browser-only version of Slides Thief. Users can open it
directly at:

[https://slidesthief.com/](https://slidesthief.com/)

The app processes photos, adjusts slide corners, and generates a PDF locally in
the browser. It does not require installation and does not upload source photos
to a server. The editor and reading pages share one analytics choice.
Change it in About or under Usage analytics on a guide or documentation page. See [Privacy](../docs/privacy.md) for details.

## User Features

<!-- BEGIN GENERATED: formats-en -->
| Format | Web app | CLI |
| --- | --- | --- |
| JPEG / JPG | Yes | Yes |
| PNG | Yes | Yes |
| WebP | Yes | No |
| TIFF | No | Yes |
| HEIC / HEIF | Yes | Yes |
<!-- END GENERATED: formats-en -->

- HEIC/HEIF files are converted to JPEG in the browser before the existing slide
  processing pipeline runs.
- Automatic hybrid slide-boundary detection in a Web Worker.
- Manual four-corner correction on a canvas.
- Browser-local PDF generation with `pdf-lib`.
<!-- BEGIN GENERATED: web-summary-en -->
Web PDF pages can match the source, use physical A4, A3, Letter paper in either orientation, or use custom pixel dimensions.
<!-- END GENERATED: web-summary-en -->
- Source and output ratio presets are defined in [`metadata/product.json`](../metadata/product.json) and generated into the web and CLI runtimes.
- No server persistence and no upload endpoint.

Large HEIC/HEIF batches can take longer to start because browser-side decoding
uses a JavaScript/WASM converter instead of a native image decoder.

## Local Development

Use Node.js 22.13 or newer, then install dependencies once:

```bash
npm ci
```

The development server uses the Vinext/Cloudflare/Vite app stack. GitHub Pages
uses the dedicated static Vite entry in `pages/`.

```bash
npm run dev
npm run build
npm run build:pages
npm run preview:pages
npm test
```

## GitHub Pages

GitHub Pages uses the static build target:

```bash
npm run build:pages
```

The generated files are written to `dist-pages/`. This repository defaults to
`/Slides-Thief/` as its local base path. The deployment workflow sets
`GITHUB_PAGES_BASE=/` for the custom domain. Set the same value locally
to preview the production URL layout.

Publishing is handled by `.github/workflows/deploy-pages.yml`. In the GitHub
repository, keep Settings -> Pages -> Build and deployment -> Source set to
GitHub Actions, then push to `main`.

## Search and public pages

Both builds use the routes in `app/catalog.ts`, the same head tags and the same
React workspace. The Pages build prerenders the initial HTML before hydration.
Guides and docs in the static build work without the application bundle.

- Keep language URLs stable. The root is the default entry. Named language paths
  override browser and saved language preferences. Language changes keep the
  current photos in memory.
- Edit English guides in `content/` and English reference docs in `../docs/`.
  Other languages use `content/<locale>/` for guides and `content/<locale>/docs/`
  for reference pages. Page titles, descriptions and labels live in
  `content/<locale>.ts`. Use the English route in Markdown links. The renderer
  resolves it in the current language. Keep published heading IDs in translated
  docs with a suffix such as `{#ratios}`. Keep CLI commands, options and
  defaults in sync with the English reference.
- Regenerate the public Markdown copies with `python3 scripts/generate_product_metadata.py`
  from the repository root. Run `node scripts/export-guide-images.mjs` in `site/`
  to recreate the comparisons and sample PDFs from the built-in sample and
  [teaching fixtures](scripts/guide-inputs/README.md).
- Edit the nine privacy translations in `content/privacy/`. The About dialog and
  static notices share this copy. Run `npm run privacy` after changing the copy,
  date or shared header, and include the generated HTML in the change.
  The English URL stays at `/privacy.html`. Other locales use their existing
  prefix, for example `/zh-cn/privacy.html`.
- Run `npm run sitemap` after adding routes. Both builds check for drift.
  `npm run test:pages` validates internal links, fragment targets, canonical URLs
  and reciprocal language annotations, including the default language.
- Google Search Console verifies the HTTPS site using a public HTML file under
  `public/google*.html`. Keep the original name and contents available at the
  site root across deployments. This works independently of analytics consent.
- Keep HTTPS enforcement enabled in Pages. After deployment inspect
  [the sitemap](https://slidesthief.com/sitemap.xml) and a localized guide in
  [Search Console](https://search.google.com/search-console). Compare non-brand
  clicks, impressions and CTR by page over comparable periods. In GA4, enabled
  editor page views use only known language paths. Query strings, fragments and
  referrers are excluded. Reading pages use their catalog paths and a small
  script that runs independently of the editor. The standalone privacy notice
  has no analytics script.
- A saved refusal prevents loading GA4. In the EEA, UK and Switzerland, and
  when the location is unknown or the lookup fails, Consent Mode denies
  analytics storage and blocks app events until acceptance. All other
  identified regions default to full measurement. Consent
  expires in 180 days. A refusal persists until changed or local data is cleared.
  Keep advertising consent denied in every mode.

## Agent discovery

GitHub Pages cannot set custom HTTP `Link` headers. Both builds instead advertise
machine-readable surfaces with HTML `<link>` tags:

- `alternate` (`text/markdown`) → `/index.md` on the home page, `/privacy.md` on the English privacy notice
- `describedby` → `/llms.txt`
- `service-doc` → `/llms-full.txt`
- `sitemap` → `/sitemap.xml`

`/llms.txt` is a v2 file list. Its documentation links point at markdown under
`/docs/`, published from `docs/` by `scripts/generate_product_metadata.py`.
`/docs/llms.txt` is the more specific index for that directory.
