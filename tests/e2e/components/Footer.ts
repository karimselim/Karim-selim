import type { Page, Locator } from "@playwright/test";

export class Footer {
  readonly page: Page;
  readonly root: Locator;
  readonly navLinks: Locator;
  readonly licenceLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.root = page.locator("footer");
    this.navLinks = this.root.locator("a[href='/'], a[href='/works'], a[href='/contact']");
    this.licenceLink = this.root.getByRole("link", { name: "gn-digital-artist" });
  }
}
