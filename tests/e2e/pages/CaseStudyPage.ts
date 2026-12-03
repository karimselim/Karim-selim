import type { Page, Locator } from "@playwright/test";

export class CaseStudyPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly stats: Locator;
  readonly sectionHeadings: Locator;
  readonly backToWork: Locator;
  readonly nextCaseStudy: Locator;
  readonly externalLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { level: 1 });
    this.stats = page.locator("dl > div");
    this.sectionHeadings = page.locator("article h2");
    this.backToWork = page.getByRole("link", { name: "Back to work" });
    this.nextCaseStudy = page.getByRole("link", { name: /^Next: / });
    this.externalLinks = page.locator("article a[target='_blank']");
  }

  async goto(slug: string) {
    await this.page.goto(`/works/${slug}`);
  }
}
