"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/motion";

/** The Lenis instance while smooth scrolling is on (never with reduce-motion). */
let lenis: Lenis | null = null;

/** Opens a FAQ answer that a "Learn more" link points at, and moves focus to its question. */
function openTarget(target: HTMLElement) {
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.querySelector("summary")?.focus({ preventScroll: true });
  } else if (target.tabIndex >= 0 || target.hasAttribute("tabindex")) {
    target.focus({ preventScroll: true });
  }
}

/**
 * The site's scripted motion, in one place: smooth scrolling (Lenis), and in-page links scrolled
 * smoothly. Text never animates. Home's devices fade in by CSS (.hero-devices); hovers, the Team
 * page's cards and the Pricing switch are CSS or their own components. With reduce-motion: no smooth
 * scrolling.
 */
export function MotionRoot() {
  const pathname = usePathname();

  // Smooth scrolling, once.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target) openTarget(target);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    if (prefersReducedMotion()) return () => window.removeEventListener("hashchange", openFromHash);

    const instance = new Lenis({ duration: 1.1, smoothWheel: true, autoRaf: true });
    lenis = instance;

    // In-page links ("Learn more", "Skip to content") glide instead of jumping.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      event.preventDefault();
      openTarget(target);
      instance.scrollTo(target, { offset: -96 });
      history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("hashchange", openFromHash);
      document.removeEventListener("click", onClick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  // A new page starts at the top.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
