// Builds the Truss logo from its sources: the app icon (app/icon.svg) and "truss" in Manrope ExtraBold
// (brand/fonts), turned into outlines. Writes truss-logo.svg, truss-logo-white.svg and their PNGs at
// 1x, 2x and 3x into brand/. See brand/README.md.
//
//   cd ~/truss && npm i --no-save opentype.js@2 && node brand/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import { chromium } from "@playwright/test";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

const WORD = "truss";
const INK = "#111318";
const WHITE = "#ffffff";
const H = 100; // the icon's height in SVG units; everything else follows from it
const GAP = 0.18 * H; // icon to word
const TRACKING_EM = -0.045;
const PNG_HEIGHT_1X = 32; // icon height in CSS pixels at 1x

// The word: its "t" stands exactly as tall as the icon, from the top of the t to the baseline, and the
// baseline sits on the icon's bottom edge.
const bytes = readFileSync(join(here, "fonts/manrope-latin-800-normal.woff"));
const font = opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
const tTop = font.charToGlyph("t").getBoundingBox().y2;
const size = (H * font.unitsPerEm) / tTop;
const scale = size / font.unitsPerEm;
const glyphs = font.stringToGlyphs(WORD);
const path = new opentype.Path();
let x = 0;
glyphs.forEach((glyph, i) => {
  path.extend(glyph.getPath(x, H, size));
  x += glyph.advanceWidth * scale;
  if (i < glyphs.length - 1) x += font.getKerningValue(glyph, glyphs[i + 1]) * scale + TRACKING_EM * size;
});
const box = path.getBoundingBox();
const wordLeft = H + GAP;
const width = wordLeft + (box.x2 - box.x1);
const height = Math.max(H, box.y2); // the s sits a hair below the baseline
const r = (n) => Math.round(n * 100) / 100;

// The app icon, unchanged: app/icon.svg drawn into the first H x H square.
const icon = readFileSync(join(root, "app/icon.svg"), "utf8")
  .replace(/^<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "");

function svg(ink) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r(width)} ${r(height)}" width="${r(width)}" height="${r(height)}" role="img" aria-label="truss">
<g transform="scale(${H / 1024})">${icon}</g>
<path transform="translate(${r(wordLeft - box.x1)} 0)" fill="${ink}" d="${path.toPathData(2)}"/>
</svg>
`;
}

const files = { "truss-logo.svg": svg(INK), "truss-logo-white.svg": svg(WHITE) };
for (const [name, content] of Object.entries(files)) writeFileSync(join(here, name), content);

// PNGs on a transparent background.
const browser = await chromium.launch();
for (const [name, content] of Object.entries(files)) {
  for (const k of [1, 2, 3]) {
    const h = PNG_HEIGHT_1X * k;
    const w = Math.ceil((width / H) * h);
    const hh = Math.ceil((height / H) * h);
    const page = await browser.newPage({ viewport: { width: w, height: hh } });
    const src = `data:image/svg+xml;base64,${Buffer.from(content).toString("base64")}`;
    await page.setContent(`<style>html,body{margin:0;background:transparent}img{display:block}</style><img src="${src}" width="${w}" height="${hh}">`);
    await page.locator("img").evaluate((img) => img.decode());
    const out = name.replace(".svg", k === 1 ? ".png" : `@${k}x.png`);
    await page.screenshot({ path: join(here, out), omitBackground: true });
    await page.close();
  }
}
await browser.close();
console.log(`truss logo: ${r(width)} x ${r(height)} units (icon ${H}, word ${r(size)} px type, gap ${r(GAP)})`);
