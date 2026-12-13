import { isAppErrorCode } from "./errors.ts";
import { homePath, localeForPath, localUrl, publicUrl } from "../paths.ts";

export const GA_MEASUREMENT_ID = "G-74RGGMV3PH";

export type AnalyticsMode = "off" | "cookieless" | "full";
const initialized = new WeakMap<Window, AnalyticsMode>();

export interface GtagWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (command: string, action: string | Date, params?: Record<string, unknown> | boolean) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
}

const ERROR_TYPES = new Set([
  "worker_failure",
  "slide_error",
  "worker_error",
  "export_worker_error",
  "export_worker_failure",
]);

export function isTelemetryOptedOut(): boolean {
  if (typeof window === "undefined") return true;
  return (window as unknown as GtagWindow)[`ga-disable-${GA_MEASUREMENT_ID}`] !== false;
}

function removeAnalyticsCookies() {
  try {
    for (const cookie of (document.cookie ?? "").split(";")) {
      const name = cookie.trim().split("=", 1)[0];
      if (name !== "_ga" && !name.startsWith("_ga_")) continue;
      document.cookie = name + "=; Max-Age=0; Path=/";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=.slidesthief.com";
    }
  } catch {
    // Cookie access can be blocked independently of script execution.
  }
}

function editorPath() {
  const pathname = window.location?.pathname ?? "/";
  const base = localUrl("");
  const relative = pathname.startsWith(base) ? pathname.slice(base.length) : "";
  return homePath(localeForPath(relative) ?? "en");
}

/** The optional reading path comes from the rendered catalog, never a visitor URL. */
export function setTelemetryMode(mode: AnalyticsMode, readingPath?: string): void {
  if (typeof window === "undefined") return;
  const target = window as unknown as GtagWindow;
  const previous = initialized.get(window);
  target[`ga-disable-${GA_MEASUREMENT_ID}`] = mode === "off";
  if (previous === mode) return;
  const consent = {
    analytics_storage: mode === "full" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };

  if (mode === "off") {
    // Disable collection before revoking storage. A saved refusal never creates a tag.
    if (previous) {
      initialized.set(window, mode);
      target.gtag?.("consent", "update", consent);
    }
    removeAnalyticsCookies();
    return;
  }
  initialized.set(window, mode);
  if (previous) {
    // Consent transitions must not trigger another config / automatic page view.
    target.gtag?.("consent", "update", consent);
    return;
  }

  target.dataLayer ??= [];
  target.gtag ??= function () {
    // eslint-disable-next-line prefer-rest-params
    target.dataLayer?.push(arguments);
  };
  target.gtag("consent", "default", consent);
  target.gtag("set", "ads_data_redaction", true);
  target.gtag("js", new Date());
  target.gtag("config", GA_MEASUREMENT_ID, {
    page_location: publicUrl(readingPath ?? editorPath()),
    page_title: "Slides Thief",
    page_referrer: "",
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  if (!document.querySelector(`script[data-analytics-id="${GA_MEASUREMENT_ID}"]`)) {
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.dataset.analyticsId = GA_MEASUREMENT_ID;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.append(script);
  }
}

function safeCount(value: unknown): number | undefined {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : undefined;
}

/** Restrict app-generated events to fixed names and non-identifying parameters. */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (isTelemetryOptedOut() || initialized.get(window) !== "full") return;
  const gtag = (window as unknown as GtagWindow).gtag;
  if (typeof gtag !== "function") return;

  if (name === "image_import") {
    const count = safeCount(params.count);
    if (count === undefined || typeof params.has_heif !== "boolean") return;
    gtag("event", name, { count, has_heif: params.has_heif });
  } else if (name === "pdf_export_success" || name === "jpg_export_success") {
    const pageCount = safeCount(params.page_count);
    if (pageCount === undefined) return;
    gtag("event", name, { page_count: pageCount });
  } else if (name === "corner_adjusted" || name === "download_started") {
    gtag("event", name);
  } else if (name === "processing_error") {
    const errorType = ERROR_TYPES.has(params.error_type as string) ? params.error_type : "unknown";
    const errorCode = isAppErrorCode(params.error_code) ? params.error_code : "unknown";
    gtag("event", name, { error_type: errorType, error_code: errorCode });
  }
}
