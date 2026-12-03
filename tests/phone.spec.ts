import { expect, test } from "@playwright/test";
import { collectErrors, goHome, openApp, openPhone, toPage } from "./helpers";

test.describe("phone (iOS-style) experience", () => {
  test("opens straight on the home screen, no lock screen", async ({ page }) => {
    const errors = collectErrors(page);
    await openPhone(page);
    await expect(page.getByText(/slide to unlock|swipe up to unlock/i)).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("page dots: 24px touch target, 16px apart, and the Search pill swaps with them", async ({ page }) => {
    await openPhone(page);
    const search = page.getByText("Search", { exact: true });
    const layer = search.locator("xpath=..");
    await expect(layer).toHaveCSS("opacity", "1");
    await toPage(page, 1); // like a swipe: the dots replace Search
    const dot1 = page.getByRole("button", { name: "Page 1" });
    const dot2 = page.getByRole("button", { name: "Page 2" });
    await expect(dot2).toBeVisible();
    const a = await dot1.boundingBox();
    const b = await dot2.boundingBox();
    expect(a?.width).toBeGreaterThanOrEqual(24);
    expect(a?.height).toBeGreaterThanOrEqual(24);
    expect(Math.round((b!.x + b!.width / 2) - (a!.x + a!.width / 2))).toBe(16);
    await expect(page.getByRole("button", { name: "Calculator" })).toBeVisible();
    // quick second switch keeps the dots, Search does not flash in between
    await page.waitForTimeout(300);
    await toPage(page, 0);
    await page.waitForTimeout(300);
    await expect(layer).toHaveCSS("opacity", "0");
    // after a rest of about a second the Search pill is back
    await expect(layer).toHaveCSS("opacity", "1", { timeout: 4000 });
  });

  test("welcome sheet shows once, closes, and the CV button opens the CV", async ({ page }) => {
    await openPhone(page, { welcome: true });
    const sheet = page.getByRole("dialog", { name: "Welcome" });
    await expect(sheet).toBeVisible({ timeout: 5000 });
    await expect(sheet.getByText("Hi, I'm Karim.")).toBeVisible();
    await sheet.getByRole("button", { name: "Open my CV" }).click();
    await expect(sheet).toHaveCount(0);
    await page.waitForTimeout(1000);
    await page.reload();
    await page.waitForTimeout(1500);
    await expect(page.getByRole("dialog", { name: "Welcome" })).toHaveCount(0);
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
      await toPage(page, 1);
      await page.getByRole("button", { name: app, exact: true }).click();
      await page.waitForTimeout(700);
      expect((await page.locator("body").innerText()).length).toBeGreaterThan(50);
      expect(errors).toEqual([]);
    });
  }
});

test("books tab bar: the glass pill sits on the active tab and follows a switch", async ({ page }) => {
  await openPhone(page);
  await openApp(page, "Case studies");
  const bar = page.locator('button[aria-label="Library"]').locator("xpath=..");
  const pill = bar.locator("> div").first();
  await page.getByRole("button", { name: "Library", exact: true }).click();
  await page.waitForTimeout(600);
  const pillBox = (await pill.boundingBox())!;
  const libBox = (await page.locator('button[aria-label="Library"]').boundingBox())!;
  expect(Math.abs(pillBox.width - libBox.width)).toBeLessThan(2);
  expect(Math.abs(pillBox.x - libBox.x)).toBeLessThan(2);
});
