import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_RATIO } from "@/components/Wordmark";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The share image for every page: the white logo (brand/truss-logo-white.svg) on the brand navy, with the
 * page's line under it in Outfit. Drawn once, when the site is built.
 */
export async function ogImage(line: string) {
  const root = process.cwd();
  const [font, logo] = await Promise.all([
    readFile(join(root, "assets/og/outfit-400.woff")),
    readFile(join(root, "public/brand/truss-logo-white.svg"), "utf8"),
  ]);
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;
  const logoHeight = 128;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#112141",
          fontFamily: "Outfit",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by ImageResponse, not the browser */}
        <img src={logoSrc} width={Math.round(logoHeight * LOGO_RATIO)} height={logoHeight} alt="truss" />
        <div style={{ marginTop: 44, fontSize: 38, color: "rgba(255,255,255,0.78)", letterSpacing: "-0.01em" }}>{line}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Outfit", data: font, weight: 400, style: "normal" }] },
  );
}
