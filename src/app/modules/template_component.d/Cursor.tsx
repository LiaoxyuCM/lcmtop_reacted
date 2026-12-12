import { useRef, useState, useEffect } from "react";
import "../css/cursor.scss";

export default function Cursor() {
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

