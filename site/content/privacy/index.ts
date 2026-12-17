import type { LocaleValue } from "../../app/i18n.ts";
import en from "./en.ts";
import zhCN from "./zh-cn.ts";
import zhTW from "./zh-tw.ts";
import es from "./es.ts";
import fr from "./fr.ts";
import de from "./de.ts";
import ja from "./ja.ts";
import ko from "./ko.ts";
import ptBR from "./pt-br.ts";

type Section = readonly [heading: string, paragraph: string, ...rest: string[]];
type Notice = {
  heading: string;
  description: string;
  sections: readonly [Section, Section, Section, Section, Section];
};

export const privacyNotices: Record<LocaleValue, Notice> = {
  en, "zh-CN": zhCN, "zh-TW": zhTW, es, fr, de, ja, ko, "pt-BR": ptBR,
};
