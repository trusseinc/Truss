import { test as base, type Page } from "@playwright/test";

// The site's Content-Security-Policy ends with upgrade-insecure-requests. WebKit applies that to
// http://localhost as well and asks for every script and image over https, which this local server
// does not speak (on the real https site it changes nothing). So pages here get the same policy
// without that one directive; everything else in it stays enforced.
export const test = base.extend({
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

export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
  });
  return errors;
}

