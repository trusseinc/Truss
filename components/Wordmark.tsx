/**
 * The Truss logo: the master file from brand/ (the app icon, then "truss" in Manrope ExtraBold as
 * outlines), served from public/brand. The links around it carry the name ("Truss home").
 */
export function Wordmark({ size = "md" }: { size?: "md" | "sm" }) {
  const height = size === "md" ? 26 : 22;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small SVG needs no image optimisation
    <img src="/brand/truss-logo.svg" alt="" aria-hidden="true" height={height} width={Math.round(height * LOGO_RATIO)} className="block shrink-0" />
  );
}

/** Width over height of brand/truss-logo.svg (its viewBox). */
export const LOGO_RATIO = 459.45 / 102.32;
