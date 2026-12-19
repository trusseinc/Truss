import { expect, test } from "@playwright/test";
import { CONTENT_PAGES, STATIC_PAGES } from "@/lib/content/registry";
import { SCREEN_GUIDE } from "@/lib/content/screens";
import type { ContentPage } from "@/lib/content/types";

// Checks on the content pages' words, without a browser (the "content" project): lengths, unique
// titles, enough real text, an FAQ, working internal links, no ranking claims, and trade pages that
// are genuinely different from each other.

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const KNOWN_PATHS = new Set<string>([...STATIC_PAGES.map((p) => p.path), ...CONTENT_PAGES.map((p) => p.path)]);

/** All the visible text of a page except its FAQ questions, as plain words. */
function bodyStrings(page: ContentPage): string[] {
  const out = [page.h1, page.intro, page.summary ?? "", page.hero.caption];
  for (const step of page.steps ?? []) out.push(step.title, step.text);
  for (const section of page.sections) {
    out.push(section.heading);
    for (const block of section.blocks) {
      if (block.type === "list") out.push(...block.items);
      else if (block.type === "table") out.push(block.caption, ...block.head, ...block.rows.flat());
      else if (block.type === "note") out.push(block.title ?? "", block.text);
      else if (block.type === "screenshot") out.push(block.caption);
      else out.push(block.text);
    }
  }
  for (const item of page.faq) out.push(item.a);
  return out;
}

function words(text: string): string[] {
  return text.replace(LINK, "$1").replace(/\*\*/g, "").split(/\s+/).filter((w) => /[A-Za-z0-9$]/.test(w));
}

function wordCount(page: ContentPage): number {
  return words([...bodyStrings(page), ...page.faq.map((f) => f.q)].join(" ")).length;
}

function shingles(page: ContentPage, size = 5): Set<string> {
  const list = words(bodyStrings(page).join(" ").toLowerCase()).map((w) => w.replace(/[^a-z0-9$%]/g, ""));
  const set = new Set<string>();
  for (let i = 0; i + size <= list.length; i++) set.add(list.slice(i, i + size).join(" "));
  return set;
}

function overlap(a: Set<string>, b: Set<string>): number {
  let shared = 0;
  for (const s of a) if (b.has(s)) shared++;
  return shared / Math.min(a.size, b.size);
}

test.describe("content pages", () => {
  test("there are 31 pages with unique paths, titles, descriptions and h1s", () => {
    expect(CONTENT_PAGES).toHaveLength(31);
    for (const key of ["path", "title", "description", "h1"] as const) {
      const values = CONTENT_PAGES.map((p) => p[key].toLowerCase());
      expect(new Set(values).size, `duplicate ${key}`).toBe(values.length);
    }
  });

  for (const page of CONTENT_PAGES) {
    test(`${page.path}`, () => {
      expect(page.title.length, "title under 60 characters").toBeLessThan(60);
      expect(page.description.length, "description under 155 characters").toBeLessThan(155);
      expect(page.description.length, "description at least 100 characters").toBeGreaterThanOrEqual(100);
      expect(page.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Object.keys(SCREEN_GUIDE)).toContain(page.hero.screen);

      const minimum = page.kind === "guide" ? 1000 : 600;
      expect(wordCount(page), "words of real content").toBeGreaterThanOrEqual(minimum);
      if (page.kind === "guide") expect(page.summary, "guides open with a summary").toBeTruthy();
      if (page.kind !== "guide") expect(page.steps?.length ?? 0, "how it works").toBeGreaterThanOrEqual(3);

      expect(page.faq.length, "its own FAQ").toBeGreaterThanOrEqual(4);
      for (const item of page.faq) expect(item.q.endsWith("?"), item.q).toBe(true);

      expect(page.related.length).toBeGreaterThanOrEqual(3);
      expect(page.related.length).toBeLessThanOrEqual(6);
      expect(page.related).not.toContain(page.path);
      const internal = bodyStrings(page)
        .flatMap((text) => Array.from(text.matchAll(LINK), (m) => m[2]))
        .filter((href) => href.startsWith("/"));
      for (const path of [...page.related, ...internal]) expect(KNOWN_PATHS.has(path), `link to ${path}`).toBe(true);

      // Ranking claims are never made. Only a FAQ question may quote what people search for.
      const claims = [page.title, page.description, page.navLabel, page.blurb, page.eyebrow, ...bodyStrings(page)].join("\n");
      expect(claims).not.toMatch(/#1|\b(best|cheapest|fastest|lower-cost|top-rated|number one)\b/i);
      expect(claims).not.toMatch(/guaranteed (enforceable|legal)/i);
      expect(claims).not.toMatch(/—/);
    });
  }

  test("comparison pages date DocuSign facts and say Truss is not affiliated", () => {
    for (const page of CONTENT_PAGES.filter((p) => p.kind === "compare")) {
      const text = bodyStrings(page).join("\n");
      expect(text, page.path).toContain("not affiliated with DocuSign");
      expect(text, page.path).toMatch(/as of December 2026/i);
      expect(text, page.path).toContain("https://ecom.docusign.com/plans-and-pricing/esignature");
    }
  });

  test("trade pages are each written for their trade, not copies", () => {
    const trades = CONTENT_PAGES.filter((p) => p.kind === "trade");
    expect(trades).toHaveLength(13);
    const sets = trades.map((page) => ({ path: page.path, set: shingles(page) }));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const share = overlap(sets[i].set, sets[j].set);
        expect(share, `${sets[i].path} vs ${sets[j].path}`).toBeLessThan(0.12);
      }
    }
  });
});
