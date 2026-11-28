import { useTranslation } from "react-i18next";
import { SelectBar } from "./modules/components.tsx";
import config from "../../LCMTOP_CONFIG.json";

let LANGS = [
  "en",
  "zh-CN",
  "zh-HK",
  "zh-TW"
];

let LANGDISP = [
  "English",
  "简体中文 (中国大陆)",
  "繁體中文 (中國香港特別行政區)",
  "繁體中文 (中國臺灣省)"
];

if (config.i18n.support_additional_lang) {
  LANGS.push(
    "ja",
    "ko",
    "fr",
    "de",
    "es",
    "ru"
  );
  LANGDISP.push(
    "日本語",
    "한국어",
    "Français",
    "Deutsch",
    "Español",
    "Pyccкий"
  );
}

export default function Settings() {
  const { t, i18n } = useTranslation();

  const langSelectedIdx = Math.max(0, LANGS.indexOf(i18n.language));

  return (
    <>
      <h2>{t("settings.language")}</h2>
      {!(["en", "zh-CN", "zh-HK", "zh-TW"].includes(i18n.language)) && (
        <div className="hint warn">
          {t("language.additional_support_warn")}
        </div>
      )}
      <SelectBar
        choices={LANGDISP}
        selectedIdx={langSelectedIdx}
        onChange={(idx: number) => i18n.changeLanguage(LANGS[idx])}
      />
      <h2>{t("settings.cursor_smooth_transition")}</h2>
      <SelectBar
        choices={[
          t("settings.options.open"),
          t("settings.options.close"),
        ]}
        selectedIdx={localStorage.getItem("cursor_smooth_transition") == "yes" ? 0 : 1}
        onChange={(i: number) => {localStorage.setItem("cursor_smooth_transition", i == 0 ? "yes" : "no")}}
      />
    </>
  );
}
