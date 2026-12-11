import { useEffect, useState, useRef, memo, type Dispatch, type SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import Icons from "./icons";
import "./css/cursor.scss";
import "./css/rolling-digits.scss";

const NavBarBaseContent = (
  { darkmode, setDarkmode, verbose = false }:
  { darkmode: boolean, setDarkmode: Dispatch<SetStateAction<boolean>>, verbose?: boolean }
) => {
  const { t } = useTranslation();
  return (
    <>
      <a href="/settings">{t("settings.entry")}</a>
      <a href="#" onClick={(e) => {
        e.preventDefault();
        const newDarkmode = !darkmode;
        setDarkmode(newDarkmode);
        localStorage.setItem("darkmode", (!darkmode).toString());
        if (newDarkmode) {
          document.body.classList.add('dark');
        } else {
          document.body.classList.remove('dark');
        }
      }}>
        {darkmode ?
          (
            verbose ?
              t("index.nav.theme.light") :
              <Icons.LightMode />
          ) :
          (
            verbose ?
              t("index.nav.theme.dark") :
              <Icons.DarkMode />
          )
        }
      </a>
      <a href="https://github.com/LiaoxyuCM" target="_blank">
        {verbose ?
          <>GitHub</> :
          <Icons.GitHub />
        }
      </a>
      <a href="/friendlinks">{t("index.nav.friendlinks")}</a>
    </>
  )
}

export function NavBar({fixpos = false}: {fixpos?: boolean}) {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isUnscrolled, setIsUnscrolled] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  // read color theme (light / dark) from localStorage and set it to the root element
  const [darkmode, setDarkmode] = useState<boolean>(
    Boolean(localStorage.getItem("darkmode") === "true")
  );

  // Navbar on Mobile device
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };
    window.addEventListener('resize', handleResize);

    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsUnscrolled(window.scrollY < 21);
      setProgress(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={
        isUnscrolled ? 'unscrolled' : ''
      }
      style={fixpos ? {position: 'fixed'} : {}}
    >
      <div className="navbar-progress" style={{
        width: `${progress}%`,
        backgroundColor: (darkmode ? `hsl(${(212.98 + progress*3.6) % 360}deg 97.71% 65.69%)` : `hsl(${(225.93 + progress*3.6) % 360}deg 70.73% 40.2%)`)
      }}/>
      <a href="/">llcm.top</a>
      <div
        className="pe" style={{ display: isMobile ? "" : "none" }}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <Icons.Menu />
      </div>
      <div className="pc" style={{ display: isMobile ? "none" : "" }}>
        <NavBarBaseContent darkmode={darkmode} setDarkmode={setDarkmode} />
      </div>

      {isMobile && ( // 死磕deepseek的第n天
        <>
          <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            <button className="close-btn ignore-button-default-style" onClick={() => setIsMenuOpen(false)}>✕</button>
            <NavBarBaseContent verbose={true} darkmode={darkmode} setDarkmode={setDarkmode} />
          </div>
        </>
      )}
    </nav>
  );
}

interface RollingDigitsProps {
  /** 数字字符串，例如 "12"；非数字字符（如分隔符）会原样渲染 */
  value: string;
  /** 是否补齐前导零到指定长度 */
  padTo?: number;
}

