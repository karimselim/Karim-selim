import { test, expect } from "./fixtures";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";

test.describe("header", () => {
  test("desktop nav reaches work and contact", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "desktop nav only");

    const header = new Header(page);
    await new HomePage(page).goto();

    await header.workLink.click();
    await expect(page).toHaveURL(/\/works$/);
    await expect(page.getByRole("heading", { level: 1, name: "Work" })).toBeVisible();

    await header.contactLink.click();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("the logo goes home from every page", async ({ page }) => {
    const header = new Header(page);

    for (const path of ["/works", "/contact", "/works/mosdev"]) {
      await page.goto(path);
      await header.logo.click();
      await expect(page).toHaveURL(/\/$/);
    }
  });

  test("the mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");

    const header = new Header(page);
    await new HomePage(page).goto();

    await expect(header.desktopNav).toBeHidden();
    await header.openMenu();
    await expect(header.menuButton).toHaveAttribute("aria-expanded", "true");

    await header.mobileOverlay.getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/\/works$/);
    await expect(header.mobileOverlay).toBeHidden();
  });

  test("the page does not scroll behind the open mobile menu", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");

    const header = new Header(page);
    await new HomePage(page).goto();
    await header.openMenu();

    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(400);

    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("Escape closes the mobile menu", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");

    const header = new Header(page);
    await new HomePage(page).goto();
    await header.openMenu();

    await page.keyboard.press("Escape");

    await expect(header.mobileOverlay).toBeHidden();
    await expect(header.menuButton).toHaveAttribute("aria-expanded", "false");
  });

  test("a route change starts at the top of the page", async ({ page }) => {
    await page.goto("/works");
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);

    await page.locator("a[href='/works/mosdev']").first().click();
    await expect(page).toHaveURL(/\/works\/mosdev$/);
    await page.waitForTimeout(500);

    expect(await page.evaluate(() => window.scrollY)).toBeLessThan(50);
  });
});

test.describe("footer", () => {
  test("carries the site links and the template credit", async ({ page }) => {
    const footer = new Footer(page);
    await new HomePage(page).goto();

    await expect(footer.navLinks).toHaveCount(3);
    await expect(footer.licenceLink).toHaveAttribute(
      "href",
      "https://github.com/8eyond-Infinite/gn-digital-artist",
    );

    // Lenis keeps animating the scroll, so give it a moment after scrolling.
    await footer.root.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await footer.root.getByRole("link", { name: "Work", exact: true }).click();
    await expect(page).toHaveURL(/\/works$/);
  });
});
