// Builds the site's derived images from the originals in the repo. Run once after changing an
// original: `node scripts/prepare-images.mjs`. Uses sharp (installed with Next).
//
// - public/brand/screens/*.png: the app screens cut out of the App Store screenshots (the screen area
//   inside the drawn phone only, never the headline), with room added at the top for the status bar
//   and at the bottom for the home indicator, so they fill a 19.5:9 phone screen.
// - public/team/shiwaum.jpg, devan.jpg: the founders' photos; shiwaum-card.jpg, the Team page's 4:5 crop.
// - public/hero/cloud-*.webp: the painted cloud behind the hero phones (blurred organic shapes with
//   film grain), in three layers that drift separately.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const BRAND = "public/brand";

// The App Store screenshots are 1206 x 2622. The drawn phone's screen starts inside an 8 px outline:
// x 152 to 1054, y 862 (below the outline's last row) to the bottom edge. Its top corners curve with an inner radius of about 117 px
// around (269, 976) and (937, 976).
const SCREEN = { left: 152, top: 862, width: 902, height: 2622 - 862 };
const CORNER = { r: 110, cy: 976, cxLeft: 269, cxRight: 937 };
const APP_BG = { r: 246, g: 244, b: 241 };
// 19.5:9 at this width; the space goes mostly to the top (status bar), the rest to the bottom.
const TARGET_HEIGHT = Math.round((SCREEN.width * 19.5) / 9);
const PAD_TOP = 153;

const SCREENS = [
  ["app-store-2-home.png", "home"],
  ["app-store-3-add-fields.png", "add-fields"],
  ["app-store-4-job.png", "job"],
  ["app-store-5-change-order.png", "change-order"],
];

async function cropScreen(file, name) {
  const { data, info } = await sharp(`${BRAND}/${file}`)
    .removeAlpha()
    .extract(SCREEN)
    .raw()
    .toBuffer({ resolveWithObject: true });
  // Paint the drawn outline's top corners (and the page behind them) with the app's background.
  for (let y = 0; y < CORNER.cy - SCREEN.top; y++) {
    for (let x = 0; x < info.width; x++) {
      const ax = x + SCREEN.left;
      const ay = y + SCREEN.top;
      const cx = ax < 603 ? CORNER.cxLeft : CORNER.cxRight;
      const outside = (ax < 603 ? ax < cx : ax > cx) && Math.hypot(ax - cx, ay - CORNER.cy) > CORNER.r;
      if (!outside) continue;
      const i = (y * info.width + x) * 3;
      data[i] = APP_BG.r;
      data[i + 1] = APP_BG.g;
      data[i + 2] = APP_BG.b;
    }
  }
  // Status-bar room at the top in the app's background; the last row repeated at the bottom.
  const row = info.width * 3;
  const out = Buffer.alloc(row * TARGET_HEIGHT);
  for (let y = 0; y < PAD_TOP; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = y * row + x * 3;
      out[i] = APP_BG.r;
      out[i + 1] = APP_BG.g;
      out[i + 2] = APP_BG.b;
    }
  }
  data.copy(out, PAD_TOP * row);
  const last = data.subarray(data.length - row);
  for (let y = PAD_TOP + info.height; y < TARGET_HEIGHT; y++) last.copy(out, y * row);
  await sharp(out, { raw: { width: info.width, height: TARGET_HEIGHT, channels: 3 } })
    .png({ compressionLevel: 9 })
    .toFile(`${BRAND}/screens/${name}.png`);
  console.log(`screens/${name}.png`, SCREEN.width, TARGET_HEIGHT);
}

async function team() {
  await sharp("assets-src/shiwaum-2026.png").flatten({ background: "#ffffff" }).jpeg({ quality: 86, mozjpeg: true }).toFile("public/team/shiwaum.jpg");
  await sharp("assets-src/Devan.png").flatten({ background: "#ffffff" }).jpeg({ quality: 86, mozjpeg: true }).toFile("public/team/devan.jpg");
  console.log("team/shiwaum.jpg, team/devan.jpg");

  // The Team page's 4:5 instant-photo card of Shiwaum. The portrait has a lot of white above his
  // head: the top of his hair is at y 410 of 1448 and his head is centred near x 582. This crop puts
  // the top of the hair 8% below the top of the frame (410 - 0.08 * 1125 = 320).
  await sharp("public/team/shiwaum.jpg")
    .extract({ left: 132, top: 320, width: 900, height: 1125 })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile("public/team/shiwaum-card.jpg");
  console.log("team/shiwaum-card.jpg", 900, 1125);
}

// ── The hero cloud ─────────────────────────────────────────────────────────────────────────────
// Organic shapes (closed curves through jittered points around an ellipse), heavily blurred, with
// fine grain mixed into their colour. Deterministic: the same seed draws the same cloud.

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

function blob(random, cx, cy, rx, ry, points = 9, wobble = 0.28) {
  const pts = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const k = 1 + (random() * 2 - 1) * wobble;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  // Closed Catmull-Rom spline through the points, as cubic Beziers.
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < points; i++) {
    const p0 = pts[(i - 1 + points) % points];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % points];
    const p3 = pts[(i + 2) % points];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

const W = 1600;
const H = 1200;

function layerSvg(shapes, blur, seed) {
  const random = rng(seed);
  const paths = shapes
    .map(([color, opacity, cx, cy, rx, ry]) => `<path d="${blob(random, cx, cy, rx, ry)}" fill="${color}" fill-opacity="${opacity}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <filter id="paint" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="soft"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed}" stitchTiles="stitch" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0" result="grey"/>
      <feComposite in="grey" in2="soft" operator="in" result="grain"/>
      <feBlend in="grain" in2="soft" mode="overlay" result="mixed"/>
      <feComposite in="mixed" in2="soft" operator="in"/>
    </filter>
  </defs>
  <g filter="url(#paint)">${paths}</g>
</svg>`;
}

// Truss navy and orange, with a little cream. Three layers, back to front.
const NAVY = "#112141";
const NAVY_SOFT = "#2c4170";
const ORANGE = "#e8662a";
const ORANGE_SOFT = "#f29a62";
const CREAM = "#f3e2c7";

const LAYERS = [
  ["back", 100, 11, [
    [NAVY, 0.92, 760, 640, 430, 300],
    [NAVY_SOFT, 0.75, 1060, 560, 300, 250],
    [NAVY, 0.7, 520, 720, 260, 200],
  ]],
  ["middle", 78, 23, [
    [ORANGE, 0.85, 1040, 700, 250, 190],
    [ORANGE_SOFT, 0.7, 600, 500, 210, 160],
    [ORANGE, 0.55, 860, 820, 200, 130],
  ]],
  ["front", 62, 37, [
    [CREAM, 0.85, 820, 470, 230, 150],
    [CREAM, 0.55, 1150, 820, 160, 110],
    [NAVY_SOFT, 0.45, 430, 560, 150, 120],
  ]],
];

async function cloud() {
  await mkdir("public/hero", { recursive: true });
  for (const [name, blur, seed, shapes] of LAYERS) {
    await sharp(Buffer.from(layerSvg(shapes, blur, seed)))
      .webp({ quality: 82, alphaQuality: 90, effort: 6 })
      .toFile(`public/hero/cloud-${name}.webp`);
    console.log(`hero/cloud-${name}.webp`);
  }
}

await mkdir(`${BRAND}/screens`, { recursive: true });
for (const [file, name] of SCREENS) await cropScreen(file, name);
await team();
await cloud();
