import type { Config } from "tailwindcss";

// The landing site's palette: the iPhone app's warm off-white page, Truss navy for text and dark
// buttons, Truss orange only as a small accent. Only these colours exist: Tailwind's stock palette is
// replaced, not extended. Muted text is 5.6:1 on the page colour and 6.2:1 on white.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#ffffff",
      bg: "#f6f4f1",
      /** A second warm tone for alternating bands. */
      sidebar: "#efebe5",
      soft: "#ebe6de",
      border: "#e4dfd6",
      "control-border": "#d9d3c9",
      "text-primary": "#112141",
      "text-muted": "#5b6170",
      ink: "#112141",
      "ink-hover": "#0a1530",
      "on-ink": "#ffffff",
      brand: "#112141",
      // Truss orange: fills, dots and lines only; #C2531E where orange must be text (4.6:1 on white).
      accent: "#e8662a",
      "accent-text": "#c2531e",
      /** The Wordmark keeps the web app's ink exactly. */
      wordmark: "#111318",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-figtree)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
      borderRadius: {
        control: "8px",
        card: "24px",
      },
      maxWidth: {
        page: "1200px",
      },
      boxShadow: {
        frame: "0 1px 2px rgb(17 33 65 / 0.05), 0 18px 40px -18px rgb(17 33 65 / 0.22), 0 40px 80px -40px rgb(17 33 65 / 0.18)",
        card: "0 1px 2px rgb(17 33 65 / 0.04), 0 8px 24px -12px rgb(17 33 65 / 0.10)",
        photo: "0 1px 2px rgb(17 33 65 / 0.08), 0 12px 28px -10px rgb(17 33 65 / 0.30)",
      },
    },
  },
  plugins: [],
};
export default config;
