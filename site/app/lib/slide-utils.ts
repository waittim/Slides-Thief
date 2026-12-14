import type { Quad } from "../detection/types.ts";
import type { LocaleCopy, LocaleValue, ReviewUiCopy } from "../i18n.ts";
import { outputPageRatioValue, sourceFormatRatioValue } from "../ratio.ts";
import {
  loadImage,
} from "./canvas-utils.ts";
import { renderPerspectivePage } from "./perspective-render.ts";
import {
  AppError,
  heifExtensions,
  heifMimeTypes,
  supportedExtensions,
  supportedMimeTypes,
  type HandlePosition,
  type Settings,
  type SlideItem,
} from "./types.ts";

export function makeId(file: File, index: number) {
  return `${index}-${file.name}-${file.lastModified}-${file.size}`;
}

export function hasExtension(file: File, extensions: ReadonlyArray<string>) {
  const lower = file.name.toLowerCase();
  return extensions.some((ext) => lower.endsWith(ext));
}

export {
  stripFileExtension,
  truncateMiddle,
  displayFileName,
  type MiddleTruncateOptions,
  type DisplayFileNameOptions,
  DISPLAY_FILENAME_MAX_LENGTH_DESKTOP,
  DISPLAY_FILENAME_MAX_LENGTH_MOBILE,
} from "../filename.ts";

export function isHeifImage(file: File) {
  return hasExtension(file, heifExtensions) || heifMimeTypes.has(file.type.toLowerCase());
}

export function isSupported(file: File) {
  return hasExtension(file, supportedExtensions) || supportedMimeTypes.has(file.type.toLowerCase());
}

export function jpegNameFor(file: File) {
  return /\.(heic|heif)$/i.test(file.name) ? file.name.replace(/\.(heic|heif)$/i, ".jpg") : `${file.name}.jpg`;
}

export function messageFromError(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string") return message;
    try {
      return JSON.stringify(error);
    } catch {
      return String(error);
    }
  }
  return String(error);
}

export function canvasToJpegBlob(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new AppError("canvas-encode-failed", "Canvas could not encode the image as JPEG."));
      },
      "image/jpeg",
      quality,
    );
  });
}

export async function nativeDecodeToJpeg(file: File, quality: number) {
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new AppError("canvas-not-available", "Canvas is not available in this browser.");
    ctx.drawImage(bitmap, 0, 0);
    return canvasToJpegBlob(canvas, quality);
  } finally {
    bitmap.close();
  }
}

export async function normalizeImageFile(file: File) {
  if (!isHeifImage(file)) return file;

  let jpeg: Blob;
  try {
    jpeg = await nativeDecodeToJpeg(file, 0.92);
  } catch {
    try {
      const { heicTo } = await import("heic-to/csp");
      jpeg = await heicTo({ blob: file, type: "image/jpeg", quality: 0.92 });
    } catch (error) {
      throw new AppError(
        "heif-conversion-failed",
        `Could not convert ${file.name} from HEIC/HEIF: ${messageFromError(error)}`,
        { name: file.name, error: messageFromError(error) },
      );
    }
  }

  return new File([jpeg], jpegNameFor(file), {
    type: "image/jpeg",
    lastModified: file.lastModified,
  });
}

