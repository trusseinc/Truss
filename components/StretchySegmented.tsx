"use client";

import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** How long each edge of the pill takes: the edge moving toward the new option leads. */
const LEAD_MS = 180;
const TRAIL_MS = 320;

/** A soft spring-like ease-out with a hint of overshoot, sampled into keyframes. */
function ease(t: number): number {
  if (t >= 1) return 1;
  const c = 1.2;
  return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
}

type Edge = { left: number; right: number };

/**
 * A row of 2-5 options with a white pill that STRETCHES toward the chosen option: the edge in the
 * direction of travel races ahead, the other follows, so for a moment the pill covers both, then it
 * settles on the new option's size. Backwards mirrors it. Only transform and width are animated.
 * A proper radiogroup: arrow keys, Home and End move the choice. With reduce-motion the pill jumps.
 */
export function StretchySegmented<T extends string>({
  label,
  options,
  value,
  onChange,
  className = "",
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = useRef<Edge | null>(null);
  const index = Math.max(0, options.findIndex((option) => option.value === value));

  useLayoutEffect(() => {
    const pill = pillRef.current;
    const button = buttons.current[index];
    if (!pill || !button) return;
    const to: Edge = { left: button.offsetLeft, right: button.offsetLeft + button.offsetWidth };
    const from = shown.current;
    const place = (edge: Edge) => `translateX(${edge.left}px)`;
    pill.style.transform = place(to);
    pill.style.width = `${to.right - to.left}px`;
    shown.current = to;
    // Measured: show the pill, and drop the checked option's own background (drawn before this runs).
    pill.style.opacity = "1";
    if (groupRef.current) groupRef.current.dataset.ready = "true";
    if (!from || (from.left === to.left && from.right === to.right) || prefersReducedMotion()) return;

    // Each edge on its own clock: forwards, the right edge leads; backwards, the left one.
    const forward = to.left > from.left;
    const frames: Keyframe[] = [];
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const ms = (TRAIL_MS * i) / steps;
      const lead = ease(Math.min(1, ms / LEAD_MS));
      const trail = ease(ms / TRAIL_MS);
      const left = from.left + (to.left - from.left) * (forward ? trail : lead);
      const right = from.right + (to.right - from.right) * (forward ? lead : trail);
      frames.push({ offset: i / steps, transform: place({ left, right }), width: `${Math.max(0, right - left)}px` });
    }
    const animation = pill.animate(frames, { duration: TRAIL_MS, easing: "linear" });
    return () => animation.cancel();
  }, [index]);

  // Keep the pill on its option when the row's size changes (fonts loading, window resizing).
  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      const pill = pillRef.current;
      const button = buttons.current[index];
      if (!pill || !button) return;
      const edge = { left: button.offsetLeft, right: button.offsetLeft + button.offsetWidth };
      pill.style.transform = `translateX(${edge.left}px)`;
      pill.style.width = `${edge.right - edge.left}px`;
      shown.current = edge;
    });
    observer.observe(group);
    return () => observer.disconnect();
  }, [index]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = options.length - 1;
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? (index + 1) % options.length
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? (index - 1 + options.length) % options.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    onChange(options[next].value);
    buttons.current[next]?.focus();
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`group relative inline-flex rounded-full border border-border bg-soft p-1 ${className}`}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        className={`absolute left-0 top-1 bottom-1 rounded-full border border-black/[0.06] bg-white/90 shadow-[0_1px_2px_rgb(17_33_65/0.08),0_4px_12px_-4px_rgb(17_33_65/0.18)] opacity-0 will-change-transform`}
      />
      {options.map((option, i) => {
        const checked = i === index;
        return (
          <button
            key={option.value}
            ref={(element) => {
              buttons.current[i] = element;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={`relative z-[1] h-10 whitespace-nowrap rounded-full px-5 text-[15px] transition-colors duration-200 ${
              checked ? "font-medium text-text-primary" : "text-text-muted hover:text-text-primary"
            } ${checked ? "bg-white/90 shadow-card group-data-[ready=true]:bg-transparent group-data-[ready=true]:shadow-none" : ""}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
