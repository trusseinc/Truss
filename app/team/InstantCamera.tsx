"use client";

import { forwardRef, useId } from "react";

/**
 * An original black instant camera, drawn for this page: a two-step body with a fine leatherette
 * texture, a frosted flash window, a viewfinder, a deep lens with reflections, an orange shutter
 * button and the photo slot along the bottom. No brand, no stripe. `flashRef` is the flash's glow,
 * hidden until the camera fires.
 */
export const InstantCamera = forwardRef<SVGSVGElement, { className?: string; flashRef?: React.Ref<SVGGElement> }>(function InstantCamera(
  { className = "", flashRef },
  ref,
) {
  const id = useId().replace(/:/g, "");
  const g = (name: string) => `${name}-${id}`;
  return (
    <svg ref={ref} viewBox="0 0 240 200" className={`block h-auto w-full overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={g("body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3c42" />
          <stop offset="0.18" stopColor="#1c1d21" />
          <stop offset="0.7" stopColor="#111215" />
          <stop offset="1" stopColor="#08090a" />
        </linearGradient>
        <linearGradient id={g("brow")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#45474e" />
          <stop offset="0.35" stopColor="#222328" />
          <stop offset="1" stopColor="#151619" />
        </linearGradient>
        <pattern id={g("grain")} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="transparent" />
          <circle cx="1" cy="1" r="0.55" fill="#ffffff" fillOpacity="0.05" />
          <circle cx="3" cy="3" r="0.55" fill="#000000" fillOpacity="0.35" />
        </pattern>
        <linearGradient id={g("flashwin")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef0f3" />
          <stop offset="1" stopColor="#9da3ad" />
        </linearGradient>
        <pattern id={g("ribs")} width="3" height="10" patternUnits="userSpaceOnUse">
          <rect width="1.2" height="10" fill="#ffffff" fillOpacity="0.45" />
        </pattern>
        <radialGradient id={g("barrel")} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#4b4e56" />
          <stop offset="0.55" stopColor="#25272c" />
          <stop offset="1" stopColor="#0d0e10" />
        </radialGradient>
        <radialGradient id={g("glass")} cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#2b3a5c" />
          <stop offset="0.45" stopColor="#111a2e" />
          <stop offset="1" stopColor="#030407" />
        </radialGradient>
        <radialGradient id={g("button")} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#f6a476" />
          <stop offset="0.5" stopColor="#e8662a" />
          <stop offset="1" stopColor="#a8441a" />
        </radialGradient>
        <radialGradient id={g("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.35" stopColor="#fff8ec" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft contact shadow */}
      <ellipse cx="120" cy="194" rx="104" ry="6" fill="#112141" fillOpacity="0.18" />

      {/* Strap lug */}
      <rect x="2" y="88" width="10" height="22" rx="3" fill="#1b1c20" />

      {/* Brow: the raised top with the flash and the viewfinder */}
      <rect x="22" y="10" width="196" height="70" rx="20" fill={`url(#${g("brow")})`} />
      <rect x="22.5" y="10.5" width="195" height="69" rx="19.5" fill="none" stroke="#ffffff" strokeOpacity="0.1" />

      {/* Body */}
      <rect x="8" y="50" width="224" height="138" rx="24" fill={`url(#${g("body")})`} />
      <rect x="8" y="50" width="224" height="138" rx="24" fill={`url(#${g("grain")})`} />
      <rect x="8.5" y="50.5" width="223" height="137" rx="23.5" fill="none" stroke="#ffffff" strokeOpacity="0.09" />
      {/* A seam where the front plate meets the body */}
      <path d="M20 70h200" stroke="#000000" strokeOpacity="0.5" />
      <path d="M20 71h200" stroke="#ffffff" strokeOpacity="0.06" />

      {/* Flash window */}
      <rect x="36" y="22" width="62" height="30" rx="7" fill="#0b0c0e" />
      <rect x="39" y="25" width="56" height="24" rx="5" fill={`url(#${g("flashwin")})`} />
      <rect x="39" y="25" width="56" height="24" rx="5" fill={`url(#${g("ribs")})`} />

      {/* Light sensor and viewfinder */}
      <circle cx="150" cy="36" r="6" fill="#0b0c0e" />
      <circle cx="150" cy="36" r="3.6" fill="#1d2536" />
      <circle cx="148.8" cy="34.8" r="1.2" fill="#ffffff" fillOpacity="0.55" />
      <rect x="172" y="24" width="34" height="24" rx="7" fill="#050607" />
      <rect x="175" y="27" width="28" height="18" rx="5" fill="#141c2c" />
      <path d="M177 29l9 0-9 9z" fill="#ffffff" fillOpacity="0.16" />

      {/* Lens */}
      <circle cx="120" cy="116" r="54" fill="#08090b" />
      <circle cx="120" cy="116" r="50" fill={`url(#${g("barrel")})`} />
      <circle cx="120" cy="116" r="50" fill="none" stroke="#ffffff" strokeOpacity="0.12" />
      <circle cx="120" cy="116" r="41" fill="#0b0c0f" />
      <circle cx="120" cy="116" r="41" fill="none" stroke="#5a5e67" strokeOpacity="0.6" strokeWidth="1.5" />
      <circle cx="120" cy="116" r="33" fill={`url(#${g("glass")})`} />
      <circle cx="120" cy="116" r="22" fill="none" stroke="#4a5a7e" strokeOpacity="0.35" />
      <circle cx="120" cy="116" r="12" fill="#020305" />
      <ellipse cx="106" cy="102" rx="11" ry="6" transform="rotate(-35 106 102)" fill="#ffffff" fillOpacity="0.28" />
      <circle cx="132" cy="128" r="2.6" fill="#ffffff" fillOpacity="0.4" />
      <path d="M140 96a28 28 0 0 1 8 14" stroke="#e8662a" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Shutter button */}
      <circle cx="200" cy="94" r="11" fill="#0a0b0d" />
      <circle cx="200" cy="94" r="8.5" fill={`url(#${g("button")})`} />
      <ellipse cx="197" cy="91" rx="3.4" ry="2.2" fill="#ffffff" fillOpacity="0.45" />

      {/* Photo slot */}
      <rect x="58" y="174" width="124" height="7" rx="3.5" fill="#020203" />
      <rect x="58" y="180" width="124" height="1.5" rx="0.75" fill="#ffffff" fillOpacity="0.12" />

      {/* Flash: hidden until the camera fires */}
      <g ref={flashRef} opacity="0">
        <circle cx="67" cy="37" r="70" fill={`url(#${g("glow")})`} />
        <rect x="39" y="25" width="56" height="24" rx="5" fill="#ffffff" />
      </g>
    </svg>
  );
});
