/** @fileoverview Checks modeless Writer panels over the live document at compact sizes. */
import { expect, test } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

for (const title of ["Word Count", "Manage Changes"]) {
  test(`Writer keeps ${title} reachable on compact screens`, /** Resizes an open panel and checks the controls at both ends. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    if (title === "Word Count") {
      await page
        .getByRole("status", { name: "Writer status bar" })
        .getByRole("button", { name: /characters/ })
        .click();
    } else {
      await openBrowserMenu(page, "Edit");
      await hoverBrowserMenuItem(
        page,
        page
          .getByRole("menu", { name: "Edit menu" })
          .getByRole("menuitem", { name: "Track Changes", exact: true }),
      );
      await page.getByRole("menuitemcheckbox", { name: /^Manage/ }).click({ timeout: 3000 });
    }
    const panel = page.getByRole("dialog", { name: title });
    await expect(panel).toHaveCSS("background-color", "rgb(255, 255, 255)");
    const close = panel.getByRole("button", { name: "Close", exact: true }).last();
    const content = panel.locator(".writer-dialog-content");
    for (const [width, height] of [
      [640, 360],
      [320, 600],
    ] as const) {
      await page.setViewportSize({ width, height });
      await expect(close).toBeInViewport({ ratio: 1, timeout: 1500 });
      await expect(panel).toBeInViewport({ ratio: 1 });
      expect(await content.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      const end =
        title === "Word Count"
          ? content.locator("tfoot td").last()
          : content.getByRole("button").last();
      await end.scrollIntoViewIfNeeded();
      await expect(end).toBeInViewport({ ratio: 1, timeout: 1500 });
      await expect(close).toBeInViewport({ ratio: 1 });
      if (title === "Manage Changes") {
        await panel.getByRole("tab", { name: "Filter" }).click();
        await panel.getByRole("checkbox", { name: "Date", exact: true }).check();
        await panel.getByRole("combobox", { name: "Date Condition" }).selectOption("between");
        for (const field of ["Start Date", "Start Time", "End Date", "End Time", "Action type"]) {
          const control = panel.getByLabel(field, { exact: true });
          await control.scrollIntoViewIfNeeded();
          await expect(control).toBeInViewport({ ratio: 1, timeout: 1500 });
        }
        expect(await content.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
        await expect(close).toBeInViewport({ ratio: 1 });
        await panel.getByRole("tab", { name: "List" }).click();
      }
    }
    await close.click();
    await expect(panel).toBeHidden();
  });
}
