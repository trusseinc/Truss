import { expect, type Page } from "@playwright/test";
import { test, watchErrors } from "./fixtures";

// Every page, reached both ways: a click in the site's navigation (a client-side page change) and
// a direct load. Each must show its content with no page error, no console error and never the
// "This page couldn't load" screen. Runs in Chromium, WebKit and Firefox at 1440 and 390 px.

const PAGES = [
  { path: "/", link: "Home", from: "/team", heading: /Sign\. Get paid\./ },
  { path: "/pricing", link: "Pricing", from: "/", heading: /^Pricing$/ },
  { path: "/team", link: "Team", from: "/", heading: /Built by people\s*you can trust\./ },
] as const;

async function clickNav(page: Page, label: string, path: string) {
  const width = page.viewportSize()?.width ?? 1440;
  if (width < 768) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator(`#site-menu a[href="${path}"]`).click();
  } else {
    await page.locator('header nav[aria-label="Main"]').getByRole("link", { name: label, exact: true }).click();
  }
}

async function expectPage(page: Page, target: (typeof PAGES)[number], errors: string[]) {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(target.heading);
  // Let the page's motion start, then make sure nothing failed.
  await page.waitForTimeout(800);
  await expect(page.getByText(/couldn.t load/i)).toHaveCount(0);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, "nothing wider than the screen").toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
}

for (const target of PAGES) {
  test(`${target.link}: direct load`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(target.path);
    await expectPage(page, target, errors);
  });

  test(`${target.link}: nav click from ${target.from}`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(target.from);
    await page.waitForTimeout(500);
    await clickNav(page, target.link, target.path);
    await expect(page).toHaveURL(new RegExp(`${target.path === "/" ? "/$" : `${target.path}$`}`));
    await expectPage(page, target, errors);
  });
}

test("Team: both founders, photos loaded, Devan first", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/team");
  const names = page.locator("main").getByRole("heading", { level: 2 });
  await expect(names).toHaveText(["Devan Labbe", "Shiwaum Khera"]);
  for (const name of ["Devan Labbe, CEO of Truss", "Shiwaum Khera, CTO of Truss"]) {
    const photo = page.getByRole("img", { name });
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  await expect(page.locator("main").getByRole("link", { name: "Get started" })).toHaveAttribute("href", "https://app.trusspayroll.com");
  expect(errors).toEqual([]);
});

// The phone menu: Home, Pricing, Team and Log in are one list in one style. The current page is
// dark and the other three are gray; Get started stays a button under them.
for (const width of [375, 430]) {
  for (const target of PAGES) {
    test(`phone menu at ${width} px on ${target.link}: four links, one style`, async ({ page }) => {
      test.skip((page.viewportSize()?.width ?? 1440) >= 768, "the phone menu only");
      await page.setViewportSize({ width, height: 844 });
      await page.goto(target.path);
      await page.getByRole("button", { name: "Open menu" }).click();
      const links = page.locator("#site-menu ul a");
      await expect(links).toHaveText(["Home", "Pricing", "Team", "Log in"]);
      const styles = await links.evaluateAll((nodes) =>
        nodes.map((node) => {
          const style = getComputedStyle(node);
          const box = node.getBoundingClientRect();
          return {
            look: [style.fontSize, style.fontWeight, style.lineHeight, style.letterSpacing, style.fontFamily, style.padding, style.display].join(" | "),
            height: box.height,
            left: box.left,
            color: style.color,
          };
        }),
      );
      expect(new Set(styles.map((s) => s.look)).size, JSON.stringify(styles)).toBe(1);
      expect(new Set(styles.map((s) => s.height)).size, "one row height").toBe(1);
      expect(new Set(styles.map((s) => s.left)).size, "one left edge").toBe(1);
      expect(styles[0].look.startsWith("28px | 500"), styles[0].look).toBe(true);
      // One dark link (the current page) and three gray ones, Log in among the gray.
      const current = PAGES.indexOf(target);
      const others = styles.filter((_, index) => index !== current).map((s) => s.color);
      expect(new Set(others).size, "the other three share one color").toBe(1);
      expect(styles[current].color).not.toBe(others[0]);
      await expect(page.locator("#site-menu").getByRole("link", { name: "Get started" })).toBeVisible();
    });
  }
}
