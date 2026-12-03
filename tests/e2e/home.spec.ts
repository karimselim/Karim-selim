import { test, expect } from "./fixtures";
import { HomePage } from "./pages/HomePage";
import { projects } from "../../shared/data/content";

test.describe("home", () => {
  test("loads with the site title and one h1", async ({ page, consoleErrors }) => {
    const home = new HomePage(page);
    await home.goto();

    await expect(page).toHaveTitle("Karim Selim | QA Engineer");
    await expect(home.heading).toHaveCount(1);
    await expect(home.heading).toHaveText("Karim Selim, QA Engineer");
    expect(consoleErrors).toEqual([]);
  });

  test("shows the BUILD & BREAK hero", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await expect(home.buildWord).toBeVisible();
    await expect(home.breakWord).toBeVisible();
  });

  test("lists every case study after hydration", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await expect(home.projectCards).toHaveCount(projects.length);
    for (const project of projects) {
      await expect(home.cardFor(project.title)).toBeVisible();
    }
  });

  test("each card links to its case study", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    for (const project of projects) {
      await expect(
        home.cardFor(project.title).locator("xpath=self::a"),
      ).toHaveAttribute("href", `/works/${project.slug}`);
    }
  });

  test("the 3D canvas mounts and fades in on desktop", async ({ page, isMobile }) => {
    test.skip(!!isMobile, "the canvas is switched off under 768px on purpose");

    const home = new HomePage(page);
    await home.goto();

    await expect(home.canvas).toHaveCount(1);
    await expect
      .poll(async () => home.canvas.evaluate((el) => getComputedStyle(el.parentElement!).opacity))
      .toBe("1");
  });

  test("the canvas stays off on a phone", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone only");

    const home = new HomePage(page);
    await home.goto();

    await expect(home.canvas).toHaveCount(0);
  });

  test("the call to action opens the contact page", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.contactCallToAction.scrollIntoViewIfNeeded();
    await home.contactCallToAction.click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();
  });
});

test.describe("theme", () => {
  test("text stays readable when the system asks for a light theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/contact");

    const { color, background } = await page.evaluate(() => {
      const style = getComputedStyle(document.body);
      return { color: style.color, background: style.backgroundColor };
    });

    const luminance = (rgb: string) => {
      const [r, g, b] = rgb.match(/\d+/g)!.slice(0, 3).map(Number).map((v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const [light, dark] = [luminance(color), luminance(background)].sort((a, b) => b - a);
    const contrast = (light + 0.05) / (dark + 0.05);

    expect(contrast, `${color} on ${background}`).toBeGreaterThan(4.5);
  });
});
