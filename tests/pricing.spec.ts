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
