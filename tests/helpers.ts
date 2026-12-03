import { expect, type Page } from "@playwright/test";

export const PHONE = { width: 390, height: 844 };
export const LAPTOP = { width: 1440, height: 900 };

// Console errors that come from the VS Code web extension host, not from this site.
const KNOWN_NOISE = [/vscode\./i, /legacyT/i, /Failed to load resource/i];

export const collectErrors = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error" && !KNOWN_NOISE.some((r) => r.test(m.text()))) errors.push(m.text());
  });
  return errors;
};

export const openPhone = async (page: Page, opts: { welcome?: boolean } = {}) => {
  await page.setViewportSize(PHONE);
  // the welcome sheet shows once per visit; most tests skip it
  if (!opts.welcome) await page.addInitScript(() => sessionStorage.setItem("welcome-sheet", "done"));
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Case studies" })).toBeVisible();
};

export const goHome = async (page: Page) => {
  await page.evaluate(() => window.dispatchEvent(new CustomEvent("phone-home")));
};

export const openApp = async (page: Page, name: string) => {
  await goHome(page);
  await page.getByRole("button", { name, exact: true }).click();
};

// Switch the phone home page the way a swipe does (wakes the page dots, then the Search pill returns).
export const toPage = async (page: Page, n: number) => {
  await page.evaluate((i) => window.dispatchEvent(new CustomEvent("phone-page", { detail: i })), n);
};
