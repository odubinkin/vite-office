/** @fileoverview Checks real Chromium row deletion preserves cells and one native history boundary. */
import { selectBrowserTableRow } from "../test-support/table-mouse-e2e";
import { test, expect } from "@playwright/test";
test.describe("Writer native table deletion", /** Verifies native selected text deletion.  @returns Operation result. */ () => {
  for (const key of ["Delete", "Backspace"]) {
    test(
      "Writer selected row " + key + " preserves table cells and native Undo Redo",
      /** Verifies native selected text deletion. @param root0 - Current owner. @param root0.page - Browser owner. @returns Operation result. */ async ({
        page,
      }) => {
        await page.goto("/writer");
        await page.getByRole("button", { name: "Insert Table" }).click();
        await page
          .getByLabel("Table size")
          .locator("..")
          .getByRole("button", { name: "More Options" })
          .click();
        await page
          .getByRole("dialog", { name: "Insert Table" })
          .getByRole("button", { name: "Insert" })
          .click();
        const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }),
          second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true }),
          keep = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
        await first.click();
        await page.keyboard.type("First");
        await page.keyboard.press("Enter");
        await page.keyboard.type("Tail");
        await page.keyboard.press("Tab");
        await page.keyboard.type("Second");
        await page.keyboard.press("Tab");
        await page.keyboard.type("Keep");
        await selectBrowserTableRow(page, "Table1", 1);
        const table = page.getByRole("table", { name: "Table1" });
        await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
        await page.keyboard.press(key);
        await expect(first).toHaveText("");
        await expect(second).toHaveText("");
        await expect(keep).toHaveText("Keep");
        await expect(page.getByLabel("Row 1 column 1 paragraph 2", { exact: true })).toHaveCount(0);
        await expect(table.locator("th, td")).toHaveCount(4);
        await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(0);
        await page.getByRole("button", { name: "Undo", exact: true }).click();
        await expect(first).toHaveText("First");
        await expect(second).toHaveText("Second");
        await expect(page.getByLabel("Row 1 column 1 paragraph 2", { exact: true })).toHaveText(
          "Tail",
        );
        await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
        await page.getByRole("button", { name: "Redo", exact: true }).click();
        await expect(first).toHaveText("");
        await expect(second).toHaveText("");
        await page.keyboard.type("New");
        await expect(first).toHaveText("New");
        await expect(second).toHaveText("");
        await expect(keep).toHaveText("Keep");
        await page.getByRole("button", { name: "Undo", exact: true }).click();
        await expect(first).toHaveText("");
        await page.getByRole("button", { name: "Undo", exact: true }).click();
        await expect(first).toHaveText("First");
        await expect(second).toHaveText("Second");
        await expect(keep).toHaveText("Keep");
      },
    );
  }
});

test("Delete removes only an empty paragraph before a table and preserves cell boundaries", /** Exercises the keyboard and history across a real table boundary. @param fixtures - Browser fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.locator("[data-writer-paragraph-id]:not([data-writer-table-cell])");
  await body.first().click();
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Insert Table" }).click();
  await page
    .getByLabel("Table size")
    .locator("..")
    .getByRole("button", { name: "More Options" })
    .click();
  await page
    .getByRole("dialog", { name: "Insert Table" })
    .getByRole("button", { name: "Insert" })
    .click();
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("First");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Second");
  await page.keyboard.press("Home");
  await page.keyboard.press("Backspace");
  await expect(second).toHaveText("Second");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Delete");
  await expect(first).toHaveText("First");
  await expect(second).toHaveText("Second");
  await expect(body).toHaveCount(2);
  await body.first().click();
  await page.keyboard.press("Delete");
  await expect(body).toHaveCount(1, { timeout: 3000 });
  await expect(first).toHaveText("First");
  await page.keyboard.press("Control+z");
  await expect(body).toHaveCount(2);
  await page.keyboard.press("Control+y");
  await expect(body).toHaveCount(1);
  await page.keyboard.type("X");
  await expect(first).toHaveText("XFirst");
});

for (const command of ["Delete Columns", "Delete Rows"])
  test(`Writer parks the caret beside a diagonal block after ${command}`, /** Checks the full cursor ring in the browser after undo and redo. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page
      .getByLabel("Table size")
      .getByRole("button", { name: "3 columns, 3 rows", exact: true })
      .click();
    const table = page.getByRole("table", { name: "Table1" });
    const selected = table.locator('[data-writer-editor-selected="true"]');
    await page.getByLabel("Row 1 column 3 paragraph 1", { exact: true }).hover();
    await page.mouse.down();
    await page.getByLabel("Row 2 column 2 paragraph 1", { exact: true }).hover();
    await page.mouse.up();
    await expect(selected).toHaveCount(4);
    await page.getByRole("button", { name: command, exact: true }).click();
    await expect(table.locator("td,th")).toHaveCount(3);
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(selected).toHaveCount(4);
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(selected).toHaveCount(0);
    await page.keyboard.type("Here");
    await expect(page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })).toHaveText("Here");
    expect(await page.pageErrors()).toEqual([]);
  });