const Digit = memo(function Digit({ char }: { char: string }) {
  if (!/\d/.test(char)) {
    return <span className="rolling-digits__sep">{char}</span>;
  }
  const n = Number(char);
  return (
    <span className="rolling-digits__digit" aria-hidden="true">
      <span
        className="rolling-digits__digit-strip"
        style={{ transform: `translateY(-${n}em)` }}
      >
        {["0","1","2","3","4","5","6","7","8","9"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
});

export const RollingDigits = memo(function RollingDigits({
  value,
  padTo,
}: RollingDigitsProps) {
  let str = value;
  if (padTo && /^\d+$/.test(str)) {
    str = str.padStart(padTo, "0");
  }
  return (
    <span className="rolling-digits" role="timer" aria-label={value}>
      {str.split("").map((c, i) => (
        <Digit key={i} char={c} />
      ))}
    </span>
  );
});

export const FooterBase = () => (
  <p onClick={(e) => {
    if (e.currentTarget.textContent) {
      e.currentTarget.textContent = "Hello, QiChlorine!"; // Dont translate it 2 other langs, keep it english.
    }
  }}>GPLv3 - &copy; LiaoxyuCM Lclimir × FrontMeteor 2024-{new Date().getFullYear()}</p> // It either (see above).
)
export function FooterBaseAdvanced() {
  const { t } = useTranslation();
  const [dur, setDur] = useState({ d: "0", h: "00", m: "00", s: "00" });

  useEffect(() => {
    const startTime = new Date("2026/01/04 22:25:00").getTime();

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
        {/* 保留你原来的单位翻译，仅数字部分换成滚动 */}
        {t("index.timer")}
        <RollingDigits value={dur.d} />{t("index.timer_unit.day")}&nbsp;
        <RollingDigits value={dur.h} padTo={2} />:
        <RollingDigits value={dur.m} padTo={2} />:
        <RollingDigits value={dur.s} padTo={2} />
      </p>
    </div>
  );
}

export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLElement | null>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const curRef = useRef({ x: 0, y: 0 });
  const [isFinePointer, setIsFinePointer] = useState(
    () => window.matchMedia("(pointer: fine)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const handler = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // 鼠标位置记录（目标位置）
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      let mx = e.clientX;
      let my = e.clientY;
      const tgt = targetRef.current;
      if (tgt) {
        const rect = tgt.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        mx = cx + (mx - cx) * 0.35;
        my = cy + (my - cy) * 0.35;
      }
      posRef.current.x = mx;
      posRef.current.y = my;
    };
    const onDown = () => rootRef.current?.classList.add("is-pressed");
    const onUp = () => rootRef.current?.classList.remove("is-pressed");
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  // rAF 平滑跟随，避免每帧 setState
  useEffect(() => {
    if (!isFinePointer) return;
    let raf = 0;
    const tick = () => {
      const t = posRef.current;
      const c = curRef.current;
      c.x += (t.x - c.x) * 0.22;
      c.y += (t.y - c.y) * 0.22;
      if (rootRef.current) {
        rootRef.current.style.transform = `translate(${c.x}px, ${c.y}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isFinePointer]);

  // 悬停可交互元素
  useEffect(() => {
    const selector =
      "a, .card, input, select, textarea, button, .selectbar div, .intro-card";
    const enter = (el: HTMLElement) => () => {
      targetRef.current = el;
      rootRef.current?.classList.add("is-hover");
      const rect = el.getBoundingClientRect();
      rootRef.current?.style.setProperty(
        "--c-width",
        `${Math.min(rect.width + 24, window.innerWidth * 0.5)}px`
      );
      rootRef.current?.style.setProperty(
        "--c-height",
        `${Math.min(rect.height + 24, window.innerHeight * 0.5)}px`
      );
    };
    const leave = () => {
      targetRef.current = null;
      rootRef.current?.classList.remove("is-hover");
      rootRef.current?.style.setProperty("--c-width", "4.2rem");
      rootRef.current?.style.setProperty("--c-height", "4.2rem");
    };

    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const handlers = els.map((el) => {
      const h = enter(el);
      el.addEventListener("mouseenter", h);
      el.addEventListener("mouseleave", leave);
      return { el, h };
    });
    return () => {
      handlers.forEach(({ el, h }) => {
        el.removeEventListener("mouseenter", h);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="cursor"
      style={{ display: isFinePointer ? "block" : "none" }}
    >
      {Array(4).fill(false).map((_, i) => (
        <div key={i} />
      ))}
    </div>
  );
}

