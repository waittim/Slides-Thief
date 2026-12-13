import { copy, type LocaleValue } from "./i18n.ts";
import { guidePath, homeLocales, homePath } from "./paths.ts";

export type Page = {
  kind: "home" | "doc" | "guides" | "guide";
  locale: LocaleValue;
  path: string;
  title: string;
  description: string;
  alternates: Partial<Record<LocaleValue, string>>;
  markdown?: string;
  heading: string;
};

const homes = Object.fromEntries(homeLocales.map((locale) => [locale, homePath(locale)]));
const guideLanguages = ["en", "zh-CN"] as const;
const guides = [
  {
    slug: "slide-photos-to-pdf",
    en: ["Turn lecture slide photos into one PDF", "Straighten a whole lecture, keep slides in order and choose the right page size for a screen or printed handout."],
    "zh-CN": ["如何把上课拍的 PPT 照片整理成一份 PDF", "从课堂后排拍下的课件也能拉正。了解怎样批量校正、调整页序，并分别为平板阅读和打印选择页面尺寸。"],
  },
  {
    slug: "perspective-correction",
    en: ["Correct perspective with four corners", "Fix a trapezoid-shaped photo using four handles. Check the aspect ratio, estimate a missing corner and avoid stretching the text."],
    "zh-CN": ["照片拍歪了，如何用四角做透视矫正", "从梯形照片恢复正面视角，借助放大镜对齐四角，判断比例是否正确，并处理画面边缘缺角的问题。"],
  },
  {
    slug: "heic-to-pdf",
    en: ["Convert iPhone HEIC photos to PDF locally", "Combine HEIC, HEIF and JPG photos in your browser. Learn how to handle large batches and keep portrait pages in proportion."],
    "zh-CN": ["如何在本地将 iPhone 的 HEIC 照片转为 PDF", "直接导入 HEIC、HEIF 和 JPG 照片，无需上传或预先转码。了解竖版文档的比例设置和大批量照片的处理方法。"],
  },
  {
    slug: "document-scanner",
    en: ["Scan a paper document in your browser", "Flatten a photographed page, reduce shadows and choose between color and black and white for a printable A4 or Letter PDF."],
    "zh-CN": ["用手机照片制作清晰的文档扫描件", "校正拍歪的纸张，减轻阴影，保留重要彩色标记，再按实际 A4 或 Letter 纸张大小导出 PDF。"],
  },
  {
    slug: "whiteboard-to-pdf",
    en: ["Save whiteboard notes as a PDF", "Capture a board without glare, keep colored markers legible and set a custom width-to-height ratio for wide boards."],
    "zh-CN": ["怎样把白板笔记拍清楚并保存成 PDF", "减少白板反光，按实际宽高比校正超宽白板，保留浅色笔迹和图表，再把多张会议记录按顺序合并。"],
  },
  {
    slug: "batch-slide-correction",
    en: ["Batch straighten slides from a fixed seat", "Reuse corners safely for a series of slides. Learn when to split a batch and how to review changed camera angles with the app or Python CLI."],
    "zh-CN": ["同一座位拍的 PPT 照片如何批量矫正", "用同一组角点处理固定机位的课件，找出拍摄角度改变的照片，复核异常页面，并用 Python CLI 重复处理整批照片。"],
  },
] as const;

const docs = [
  ["index", "Documentation", "Find guides to slide correction, browser input formats, Python batch processing, manual review and JSON reports."],
  ["faq", "Frequently asked questions", "Answers about photo privacy, supported formats, page sizes, languages, manual correction and enhancement settings."],
  ["cli", "Python CLI for slide correction", "Process a folder of slide photos with the Slides Thief command line. See supported inputs, output files, page ratios and all options."],
  ["examples", "Batch processing examples", "Run a 16:9 slide batch and repeat it with manually reviewed corner coordinates using the Slides Thief Python CLI."],
  ["output-schema", "JSON inputs and outputs", "Understand detection reports, review data, coordinate units and the file format for manual corner corrections."],
] as const;

export const pages: Page[] = [];
for (const locale of homeLocales) {
  const text = copy[locale];
  pages.push({
    kind: "home", locale, path: homePath(locale), alternates: homes, heading: text.emptyTitle,
    title: text.appTitle, description: text.appDescription, markdown: locale === "en" ? "index.md" : undefined,
  });
}
for (const locale of guideLanguages) {
  const zh = locale === "zh-CN";
  const heading = zh ? "照片校正与 PDF 导出教程" : "Photo correction and PDF guides";
  pages.push({
    kind: "guides", locale, path: guidePath(locale), heading, title: heading + " | Slides Thief",
    alternates: { en: guidePath("en"), "zh-CN": guidePath("zh-CN") },
    description: zh ? "根据照片类型选择适合的校正方式，整理课堂课件、纸质文档或白板笔记。" :
      "Choose a workflow for your photos, from a single paper page to an entire lecture or a series of whiteboard notes.",
  });
  for (const guide of guides) {
    const [heading, description] = guide[locale];
    const slug = guide.slug + "/";
    pages.push({
      kind: "guide", locale, path: homePath(locale) + slug, heading, description, title: heading + " | Slides Thief",
      alternates: { en: slug, "zh-CN": homePath("zh-CN") + slug },
    });
  }
}
for (const [slug, heading, description] of docs) {
  pages.push({
    kind: "doc", locale: "en", path: slug === "index" ? "docs/" : "docs/" + slug + "/",
    title: heading + " | Slides Thief", heading, description, alternates: {}, markdown: "docs/" + slug + ".md",
  });
}

export const pageByPath = new Map(pages.map((page) => [page.path, page]));
