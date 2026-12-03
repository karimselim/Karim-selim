import type { Page, Locator } from "@playwright/test";

export class WorksPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly cards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1, name: "Work" });
    this.cards = page.locator("ul > li > a[href^='/works/']");
  }

  async goto() {
    await this.page.goto("/works");
  }

  cardFor(title: string): Locator {
    return this.cards.filter({ hasText: title });
  }
}
