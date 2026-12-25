// LangSwitcher.tsx
import { useState, useRef } from "react";
import type { useTranslation as useTranslationHook } from "react-i18next";
import Icons from "../../icons";
import './css/lang_switcher.scss';

type UseTranslationHook = typeof useTranslationHook;

export interface LangDetailProps {
  iden: string;
  label: string;
}

const LANGREG: LangDetailProps[] = [
  {
    iden: "en",
    label: "English"
  },
  {
    iden: "zh-CN",
    label: "简体中文 (中国大陆)"
  },
  {
    iden: "zh-HK",
    label: "繁體中文 (中國香港特別行政區)"
  },
  {
    iden: "zh-TW",
    label: "繁體中文 (中國臺灣省)"
  },
  {
    iden: "ja",
    label: "日本語 (AI 生成)"
  },
  {
    iden: "ko",
    label: "한국어 (AI 생성)"
  },
];

export default function LangSwitcher(
  { useTranslation, accepted_langs=[], verbose=false }:
  { useTranslation: UseTranslationHook, accepted_langs?: LangDetailProps[], verbose?: boolean }
) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const current = i18n.language;
  const accepted_langs_proceed: LangDetailProps[] = window.structuredClone(
    accepted_langs.length ?
      accepted_langs :
      LANGREG
  );
  const langLabel = accepted_langs_proceed.find(item => item.iden === current);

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
  };

  return (
    <div
      className="dropdown-switcher"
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
              {(langLabel || {label: ""}).label || current.toUpperCase()}
            </span>
          </>
        ) : (
          <Icons.Globe />
        )}
      </button>

      <div className={`dropdown-menu ${open ? "open" : ""} sided-right`} role="listbox">
        {!langLabel && (
          <div className="dropdown-hint warn">
            {t("language.additional_support_warn", "Not in standard support")}
          </div>
        )}
        {accepted_langs_proceed.map((lang, idx) => (
          <button
            key={idx}
            type="button"
            role="option"
            aria-selected={lang.iden === current}
            className={`dropdown-item ignore-button-default-style ${
              lang.iden === current ? "selected" : ""
            }`}
            onClick={() => selectLang(lang.iden)}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}
