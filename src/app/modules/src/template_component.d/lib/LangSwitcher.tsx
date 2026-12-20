// LangSwitcher.tsx
import { useState, useRef } from "react";
import type { useTranslation as useTranslationHook } from "react-i18next";
import Icons from "../../icons";
import './css/lang_switcher.scss';

type UseTranslationHook = typeof useTranslationHook;

const LANGS = ["en", "zh-CN", "zh-HK", "zh-TW", "ja", "ko"];

const LANGDISP = [
  "English",
  "简体中文 (中国大陆)",
  "繁體中文 (中國香港特別行政區)",
  "繁體中文 (中國臺灣省)",
  "日本語 (AI 生成)",
  "한국어 (AI 생성)"
];

const LANG_SHORT: Record<string, string> = {
  en: "EN",
  "zh-CN": "简",
  "zh-HK": "港繁",
  "zh-TW": "臺繁",
  "ja": "日",
  "ko": "한"
};

export default function LangSwitcher(
  { useTranslation, verbose = false }:
  { useTranslation: UseTranslationHook, verbose?: boolean }
) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const current = i18n.language;
  const isSupported = LANGS.includes(current);
  const currentLabel = isSupported
    ? LANG_SHORT[current]
    : current.toUpperCase();

  const handleEnter = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const selectLang = (lang: string) => {
    i18n.changeLanguage(lang);
    // setOpen(false);
  };

  return (
    <div
      className="lang-switcher"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        className="lang-trigger ignore-button-default-style"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)} // 触屏/键盘也可点击
      >
        {verbose ? (
          <>
            <Icons.Globe />
            <span style={{ marginLeft: 6 }}>
              {isSupported ? LANGDISP[LANGS.indexOf(current)] : currentLabel}
            </span>
          </>
        ) : (
          <Icons.Globe />
        )}
      </button>

      <div className={`lang-menu ${open ? "open" : ""}`} role="listbox">
        {!isSupported && (
          <div className="lang-hint warn">
            {t("language.additional_support_warn", "Not in standard support")}
          </div>
        )}
        {LANGS.map((lang, idx) => (
          <button
            key={lang}
            type="button"
            role="option"
            aria-selected={lang === current}
            className={`lang-item ignore-button-default-style ${
              lang === current ? "selected" : ""
            }`}
            onClick={() => selectLang(lang)}
          >
            {LANGDISP[idx]}
          </button>
        ))}
      </div>
    </div>
  );
}
