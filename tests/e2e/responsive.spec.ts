import { test, expect } from "./fixtures";

const routes = ["/", "/works", "/works/vendure-testing", "/contact", "/this-page-does-not-exist"];
const widths = [390, 768, 1440];

test.describe("layout", () => {
  for (const width of widths) {
    test(`nothing overflows sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });

      for (const route of routes) {
        await page.goto(route);
        await page.waitForTimeout(300);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `${route} overflows at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test("the gallery is a pinned horizontal track on desktop", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "desktop layout only");

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const track = page.locator("#work section").first();
    await expect(track).toHaveClass(/h-screen/);
    await expect(page.locator(".project-card").first()).toBeVisible();
  });

  test("the gallery stacks on a phone", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone layout only");

    await page.goto("/");

    const section = page.locator("#work section").first();
    await expect(section).not.toHaveClass(/h-screen/);
    await expect(page.locator(".project-card")).toHaveCount(4);
  });
});
