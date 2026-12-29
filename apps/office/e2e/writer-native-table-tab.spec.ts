/** @fileoverview Checks native table Tab traversal,append and UndoRedo in real Chromium. */
import { checkNumberFormatWidth } from "./shared/number-format";
import { expect, test, type Page } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";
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
    for (const name of ["Start", "Center", "End", "Justified", "Ordered List", "Unordered List"]) {
      await expect(formatting.getByRole("button", { name, exact: true })).toBeDisabled({
        timeout: 1800,
      });
    }
    const selecting = key.startsWith("Shift");
    await expect(boxes).toHaveCount(selecting ? 2 : 0);
    for (const shortcut of [
      "Control+b",
      "Control+i",
      "Control+u",
      "Shift+Enter",
      "Control+Enter",
    ]) {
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

test("Writer keeps protected list levels and numbering across shortcuts and Tab", /** Checks protection without losing the active list state. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  const next = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
  const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  const ordered = toolbar.getByRole("button", { name: "Ordered List", exact: true });
  const bullet = toolbar.getByRole("button", { name: "Unordered List", exact: true });
  await second.click();
  await page.keyboard.type("Locked");
  await page.keyboard.press("F12");
  await expect(ordered).toHaveAttribute("aria-pressed", "true", { timeout: 2000 });
  await toolbar.getByRole("button", { name: "Increase", exact: true }).click();
  await expect(second).toHaveAttribute("data-list-level", "1", { timeout: 2000 });
  await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await first.click();
  await page.keyboard.press("Tab");
  await expect(ordered).toBeDisabled({ timeout: 1800 });
  await expect(ordered).toHaveAttribute("aria-pressed", "true");
  await expect(bullet).toBeDisabled();
  await page.getByRole("menuitem", { name: "Format", exact: true }).click();
  await page.getByRole("menuitem", { name: "Lists", exact: true }).click();
  for (const name of ["Ordered List", "Unordered List", "No List"])
    await expect(page.getByRole("menuitemradio", { name, exact: true })).toBeDisabled({
      timeout: 1800,
    });
  for (const name of ["Promote Outline Level", "Demote Outline Level"])
    await expect(page.getByRole("menuitem", { name, exact: true })).toBeDisabled({ timeout: 1800 });
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await first.click();
  await page.keyboard.press("Tab");
  for (const shortcut of ["F12", "Shift+F12", "Control+Shift+F12"]) {
    await page.keyboard.press(shortcut);
    await expect(second).toHaveAttribute("data-list-kind", "numbered", { timeout: 1500 });
  }
  await second.evaluate((el) =>
    el.dispatchEvent(
      new InputEvent("beforeinput", {
        bubbles: true,
        cancelable: true,
        inputType: "insertUnorderedList",
      }),
    ),
  );
  await expect(second).toHaveAttribute("data-list-kind", "numbered", { timeout: 1500 });
  await expect(second).toHaveAttribute("data-list-level", "1");
  await page.keyboard.press("Tab");
  await expect(ordered).toBeEnabled({ timeout: 1800 });
  await page.keyboard.type("Next");
  await page.keyboard.press("Shift+F12");
  await expect(next).toHaveAttribute("data-list-kind", "bullet", { timeout: 1800 });
  await expect(next).toHaveText("Next");
  await expect(second).toHaveText("Locked");
});

for (const initial of ["plain", "bullet"]) {
  test(`Writer restores Add to List when the ${initial} cell becomes writable`, /** Checks protection changes before joining the previous list. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
    await first.fill("First");
    await page.keyboard.press("F12");
    await second.fill("Second");
    if (initial === "bullet") await page.keyboard.press("Shift+F12");
    await expect(second).toHaveAttribute(
      "data-list-kind",
      initial === "bullet" ? "bullet" : "none",
      { timeout: 1800 },
    );
    const continuation = page.getByRole("menuitem", { name: "Add to List", exact: true });
    for (const protect of [true, false]) {
      await second.click();
      await page
        .getByRole("button", { name: protect ? "Protect Cells" : "Unprotect Cells", exact: true })
        .click();
      await second.click();
      await page.keyboard.press("End");
      await page.getByRole("menuitem", { name: "Format", exact: true }).click();
      await page.getByRole("menuitem", { name: "Lists", exact: true }).click();
      if (protect) {
        await expect(continuation).toBeDisabled({ timeout: 1800 });
        await page.keyboard.press("Escape");
        await page.keyboard.press("Escape");
      } else await expect(continuation).toBeEnabled({ timeout: 1800 });
    }
    await continuation.click();
    await expect(second).toBeFocused({ timeout: 2000 });
    await page.keyboard.insertText("!");
    await expect(second).toHaveText("Second!", { timeout: 1800 });
    await expect(second).toHaveAttribute("data-list-kind", "numbered");
    const id = await second.getAttribute("data-writer-paragraph-id");
    await expect(page.locator('[data-writer-list-marker="' + id + '"]')).toHaveText("2.");
  });
}

test("Writer protected break commands follow table travel", /** Checks break controls and browser defaults across a cell boundary. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  const button = page.getByRole("button", { name: "Page Break", exact: true });
  await first.click();
  await page.keyboard.type("Editable");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Locked");
  await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await first.click();
  await expect(button).toBeEnabled();
  await page.keyboard.press("Tab");
  await expect(button).toBeDisabled({ timeout: 1800 });
  for (const shortcut of ["Shift+Enter", "Control+Enter"]) {
    await page.keyboard.press(shortcut);
    await expect(button).toBeDisabled({ timeout: 1800 });
  }
  await page.keyboard.type("x");
  await expect(first).toHaveText("Editable");
  await expect(second).toHaveText("Locked");
  await openBrowserMenu(page, "Insert");
  await expect(page.getByRole("menuitem", { name: /^Page Break/ })).toBeDisabled({ timeout: 1800 });
  await hoverBrowserMenuItem(
    page,
    page.getByRole("menuitem", { name: "More Breaks", exact: true }),
  );
  for (const name of [/^Manual Break/, /^Insert Manual Row Break/]) {
    await expect(page.getByRole("menuitem", { name })).toBeDisabled({ timeout: 1800 });
  }
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await first.click();
  await expect(button).toBeEnabled();
});

test("Writer protects links, bookmarks and fields inside a table selection", /** Checks Insert menu and toolbar state when only an interior cell is protected. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  const link = page.getByRole("button", { name: "Hyperlink", exact: true });
  await second.click();
  await page.keyboard.type("Locked");
  await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await first.click();
  await expect(link).toBeEnabled();
  for (let i = 0; i < 3; i++) await page.keyboard.press("Shift+ArrowRight");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(4);
  await expect.soft(link).toBeDisabled({ timeout: 1500 });
  await openBrowserMenu(page, "Insert");
  for (const name of [/^Bookmark/, /^Hyperlink/]) {
    await expect.soft(page.getByRole("menuitem", { name })).toBeDisabled({ timeout: 1500 });
  }
  await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Field", exact: true }));
  await expect(page.getByRole("menuitem", { name: "Page Number Field", exact: true })).toBeDisabled(
    { timeout: 1500 },
  );
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await first.click();
  await expect(link).toBeEnabled();
  await expect(second).toHaveText("Locked");
});

test("Writer number format gallery accepts the selected row with Enter", /** Checks compact table formatting and the default action. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await cell.click();
  await page.keyboard.type("42");
  await openBrowserMenu(page, "Table");
  await page.getByRole("menuitem", { name: /Number Format/ }).click();
  const dialog = page.getByRole("dialog", { name: "Format Number" });
  const category = dialog.getByRole("listbox", { name: "Category" });
  const format = dialog.getByRole("listbox", { name: "Format", exact: true });
  await category.selectOption({ label: "Number" });
  await format.selectOption({ value: "0.00" }, { timeout: 3000 });
  await page.setViewportSize({ width: 320, height: 480 });
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  await checkNumberFormatWidth(dialog);
  await format.scrollIntoViewIfNeeded();
  await expect(format).toBeInViewport({ ratio: 1, timeout: 2500 });
  await expect(ok).toBeInViewport({ ratio: 1, timeout: 2500 });
  await expect(dialog).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await format.press("Enter");
  await expect(dialog).toBeHidden({ timeout: 2500 });
  await expect(cell).toHaveText("42.00");
  await page.keyboard.press("Control+z");
  await expect(cell).toHaveText("42");
});

test("Writer number format actions restore focus and retain comments", /** Checks the format editor toggle and custom entry lifecycle. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await cell.click();
  await page.keyboard.type("-42");
  await openBrowserMenu(page, "Table");
  await page.getByRole("menuitem", { name: /Number Format/ }).click();
  const dialog = page.getByRole("dialog", { name: "Format Number" });
  const code = dialog.getByRole("textbox", { name: "Format Code" });
  const add = dialog.getByRole("button", { name: "Add", exact: true });
  const toggle = dialog.getByRole("button", { name: "Edit Comment" });
  const remove = dialog.getByRole("button", { name: "Remove", exact: true });
  await expect(toggle).toBeDisabled();
  await code.fill('0.0000" custom unit"');
  await toggle.click();
  const comment = dialog.getByRole("textbox", { name: "Comment" });
  await expect(comment).toBeFocused();
  await comment.fill("Custom units");
  await toggle.click();
  await expect(code).toBeFocused({ timeout: 2500 });
  await code.clear();
  await expect(dialog.getByText("Custom units", { exact: true })).toHaveCount(0);
  await code.fill('0.00000" custom unit"');
  await expect(dialog.getByText("Custom units", { exact: true })).toBeVisible({ timeout: 2500 });
  await add.click();
  await expect(add).toBeDisabled();
  await expect(dialog.getByText("Custom units", { exact: true })).toBeVisible();
  const addedCode = await code.inputValue();
  await code.fill('0.00000" another unit"');
  await toggle.click();
  await comment.fill("Unrelated draft");
  await comment.press("Enter");
  await code.fill(addedCode);
  await toggle.click();
  await expect(comment).toHaveValue("Custom units");
  await comment.fill("Updated units");
  await comment.press("Enter");
  await code.fill('0.00000" next unit"');
  await expect(dialog.getByText("Unrelated draft", { exact: true })).toHaveCount(0);
  await code.fill(addedCode);
  await expect(dialog.getByText("Updated units", { exact: true })).toBeVisible();
  await remove.click();
  await expect(remove).toBeDisabled();
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(cell).toHaveText("-42");
});

test("Writer number format syntax errors select only the rejected suffix", /** Exercises Add and correction through the native table dialog. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await cell.click();
  await page.keyboard.type("-42");
  await openBrowserMenu(page, "Table");
  await page.getByRole("menuitem", { name: /Number Format/ }).click();
  const dialog = page.getByRole("dialog", { name: "Format Number" });
  const code = dialog.getByRole("textbox", { name: "Format Code" });
  await code.fill("0.00;[>1]0");
  await expect(code).toHaveAttribute("aria-invalid", "true", { timeout: 2500 });
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await expect(code).toBeFocused();
  expect(
    await code.evaluate(
      /** Reads the selected invalid fragment. @param field - Format code. @returns Selection. */
      (field: HTMLInputElement) =>
        field.value.slice(field.selectionStart ?? 0, field.selectionEnd ?? 0),
    ),
  ).toBe("[>1]0");
  await page.keyboard.insertText("-0.00");
  await expect(code).toHaveValue("0.00;-0.00");
  await code.press("Enter");
  await expect(cell).toHaveText("-42.00");
});
