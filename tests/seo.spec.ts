import { expect } from "@playwright/test";
import { CONTENT_PAGES, STATIC_PAGES } from "@/lib/content/registry";
import { test, watchErrors } from "./fixtures";

// Search and answer-engine checks against the production build. Every page: one h1, its own title
// and description, a www canonical, valid JSON-LD, and internal links that all resolve. Run once
// (Chromium 1440); a sample of the new pages is also loaded in every browser and size.

const SITE = "https://www.trusspayroll.com";
const ALL_PATHS = [...STATIC_PAGES.map((p) => p.path), ...CONTENT_PAGES.map((p) => p.path)];
// The Business limit before 2026-12-20, in any wording. DocuSign's "100 envelopes" is not it.
const OLD_LIMIT = /\b100 (users|seats|people|members|teammates)|up to 100\b|more than 100\b|25[-–]100/i;

test.describe("every page", () => {
  test.skip(({ browserName, viewport }) => browserName !== "chromium" || (viewport?.width ?? 0) < 1000, "run once");

  for (const path of ALL_PATHS) {
    test(`${path}: head, h1 and JSON-LD`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(title.length).toBeLessThan(60);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeLessThan(155);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", path === "/" ? SITE : `${SITE}${path}`);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /^https:\/\/www\.trusspayroll\.com\//);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const types = blocks.flatMap((text) => {
        const data = JSON.parse(text) as { "@type"?: string } | { "@type"?: string }[];
        return (Array.isArray(data) ? data : [data]).map((item) => item["@type"]);
      });
      expect(types).toContain("Organization");
      expect(types).toContain("WebSite");
      if (path !== "/") expect(types).toContain("BreadcrumbList");
      if (CONTENT_PAGES.some((p) => p.path === path)) expect(types).toContain("FAQPage");

      // No image without alt text.
      await expect(page.locator("main img:not([alt])")).toHaveCount(0);
    });
  }

  test("internal links all resolve", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const path of ALL_PATHS) {
      await page.goto(path);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((links) => links.map((a) => a.getAttribute("href") ?? ""));
      for (const href of hrefs) seen.add(href.split("#")[0] || "/");
    }
    for (const href of seen) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });

  test("robots.txt, sitemap.xml, llms.txt and the 404 page", async ({ page, request }) => {
    const robots = await (await request.get("/robots.txt")).text();
    for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"]) {
      expect(robots).toContain(`User-Agent: ${bot}`);
    }
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);

    const sitemap = await (await request.get("/sitemap.xml")).text();
    const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
    expect(new Set(locs)).toEqual(new Set(ALL_PATHS.map((p) => (p === "/" ? SITE : `${SITE}${p}`))));
    expect(sitemap.match(/<lastmod>/g)?.length).toBe(locs.length);

    const llms = await request.get("/llms.txt");
    expect(llms.headers()["content-type"]).toContain("text/plain");
    const text = await llms.text();
    expect(text.startsWith("# Truss\n")).toBe(true);
    for (const path of ALL_PATHS.filter((p) => p !== "/")) expect(text).toContain(`${SITE}${path}`);
    const full = await request.get("/llms-full.txt");
    expect(full.status()).toBe(200);

    // The free trial is 7 days (2026-12-19; it was 14): llms.txt, llms-full.txt, the JSON-LD offers,
    // and the pages that state it.
    const fullText = await full.text();
    for (const body of [text, fullText]) {
      expect(body).toContain("7-day free trial");
      expect(body).not.toMatch(/14-day (free )?trial/i);
    }
    for (const path of ["/", "/pricing", "/about-truss", "/compare/docusign"]) {
      const html = await (await request.get(path)).text();
      expect(html, path).toContain("7-day free trial");
      expect(html, path).not.toMatch(/14-day (free )?trial/i);
    }
    // Card required, next to the paid plans' buttons and on the pricing teaser (2026-12-19).
    for (const path of ["/", "/pricing"]) {
      const html = (await (await request.get(path)).text()).replace(/&#x27;|&#39;/g, "'");
      expect(html, path).toContain("Card required. You won't be charged until your 7-day trial ends. Cancel anytime before then.");
    }
    const ld = (await (await request.get("/")).text()).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)?.join("") ?? "";
    expect(ld).toContain("7-day free trial");

    // Business holds 75 users, the owner included (2026-12-20; it was 100), and more than 75 is
    // Enterprise: llms.txt, llms-full.txt, the JSON-LD offers, and the pages that state it.
    for (const body of [text, fullText]) {
      expect(body).toContain("Business ($49.99 a month, 1 user included, up to 75 users)");
      expect(body).toContain("Enterprise (more than 75 users: contact us, priced by agreement)");
      expect(body).not.toMatch(OLD_LIMIT);
    }
    expect(fullText).toContain("up to 75 users, unlimited documents");
    expect(ld).toContain("1 user included, up to 75 users; everything in Pro");
    const stated: Record<string, string> = {
      "/pricing": "More than 75 users is Enterprise: contact us at TrussHQ@gmail.com.",
      "/about-truss": "Up to 75",
      "/web-app": "Business is $49.99 a month for up to 75,",
      "/compare/docusign": "up to 75 users, unlimited documents",
      "/docusign-alternative": "$539.89 a year for up to 75,",
      "/for/contractors": "Business is $49.99 a month for up to 75,",
      "/for/general-contractors": "Business (up to 75)",
      "/for/landscapers": "Business up to 75,",
    };
    for (const path of ALL_PATHS) {
      const html = await (await request.get(path)).text();
      if (stated[path]) expect(html, path).toContain(stated[path]);
      expect(html, path).not.toMatch(OLD_LIMIT);
    }

    const missing = await page.goto("/no-such-page");
    expect(missing?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
});

// A sample of the new pages in Chromium, WebKit and Firefox at 1440 and 390 px.
const SAMPLE = ["/e-signature", "/for/roofers", "/compare/docusign", "/guides", "/guides/is-an-electronic-signature-legally-binding", "/about-truss"];

for (const path of SAMPLE) {
  test(`${path}: loads without errors or overflow`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await page.waitForTimeout(800);
    await expect(page.getByText(/couldn.t load/i)).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "nothing wider than the screen").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}
