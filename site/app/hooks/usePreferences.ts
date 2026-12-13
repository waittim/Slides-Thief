import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { syncHomeLanguage } from "../home";
import { localUrl } from "../paths";
import type { LocaleValue } from "../i18n";
import { copy, detectBrowserLocale } from "../i18n";
import { loadStoredPreferences, saveStoredPreferences, type StoredPreferences } from "../lib/preferenceStorage";
import { startAnalytics } from "../lib/analyticsSession";
import type { AnalyticsMode } from "../lib/telemetry";
import { defaultSettings, type Settings, type ThemeValue } from "../lib/types";

const MOBILE_BREAKPOINT = "(max-width: 834px)";

export function usePreferences(markExportStale: () => void, initialLocale: LocaleValue) {
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [inspectorCollapsed, setInspectorCollapsed] = useState(false);
  const [pdfBaseName, setPdfBaseName] = useState("flattened_slides");
  const [theme, setTheme] = useState<ThemeValue>("auto");
  const [locale, setLocale] = useState<LocaleValue>(initialLocale);
  const [analyticsMode, setAnalyticsMode] = useState<AnalyticsMode | null>(null);
  const analyticsRef = useRef<ReturnType<typeof startAnalytics> | null>(null);

  const localeRef = useRef<LocaleValue>(initialLocale);
  const explicitLocaleRef = useRef<LocaleValue | null>(null);
  const themeRef = useRef<ThemeValue>("auto");
  const pdfBaseNameRef = useRef("flattened_slides");
  const preferencesLoadedRef = useRef(false);
  const settingsRef = useRef<Settings>(defaultSettings);
  const settingsMenuRef = useRef<HTMLDetailsElement | null>(null);
  const moreSettingsRef = useRef<HTMLDetailsElement | null>(null);
  const fixedLanguageRef = useRef(false);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pdfBaseNameRef.current = pdfBaseName;
  }, [pdfBaseName]);

  const savePreferences = useCallback((overrides?: Partial<StoredPreferences>) => {
    const stored = loadStoredPreferences();
    saveStoredPreferences({
      version: 3,
      theme: overrides?.theme ?? themeRef.current,
      explicitLocale:
        overrides?.explicitLocale !== undefined
          ? overrides.explicitLocale
          : explicitLocaleRef.current,
      settings: overrides?.settings ?? settingsRef.current,
      pdfBaseName: overrides?.pdfBaseName ?? pdfBaseNameRef.current,
      telemetry: stored?.telemetry,
      analyticsConsent: stored?.analyticsConsent,
    });
  }, []);

  const updateSettings = useCallback(
    (updater: (current: Settings) => Settings) => {
      markExportStale();
      setSettings((current) => {
        const next = updater(current);
        settingsRef.current = next;
        savePreferences({ settings: next });
        return next;
      });
    },
    [markExportStale, savePreferences],
  );

  const updateTheme = useCallback(
    (newTheme: ThemeValue) => {
      themeRef.current = newTheme;
      setTheme(newTheme);
      savePreferences({ theme: newTheme });
    },
    [savePreferences],
  );

  const setUserLocale = useCallback(
    (newLocale: LocaleValue) => {
      explicitLocaleRef.current = newLocale;
      localeRef.current = newLocale;
      setLocale(newLocale);
      savePreferences({ explicitLocale: newLocale });
    },
    [savePreferences],
  );

  const updatePdfBaseName = useCallback(
    (name: string) => {
      pdfBaseNameRef.current = name;
      setPdfBaseName(name);
      savePreferences({ pdfBaseName: name });
    },
    [savePreferences],
  );

  const updateTelemetry = useCallback((enabled: boolean) => {
    analyticsRef.current?.choose(enabled);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    localeRef.current = locale;
    if (preferencesLoadedRef.current) syncHomeLanguage(locale);
  }, [locale]);

  useEffect(() => {
    // Declared language paths win over the browser and saved preferences.
    fixedLanguageRef.current = window.location.pathname !== localUrl("");
    const timeoutId = window.setTimeout(() => {
      const stored = loadStoredPreferences();
      preferencesLoadedRef.current = true;
      if (stored) {
        if (stored.theme) {
          themeRef.current = stored.theme;
          setTheme(stored.theme);
        }
        if (stored.settings) {
          settingsRef.current = stored.settings as Settings;
          setSettings(stored.settings as Settings);
        }
        if (typeof stored.pdfBaseName === "string") {
          pdfBaseNameRef.current = stored.pdfBaseName;
          setPdfBaseName(stored.pdfBaseName);
        }
        explicitLocaleRef.current = stored.explicitLocale ?? null;
      }
      const preferred = fixedLanguageRef.current ? initialLocale : explicitLocaleRef.current ?? detectBrowserLocale();
      localeRef.current = preferred;
      setLocale(preferred);
      if (preferred === initialLocale) syncHomeLanguage(preferred);
      // Prerendered controls become interactive only once saved values are restored.
      analyticsRef.current = startAnalytics(setAnalyticsMode);
      setPreferencesReady(true);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      analyticsRef.current?.dispose();
      analyticsRef.current = null;
    };
  }, [initialLocale]);

  useEffect(() => {
    const handleLanguageChange = () => {
      if (!fixedLanguageRef.current && explicitLocaleRef.current === null) {
        const browserLocale = detectBrowserLocale();
        localeRef.current = browserLocale;
        setLocale(browserLocale);
      }
    };

    window.addEventListener("languagechange", handleLanguageChange);
    return () => window.removeEventListener("languagechange", handleLanguageChange);
  }, []);

  useLayoutEffect(() => {
    const media = window.matchMedia(MOBILE_BREAKPOINT);
    const sync = () => {
      const matches = media.matches;
      setIsMobile(matches);
      if (matches) {
        if (settingsMenuRef.current) settingsMenuRef.current.open = false;
        setSettingsOpen(false);
        if (moreSettingsRef.current) moreSettingsRef.current.open = true;
        setInspectorCollapsed(true);
      } else {
        if (settingsMenuRef.current) settingsMenuRef.current.open = true;
        setSettingsOpen(true);
        setInspectorCollapsed(false);
      }
    };

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (window.matchMedia(MOBILE_BREAKPOINT).matches) {
        const settingsMenu = settingsMenuRef.current;
        if (settingsMenu && !settingsMenu.contains(target) && settingsMenu.open) {
          settingsMenu.open = false;
          setSettingsOpen(false);
        }
        return;
      }

      const moreSettings = moreSettingsRef.current;
      if (moreSettings && !moreSettings.contains(target) && moreSettings.open) {
        moreSettings.open = false;
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  const confirmClearText = useCallback(
    (count: number) => copy[localeRef.current].clearAllConfirm(count),
    [],
  );

  return {
    preferencesReady,
    settings,
    setSettings,
    settingsRef,
    settingsOpen,
    setSettingsOpen,
    isMobile,
    inspectorCollapsed,
    setInspectorCollapsed,
    pdfBaseName,
    setPdfBaseName: updatePdfBaseName,
    theme,
    setTheme: updateTheme,
    locale,
    setLocale: setUserLocale,
    telemetry: analyticsMode === "full",
    setTelemetry: updateTelemetry,
    showAnalyticsChoice: analyticsMode === "cookieless",
    analyticsPolicyReady: analyticsMode !== null,
    localeRef,
    settingsMenuRef,
    moreSettingsRef,
    updateSettings,
    confirmClearText,
  };
}
