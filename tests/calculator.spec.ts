import { expect, test, type Page } from "@playwright/test";
import { goHome, openPhone, toPage } from "./helpers";

const keys = async (page: Page, seq: string[]) => {
  for (const k of seq) await page.getByRole("button", { name: k, exact: true }).click();
};
const display = (page: Page) => page.getByLabel("Display");

test.describe("calculator", () => {
  test.beforeEach(async ({ page }) => {
    await openPhone(page);
    await goHome(page);
    await toPage(page, 1);
    await page.getByRole("button", { name: "Calculator", exact: true }).click();
    await expect(display(page)).toBeVisible();
  });

  test("7 x 6 = 42", async ({ page }) => {
    await keys(page, ["7", "×", "6", "="]);
    await expect(display(page)).toHaveText("42");
  });

  test("0.1 + 0.2 = 0.3 (no float noise)", async ({ page }) => {
    await keys(page, ["0", ".", "1", "+", "0", ".", "2", "="]);
    await expect(display(page)).toHaveText("0.3");
  });

  test("divide by zero shows Error, AC recovers", async ({ page }) => {
    await keys(page, ["5", "÷", "0", "="]);
    await expect(display(page)).toHaveText("Error");
    await keys(page, ["AC"]);
    await expect(display(page)).toHaveText("0");
  });

  test("delete key removes the last digit", async ({ page }) => {
    await keys(page, ["1", "2", "3", "Delete"]);
    await expect(display(page)).toHaveText("12");
  });

  test("percent, plus/minus and thousands separators", async ({ page }) => {
    await keys(page, ["5", "0", "%"]);
    await expect(display(page)).toHaveText("0.5");
    await keys(page, ["AC", "1", "2", "3", "4", "5", "+/-"]);
    await expect(display(page)).toHaveText("-12,345");
  });

  test("repeated equals repeats the last operation", async ({ page }) => {
    await keys(page, ["2", "+", "3", "=", "="]);
    await expect(display(page)).toHaveText("8");
  });

  test("tapping outside an open menu closes it", async ({ page }) => {
    await page.getByRole("button", { name: "History" }).click();
    const menu = page.getByText("No history yet");
    const layer = menu.locator("xpath=.."); // the menu sheet itself (it fades out instead of unmounting)
    await expect(layer).toHaveAttribute("aria-hidden", "false");
    await page.mouse.click(195, 620); // empty space between the display and the keys
    await expect(layer).toHaveAttribute("aria-hidden", "true");
  });

  test("history lists finished calculations", async ({ page }) => {
    await keys(page, ["7", "×", "6", "="]);
    await page.getByRole("button", { name: "History" }).click();
    await expect(page.getByText("7 × 6")).toBeVisible();
  });
});
