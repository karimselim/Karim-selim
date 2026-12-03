import { test, expect } from "./fixtures";

/**
 * These tests describe behaviour that is broken today. Playwright's
 * `test.fail()` keeps the run green while the bug is open and turns the run
 * red the moment the bug is fixed, so the fix cannot land unnoticed.
 *
 * Every entry here is also written up in KNOWN-BUGS.md.
 */
test.describe("known bugs", () => {
  test("BUG-2: the work list is in the server HTML, without JavaScript", async ({ browser }) => {
    test.fail();

    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.locator(".project-card").first()).toBeVisible();
    await context.close();
  });

  test("BUG-3: the not found page has a top level heading", async ({ page }) => {
    test.fail();

    await page.goto("/this-page-does-not-exist");

    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });

  test("BUG-4: the about section shows a real portrait, not a placeholder", async ({ page }) => {
    test.fail();

    await page.goto("/");

    const source = await page.locator("section#about img").first().getAttribute("src");
    expect(source).not.toContain(".svg");
  });
});
