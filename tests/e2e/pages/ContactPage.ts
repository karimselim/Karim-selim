import type { Page, Locator } from "@playwright/test";

export class ContactPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly rows: Locator;
  readonly emailLink: Locator;
  readonly linkedInLink: Locator;
  readonly githubLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1, name: "Contact" });
    this.rows = page.locator("ul > li > a");
    this.emailLink = page.locator("a[href^='mailto:']").first();
    this.linkedInLink = page.locator("a[href*='linkedin.com']").first();
    this.githubLink = page.locator("a[href*='github.com']").first();
  }

  async goto() {
    await this.page.goto("/contact");
  }
}
