/** @fileoverview Verifies physical page border and shadow paint through Writer Page Style. */
import { expect, test } from "@playwright/test";
import { openBrowserMenu } from "../test-support/menu-pointer-e2e";

test("Writer Page Style paints the authored page border and shadow and undoes both together", /** Runs the original Writer page style command and physical browser paint. @param fixtures - Browser fixtures. @param fixtures.page - Current page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  await page.locator("[data-writer-paragraph-id]").first().click();
  const dialog = page.getByRole("dialog", { name: "Page Style", exact: true });
  const border = page.locator("[data-writer-page='1'] [data-writer-page-border]");

  /** Opens the Page Style Borders tab from the Format menu. @returns Completion. */
  async function open(): Promise<void> {
    await openBrowserMenu(page, "Format");
    await page.getByRole("menuitem", { name: "Page Style…", exact: true }).click();
    await dialog.getByRole("tab", { name: "Borders", exact: true }).click();
  }

  await expect(border).toHaveCount(0);
  await open();
  await dialog.getByRole("button", { name: "All Four Borders" }).click();
  const positions = dialog
    .getByRole("group", { name: "Position", exact: true })
    .getByRole("button");
  await expect(positions).toHaveCount(5, { timeout: 1500 });
  await positions.first().press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  const topRight = dialog.getByRole("button", { name: "Cast Shadow to Top Right" });
  await expect(topRight).toBeFocused();
  const distance = dialog.getByRole("spinbutton", { name: "Distance", exact: true });
  await distance.fill("0");
  await distance.press("Tab");
  await expect(distance).toHaveValue(/^(0\.02″|0\.05 cm)$/, { timeout: 1500 });
  await distance.fill("99 cm");
  await distance.press("Tab");
  await expect(distance).toHaveValue(/^(1\.97″|5\.00 cm)$/);
  await distance.fill("2.54 cm");
  await distance.press("Tab");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(border).toHaveCSS("border-top-style", "solid");
  await expect(border).toHaveCSS("box-shadow", /-[\d.]+px 0px 0px/);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(border).toHaveCount(0);
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(border).toHaveCSS("border-top-style", "solid");

  await open();
  await expect(distance).toHaveValue(/^(1\.00″|2\.54 cm)$/);
  await expect(topRight).toHaveAttribute("aria-pressed", "true");
  await dialog.getByRole("button", { name: "No Borders" }).click();
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(border).toHaveCSS("border-top-style", "solid");
});
