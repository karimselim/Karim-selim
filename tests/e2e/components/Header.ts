import type { Page, Locator } from "@playwright/test";

export class Header {
  readonly page: Page;
  readonly logo: Locator;
  readonly desktopNav: Locator;
  readonly workLink: Locator;
  readonly contactLink: Locator;
  readonly menuButton: Locator;
  readonly mobileOverlay: Locator;
  readonly mobileHomeLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.getByRole("link", { name: "Karim, home" });
    this.desktopNav = page.locator("header nav");
    this.workLink = this.desktopNav.getByRole("link", { name: "Work" });
    this.contactLink = this.desktopNav.getByRole("link", { name: "Contact" });
    this.menuButton = page.getByRole("button", { name: "Toggle Menu" });
    this.mobileOverlay = page.locator("div.fixed.inset-0.z-40");
    this.mobileHomeLink = this.mobileOverlay.getByRole("link", { name: "Home" });
  }

  async openMenu() {
    await this.menuButton.click();
    await this.mobileOverlay.waitFor({ state: "visible" });
  }
}
