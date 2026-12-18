import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Figtree } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/links";

// Figtree, as in the web app, served from this site (no request to Google from the browser).
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Truss - Sign and get paid", template: "%s - Truss" },
  applicationName: "Truss",
  openGraph: { type: "website", siteName: "Truss", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-[16px] text-text-primary">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {/* Moving between tabs crossfades the page (150 ms, none with reduce-motion: globals.css). */}
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
