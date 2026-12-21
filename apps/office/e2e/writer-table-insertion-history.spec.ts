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

for (const command of ["Insert Columns After", "Insert Rows Below"]) {
  test(`Writer records and rejects ${command}`, /** Uses live recording, history and the structural review command. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    await page.keyboard.type("Original");
    const table = page.getByRole("table", { name: "Table1" });
    const cells = table.locator("[data-writer-table-box]");
    /** Opens the existing changes submenu. @returns Completion. */
    async function changes() {
      await openBrowserMenu(page, "Edit");
      await hoverBrowserMenuItem(
        page,
        page
          .getByRole("menu", { name: "Edit menu" })
          .getByRole("menuitem", { name: "Track Changes", exact: true }),
      );
    }
    await changes();
    await page
      .getByRole("menuitemcheckbox", { name: "Record", exact: true })
      .click({ timeout: 3000 });
    await page
      .getByRole("toolbar", { name: "Writer table toolbar" })
      .getByRole("button", { name: command, exact: true })
      .click({ timeout: 3000 });
    await expect(cells).toHaveCount(6);
    await page.keyboard.press("Control+z");
    await expect(cells).toHaveCount(4);
    await page.keyboard.press("Control+y");
    await expect(cells).toHaveCount(6);
    await changes();
    await page.getByRole("menuitem", { name: /^Reject All( Changes)?$/ }).click({ timeout: 3000 });
    await expect(cells).toHaveCount(4, { timeout: 3000 });
    await expect(cells.first()).toHaveText("Original");
    await page.keyboard.press("Control+z");
    await expect(cells).toHaveCount(6, { timeout: 3000 });
  });
}
