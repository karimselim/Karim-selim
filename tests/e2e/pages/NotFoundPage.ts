import type { Page, Locator } from "@playwright/test";

export class NotFoundPage {
  readonly page: Page;
  readonly code: Locator;
  readonly backHome: Locator;

  constructor(page: Page) {
    this.page = page;
    this.code = page.getByText("404", { exact: true }).first();
    this.backHome = page.getByRole("link", { name: "Back home" });
  }

  async goto(path = "/this-page-does-not-exist") {
    await this.page.goto(path);
  }
}
