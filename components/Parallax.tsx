"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * A gentle drift as the page scrolls, on desktop only: at most `range` px either way, none with
 * reduce-motion. Moves with transform only, once per frame.
 */
export function Parallax({ children, range = 20 }: { children: ReactNode; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!desktop.matches) {
        element.style.transform = "";
        return;
      }
      const box = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      // -1 when the element's centre is at the bottom of the screen, 1 at the top.
      const progress = Math.max(-1, Math.min(1, (viewport / 2 - (box.top + box.height / 2)) / (viewport / 2 + box.height / 2)));
      element.style.transform = `translate3d(0, ${(progress * range).toFixed(2)}px, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [range]);

  return (
    <div ref={ref} className="will-change-transform">
      {children}
    </div>
  );
}
