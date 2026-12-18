import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The share image for every page: the Wordmark (app icon + "Truss" in Figtree 500) on the brand navy,
 * with the page's line under it. Drawn once, when the site is built.
 */
export async function ogImage(line: string) {
  const root = process.cwd();
  const [font, icon] = await Promise.all([
    readFile(join(root, "assets/og/figtree-500.woff")),
    readFile(join(root, "app/icon.svg"), "utf8"),
  ]);
  const iconSrc = `data:image/svg+xml;base64,${Buffer.from(icon).toString("base64")}`;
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
          fontFamily: "Figtree",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn by ImageResponse, not the browser */}
          <img src={iconSrc} width={128} height={128} alt="" style={{ borderRadius: 29, border: "2px solid rgba(255,255,255,0.18)" }} />
          <div style={{ fontSize: 124, color: "#ffffff", letterSpacing: "-0.02em", lineHeight: 1 }}>Truss</div>
        </div>
        <div style={{ marginTop: 44, fontSize: 38, color: "rgba(255,255,255,0.78)", letterSpacing: "-0.01em" }}>{line}</div>
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Figtree", data: font, weight: 500, style: "normal" }] },
  );
}
