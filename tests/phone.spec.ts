import { expect, test } from "@playwright/test";
import { collectErrors, goHome, openApp, openPhone } from "./helpers";

test.describe("phone (iOS-style) experience", () => {
  test("opens straight on the home screen, no lock screen", async ({ page }) => {
    const errors = collectErrors(page);
    await openPhone(page);
    await expect(page.getByText(/slide to unlock|swipe up to unlock/i)).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("page dots switch pages and have a 24px touch target", async ({ page }) => {
    await openPhone(page);
    const dot2 = page.getByRole("button", { name: "Page 2" });
    const box = await dot2.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(24);
    expect(box?.height).toBeGreaterThanOrEqual(24);
    await dot2.click();
    await expect(page.getByRole("button", { name: "Calculator" })).toBeVisible();
  });

  for (const app of ["Profile", "Case studies", "CV", "Safari", "Typora", "Settings", "Mail"]) {
    test(`page 1 app opens: ${app}`, async ({ page }) => {
      const errors = collectErrors(page);
      await openPhone(page);
      await openApp(page, app);
      await page.waitForTimeout(700);
      expect((await page.locator("body").innerText()).length).toBeGreaterThan(100);
      expect(errors).toEqual([]);
    });
  }

  for (const app of ["Experience", "Skills", "Clock", "Calculator"]) {
    test(`page 2 app opens: ${app}`, async ({ page }) => {
      const errors = collectErrors(page);
      await openPhone(page);
      await goHome(page);
      await page.getByRole("button", { name: "Page 2" }).click();
      await page.getByRole("button", { name: app, exact: true }).click();
      await page.waitForTimeout(700);
      expect((await page.locator("body").innerText()).length).toBeGreaterThan(50);
      expect(errors).toEqual([]);
    });
  }
});
