/** @fileoverview Tests CUI split and row or column insertion keyboard and compact surfaces. */
import { expect, test } from "@playwright/test";
import { expectDialogPanel } from "./shared/dialog-panel";

for (const mode of ["Split Cells", "Insert Rows", "Insert Columns"] as const) {
  test(`Writer table dialog controls for ${mode}`, /** Exercises native commands against a real Writer table. @param fixtures - Playwright fixtures. @param fixtures.page - Document tab. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    const split = mode === "Split Cells";
    /** Opens the existing Writer slot through the Table menu. @returns Menu activation. */
    async function openDialog() {
      await page.getByRole("menuitem", { name: "Table", exact: true }).click();
      if (!split) await page.getByRole("menuitem", { name: "Insert", exact: true }).last().click();
      await page
        .getByRole("menuitem", {
          name: split ? "Split Cells…" : mode === "Insert Rows" ? /^Rows…?$/ : /^Columns…?$/,
        })
        .click();
    }
    await openDialog();
    const dialog = page.getByRole("dialog", { name: mode, exact: true });
    const count = dialog.getByRole("spinbutton");
    const first = dialog.getByRole("radio").first(),
      last = dialog.getByRole("radio").last();
    await expect(count).toBeFocused({ timeout: 2000 });
    await expectDialogPanel(dialog.locator("[data-writer-modal-panel]"));
    if (split) {
      await expect(dialog.locator('fieldset img[alt=""]')).toHaveCount(2, { timeout: 1500 });
      await page.keyboard.press("Alt+i");
      await expect(dialog.getByRole("checkbox")).toBeChecked();
      await page.keyboard.press("Alt+v");
      await expect(last).toBeChecked();
      await expect(dialog.getByRole("checkbox")).toBeDisabled();
      await page.keyboard.press("Alt+o");
      await expect(first).toBeChecked();
    }
    await page.keyboard.press(split ? "Alt+s" : "Alt+n");
    await expect(count).toBeFocused();
    await page.keyboard.type("3");
    await expect(count).toHaveValue("3", { timeout: 1500 });
    await page.keyboard.press("Tab");
    await expect(first).toBeFocused();
    await page.keyboard.press("Control+ArrowDown");
    await expect(last).toBeFocused({ timeout: 1500 });
    await expect(last).toBeChecked();
    await page.keyboard.press("Tab");
    const help = dialog.getByRole("button", { name: "Help" });
    await expect(help).toBeFocused({ timeout: 1500 });
    await page.keyboard.down("Space");
    await expect(help).toHaveAttribute("data-held", "true", { timeout: 1500 });
    await expect(dialog.getByRole("button", { name: "Cancel" })).toHaveAttribute(
      "data-held",
      "false",
    );
    await page.keyboard.press("Escape");
    await page.keyboard.up("Space");
    await expect(dialog.getByRole("note")).toHaveCount(0);
    await page.keyboard.press("Shift+Tab");
    await expect(last).toBeFocused();
    await page.setViewportSize({ width: 320, height: 260 });
    const ok = dialog.getByRole("button", { name: "OK", exact: true });
    await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
    await page.keyboard.press("ArrowUp");
    await expect(first).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect(dialog.locator("legend").first()).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect(count).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect(last).toBeInViewport({ ratio: 1, timeout: 1500 });
    await page.keyboard.down("Enter");
    await expect(ok).toHaveAttribute("data-held", "true", { timeout: 1500 });
    await page.keyboard.press("Escape");
    await page.keyboard.up("Enter");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Alt+c");
    await expect(dialog).toBeHidden({ timeout: 1500 });
    await page.setViewportSize({ width: 1280, height: 800 });
    const cells = page.getByRole("table", { name: "Table1" }).locator("td,th");
    await expect(cells).toHaveCount(4);
    await openDialog();
    await expect(count).toBeFocused();
    await page.keyboard.type(split ? "3" : "1");
    await page.keyboard.press("Tab");
    await page.keyboard.press("ArrowDown");
    await expect(last).toBeChecked();
    await page.keyboard.press("Enter");
    await expect(dialog).toBeHidden({ timeout: 1500 });
    await expect(cells).toHaveCount(6, { timeout: 2000 });
    await page.keyboard.press("Control+z");
    await expect(cells).toHaveCount(4, { timeout: 2000 });
  });
}
