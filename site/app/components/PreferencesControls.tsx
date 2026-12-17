import React from "react";
import type { LocaleCopy, LocaleValue } from "../i18n";
import type { ThemeValue } from "../lib/types";
import { Button, Icon } from "./ui";
import { PreferenceFields } from "./PreferenceFields";

export interface PreferencesControlsProps {
  disabled?: boolean;
  infoButtonRef?: React.RefObject<HTMLButtonElement | null>;
  placement?: "bar" | "menu" | "footer";
  text: LocaleCopy;
  theme: ThemeValue;
  setTheme: (theme: ThemeValue) => void;
  locale: LocaleValue;
  setLocale: (locale: LocaleValue) => void;
  setIsInfoOpen: (open: boolean) => void;
}

export function PreferencesControls({
  disabled = false,
  infoButtonRef,
  placement = "bar",
  text,
  theme,
  setTheme,
  locale,
  setLocale,
  setIsInfoOpen,
}: PreferencesControlsProps) {
  const isMenu = placement === "menu";

  return (
    <>
      <Button
        disabled={disabled}
        ref={infoButtonRef}
        type="button"
        variant={isMenu ? "secondary" : "icon"}
        className={`infoButton${isMenu ? " settingsMenuInfoRow settingsMenuInfo" : ""}`}
        title={`${text.infoTitle} (?)`}
        aria-label={text.infoTitle}
        onClick={() => setIsInfoOpen(true)}
      >
        <Icon name="info.circle" size={18} />
        <span className="infoButtonLabel">{text.infoTitle}</span>
      </Button>
      <PreferenceFields text={text} isMenu={isMenu} disabled={disabled}
        themeProps={{ value: theme, onChange: (event) => setTheme(event.target.value as ThemeValue) }}
        languageProps={{ value: locale, onChange: (event) => setLocale(event.target.value as LocaleValue) }}
      />
    </>
  );
}
