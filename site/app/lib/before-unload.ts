import type { ExportArtifact, ExportFormat } from "./types";

export interface ShouldWarnOnUnloadParams {
  slideCount: number;
  isBusy: boolean;
  hasExported: boolean;
}

/**
 * Determines whether the user should be warned before unloading/refreshing the page.
 *
 * Rules:
 * 1. If there are no slides loaded (slideCount === 0), never warn.
 * 2. If the application is actively busy (detecting, exporting, etc.), always warn.
 * 3. If slides are loaded and have not been freshly exported, warn the user.
 * 4. If slides have been exported and no subsequent edits were made, do not warn.
 */
export function shouldWarnOnUnload({
  slideCount,
  isBusy,
  hasExported,
}: ShouldWarnOnUnloadParams): boolean {
  if (slideCount <= 0) {
    return false;
  }
  if (isBusy) {
    return true;
  }
  return !hasExported;
}

/** A partial export leaves the skipped photos unsaved. */
export function hasFreshExport(
  exportArtifacts: Partial<Record<ExportFormat, Pick<ExportArtifact, "isStale" | "pageCount">>> | undefined,
  slideCount: number,
): boolean {
  return [exportArtifacts?.pdf, exportArtifacts?.jpg].some(
    (artifact) => artifact && !artifact.isStale && artifact.pageCount === slideCount,
  );
}

/**
 * Standard beforeunload event handler that triggers the browser's native confirmation dialog.
 */
export function handleBeforeUnloadEvent(event: BeforeUnloadEvent): string {
  event.preventDefault();
  event.returnValue = "";
  return "";
}
