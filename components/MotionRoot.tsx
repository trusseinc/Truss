"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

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
 * The site's scripted motion, in one place. Text never animates: it is simply there.
 *
 * - smooth scrolling (Lenis) driving GSAP's ScrollTrigger, and in-page links scrolled smoothly;
 * - Home's hero phones: they rise 24 px into their tilt with a gentle spring as the page loads, and on
 *   scroll they drift apart and up at different speeds (never down, so they stay where they are at
 *   the top of the page).
 *
 * The cloud's slow drift, hovers, the Team page's cards and the Pricing switch are CSS or their own
 * components. Transform and opacity only. With reduce-motion: no smooth scrolling and nothing moves.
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

    const instance = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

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
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);

  // Each page's animations. A layout effect, so a new page's hidden starting states are set before
  // it is first painted.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.dataset.motion = "off";
      return;
    }
    lenis?.scrollTo(0, { immediate: true });

    // Motion must never take a page down: if setting it up throws (an engine without some feature,
    // say), undo whatever was set and show the page as it is, without motion.
    const ctx = gsap.context(() => {});
    try {
      ctx.add(() => {
        heroPhones();
      });
      root.dataset.motion = "on";
    } catch (error) {
      ctx.revert();
      root.dataset.motion = "off";
      console.warn("Motion is off on this page:", error);
      return;
    }

    // Measure again once the fonts and the images below have their final sizes.
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    let cancelled = false;
    document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

const all = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document) =>
  Array.from(scope.querySelectorAll<T & HTMLElement>(selector));

function heroPhones() {
  const section = document.querySelector<HTMLElement>("[data-hero]");
  if (!section) return;
  const phones = all("[data-hero-phone]", section);
  gsap.fromTo(
    phones,
    { y: 24, rotation: 0, opacity: 0 },
    {
      y: 0,
      rotation: (_i: number, el: HTMLElement) => Number(el.dataset.tilt ?? 0),
      opacity: 1,
      duration: 1.6,
      delay: 0.15,
      stagger: 0.12,
      ease: "elastic.out(1, 0.85)",
    },
  );

  // On scroll: the phones drift apart and up at their own speeds. At the top of the page (progress 0)
  // they sit exactly where the layout puts them.
  const scrub = { trigger: section, start: "top top", end: "bottom top", scrub: true };
  for (const drift of all("[data-hero-drift]", section)) {
    const side = drift.dataset.heroDrift === "left" ? -1 : 1;
    const speed = Number(drift.dataset.speed ?? 1);
    gsap.to(drift, { x: side * 70 * speed, y: -140 * speed, ease: "none", scrollTrigger: scrub });
  }
}
