import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Figtree, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/MotionRoot";
import { JsonLd } from "@/components/JsonLd";
import { BING_VERIFICATION, GSC_VERIFICATION, SITE_URL } from "@/lib/links";
import { organizationSchema, websiteSchema } from "@/lib/seo";

// Both fonts are bundled when the site is built and served from this site (no request to Google
// from the browser). Figtree for text, buttons and the Wordmark; Instrument Serif for headlines.
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-figtree" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Truss - Sign and get paid", template: "%s - Truss" },
  applicationName: "Truss",
  openGraph: { type: "website", siteName: "Truss", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Search Console and Bing Webmaster site verification, from NEXT_PUBLIC_GSC_VERIFICATION and
  // NEXT_PUBLIC_BING_VERIFICATION (config, not secret). Each tag is left out while its setting is empty.
  ...(GSC_VERIFICATION || BING_VERIFICATION
    ? {
        verification: {
          ...(GSC_VERIFICATION ? { google: GSC_VERIFICATION } : {}),
          ...(BING_VERIFICATION ? { other: { "msvalidate.01": BING_VERIFICATION } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#f6f4f1",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${figtree.variable} ${serif.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-[16px] text-text-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-on-ink"
        >
          Skip to content
        </a>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {/* Moving between tabs crossfades the page (200 ms, none with reduce-motion: globals.css). */}
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Footer />
        <MotionRoot />
      </body>
    </html>
  );
}
