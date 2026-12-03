import { test, expect } from "./fixtures";
import { WorksPage } from "./pages/WorksPage";
import { CaseStudyPage } from "./pages/CaseStudyPage";
import { projects } from "../../shared/data/content";

test.describe("work list", () => {
  test("lists every case study with a link", async ({ page, consoleErrors }) => {
    const works = new WorksPage(page);
    await works.goto();

    await expect(works.heading).toBeVisible();
    await expect(works.cards).toHaveCount(projects.length);
    for (const project of projects) {
      await expect(works.cardFor(project.title)).toHaveAttribute(
        "href",
        `/works/${project.slug}`,
      );
    }
    expect(consoleErrors).toEqual([]);
  });

  test("opens the case study that was clicked", async ({ page }) => {
    const works = new WorksPage(page);
    const study = new CaseStudyPage(page);
    await works.goto();

    const target = projects[1];
    await works.cardFor(target.title).click();

    await expect(page).toHaveURL(new RegExp(`/works/${target.slug}$`));
    await expect(study.heading).toHaveText(target.title);
    await expect(page).toHaveTitle(`${target.title} | Karim Selim | QA Engineer`);
  });
});

test.describe("case studies", () => {
  for (const project of projects) {
    test(`${project.slug} renders its own content`, async ({ page }) => {
      const study = new CaseStudyPage(page);
      await study.goto(project.slug);

      await expect(study.heading).toHaveText(project.title);
      await expect(page.getByText(project.summary, { exact: true }).first()).toBeVisible();
      await expect(study.stats).toHaveCount(project.stats.length);
      for (const stat of project.stats) {
        await expect(page.getByText(stat.value, { exact: true }).first()).toBeVisible();
      }

      const expectedSections = project.bugs ? 4 : 3;
      await expect(study.sectionHeadings).toHaveCount(expectedSections);

      if (project.bugs) {
        for (const bug of project.bugs) {
          await expect(page.getByText(bug.title, { exact: true })).toBeVisible();
        }
      }
    });
  }

  test("external case study links open safely in a new tab", async ({ page }) => {
    const study = new CaseStudyPage(page);
    await study.goto("vendure-testing");

    const links = study.externalLinks;
    const count = await links.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(links.nth(i)).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  test("back to work returns to the list", async ({ page }) => {
    const study = new CaseStudyPage(page);
    await study.goto("coffee-nation");

    await study.backToWork.click();
    await expect(page).toHaveURL(/\/works$/);
  });

  test("next case study cycles through every project", async ({ page }) => {
    const study = new CaseStudyPage(page);

    for (const project of projects) {
      await study.goto(project.slug);
      const next = projects[(projects.indexOf(project) + 1) % projects.length];
      await expect(study.nextCaseStudy).toContainText(next.title);
    }
  });

  test("an unknown slug shows the not found page with a 404 status", async ({ page }) => {
    const response = await page.goto("/works/not-a-real-project");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("link", { name: "Back home" })).toBeVisible();
  });
});
