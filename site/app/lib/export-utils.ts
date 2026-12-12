import type { Quad } from "../detection/types";
import { stripFileExtension } from "../filename.ts";
import type { ManualQuads } from "../schemas";
import { parseManualQuads, validateManualQuadForImage } from "../schemas/validators.ts";
import { AppError } from "./errors.ts";
import type { SlideItem } from "./types";

function duplicateEntry(name: string) {
  return new AppError("corners-import-duplicate", `Manual corners contain duplicate entries for ${JSON.stringify(name)}.`, { name });
}

export function exportManualQuads(slides: SlideItem[]): ManualQuads {
  const result: ManualQuads = Object.create(null);
  for (const slide of slides) {
    if (!slide.quad) continue;
    if (Object.hasOwn(result, slide.name)) throw duplicateEntry(slide.name);
    result[slide.name] = validateManualQuadForImage(slide.quad, slide.name, slide.width, slide.height);
  }
  return parseManualQuads(result);
}

function indexSlides(slides: SlideItem[], keyOf: (slide: SlideItem) => string) {
  const index = new Map<string, SlideItem | null>();
  for (const slide of slides) {
    const key = keyOf(slide);
    index.set(key, index.has(key) ? null : slide);
  }
  return index;
}

/** Match all entries before applying any edit. A null match is ambiguous and cannot fall through. */
export function matchManualQuads(slides: SlideItem[], manualQuads: ManualQuads): Map<string, Quad> {
  if (!slides.length) throw new AppError("corners-import-no-images", "Import images before importing corner coordinates.");
  const indexes = [
    indexSlides(slides, (slide) => slide.name),
    indexSlides(slides, (slide) => stripFileExtension(slide.name)),
    // Account for failed conversions too, so a legacy JPEG key cannot
    // accidentally select the only successfully converted image.
    indexSlides(slides, (slide) => slide.file.name.replace(/\.(heic|heif)$/i, ".jpg")),
  ];
  const matched = new Map<string, Quad>();
  for (const [key, quad] of Object.entries(manualQuads)) {
    const slide = indexes.find((index) => index.has(key))?.get(key);
    if (slide === null) {
      throw new AppError("corners-import-ambiguous", `Multiple images match ${JSON.stringify(key)}. Use the full original filename.`, { name: key });
    }
    if (!slide) {
      throw new AppError("corners-import-no-match", `No loaded image matches manual corners for ${JSON.stringify(key)}.`, { name: key });
    }
    if (matched.has(slide.id)) throw duplicateEntry(slide.name);
    if (slide.width <= 0 || slide.height <= 0) {
      throw new AppError("corners-import-dimensions-not-ready", `Image dimensions are not ready for ${JSON.stringify(slide.name)}.`, { name: slide.name });
    }
    matched.set(slide.id, validateManualQuadForImage(quad, slide.name, slide.width, slide.height));
  }
  if (!matched.size) throw new AppError("corners-import-empty", "The manual corner file does not contain any entries.");
  return matched;
}
