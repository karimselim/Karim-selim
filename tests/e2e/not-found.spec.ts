import { test, expect } from "./fixtures";
import { NotFoundPage } from "./pages/NotFoundPage";

test.describe("not found", () => {
  test("answers with a 404 status and a way back", async ({ page }) => {
    const missing = new NotFoundPage(page);
    const response = await page.goto("/this-page-does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(missing.code).toBeVisible();
    await expect(page.getByText("This page failed its own test.")).toBeVisible();

    await missing.backHome.click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("keeps the site header so a visitor is not trapped", async ({ page, isMobile }) => {
    await page.goto("/this-page-does-not-exist");

    await expect(page.getByRole("link", { name: "Karim, home" })).toBeVisible();

    if (isMobile) {
      await expect(page.getByRole("button", { name: "Toggle Menu" })).toBeVisible();
    } else {
      await expect(page.locator("header nav").getByRole("link", { name: "Work" })).toBeVisible();
    }
  });
});
