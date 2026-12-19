import { useState, useEffect, useRef, type JSX, type RefObject } from "react";

function useInView<T extends HTMLElement>(
  ref: RefObject<T | null>,
  rootMargin = "0px 0px -12% 0px"
): boolean {
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === "undefined"
  );
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin, threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

/** 单个文章块：进入视口后淡入 */
export default function RevealArticle({
  name,
  children,
  delay = 0,
}: {
  name: string;
  children: JSX.Element;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className={`homepage article ${name} ${inView ? "is-visible" : ""}`}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
