import { expect } from "@playwright/test";
import { test, watchErrors } from "./fixtures";

// The Monthly / Yearly control on Pricing: a radiogroup whose pill stretches to the chosen option.
// Mouse and keyboard, in every browser and size.

test("Pricing: Monthly / Yearly by mouse and keyboard", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/pricing");
  const group = page.getByRole("radiogroup", { name: "Billing period" });
  const monthly = group.getByRole("radio", { name: "Monthly" });
  const yearly = group.getByRole("radio", { name: /Yearly/ });
  await expect(monthly).toHaveAttribute("aria-checked", "true");
  await expect(page.getByText("Billed $215.89 a year", { exact: false })).toHaveCount(0);

  await yearly.click();
  await expect(yearly).toHaveAttribute("aria-checked", "true");
  await expect(monthly).toHaveAttribute("aria-checked", "false");
  await expect(page.getByText(/Billed \$215\.89 a year/)).toBeVisible();

  // The pill settles on the chosen option.
  await page.waitForTimeout(450);
  const pill = group.locator("span[aria-hidden='true']");
  const [pillBox, yearlyBox] = [await pill.boundingBox(), await yearly.boundingBox()];
  expect(Math.abs((pillBox?.x ?? 0) - (yearlyBox?.x ?? 0))).toBeLessThan(2);
  expect(Math.abs((pillBox?.width ?? 0) - (yearlyBox?.width ?? 0))).toBeLessThan(2);

  await yearly.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(monthly).toHaveAttribute("aria-checked", "true");
  await expect(monthly).toBeFocused();
  await page.keyboard.press("End");
  await expect(yearly).toHaveAttribute("aria-checked", "true");
  await page.keyboard.press("Home");
  await expect(monthly).toHaveAttribute("aria-checked", "true");
  expect(errors).toEqual([]);
});

// Business holds 75 users, the owner included (2026-12-20; it was 100). More than 75 is Enterprise,
// whose card says "Contact us" and writes to the contact address.
test("Pricing: Business stops at 75 users and more is Enterprise, Contact us", async ({ page }) => {
  await page.goto("/pricing");
  const business = page.getByRole("region", { name: "Business plan" });
  await expect(business.getByText("Up to 75 users", { exact: true })).toBeVisible();
  await expect(business.getByText(/Additional users \$9\.99\/month each, up to 75 users\./)).toBeVisible();

  const enterprise = page.getByRole("region", { name: "Enterprise plan" });
  await expect(enterprise.getByText("More than 75 users", { exact: true })).toBeVisible();
  await expect(enterprise.getByRole("link", { name: "Contact us" })).toHaveAttribute("href", "mailto:TrussHQ@gmail.com?subject=Truss%20Enterprise");

  const users = page.getByRole("row", { name: /^Users/ });
  await expect(users.getByRole("cell")).toHaveText(["1", "Up to 5", "Up to 75", "More than 75"]);
  await expect(page.getByText(/\b100 users|up to 100\b|more than 100\b/i)).toHaveCount(0);
});
