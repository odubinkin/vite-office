/** @fileoverview Checks native table Tab traversal,append and UndoRedo in real Chromium. */
import { expect, test, type Page } from "@playwright/test";
/** Creates a default table using the connected picker. @param page - Writer page. @returns Completion. */
async function insertTable(page: Page): Promise<void> {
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
}

test("Writer Tab traverses native cell sections and appends one row with history", /** Checks actual browser keyboard,DOM caret and subsequent typing. @param root0 - Browser fixture. @param root0.page - Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }),
    second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true }),
    third = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }),
    last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("ABC");
  await page.keyboard.press("Tab");
  await page.keyboard.type("DEF");
  await expect(first).toHaveText("ABC");
  await expect(second).toHaveText("DEF");
  await page.keyboard.press("Enter");
  const tail = page.getByLabel("Row 1 column 2 paragraph 2", { exact: true });
  await page.keyboard.type("Tail");
  await expect(tail).toHaveText("Tail");
  await page.keyboard.press("Tab");
  await page.keyboard.type("GHI");
  await expect(third).toHaveText("GHI");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.type("X");
  await expect(second).toHaveText("XDEF");
  await expect(tail).toHaveText("Tail");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.type("Y");
  await expect(first).toHaveText("YABC");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.type("JKL");
  await expect(last).toHaveText("JKL");
  await page.keyboard.press("Tab");
  const fresh = page.getByLabel("Row 3 column 1 paragraph 1", { exact: true });
  await expect(fresh).toBeVisible();
  await page.keyboard.type("New");
  await expect(fresh).toHaveText("New");
  await page.keyboard.press("Control+z");
  await expect(fresh).toHaveText("");
  await page.keyboard.press("Control+z");
  await expect(fresh).toHaveCount(0);
  await expect(last).toHaveText("JKL");
  await page.keyboard.press("Control+y");
  await expect(fresh).toBeVisible();
  await page.keyboard.press("Control+y");
  await expect(fresh).toHaveText("New");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.type("Z");
  await expect(last).toHaveText("ZJKL");
  await expect(fresh).toHaveText("New");
  await expect(page.getByRole("textbox", { name: "Writer document text" })).toHaveText("");
});

test("Tab promotes a text selection to boxes and preserves its anchor on reversal", /** Crosses a cell boundary with a marked range. @param fixtures - Fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.insertText("First");
  await page.keyboard.press("Shift+ArrowLeft");
  await page.keyboard.press("Tab");
  const boxes = page.locator("[data-writer-editor-selected]");
  await expect(boxes).toHaveCount(2, { timeout: 2000 });
  await page.keyboard.press("Shift+Tab");
  await expect(boxes).toHaveCount(1, { timeout: 2000 });
  await page.keyboard.press("Tab");
  await expect(boxes).toHaveCount(2, { timeout: 2000 });
  await page.keyboard.press("Escape");
  await expect(boxes).toHaveCount(0);
  await expect(first).toHaveText("First");
});

test("Tab cannot append a row from a protected final cell", /** Verifies protection and reverse travel. @param fixtures - Fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await last.click();
  await page.keyboard.insertText("Locked");
  await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await last.click();
  await expect(last).toHaveAttribute("aria-readonly", "true", { timeout: 2000 });
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Row 3 column 1 paragraph 1", { exact: true })).toHaveCount(0, {
    timeout: 1500,
  });
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.insertText("Previous");
  await expect(page.getByLabel("Row 2 column 1 paragraph 1", { exact: true })).toHaveText(
    "Previous",
    { timeout: 2000 },
  );
  await expect(last).toHaveText("Locked");
});

test("Writer Tab leaves the red negative number color in the original row", /** Checks the visible color after typing into the appended row. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await last.click();
  await page.keyboard.type("-42");
  await page.getByRole("menuitem", { name: "Table", exact: true }).click();
  await page.getByRole("menuitem", { name: /Number Format/ }).click();
  const dialog = page.getByRole("dialog", { name: "Format Number" });
  await dialog.getByRole("textbox", { name: "Format Code" }).fill("0.00;[RED]-0.00");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(last).toHaveText("-42.00", { timeout: 3000 });
  const source = page.getByText("-42.00", { exact: true });
  const red = await source.evaluate((el) => getComputedStyle(el).color);
  await last.click();
  await page.keyboard.press("Tab");
  await page.keyboard.type("Plain");
  const first = page.getByText("Plain", { exact: true });
  const normal = await first.evaluate((el) => getComputedStyle(el).color);
  expect(red).not.toBe(normal);
  await page.keyboard.press("Tab");
  await page.keyboard.type("Next");
  await expect(page.getByText("Next", { exact: true })).toHaveCSS("color", normal, {
    timeout: 2000,
  });
});

test("Writer protected comment follows its cell through undo", /** Checks input and popup actions after a cell protection change. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await cell.click();
  await page.keyboard.insertText("Here");
  await page.getByRole("button", { name: "Comment", exact: true }).click();
  const note = page.locator('[data-writer-editing-host="annotation"]');
  await expect(note).toBeFocused();
  await page.keyboard.insertText("Original");
  await cell.click();
  await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await expect(note).toHaveAttribute("aria-readonly", "true", { timeout: 2000 });
  await note.click();
  await page.keyboard.press("Tab");
  await expect(note).toBeFocused({ timeout: 1500 });
  await page.keyboard.type("x");
  await expect(note).toHaveText("Original");
  await page.getByLabel("Actions", { exact: true }).click();
  await expect(page.getByRole("menuitem", { name: "Reply", exact: true })).toHaveCount(0);
  await expect(page.getByRole("menuitem", { name: "Delete Comment", exact: true })).toHaveCount(0);
  await expect(page.getByRole("menuitem", { name: "Resolve", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await note.focus();
  await page.keyboard.press("Control+z");
  await expect(note).toHaveAttribute("aria-readonly", "false", { timeout: 1500 });
  await note.focus();
  await page.keyboard.press("Control+y");
  await expect(note).toHaveAttribute("aria-readonly", "true", { timeout: 1500 });
  await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
  await page.keyboard.press("Control+z");
  await expect(note).toHaveAttribute("aria-readonly", "false");
  await note.click();
  await page.keyboard.press("End");
  await page.keyboard.insertText("!");
  await expect(note).toHaveText("Original!");
});

for (const key of ["Tab", "ArrowRight", "Shift+ArrowRight"]) {
  test(`Writer protected travel with ${key} blocks edits until the cursor leaves`, /** Checks the live table cursor and character commands. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
    const bold = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Bold", exact: true });
    await first.click();
    await page.keyboard.type("Editable");
    await page.keyboard.press("Tab");
    await page.keyboard.type("Locked");
    await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
    await first.click();
    await page.keyboard.press("End");
    await expect(bold).toBeEnabled({ timeout: 1600 });
    await page.keyboard.press(key);
    await expect(bold).toBeDisabled({ timeout: 1800 });
    for (const tools of [
      page.getByRole("toolbar", { name: "Writer formatting toolbar" }),
      page.getByRole("region", { name: "Character", exact: true }),
    ]) {
      for (const name of [
        "Bold",
        "Italic",
        "Underline",
        "Strikethrough",
        "Superscript",
        "Subscript",
      ]) {
        await expect(tools.getByRole("button", { name, exact: true })).toBeDisabled({
          timeout: 1800,
        });
      }
      for (const name of ["Font name", "Font size"]) {
        await expect(tools.getByRole("combobox", { name, exact: true })).toBeDisabled({
          timeout: 1800,
        });
      }
    }
    const boxes = page.locator("[data-writer-editor-selected]");
    const formatting = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
    for (const name of ["Start", "Center", "End", "Justified"]) {
      await expect(formatting.getByRole("button", { name, exact: true })).toBeDisabled({
        timeout: 1800,
      });
    }
    const selecting = key.startsWith("Shift");
    await expect(boxes).toHaveCount(selecting ? 2 : 0);
    for (const shortcut of ["Control+b", "Control+i", "Control+u"]) {
      await page.keyboard.press(shortcut);
      await expect(boxes).toHaveCount(selecting ? 2 : 0, { timeout: 1500 });
    }
    await expect(bold).toBeDisabled({ timeout: 1500 });
    await expect(bold).not.toHaveAttribute("aria-pressed", "true", { timeout: 1800 });
    await expect(page.getByRole("table", { name: "Table1" }).locator("strong, em, u")).toHaveCount(
      0,
    );
    await page.keyboard.press("Delete");
    await page.keyboard.type("x");
    await expect(first).toHaveText("Editable", { timeout: 1800 });
    await expect(second).toHaveText("Locked");
    await page.keyboard.press("Shift+Tab");
    await expect(bold).toBeEnabled({ timeout: 1800 });
    await expect(boxes).toHaveCount(selecting ? 1 : 0);
    await page.keyboard.type("!");
    await expect(first).toHaveText(selecting ? "!" : "!Editable", { timeout: 1800 });
    await expect(second).toHaveText("Locked");
  });
}

test("Writer checks protected cells between writable selection endpoints", /** Verifies the entire selected rectangle and re-enabling after release. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  const last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await second.click();
  await page.keyboard.type("Protected");
  await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await first.click();
  for (let i = 0; i < 3; i++) await page.keyboard.press("Shift+ArrowRight");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(4, { timeout: 2000 });
  const bold = page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { name: "Bold", exact: true });
  await expect(bold).toBeDisabled({ timeout: 1800 });
  await page.keyboard.press("Control+b");
  await page.keyboard.press("Delete");
  await expect(second).toHaveText("Protected");
  await page.keyboard.press("Escape");
  await expect(bold).toBeEnabled({ timeout: 1800 });
  await page.keyboard.type("Last");
  await expect(last).toHaveText("Last", { timeout: 1800 });
});
