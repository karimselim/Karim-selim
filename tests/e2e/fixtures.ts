import { test as base, expect } from "@playwright/test";

/**
 * Collects everything the browser reported as an error while the test ran.
 * Tests that ask for `consoleErrors` fail at the end if anything was logged.
 */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(`uncaught: ${error.message}`));
    await use(errors);
    expect(errors, `the page logged errors:\n${errors.join("\n")}`).toEqual([]);
  },
});

export { expect };
