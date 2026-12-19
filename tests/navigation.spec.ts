import { expect, test as base, type Page } from "@playwright/test";

// Every page, reached both ways: a click in the site's navigation (a client-side page change) and
// a direct load. Each must show its content with no page error, no console error and never the
// "This page couldn't load" screen. Runs in Chromium, WebKit and Firefox at 1440 and 390 px.

const PAGES = [
  { path: "/", link: "Home", from: "/team", heading: /Sign\. Get paid\./ },
  { path: "/pricing", link: "Pricing", from: "/", heading: /^Pricing$/ },
  { path: "/team", link: "Team", from: "/", heading: /Built by people\s*you can trust\./ },
] as const;

// The site's Content-Security-Policy ends with upgrade-insecure-requests. WebKit applies that to
// http://localhost as well and asks for every script and image over https, which this local server
// does not speak (on the real https site it changes nothing). So pages here get the same policy
// without that one directive; everything else in it stays enforced.
const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route("**/*", async (route) => {
      if (route.request().resourceType() !== "document") return route.fallback();
      const response = await route.fetch();
      const headers = response.headers();
      const csp = headers["content-security-policy"];
      if (csp) headers["content-security-policy"] = csp.replace(/;\s*upgrade-insecure-requests/, "");
      await route.fulfill({ response, headers });
    });
    await provide(page);
  },
});

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
  });
  return errors;
}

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
