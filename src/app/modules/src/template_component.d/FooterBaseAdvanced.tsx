import { useState, useEffect } from "react";
import type { useTranslation as useTranslationHook } from "react-i18next";
import RollingDigits from '../tool.d/RollingDigits';
import { version } from '../../package.json';

type UseTranslationHook = typeof useTranslationHook;

export const FooterBase = ({ copyrightContent }: {copyrightContent: string}) => (
  <>
    <p>{copyrightContent}</p>
    <p>@lcmtop/modules&nbsp;
      <a
        href={`https://github.com/LiaoxyuCM/lcmtop_reacted/releases/tag/${version}`}
        target="_blank"
      >v{version}</a>
    </p>
  </>
)


export default function FooterBaseAdvanced({ useTranslation, copyrightContent }: { useTranslation: UseTranslationHook, copyrightContent: string }) {
  const { t } = useTranslation();
  const [dur, setDur] = useState({ d: "0", h: "00", m: "00", s: "00" });

  useEffect(() => {
    const startTime = new Date("2026-01-04T22:25:00+08:00").getTime();

    const update = () => {
      const ms = Date.now() - startTime;
      const d = Math.floor(ms / 86400000);
      const h = Math.floor((ms % 86400000) / 3600000);
      const m = Math.floor((ms % 3600000) / 60000);
      const s = Math.floor((ms % 60000) / 1000);
      setDur((prev) => {
        const next = {
          d: String(d),
          h: String(h).padStart(2, "0"),
          m: String(m).padStart(2, "0"),
          s: String(s).padStart(2, "0"),
        };
        // 值没变则不触发更新
        if (
          prev.d === next.d &&
          prev.h === next.h &&
          prev.m === next.m &&
          prev.s === next.s
        ) {
          return prev;
        }
        return next;
      });
    };

    update();
    const id = window.setInterval(update, 500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="footer footer-basic">
      <FooterBase copyrightContent={copyrightContent} />
      <p className="site-timer">
        {t("index.timer")}
        <RollingDigits value={dur.d} />{t("index.timer_unit.day")}&nbsp;
        <RollingDigits value={dur.h} padTo={2} />:
        <RollingDigits value={dur.m} padTo={2} />:
        <RollingDigits value={dur.s} padTo={2} />
      </p>
    </div>
  );
}
