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
 * Every page's motion, in one place. Pages mark what moves with data attributes and stay plain
 * server-rendered HTML; this runs once per page:
 *
 * - smooth scrolling (Lenis) driving GSAP's ScrollTrigger, and in-page links scrolled smoothly;
 * - the hero: badge, then the headline line by line, subline and buttons, then the phones rising
 *   80 px into their tilt with a gentle spring, the cloud settling in size; on scroll the phones drift apart
 *   and up at different speeds and the cloud grows a little;
 * - `data-split` headings rise word by word; `data-rise` blocks rise and fade, in sequence inside a
 *   `data-stagger` group; `data-draw` lines draw down with the scroll;
 * - `data-panel` phones scale from 0.92 and straighten as they reach the middle of the screen, while
 *   their `data-panel-screen` scrolls a little.
 *
 * Transform and opacity only. With reduce-motion: no smooth scrolling and nothing moves.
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
        hero();
        splits();
        rises();
        lines();
        panels();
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

function hero() {
  const section = document.querySelector<HTMLElement>("[data-hero]");
  if (!section) return;
  const badge = all("[data-hero-in='badge']", section);
  const lineEls = all("[data-hero-line]", section);
  const after = all("[data-hero-in='sub'], [data-hero-in='cta']", section);
  const phones = all("[data-hero-phone]", section);
  const cloud = all("[data-hero-cloud]", section);

  const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.1 });
  tl.fromTo(badge, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
    .fromTo(lineEls, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07 }, "-=0.45")
    .fromTo(after, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.07 }, "-=0.6")
    .fromTo(
      phones,
      { y: 80, rotation: 0, opacity: 0 },
      {
        y: 0,
        rotation: (_i: number, el: HTMLElement) => Number(el.dataset.tilt ?? 0),
        opacity: 1,
        duration: 1.6,
        stagger: 0.12,
        ease: "elastic.out(1, 0.85)",
      },
      "-=0.55",
    )
    // The cloud is the largest thing on screen, so it shows at once (it is the page's first big
    // paint) and only settles in size.
    .fromTo(cloud, { scale: 0.94 }, { scale: 1, duration: 2, ease: "power2.out" }, "<-0.1");

  // On scroll: the phones drift apart and up at their own speeds; the cloud grows a little.
  const scrub = { trigger: section, start: "top top", end: "bottom top", scrub: true };
  for (const drift of all("[data-hero-drift]", section)) {
    const side = drift.dataset.heroDrift === "left" ? -1 : 1;
    const speed = Number(drift.dataset.speed ?? 1);
    gsap.to(drift, { x: side * 70 * speed, y: -140 * speed, ease: "none", scrollTrigger: scrub });
  }
  const grow = section.querySelector("[data-hero-cloud-scale]");
  if (grow) gsap.to(grow, { scale: 1.12, ease: "none", scrollTrigger: scrub });
}

function splits() {
  for (const heading of all("[data-split]")) {
    const words = all(".split-word", heading);
    gsap.fromTo(
      words,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        stagger: 0.05,
        scrollTrigger: { trigger: heading, start: "top 88%", once: true },
      },
    );
  }
}

function rises() {
  const grouped = new Set<HTMLElement>();
  for (const group of all("[data-stagger]")) {
    const items = all("[data-rise]", group);
    items.forEach((item) => grouped.add(item));
    gsap.fromTo(
      items,
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "transform",
        scrollTrigger: { trigger: group, start: "top 86%", once: true },
      },
    );
  }
  for (const item of all("[data-rise]")) {
    if (grouped.has(item)) continue;
    gsap.fromTo(
      item,
      { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: item, start: "top 88%", once: true } },
    );
  }
}

function lines() {
  for (const line of all("[data-draw]")) {
    const track = line.closest<HTMLElement>("[data-draw-track]") ?? line;
    gsap.fromTo(
      line,
      { scaleY: 0 },
      { scaleY: 1, ease: "none", transformOrigin: "top center", scrollTrigger: { trigger: track, start: "top 70%", end: "bottom 60%", scrub: 0.5 } },
    );
  }
}

function panels() {
  for (const phone of all("[data-panel]")) {
    const tilt = Number(phone.dataset.tilt ?? -6);
    gsap.fromTo(
      phone,
      { scale: 0.92, rotation: tilt },
      { scale: 1, rotation: 0, ease: "none", scrollTrigger: { trigger: phone, start: "top bottom", end: "center center", scrub: 0.6 } },
    );
    const screen = phone.querySelector("[data-panel-screen]");
    if (screen) {
      gsap.fromTo(
        screen,
        { yPercent: 2.5, scale: 1.06 },
        { yPercent: -2.5, scale: 1.06, ease: "none", scrollTrigger: { trigger: phone, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }
  }
}
