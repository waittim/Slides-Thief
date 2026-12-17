import type { LocaleCopy } from "../i18n";
import { localeOptions } from "../paths";
import { Select, type SelectProps } from "./ui/Select";

type Props = {
  text: LocaleCopy;
  isMenu?: boolean;
  disabled?: boolean;
  themeProps: SelectProps;
  languageProps: SelectProps;
};

export function PreferenceFields({ text, isMenu, disabled, themeProps, languageProps }: Props) {
  return (
    <>
      <label className={`themeSetting${isMenu ? " settingsMenuTheme" : ""}`}>
        <span>{text.theme}</span>
        <Select disabled={disabled} {...themeProps}>
          <option value="auto">{text.auto}</option>
          <option value="light">{text.light}</option>
          <option value="dark">{text.dark}</option>
        </Select>
      </label>
      <label className={`languageSetting${isMenu ? " settingsMenuLanguage" : ""}`}>
        <span>{text.language}</span>
        <Select disabled={disabled} {...languageProps}>
          {localeOptions.map((option) => (
            <option key={option.value} value={option.value} lang={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </label>
    </>
  );
}
