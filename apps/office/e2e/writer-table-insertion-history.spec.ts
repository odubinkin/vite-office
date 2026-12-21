/** @fileoverview Writer history with a live selection spanning newly inserted cells. */
import { expect, test } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

for (const command of ["Insert Columns Before", "Insert Rows Above"]) {
  test(`Writer can undo ${command} while the new cells are selected`, /** Replaces the original selection with the newly inserted block before history navigation. @param fixtures - Browser fixture. @param fixtures.page - Writer document. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "3 columns, 3 rows", exact: true }).click();
    const table = page.getByRole("table", { name: "Table1" });
    const selected = table.locator('[data-writer-editor-selected="true"]');
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
    await page.keyboard.type("Original");
    /** Selects the current top left block. @returns Completion. */
    async function selectBlock() {
      await first.hover();
      await page.mouse.down();
      await last.hover();
      await page.mouse.up();
      await expect(selected).toHaveCount(4);
    }
    await selectBlock();
    await openBrowserMenu(page, "Table");
    await hoverBrowserMenuItem(
      page,
      page
        .getByRole("menu", { name: "Table menu" })
        .getByRole("menuitem", { name: "Insert", exact: true }),
    );
    await page.getByRole("menuitem", { name: command, exact: true }).click();
    const cells = table.locator("td,th");
    await expect(cells).toHaveCount(15);
    await expect(selected).toHaveCount(4);
    await expect(selected.first()).toHaveText("Original");
    await selectBlock();
    await expect(selected.first()).toHaveText("");
    await page.keyboard.press("Control+z");
    await expect(cells).toHaveCount(9);
    await expect(selected).toHaveCount(4);
    await expect(first).toHaveText("Original");
    await page.keyboard.press("Control+y");
    await expect(cells).toHaveCount(15);
    await expect(selected).toHaveCount(4);
    await expect(selected.first()).toHaveText("Original");
    expect(await page.pageErrors()).toEqual([]);
  });
}
