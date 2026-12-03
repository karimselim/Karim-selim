import { test, expect } from "./fixtures";
import { ContactPage } from "./pages/ContactPage";

test.describe("contact", () => {
  test("shows the three ways to reach Karim", async ({ page, consoleErrors }) => {
    const contact = new ContactPage(page);
    await contact.goto();

    await expect(contact.heading).toBeVisible();
    await expect(contact.rows).toHaveCount(3);

    await expect(contact.emailLink).toHaveAttribute("href", "mailto:kareemsleem7@gmail.com");
    await expect(contact.linkedInLink).toHaveAttribute(
      "href",
      "https://linkedin.com/in/karim-selim-qa",
    );
    await expect(contact.githubLink).toHaveAttribute("href", "https://github.com/karimselim");
    expect(consoleErrors).toEqual([]);
  });

  test("profile links open in a new tab and the email does not", async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.goto();

    await expect(contact.linkedInLink).toHaveAttribute("target", "_blank");
    await expect(contact.githubLink).toHaveAttribute("target", "_blank");
    await expect(contact.githubLink).toHaveAttribute("rel", "noopener noreferrer");
    await expect(contact.emailLink).not.toHaveAttribute("target", "_blank");
  });

  test("the page is reachable from the home page in one click", async ({ page, isMobile }) => {
    await page.goto("/");

    if (isMobile) {
      const { Header } = await import("./components/Header");
      const header = new Header(page);
      await header.openMenu();
      await header.mobileOverlay.getByRole("link", { name: "Contact" }).click();
    } else {
      await page.locator("header nav").getByRole("link", { name: "Contact" }).click();
    }

    await expect(page).toHaveURL(/\/contact$/);
  });
});
