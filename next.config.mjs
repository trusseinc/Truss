// The site loads nothing from other hosts: fonts are bundled at build time and every image is local.
// Inline scripts are allowed because Next writes its page data inline on these static pages (there is
// no per-request nonce without making every page dynamic). Scripts from any other host are refused.
// `next dev` needs eval for hot reload, so only development adds it.
const dev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 for the app screenshots (Phone, BrowserFrame): their small text stays sharp.
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: csp },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  // The old site's own legal pages are gone: Privacy and Terms live on pay.trusspayroll.com.
  async redirects() {
    return [
      { source: "/privacy", destination: "https://pay.trusspayroll.com/privacy", permanent: false },
      { source: "/terms", destination: "https://pay.trusspayroll.com/terms", permanent: false },
      // Founders is now Team (308).
      { source: "/founders", destination: "/team", permanent: true },
    ];
  },
};

export default nextConfig;
