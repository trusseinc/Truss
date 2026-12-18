/** True when the visitor has asked for reduced motion (read in the browser only). */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The site's one easing curve: quick out, settles without passing its end. */
export const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
