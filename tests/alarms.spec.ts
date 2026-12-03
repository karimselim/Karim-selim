import { expect, test } from "@playwright/test";
import { goHome, openApp, openPhone, toPage } from "./helpers";

const openClockAlarms = async (page: import("@playwright/test").Page) => {
  await openPhone(page);
  await goHome(page);
  await toPage(page, 1);
  await openApp(page, "Clock");
  await page.getByRole("button", { name: "Alarms", exact: true }).click();
};

test.describe("alarms", () => {
  test("add an alarm on the iOS screen, then edit it prefilled", async ({ page }) => {
    await openClockAlarms(page);
    await page.getByRole("button", { name: "Add alarm" }).click();
    const sheet = page.getByRole("dialog", { name: "Add Alarm" });
    await expect(sheet).toBeVisible();

    // tap a row in each wheel, the way a finger would
    // next row down in each wheel, so the option is already on screen and the wheel does not scroll
    await sheet.getByRole("listbox", { name: "Hour" }).getByRole("option", { name: "9", exact: true }).click();
    await sheet.getByRole("listbox", { name: "Minute" }).getByRole("option", { name: "31", exact: true }).click();
    await expect(sheet.getByRole("listbox", { name: "Hour" }).getByRole("option", { selected: true })).toHaveText("9");
    await page.getByRole("button", { name: "Save alarm" }).click();

    await expect(sheet).toHaveCount(0);
    const row = page.getByRole("button", { name: /^Edit alarm 9:31/ });
    await expect(row).toBeVisible();

    // editing opens the same screen with the alarm already filled in
    await row.click();
    const edit = page.getByRole("dialog", { name: "Edit Alarm" });
    await expect(edit).toBeVisible();
    await expect(edit.getByRole("listbox", { name: "Hour" }).getByRole("option", { selected: true })).toHaveText("9");
    await expect(edit.getByRole("listbox", { name: "Minute" }).getByRole("option", { selected: true })).toHaveText("31");
    await expect(edit.getByRole("button", { name: "Delete Alarm" })).toBeVisible();
    await expect(edit.getByRole("button", { name: "Snooze Duration" })).toContainText("9 min");
    await edit.getByRole("button", { name: "Close" }).click();
    await expect(edit).toHaveCount(0);
  });

  test("the alarm switch turns an alarm on and off", async ({ page }) => {
    await openClockAlarms(page);
    const on = page.getByRole("button", { name: "Enable alarm" });
    await expect(on).toBeVisible();
    await on.click();
    await expect(page.getByRole("button", { name: "Disable alarm" })).toBeVisible();
  });
});

test.describe("home screen music", () => {
  test("the player starts and stops the Sunflower mp3", async ({ page }) => {
    await openPhone(page);
    const play = page.getByRole("button", { name: "Play music" });
    await expect(play).toBeVisible();
    await expect(play).toHaveAttribute("data-playing", "false");
    await play.click();
    await expect(page.getByRole("button", { name: "Pause music" })).toHaveAttribute("data-playing", "true");
    await page.getByRole("button", { name: "Pause music" }).click();
    await expect(page.getByRole("button", { name: "Play music" })).toHaveAttribute("data-playing", "false");
  });
});
