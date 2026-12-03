import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { collectErrors, LAPTOP } from "./helpers";

test.describe("laptop (macOS-style) experience", () => {
  test.use({ viewport: LAPTOP });

  test("login screen has no accessibility violations", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1200);
    const res = await new AxeBuilder({ page }).analyze();
    expect(res.violations.map((v) => v.id)).toEqual([]);
  });

  test("login opens the desktop and the dock apps open windows", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await page.waitForTimeout(1500);
    await page.mouse.click(300, 500);
    await expect(page.locator('img[alt="Safari"]').first()).toBeVisible({ timeout: 10_000 });
    for (const app of ["Safari", "Typora", "Mail"]) {
      await page.locator(`img[alt="${app}"]`).first().click();
      await expect(page.locator(".tl-btn").first()).toBeVisible({ timeout: 10_000 });
    }
    expect(errors).toEqual([]);
  });

  test("Launchpad opens the CV", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1500);
    await page.mouse.click(300, 500);
    await page.locator('img[alt="Launchpad"]').first().click();
    const cv = page.locator('img[alt="CV"]').first();
    await expect(cv).toBeVisible();
    await cv.click();
    await expect(page.locator(".tl-btn").first()).toBeVisible({ timeout: 10_000 });
  });
});
