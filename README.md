# trusspayroll.com

The landing site for Truss: Home, Pricing and Team. Next.js 14 (App Router), TypeScript and Tailwind CSS.
Deployed by Vercel (project "truss") on every push to `main`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Where things live

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Home: hero, the three feature rows, How it works, the closing call to action. |
| `app/pricing/` | Pricing: the Monthly / Yearly switch and plan cards (`PlanCards.tsx`), the comparison table, the FAQ. |
| `app/team/page.tsx` | Team: the team members (names, titles, facts and photos are set here) and "Why we built Truss". `/founders` redirects here (308). |
| `app/team/CameraHeading.tsx` | The "Our [camera] team" heading and the instant-photo animation. |
| `lib/plans.ts` | The plans and prices. Copied from the backend's `plan_catalog`; change them there first. |
| `lib/links.ts` | Every outside link: the app, Privacy, Terms, the contact email, the App Store setting. |
| `components/` | Header, Footer, Wordmark, buttons, the browser frame for screenshots, the App Store badge, line icons. |
| `public/screens/` | Real screenshots of the web app (app.trusspayroll.com) running against its demo data. |
| `app/icon.svg`, `favicon.ico`, `icon1.png`, `apple-icon.png` | The same icon files as the web app (`icon1.png` is its `icon.png`: Next 14 serves only one of two icons with the same name). |
| `*/opengraph-image.tsx`, `lib/og.tsx` | The share image of each page: the Wordmark on navy, drawn at build time. |

The design tokens (colours, radii) are the web app's, in `tailwind.config.ts`; the font is Outfit (`app/layout.tsx`) and the logo comes from `brand/` (see `brand/README.md`). Light mode only.

## Settings

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_APP_STORE_URL` | The Truss listing on the App Store. Config, not a secret. While it is empty the App Store badge is hidden everywhere. It is read at build time, so redeploy after setting it. |