export function formatDecimal(value: number, digits: number, locale: LocaleValue = "en") {
  return value.toLocaleString(locale, {
    useGrouping: false,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatBytes(size: number, locale: LocaleValue = "en") {
  const units = locale === "fr" ? ["o", "ko", "Mo"] : ["B", "KB", "MB"];
  const index = size < 1024 ? 0 : size < 1024 * 1024 ? 1 : 2;
  return `${formatDecimal(size / 1024 ** index, index === 0 ? 0 : 1, locale)} ${units[index]}`;
}

export function confidenceText(value: number, locale: LocaleValue = "en") {
  return value ? formatDecimal(value, 2, locale) : "-";
}

export function confidenceSummary(
  slide: SlideItem,
  text: LocaleCopy,
  reviewText: ReviewUiCopy,
): { label: string; tooltip?: string } {
  if (slide.status !== "ready" && !slide.confidence) {
    return { label: "-", tooltip: undefined };
  }
  const score = formatDecimal(slide.confidence ?? 0, 2, text.locale);
  const tooltip = `${text.confidence}: ${score}`;
  const status = slide.needsReview ? reviewText.reviewSuggested : reviewText.confidenceGood;
  return {
    label: `${score} (${status})`,
    tooltip,
  };
}

export function cloneQuad(quad: Quad): Quad {
  return quad.map((point) => [point[0], point[1]]) as Quad;
}

export function quadHandlePositions(quad: Quad, padX: number, padY: number, scale: number): HandlePosition[] {
  return quad.map(([x, y]) => ({
    left: (padX + x) * scale,
    top: (padY + y) * scale,
  }));
}

export {
  clampQuadCoordinate,
  extrapolateCorner,
  maxQuadOutside,
  QUAD_OUTSIDE_RATIO,
  type ExtrapolateCornerOptions,
} from "./perspective.ts";

export { adaptQuadToDimensions, applyQuadToSlide } from "./slide-transitions.ts";

export async function resolveSlideDimensions(slide: SlideItem): Promise<{ width: number; height: number }> {
  if (slide.width > 0 && slide.height > 0) {
    return { width: slide.width, height: slide.height };
  }
  if (slide.url) {
    try {
      const img = await loadImage(slide.url);
      return { width: img.naturalWidth, height: img.naturalHeight };
    } catch {
      // Fallback
    }
  }
  return { width: 0, height: 0 };
}

export function outputRatio(settings: Settings, sourceRatio: number) {
  return settings.height
    ? settings.width / settings.height
    : outputPageRatioValue(settings.outputPageRatio, sourceRatio);
}

export function resolvedSlideRatio(slide: SlideItem, settings: Settings) {
  return sourceFormatRatioValue(settings);
}

export async function buildAdjustedThumbnail(slide: SlideItem, quad: Quad, settings: Settings) {
  const image = await loadImage(slide.url);
  const sourceScale = Math.min(1, 1000 / image.naturalWidth);
  const sourceWidth = Math.max(1, Math.round(image.naturalWidth * sourceScale));
  const sourceHeight = Math.max(1, Math.round(image.naturalHeight * sourceScale));
  const sourceCanvas = document.createElement("canvas");
  sourceCanvas.width = sourceWidth;
  sourceCanvas.height = sourceHeight;
  const sourceCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
  if (!sourceCtx) throw new Error("Cannot render thumbnail in this browser.");
  sourceCtx.drawImage(image, 0, 0, sourceWidth, sourceHeight);
  const source = sourceCtx.getImageData(0, 0, sourceWidth, sourceHeight);

  const sourceRatio = resolvedSlideRatio(slide, settings);
  const outWidth = 160;
  const outHeight = Math.max(1, Math.round(outWidth / outputRatio(settings, sourceRatio)));
  const outputCanvas = document.createElement("canvas");
  outputCanvas.width = outWidth;
  outputCanvas.height = outHeight;
  const outputCtx = outputCanvas.getContext("2d");
  if (!outputCtx) throw new Error("Cannot render thumbnail in this browser.");
  const scaledQuad = quad.map(([x, y]) => [x * sourceScale, y * sourceScale]) as Quad;
  const rendered = renderPerspectivePage(source, scaledQuad, {
    outputWidth: outWidth,
    outputHeight: outHeight,
    sourceRatio,
    fillColor: settings.fillColor,
    enhancement: settings.enhancement,
    interpolation: "nearest",
  });
  const output = outputCtx.createImageData(rendered.width, rendered.height);
  output.data.set(rendered.data);
  outputCtx.putImageData(output, 0, 0);
  return outputCanvas.toDataURL("image/png");
}

export function cloneSlides(items: SlideItem[]): SlideItem[] {
  return items.map((slide) => ({
    ...slide,
    quad: slide.quad ? cloneQuad(slide.quad) : null,
    autoDetection: slide.autoDetection
      ? {
          ...slide.autoDetection,
          quad: cloneQuad(slide.autoDetection.quad),
          reviewReasons: [...slide.autoDetection.reviewReasons],
        }
      : null,
    reviewReasons: [...slide.reviewReasons],
  } as SlideItem));
}

export function isIOSUserAgent(
  userAgent?: string,
  platform?: string,
  maxTouchPoints?: number,
): boolean {
  if (typeof window === "undefined" && !userAgent) return false;
  const ua = userAgent ?? (typeof window !== "undefined" ? window.navigator.userAgent : "");
  const plat = platform ?? (typeof window !== "undefined" ? window.navigator.platform : "");
  const touchPoints =
    maxTouchPoints !== undefined
      ? maxTouchPoints
      : typeof window !== "undefined"
        ? window.navigator.maxTouchPoints
        : 0;
  return /iPad|iPhone|iPod/.test(ua) || (plat === "MacIntel" && touchPoints > 1);
}

export function triggerDownload(url: string, filename: string, isIOS = false) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (isIOS) {
    try {
      window.open(url, "_blank");
    } catch {
      // ignore popup blocking errors
    }
    return;
  }
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  if (link.remove) {
    link.remove();
  } else if (link.parentNode) {
    link.parentNode.removeChild(link);
  }
}

export { exportManualQuads } from "./export-utils.ts";
