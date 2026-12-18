"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type From = "up" | "left" | "right" | "line";

const OFFSET: Record<From, CSSProperties> = {
  up: {},
  left: { "--reveal-x": "-24px", "--reveal-y": "0px" } as CSSProperties,
  right: { "--reveal-x": "24px", "--reveal-y": "0px" } as CSSProperties,
  line: {},
};

/**
 * Fades its content up (or in from a side, or draws a line) the first time it scrolls into view, once.
 * The served HTML is plain and visible: only once the script runs, and only for something still below
 * the fold, is it hidden to wait for its reveal. Reduce-motion leaves it as it is.
 */
export function Reveal({
  children,
  from = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children?: ReactNode;
  from?: From;
  /** Milliseconds after it comes into view. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    // Already on screen when the page opened: leave it alone.
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = { ...OFFSET[from], "--reveal-delay": `${delay}ms` } as CSSProperties;
  const classes = `${from === "line" ? "draw-line " : ""}${className}`.trim() || undefined;
  return (
    <Tag ref={ref as never} className={classes} style={style}>
      {children}
    </Tag>
  );
}
