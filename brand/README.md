# Truss logo

The one master logo for every Truss project. Copy these files; never redraw the logo.

The logo is the app icon (unchanged), then the word "truss" in lowercase, in Manrope ExtraBold (800) with
-0.045em letter-spacing, turned into outlines.

- The icon is as tall as the "t", from its top to the baseline. The baseline sits on the icon's bottom edge.
- The gap between the icon and the word is 18% of the icon's height.
- The word is #111318. On dark backgrounds use the white version: the same logo with a white word.

In normal text the product name stays "Truss", with a capital T. Only the logo is lowercase. Favicons and
app icons are not the logo and do not change.

## Files

| File | Use |
| --- | --- |
| `truss-logo.svg` | The logo, for light backgrounds. The word is vector outlines, not live text. |
| `truss-logo-white.svg` | The same logo for dark backgrounds. |
| `truss-logo.png`, `@2x`, `@3x` | PNGs on a transparent background for emails and iOS. At 1x the icon is 32 px tall and the whole logo is 148 × 33. |
| `truss-logo-white.png`, `@2x`, `@3x` | The white version as PNGs. |
| `fonts/manrope-latin-800-normal.woff` | The source font, from @fontsource/manrope 5.3.2, under the SIL Open Font License (`fonts/OFL-Manrope.txt`). |
| `build.mjs` | Builds every file above from the font and `app/icon.svg`. |

## Rebuild

```sh
cd ~/truss && npm i --no-save opentype.js@2 && node brand/build.mjs
```

Then copy the files again to every place listed below.

## Where the copies live

The landing site serves the PNGs at `https://trusspayroll.com/brand/truss-logo.png` (and `@2x`, `@3x`, and the white versions) for emails. Use `alt="truss"` on them.

| Project | Copies | Used by |
| --- | --- | --- |
| ~/truss (landing site) | `public/brand/` (all files) | `components/Wordmark.tsx` (header, footer), `lib/og.tsx` (share images) |
| ~/TrussWebApp (web app) | `public/brand/truss-logo.svg` | `src/components/shell/Brand.tsx` (sidebar, sign-in, launch cover, plan ended) |
| ~/TrussWeb (pay site) | `public/brand/truss-logo.svg` | the home page |
| ~/TrussiOS (iPhone app) | `Truss/Resources/Assets.xcassets/TrussLogo.imageset/truss-logo.svg` (vector) | `Truss/Components/Wordmark.swift` |
