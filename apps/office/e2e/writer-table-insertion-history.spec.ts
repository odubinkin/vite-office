/** @fileoverview Writer history with a live selection spanning newly inserted cells. */
import { expect, test, type Page } from "@playwright/test";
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

/** Enables change recording after creating the original two by two table. @param page - Writer window. @returns Table cells and menu opener. */
async function recordedTable(page: Page) {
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
  return { cells, changes };
}

for (const command of ["Insert Columns After", "Insert Rows Below"]) {
  test(`Writer records and rejects ${command}`, /** Uses live recording, history and the structural review command. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { cells, changes } = await recordedTable(page);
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

test("Writer deletes its own pending row insertion before accepting changes", /** Ports the same-author sequence from tdf#150666. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { cells, changes } = await recordedTable(page);
  const toolbar = page.getByRole("toolbar", { name: "Writer table toolbar" });
  await toolbar.getByRole("button", { name: "Insert Rows Below", exact: true }).click();
  await expect(cells).toHaveCount(6);
  await page.keyboard.press("ArrowDown");
  const remove = toolbar.getByRole("button", { name: "Delete Rows", exact: true });
  await expect(remove).toBeEnabled({ timeout: 2500 });
  await remove.click();
  await expect(cells).toHaveCount(6);
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+y");
  await changes();
  await page.getByRole("menuitem", { name: "Accept All", exact: true }).click({ timeout: 3000 });
  await expect(cells).toHaveCount(4, { timeout: 3000 });
  await expect(cells.first()).toHaveText("Original");
  await page.keyboard.press("Control+z");
  await expect(cells).toHaveCount(6);
  await page.keyboard.press("Control+y");
  await expect(cells).toHaveCount(4);
  expect(await page.pageErrors()).toEqual([]);
});

for (const key of ["Delete", "Backspace", "type"]) {
  test(`Writer keeps the moving cell on tracked ${key}`, /** Checks the displayed endpoint rather than document order. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await recordedTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
    await first.click();
    await page.keyboard.press("End");
    await page.keyboard.press("Control+Shift+End");
    const selected = page.locator('[data-writer-editor-selected="true"]');
    await expect(selected).toHaveCount(4, { timeout: 2000 });
    if (key !== "type") await page.keyboard.press(key);
    await page.keyboard.type("X");
    await expect(last).toHaveText("X", { timeout: 2000 });
    await expect(selected).toHaveCount(0);
    await page.keyboard.press("Control+z");
    if (key !== "type") await page.keyboard.press("Control+z");
    await expect(first).toHaveText("Original");
    await expect(last).toHaveText("");
    await expect(selected).toHaveCount(4, { timeout: 2000 });
  });
}
