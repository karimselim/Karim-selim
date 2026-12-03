import { expect, test } from "@playwright/test";

// The site, the CV and the case studies have to tell the same story.
test.describe("content", () => {
  test("CV PDF is served", async ({ request }) => {
    const res = await request.get("/cv/Karim_Selim_QA_Resume.pdf");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("pdf");
    expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
  });

  test("case study text matches the CV", async ({ request }) => {
    const about = await (await request.get("/markdown/about-me.md")).text();
    expect(about).toContain("390+");
    expect(about).not.toContain("393");
    const mosdev = await (await request.get("/markdown/mosdev.md")).text();
    expect(mosdev).toContain("CRM Platform");
    expect(mosdev).not.toMatch(/admin dashboard/i);
    const coffee = await (await request.get("/markdown/coffee-nation.md")).text();
    expect(coffee).not.toMatch(/38\D+products/i);
  });

  test("head has title, description and social image", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Karim/i);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /.+/);
  });
});
