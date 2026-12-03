import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { collectErrors, LAPTOP, PHONE } from "./helpers";

test.describe("laptop (macOS-style) experience", () => {
  test.use({ viewport: LAPTOP });

  test("login screen has no accessibility violations", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1200);
    const res = await new AxeBuilder({ page }).analyze();
    expect(res.violations.map((v) => v.id)).toEqual([]);
  });

  test("crossing the phone breakpoint mid-session swaps the layout both ways", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await page.waitForTimeout(1500);
    await page.mouse.click(300, 500);
    const bear = page.locator("#window-bear");
    await expect(bear).toBeVisible({ timeout: 10_000 });
    await expect.poll(async () => (await bear.boundingBox())?.height ?? 0).toBeLessThan(700);

    // narrow to a phone: the Mac window and the dock go, the icon grid arrives
    await page.setViewportSize(PHONE);
    await expect(page.locator("[data-phone-grid]")).toBeVisible();
    await expect(bear).toHaveCount(0);
    await expect(page.locator('img[alt="Safari"]')).toHaveCount(0);
    // the home screen is live, not dimmed as if a hidden Mac window were still open
    await expect
      .poll(() => page.locator("[data-phone-grid]").evaluate((el) => getComputedStyle(el).opacity))
      .toBe("1");

    // back to a laptop: the window returns as a normal Mac window, dock and menu bar included
    await page.setViewportSize(LAPTOP);
    await expect(page.locator("[data-phone-grid]")).toHaveCount(0);
    await expect(bear).toBeVisible();
    await expect.poll(async () => (await bear.boundingBox())?.height ?? 0).toBeLessThan(700);
    await expect(page.locator('img[alt="Safari"]').first()).toBeVisible();
    expect(errors).toEqual([]);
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
