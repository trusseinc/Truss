import type { Config } from "tailwindcss";

// The Truss web app's design tokens (app.trusspayroll.com, src/app/globals.css), so the landing site
// looks like the product. Only these colours exist: Tailwind's stock palette is replaced, not extended.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#ffffff",
      bg: "#ffffff",
      sidebar: "#f8f8f9",
      soft: "#f2f2f4",
      border: "#ececee",
      "control-border": "#e2e2e5",
      "text-primary": "#111318",
      "text-muted": "#6b6f76",
      ink: "#111318",
      "on-ink": "#ffffff",
      brand: "#112141",
      "brand-tint": "#eef1f7",
      // Truss orange: #E8662A for fills, badges and lines; #C2531E for orange text (4.6:1 on white).
      accent: "#e8662a",
      "accent-text": "#c2531e",
      link: "#2f55a4",
      "tag-green-fill": "#e3f2e8",
      "tag-green-text": "#1e5a34",
      "tag-orange-fill": "#fce7de",
      "tag-orange-text": "#a13d12",
      "tag-blue-fill": "#e3eaf6",
      "tag-blue-text": "#1d3a6b",
      "tag-grey-fill": "#ececee",
      "tag-grey-text": "#3a3f4b",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-figtree)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        control: "8px",
        card: "14px",
      },
      maxWidth: {
        page: "1160px",
      },
      boxShadow: {
        frame: "0 1px 2px rgb(17 19 24 / 0.04), 0 12px 32px -12px rgb(17 19 24 / 0.14), 0 32px 64px -32px rgb(17 19 24 / 0.12)",
        lift: "0 2px 4px rgb(17 19 24 / 0.04), 0 16px 32px -16px rgb(17 19 24 / 0.16)",
        photo: "0 1px 2px rgb(17 19 24 / 0.06), 0 10px 24px -8px rgb(17 19 24 / 0.22)",
      },
    },
  },
  plugins: [],
};
export default config;
