import { useState, useEffect } from "react";
import RollingDigits from '../tool.d/RollingDigits';
import { useTranslation } from "react-i18next";
import { version } from '../../../../package.json';
import config from '../../../../LCMTOP_CONFIG.json';

export const FooterBase = () => (
  <>
    <p>GPLv3 - &copy; LiaoxyuCM Lclimir × FrontMeteor 2024-{new Date().getFullYear()}</p>
    <p>lcmtop_reacted&nbsp;
      <a
        href={config.homepage.version_detail.replace("%VERSION", version)}
        target="_blank"
      >v{version}</a>
    </p>
  </>
)


export default function FooterBaseAdvanced() {
  const { t } = useTranslation();
  const [dur, setDur] = useState({ d: "0", h: "00", m: "00", s: "00" });

  useEffect(() => {
    const startTime = new Date(config.footer.timer.start_time).getTime();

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
      <FooterBase />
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
