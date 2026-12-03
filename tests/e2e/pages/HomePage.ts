import type { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly buildWord: Locator;
  readonly breakWord: Locator;
  readonly projectCards: Locator;
  readonly canvas: Locator;
  readonly gallery: Locator;
  readonly skills: Locator;
  readonly contactCallToAction: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1 });
    this.buildWord = page.getByText("BUILD", { exact: true }).first();
    this.breakWord = page.getByText("BREAK", { exact: true }).first();
    this.projectCards = page.locator(".project-card");
    this.canvas = page.locator("canvas");
    this.gallery = page.locator("#work");
    this.skills = page.locator("#skills");
    this.contactCallToAction = page.getByRole("link", { name: "Get in touch" });
  }

  async goto() {
    await this.page.goto("/");
  }

  cardFor(title: string): Locator {
    // exact text: one card mentions "Again Please" inside its stats copy
    return this.projectCards.filter({ has: this.page.getByText(title, { exact: true }) });
  }
}
