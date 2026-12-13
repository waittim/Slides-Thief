import { requiresAnalyticsConsent } from "./analyticsPolicy";
import {
  ANALYTICS_CONSENT_VERSION,
  PREFERENCES_STORAGE_KEY,
  loadStoredPreferences,
  resolveAnalyticsMode,
  saveStoredPreferences,
} from "./preferenceStorage";
import { setTelemetryMode, type AnalyticsMode } from "./telemetry";

/** One session per document. The editor and static articles share the same storage and rules. */
export function startAnalytics(onChange: (mode: AnalyticsMode) => void, readingPath?: string) {
  let pending: AbortController | undefined;
  let consentRequired: boolean | null = null;
  let current: AnalyticsMode | null = null;

  function apply(mode: AnalyticsMode) {
    if (mode === current) return;
    current = mode;
    setTelemetryMode(mode, readingPath);
    onChange(mode);
  }

  function refresh() {
    const mode = resolveAnalyticsMode(loadStoredPreferences(), consentRequired);
    if (mode !== null) {
      pending?.abort();
      pending = undefined;
      apply(mode);
      return;
    }
    if (pending) return;
    // A cleared preference cannot leave previously granted cookies enabled.
    if (current !== null) apply("cookieless");
    const controller = new AbortController();
    pending = controller;
    void requiresAnalyticsConsent(controller.signal).then((required) => {
      if (controller.signal.aborted) return;
      pending = undefined;
      consentRequired = required;
      refresh(); // Re-read in case a different tab made a choice during the lookup.
    });
  }

  function choose(granted: boolean) {
    pending?.abort();
    pending = undefined;
    saveStoredPreferences({
      ...loadStoredPreferences(),
      version: 3,
      telemetry: granted,
      analyticsConsent: { version: ANALYTICS_CONSENT_VERSION, granted, decidedAt: new Date().toISOString() },
    });
    apply(granted ? "full" : "off");
  }

  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key === PREFERENCES_STORAGE_KEY) refresh();
  }
  function onPageShow(event: PageTransitionEvent) {
    if (event.persisted) refresh();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener("pageshow", onPageShow);
  refresh();
  return {
    choose,
    dispose() {
      pending?.abort();
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onPageShow);
    },
  };
}
