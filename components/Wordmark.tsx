/**
 * The Truss wordmark, as in the web app (src/components/shell/Brand.tsx): the app icon (the same SVG as
 * the browser tab's icon, app/icon.svg), then "Truss" in Figtree 500, -0.02em, 8 apart.
 */
export function Wordmark({ size = "md" }: { size?: "md" | "sm" }) {
  const icon = size === "md" ? 26 : 22;
  return (
    <span className="inline-flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element -- a 26 px SVG needs no image optimisation */}
      <img src="/icon.svg" alt="" aria-hidden="true" width={icon} height={icon} className="shrink-0" />
      <span className={`${size === "md" ? "text-[22px]" : "text-[19px]"} font-medium leading-none tracking-[-0.02em] text-text-primary`}>
        Truss
      </span>
    </span>
  );
}
