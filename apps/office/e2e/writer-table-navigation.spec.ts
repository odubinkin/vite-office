/** @fileoverview Checks the connected Writer table bar and cursor travel against mounted browser frames. */
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";
import { expectCommandImages, expectOverflowImages } from "./shared/command-images";
import { expect, test, type Page } from "@playwright/test";

/** Creates a default two-by-two table. @param page - Browser fixture. @returns Completion. */
async function insertTable(page: Page): Promise<void> {
  await page.goto("/writer");
  await addTable(page);
}

/** Inserts a table at the current cursor. @param page - Writer. @returns Completion. */
async function addTable(page: Page): Promise<void> {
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

/** Reads the actual browser selection endpoint. @param page - Browser fixture. @returns Cell and paragraph label. */
async function caret(page: Page) {
  return page.evaluate(
    /** Finds the focused text frame even in empty cells. @returns Accessible paragraph name. */
    () => {
      const node = window.getSelection()?.focusNode;
      return (node instanceof Element ? node : node?.parentElement)
        ?.closest("[data-writer-paragraph-id]")
        ?.getAttribute("aria-label");
    },
  );
}

test("table arrows retain column and selection direction across cell and body boundaries", /** Exercises physical travel and keyboard editing. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
  await expectCommandImages(
    page.getByRole("toolbar", { name: "Writer table toolbar" }).getByRole("button"),
  );
  const tableButtons = page
    .getByRole("toolbar", { name: "Writer table toolbar" })
    .locator("button:enabled");
  await tableButtons.first().press("End");
  await expect(tableButtons.last()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(tableButtons.first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("[data-writer-editing-host]").first()).toBeFocused();
  for (const name of [
    "Delete Table",
    "Number Format",
    "Protect Cells",
    "Unprotect Cells",
    "Bold",
    "Italic",
    "Underline",
  ]) {
    const button = page.getByRole("button", { name, exact: true }).first();
    await expect(button.locator("svg")).toBeVisible();
    await expect(button).toHaveText("");
  }
  for (const [key, label] of [
    ["ArrowRight", "Row 1 column 2 paragraph 1"],
    ["ArrowDown", "Row 2 column 2 paragraph 1"],
    ["ArrowRight", "Writer document text"],
    ["ArrowLeft", "Row 2 column 2 paragraph 1"],
    ["ArrowLeft", "Row 2 column 1 paragraph 1"],
    ["ArrowDown", "Writer document text"],
    ["ArrowUp", "Row 2 column 1 paragraph 1"],
    ["Shift+ArrowUp", "Row 1 column 1 paragraph 1"],
  ] as const) {
    await page.keyboard.press(key);
    await expect
      .poll(/** Reads the focused frame. @returns Label. */ () => caret(page))
      .toBe(label);
  }
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(2);
});

test("vertical travel preserves inline position through short text and separate cell paragraphs", /** Exercises multi-paragraph cells. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("ABCD");
  await page.keyboard.press("Enter");
  await page.keyboard.type("A");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.type("ABCD");
  await page.keyboard.press("ArrowUp");
  await expect
    .poll(/** Reads the focused frame. @returns Label. */ () => caret(page))
    .toBe("Row 1 column 2 paragraph 2");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Control+Tab");
  await page.keyboard.type("X");
  await expect(first).toHaveText("ABCD\tX", { useInnerText: false });
});

test("the table picker takes keyboard focus, dismisses at the leading edge and opens options past the last column", /** Exercises TableWidget keyboard paths. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const trigger = page.getByRole("button", { name: "Insert Table", exact: true });
  const grid = page.getByLabel("Table size");
  await trigger.click();
  await expect(grid).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByText("1 × 1", { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowUp");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(grid).toBeFocused();
  for (let i = 0; i < 10; i++) await page.keyboard.press("ArrowRight");
  await expect(page.getByText("10 × 1", { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog", { name: "Insert Table" })).toBeVisible();
});

test("Writer reveals the moving cell boundary before another edit", /** Checks both moving ends of a selection in a tall cell. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 620 });
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.insertText("First");
  for (let index = 0; index < 24; ++index) await page.keyboard.press("Enter");
  await page.keyboard.insertText("Last");
  const last = page.getByLabel("Row 1 column 1 paragraph 25", { exact: true });
  await expect(last).toBeInViewport();
  for (const [key, target] of [
    ["Control+Home", first],
    ["Control+Shift+End", last],
    ["Control+Shift+Home", first],
    ["Control+End", last],
  ] as const) {
    await page.keyboard.press(key);
    await expect
      .poll(/** Reads the actual moving endpoint. @returns Paragraph label. */ () => caret(page))
      .toBe(await target.getAttribute("aria-label"));
    await expect(target).toBeInViewport({ ratio: 0.95, timeout: 3000 });
  }
});

test("Writer table picker commits the cell under mouse release", /** Verifies continuous grid tracking and only one insertion. @param fixtures - Browser fixture. @param fixtures.page - Writer workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const control = page.getByRole("button", { name: "Insert Table", exact: true });
  await control.click();
  const grid = page.getByLabel("Table size");
  await grid.getByRole("button", { name: "1 columns, 1 rows", exact: true }).hover();
  await page.mouse.down();
  await grid.getByRole("button", { name: "3 columns, 2 rows", exact: true }).hover();
  await expect(page.getByText("3 × 2", { exact: true })).toBeVisible();
  await page.mouse.up();
  await expect(grid).toBeHidden({ timeout: 2000 });
  const table = page.getByRole("table", { name: "Table1" });
  await expect(table.locator("tr")).toHaveCount(2);
  await expect(table.locator("th,td")).toHaveCount(6);
});

test("Writer tracks a drag directly from Insert Table and keeps the keyboard preview visible", /** Exercises toolbar press and the last row in a short viewport. @param fixtures - Browser fixture. @param fixtures.page - Writer workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 350 });
  await page.goto("/writer");
  const control = page.getByRole("button", { name: "Insert Table", exact: true });
  await control.hover();
  await page.mouse.down();
  const grid = page.getByLabel("Table size");
  await expect(grid).toBeVisible({ timeout: 2000 });
  await expect(grid).toHaveCSS("width", "151px");
  await expect(grid).toHaveCSS("height", "226px");
  await grid.getByRole("button", { name: "2 columns, 3 rows", exact: true }).hover();
  await page.mouse.up();
  const table = page.getByRole("table", { name: "Table1" });
  await expect(table.locator("tr")).toHaveCount(3);
  await expect(table.locator("th,td")).toHaveCount(6);
  await control.press("ArrowDown");
  for (let i = 0; i < 15; i++) await page.keyboard.press("ArrowDown");
  await expect(
    grid.getByRole("button", { name: "1 columns, 15 rows", exact: true }),
  ).toBeInViewport({ ratio: 0.99, timeout: 2000 });
  await page.keyboard.press("Escape");
  await expect(control).toBeFocused();
});

test("Writer screen travel retains the table column and reverses multiple steps", /** Checks real empty cell frames and table caret history. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 490 });
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page
    .getByLabel("Table size", { exact: true })
    .locator("..")
    .getByRole("button", { name: "More Options", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Insert Table" });
  await dialog.getByLabel("Rows", { exact: true }).fill("42");
  await dialog.getByRole("button", { name: "Insert", exact: true }).click();
  const first = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.insertText("Start");
  await page.keyboard.press("PageDown");
  const second = await caret(page);
  expect(second).toMatch(/^Row (?:[2-9]|\d{2}) column 2 paragraph 1$/);
  await expect(page.getByLabel(second as string, { exact: true })).toBeInViewport();
  await page.keyboard.press("PageDown");
  expect(await caret(page)).not.toBe(second);
  expect(await caret(page)).toMatch(/^Row \d+ column 2 paragraph 1$/);
  await page.keyboard.press("PageUp");
  expect(await caret(page)).toBe(second);
  await page.keyboard.press("PageUp");
  expect(await caret(page)).toBe("Row 1 column 2 paragraph 1");
  await page.keyboard.insertText("Here");
  await expect(first).toHaveText("StartHere");
});

for (const [key, sourceRow, destinationRow, alignment, expected] of [
  ["ArrowDown", 1, 2, "start", "MMMM!"],
  ["ArrowUp", 2, 1, "start", "MMMM!"],
  ["ArrowDown", 1, 2, "center", "MM!MM"],
] as const)
  test(`Writer ${key} retains the caret position of an empty centered cell with ${alignment} alignment in the target`, /** Checks the text insertion point across rows. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const source = page.getByLabel(`Row ${sourceRow} column 1 paragraph 1`, { exact: true });
    const target = page.getByLabel(`Row ${destinationRow} column 1 paragraph 1`, { exact: true });
    const center = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Center", exact: true });
    await target.click();
    await page.keyboard.insertText("MMMM");
    if (alignment === "center") await center.click();
    await expect(target).toHaveCSS("text-align", alignment);
    await source.click();
    await center.click();
    await expect(source).toHaveCSS("text-align", "center");
    await page.keyboard.press(key);
    await page.keyboard.insertText("!");
    await expect(target).toHaveText(expected, { timeout: 2000 });
  });

for (const start of ["indented text", "list text", "list marker", "plain text"] as const)
  test(`Writer retains the visual column from ${start} across different cell indents`, /** Checks frame-relative travel and actual insertion. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const indented = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const plain = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
    const text = "MMMMMMMMMMMM";
    await plain.click();
    await page.keyboard.insertText(text);
    await indented.click();
    await page.keyboard.insertText(text);
    const indent = start === "indented text";
    await page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: indent ? "Increase" : "Ordered List", exact: true })
      .click();
    if (indent) await expect(indented).not.toHaveCSS("margin-inline-start", "0px");
    else await expect(indented).toHaveAttribute("data-list-kind", "numbered");
    const up = start === "plain text";
    if (up) await plain.click();
    await page.keyboard.press("Home");
    if (start === "list marker") await page.keyboard.press("ArrowLeft");
    else for (let i = 0; i < (up ? 7 : 3); ++i) await page.keyboard.press("ArrowRight");
    /** Reads the visible marker or insertion bar. @returns Horizontal position in CSS pixels. */
    const position = () =>
      page.evaluate(
        /** Measures the focused caret. @returns Inline coordinate. */
        () =>
          (
            document.querySelector("[data-writer-label-caret]") ??
            window.getSelection()?.getRangeAt(0)
          )?.getBoundingClientRect().left,
      );
    if (start === "list marker")
      await expect(page.locator("[data-writer-label-caret]")).toBeVisible();
    const before = await position();
    await page.keyboard.press(up ? "ArrowUp" : "ArrowDown");
    const target = up ? indented : plain;
    expect(await caret(page)).toBe(await target.getAttribute("aria-label"));
    const after = await position();
    if (before === undefined || after === undefined) throw new Error("Missing caret");
    expect(Math.abs(after - before)).toBeLessThan(9);
    await page.keyboard.insertText("!");
    await expect(target).toContainText("!");
  });

test("Writer modified arrows distinguish word stops from empty paragraph stops", /** Checks logical travel across the end of a table row. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = "Row 1 column 1 paragraph 1",
    empty = "Row 1 column 2 paragraph 1",
    next = "Row 2 column 1 paragraph 1";
  await page.getByLabel(next, { exact: true }).click();
  await page.keyboard.type("  gamma delta");
  await page.getByLabel(first, { exact: true }).click();
  await page.keyboard.type("alpha beta");
  for (const [key, label, offset] of [
    ["Control+ArrowLeft", first, 6],
    ["Control+ArrowRight", first, 10],
    ["Control+ArrowRight", next, 2],
    ["Control+ArrowUp", next, 0],
    ["Control+ArrowUp", empty, 0],
    ["Control+ArrowDown", next, 0],
    ["Control+ArrowLeft", first, 10],
    ["Control+ArrowDown", empty, 0],
    ["Control+ArrowUp", first, 0],
  ] as const) {
    await page.keyboard.press(key);
    await expect.poll(() => caret(page), { timeout: 2000 }).toBe(label);
    expect(await page.evaluate(() => getSelection()?.focusOffset)).toBe(offset);
  }
  await page.keyboard.press("Control+Shift+ArrowRight");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("alpha ");
  await page.keyboard.press("Control+Shift+ArrowDown");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("alpha beta");
  await page.keyboard.press("Control+Shift+ArrowDown");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(2, { timeout: 2000 });
});

test("Writer modified arrows cross the body boundary and preserve backward word selections", /** Verifies the shell position through subsequent replacement typing. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const last = "Row 2 column 2 paragraph 1";
  const cell = page.getByLabel(last, { exact: true });
  await cell.click();
  await page.keyboard.type("one two");
  await page.keyboard.press("Control+ArrowDown");
  await expect.poll(() => caret(page), { timeout: 2000 }).toBe("Writer document text");
  await page.keyboard.type("body text");
  await page.keyboard.press("Control+ArrowUp");
  await page.keyboard.press("Control+ArrowLeft");
  await expect.poll(() => caret(page), { timeout: 2000 }).toBe(last);
  await page.keyboard.press("Control+Shift+ArrowLeft");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("two");
  await page.keyboard.type("end");
  await expect(cell).toHaveText("one end");
  await page.keyboard.press("Control+ArrowRight");
  await expect.poll(() => caret(page), { timeout: 2000 }).toBe("Writer document text");
  await page.keyboard.press("Control+Shift+ArrowRight");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("body ");
});

test("Writer word travel reaches the outermost empty paragraph at each document edge", /** Exercises a fully empty table and the final body paragraph. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = "Row 1 column 1 paragraph 1";
  await page.getByLabel(first, { exact: true }).click();
  await page.keyboard.press("Control+ArrowRight");
  await expect.poll(() => caret(page), { timeout: 2000 }).toBe("Writer document text");
  await page.keyboard.press("Control+ArrowLeft");
  await expect.poll(() => caret(page), { timeout: 2000 }).toBe(first);
  await page.keyboard.type("begin");
  await expect(page.getByLabel(first, { exact: true })).toHaveText("begin");
});

test("Writer keyboard resizing preserves the table caret, opposite edge and undo", /** Measures the actual command step and checks cell-only sizing. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const label = "Row 1 column 1 paragraph 1";
  const editor = page.getByLabel(label, { exact: true });
  await editor.click();
  await page.keyboard.type("ab");
  await page.keyboard.press("ArrowLeft");
  const table = editor.locator("xpath=ancestor::table[1]");
  const first = table.locator("tr").first().locator("td,th").first();
  const other = table.locator("tr").nth(1).locator("td,th").first();
  const width = async () => Math.round((await first.boundingBox())?.width ?? 0);
  const before = await width();
  await page.keyboard.press("Alt+ArrowRight");
  await expect.poll(width, { timeout: 2500 }).toBeGreaterThan(before + 17);
  expect(await width()).toBeLessThan(before + 21);
  expect(Math.round((await other.boundingBox())?.width ?? 0)).toBe(await width());
  await page.keyboard.press("Control+z");
  await expect.poll(width, { timeout: 2500 }).toBe(before);
  await page.keyboard.press("Control+Alt+ArrowRight");
  await expect.poll(width, { timeout: 2500 }).toBeGreaterThan(before + 17);
  expect(Math.round((await other.boundingBox())?.width ?? 0)).toBe(before);
  await page.keyboard.press("Control+Alt+ArrowLeft");
  await expect.poll(width, { timeout: 2500 }).toBe(before);
  await page.keyboard.press("Control+z");
  await expect.poll(width, { timeout: 2500 }).toBeGreaterThan(before + 17);
  await page.keyboard.press("Control+z");
  await expect.poll(width, { timeout: 2500 }).toBe(before);
  await page.keyboard.press("Alt+ArrowLeft");
  await expect.poll(width, { timeout: 2500 }).toBeLessThan(before - 17);
  await page.keyboard.press("Alt+ArrowRight");
  await expect.poll(width, { timeout: 2500 }).toBe(before);
  await page.keyboard.type("!");
  await expect(editor).toHaveText("a!b");
});

test("Writer keyboard resizing respects natural row height and platform paragraph accelerators", /** Verifies a real row on the mounted page. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const editor = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await editor.click();
  const row = editor.locator("xpath=ancestor::tr[1]");
  const height = async () => Math.round((await row.boundingBox())?.height ?? 0);
  const before = await height();
  await page.keyboard.press("Alt+ArrowDown");
  if (await page.evaluate(() => /Mac/.test(navigator.platform))) {
    await expect.poll(() => caret(page), { timeout: 2000 }).toBe("Row 1 column 2 paragraph 1");
    expect(await height()).toBe(before);
    await editor.click();
    await editor.dispatchEvent("keydown", {
      key: "ArrowDown",
      altKey: true,
      modifierCapsLock: true,
    });
  }
  await expect.poll(height, { timeout: 2500 }).toBeGreaterThan(before + 17);
  expect(await height()).toBeLessThan(before + 21);
  await editor.dispatchEvent("keydown", { key: "ArrowUp", altKey: true, modifierCapsLock: true });
  await expect.poll(height, { timeout: 2500 }).toBe(before);
  await editor.dispatchEvent("keydown", { key: "ArrowUp", altKey: true, modifierCapsLock: true });
  expect(await height()).toBe(before);
  await page.keyboard.press("Control+z");
  await expect.poll(height, { timeout: 2500 }).toBeGreaterThan(before + 17);
});

test("Writer word deletion observes punctuation and cell edges", /** Exercises native keys through the editing host. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("left");
  await page.keyboard.press("Tab");
  await page.keyboard.type("one, two three");
  await page.keyboard.press("Control+Backspace");
  await expect(second).toHaveText("one, two ", { timeout: 2500, useInnerText: false });
  await page.keyboard.press("Control+z");
  await expect(second).toHaveText("one, two three");
  await page.keyboard.press("Home");
  await page.keyboard.press("Control+Backspace");
  await expect(first).toHaveText("left");
  await expect(second).toHaveText("one, two three");
  await page.keyboard.press("Control+Delete");
  await expect(second).toHaveText(", two three");
  await page.keyboard.press("Control+Delete");
  await expect(second).toHaveText("two three");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Control+Delete");
  await expect(second).toHaveText("t three");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("End");
  await page.keyboard.press("Control+Delete");
  await expect(first).toHaveText("left");
  await expect(second).toHaveText("t three");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
});

test("Writer word deletion joins paragraphs within a cell and handles virtual input", /** Uses beforeinput and checks the resulting cursor. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("first");
  await page.keyboard.press("Enter");
  await page.keyboard.type("second third");
  await page.keyboard.press("Home");
  await page.keyboard.press("Control+Backspace");
  await expect(first).toHaveText("firstsecond third", { timeout: 2500 });
  await page.getByLabel("Writer document body", { exact: true }).evaluate(
    /** Sends virtual deletion. @param body - Host. @returns Nothing. */ (body) => {
      body.dispatchEvent(
        new InputEvent("beforeinput", {
          inputType: "deleteWordForward",
          bubbles: true,
          cancelable: true,
        }),
      );
    },
  );
  await expect(first).toHaveText("first third");
  await page.keyboard.type("!");
  await expect(first).toHaveText("first! third");
});

test("Writer formula toolbar dismisses its function popup without losing the draft", /** Checks focus, submenu selection and native command images. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
  await page.keyboard.press("F2");
  const bar = page.getByRole("toolbar", { name: "Formula Tool Bar" });
  const entry = bar.getByRole("textbox", { name: "Formula Text" });
  await expect(entry).toBeFocused({ timeout: 3500 });
  await entry.fill("=1+");
  const trigger = bar.getByLabel("Functions", { exact: true });
  const bounds = await entry.boundingBox();
  await expect(trigger).toHaveCSS("width", "39px");
  await expect(trigger.locator('svg[viewBox="0 0 7 4"]')).toBeVisible();
  await trigger.hover();
  await page.mouse.down();
  await expect(page.getByRole("menu", { name: "Formula functions" })).toBeVisible({
    timeout: 2000,
  });
  await page.mouse.up();
  expect(await entry.boundingBox()).toEqual(bounds);
  await page.keyboard.press("Escape");
  await expect(entry).toHaveValue("=1+", { timeout: 2000 });
  await expect(entry).toBeFocused();
  await expectCommandImages(bar.getByRole("button"));
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menu", { name: "Formula functions" })).toBeVisible({
    timeout: 2000,
  });
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(entry).toHaveValue("=1+sum ");
  await entry.selectText();
  await trigger.click();
  await page.getByRole("menuitem", { name: "Statistical Functions" }).click();
  await page.getByRole("menuitem", { name: "Mean", exact: true }).click();
  await expect(entry).toHaveValue("mean ");
  await expect(entry).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(bar).toHaveCount(0);
  await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused();
});

test("Writer Ctrl Shift End boundary sequence keeps cells selected until Shift is released", /** Exercises the live selection after cell selection materialization. @param fixtures - Fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await last.click();
  await page.keyboard.insertText("Last");
  await first.click();
  await page.keyboard.insertText("First");
  await page.keyboard.press("Home");
  await page.keyboard.press("Control+Shift+End");
  await expect
    .poll(
      /** Reads selected cell text. @returns Text. */ () =>
        page.evaluate(/** Reads selection. @returns Text. */ () => getSelection()?.toString()),
    )
    .toBe("First");
  await page.keyboard.press("Control+Shift+End");
  const boxes = page.locator("[data-writer-editor-selected]");
  await expect(boxes).toHaveCount(4, { timeout: 2000 });
  await expect
    .poll(/** Reads moving end. @returns Label. */ () => caret(page))
    .toBe("Row 2 column 2 paragraph 1");
  await page.keyboard.press("Control+Shift+End");
  await expect(boxes).toHaveCount(4, { timeout: 2000 });
  await expect
    .poll(/** Reads the retained table point. @returns Label. */ () => caret(page), {
      timeout: 2000,
    })
    .toBe("Row 2 column 2 paragraph 1");
  await page.keyboard.press("Control+End");
  await expect(boxes).toHaveCount(0, { timeout: 2000 });
  await expect
    .poll(/** Reads document end. @returns Label. */ () => caret(page), { timeout: 2000 })
    .toBe("Writer document text");
  await expect
    .poll(
      /** Checks the ordinary cursor. @returns Collapsed state. */ () =>
        page.evaluate(/** Reads selection. @returns State. */ () => getSelection()?.isCollapsed),
      { timeout: 2000 },
    )
    .toBe(true);
  await page.keyboard.insertText("After");
  await expect(first).toHaveText("First");
  await expect(last).toHaveText("Last");
  await expect(page.getByLabel("Writer document text", { exact: true }).last()).toHaveText("After");
});

for (const table of [true, false]) {
  test(`Writer preserves the empty line after a trailing break in a ${table ? "cell" : "body paragraph"}`, /** Verifies visual-line affinity while editing and extending the selection. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    if (table) await insertTable(page);
    else await page.goto("/writer");
    const paragraph = table
      ? page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })
      : page.getByRole("textbox", { name: "Writer document text", exact: true });
    await paragraph.click();
    await page.keyboard.insertText("first");
    await page.keyboard.press("Shift+Enter");
    await expect(paragraph).toHaveJSProperty("textContent", "first\n", { timeout: 1800 });
    await page.keyboard.press("Shift+Home");
    expect(
      await page.evaluate(
        /** Reads the actual DOM selection. @returns Selection state. */ () =>
          window.getSelection()?.isCollapsed,
      ),
    ).toBe(true);
    await page.keyboard.press("Home");
    await page.keyboard.press("End");
    await page.keyboard.insertText("second");
    await expect(paragraph).toHaveJSProperty("textContent", "first\nsecond", { timeout: 1800 });
    await page.keyboard.press("Shift+Home");
    expect(
      await page.evaluate(
        /** Reads selected characters. @returns Selected string. */ () =>
          window.getSelection()?.toString(),
      ),
    ).toBe("second");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("End");
    await page.keyboard.press("Shift+Enter");
    await page.keyboard.press("Shift+Enter");
    await page.keyboard.press("Shift+End");
    expect(
      await page.evaluate(
        /** Reads the final empty selection. @returns Selection state. */ () =>
          window.getSelection()?.isCollapsed,
      ),
    ).toBe(true);
    await page.keyboard.insertText("last");
    await expect(paragraph).toHaveJSProperty("textContent", "first\nsecond\n\nlast", {
      timeout: 1800,
    });
  });
}

test("Writer moves between a wrapped cell line and the empty line after a break", /** Uses device line widths instead of assuming a font or cell size. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await cell.click();
  const words = "alpha beta gamma delta ".repeat(6) + "omega";
  await page.keyboard.insertText(words);
  const tail = await cell.evaluate(
    /** Measures the last soft line of the actual cell. @param element - Cell text. @returns Last line text. */ (
      element,
    ) => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let last = "",
        top = 0;
      for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        const value = text.textContent ?? "";
        for (let i = 0; i < value.length; i++) {
          range.setStart(text, i);
          range.setEnd(text, i + 1);
          const y = range.getBoundingClientRect().top;
          if (y !== top) {
            last = "";
            top = y;
          }
          last += value[i];
        }
      }
      return last;
    },
  );
  expect(tail.length).toBeLessThan(words.length);
  expect(tail).toMatch(/omega$/);
  await page.keyboard.press("Shift+Home");
  expect(
    await page.evaluate(
      /** Reads selected line. @returns Selection. */ () => window.getSelection()?.toString(),
    ),
  ).toBe(tail);
  await page.keyboard.press("End");
  await page.keyboard.press("Shift+Enter");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Home");
  await page.keyboard.press("Shift+End");
  expect(
    await page.evaluate(
      /** Reads selected text before the break. @returns Selection. */ () =>
        window.getSelection()?.toString(),
    ),
  ).toBe(tail);
  await page.keyboard.press("End");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.insertText("new");
  await expect(cell).toHaveJSProperty("textContent", words + "\nnew", { timeout: 2000 });
});

for (const extend of [false, true]) {
  test(`Writer moves down from End at a soft wrap without skipping the next cell line (Shift=${extend})`, /** Checks the shared caret offset between two visual lines of one word. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    await cell.click();
    const word = "W".repeat(32);
    await page.keyboard.insertText(word);
    const lines = await cell.evaluate(
      /** Reads actual visual lengths at the device font size. @param element - Cell paragraph. @returns Glyph counts by line. */ (
        element,
      ) => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        const lengths = new Map<number, number>();
        for (let text = walker.nextNode(); text; text = walker.nextNode()) {
          for (let i = 0; i < (text.textContent?.length ?? 0); i++) {
            range.setStart(text, i);
            range.setEnd(text, i + 1);
            const y = range.getBoundingClientRect().top;
            lengths.set(y, (lengths.get(y) ?? 0) + 1);
          }
        }
        return [...lengths.values()];
      },
    );
    expect(lines).toHaveLength(2);
    const selection =
      /** Reads the actual range within the current text run. @returns Anchor and focus offsets. */ () =>
        page.evaluate(
          /** Reads native offsets. @returns Endpoint pair. */ () => [
            window.getSelection()?.anchorOffset,
            window.getSelection()?.focusOffset,
          ],
        );
    await cell.click({ position: { x: 9, y: 7 } });
    await page.keyboard.press("End");
    expect(await selection()).toEqual([lines[0], lines[0]]);
    await page.keyboard.press(extend ? "Shift+ArrowDown" : "ArrowDown");
    expect(await caret(page)).toBe("Row 1 column 1 paragraph 1");
    expect(await selection()).toEqual([extend ? lines[0] : word.length, word.length]);
    await page.keyboard.press(extend ? "Shift+ArrowUp" : "ArrowUp");
    expect(await selection()).toEqual([lines[0], lines[0]]);
    await page.keyboard.press(extend ? "Shift+ArrowDown" : "ArrowDown");
    expect(await selection()).toEqual([extend ? lines[0] : word.length, word.length]);
    await page.keyboard.insertText("!");
    await expect(cell).toHaveText((extend ? word.slice(0, lines[0]) : word) + "!", {
      timeout: 2000,
    });
  });
}

for (const extend of [false, true]) {
  test(`Writer steps horizontally across a soft wrap from both sides (Shift=${extend})`, /** Checks ordinary and extending travel across the two visual carets of one offset. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    await cell.click();
    const word = "W".repeat(32);
    await page.keyboard.insertText(word);
    const offset = /** Reads the moving endpoint. @returns DOM offset. */ () =>
      page.evaluate(
        /** Reads focus in one text run. @returns Offset. */ () =>
          window.getSelection()?.focusOffset ?? -1,
      );
    await cell.click({ position: { x: 8, y: 6 } });
    await page.keyboard.press("End");
    const boundary = await offset();
    expect(boundary).toBeGreaterThan(0);
    expect(boundary).toBeLessThan(word.length);
    const modifier = extend ? "Shift+" : "";
    await page.keyboard.press(modifier + "ArrowRight");
    expect(await offset()).toBe(boundary + 1);
    await page.keyboard.press(modifier + "ArrowLeft");
    expect(await offset()).toBe(boundary);
    await page.keyboard.press(modifier + "ArrowLeft");
    expect(await offset()).toBe(boundary - 1);
    await page.keyboard.press(modifier + "ArrowRight");
    expect(await offset()).toBe(boundary);
    await page.keyboard.press("Home");
    expect(await offset()).toBe(boundary);
    await page.keyboard.press(modifier + "ArrowLeft");
    expect(await offset()).toBe(boundary - 1);
    await page.keyboard.insertText("!");
    await expect(cell).toHaveText(
      word.slice(0, boundary - 1) + "!" + word.slice(extend ? boundary : boundary - 1),
    );
  });
}

for (const [kind, separator] of [
  ["zero width space", "\u200b"],
  ["soft hyphen", "\u00ad"],
  ["line break", "\n"],
] as const) {
  test(`Writer steps across a ${kind} at a cell wrap`, /** Checks edit offsets for an invisible character on a wrapped line. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const first = "W".repeat(14),
      last = "M".repeat(14);
    await cell.click();
    await page.keyboard.insertText(first);
    if (separator === "\n") await page.keyboard.press("Shift+Enter");
    else await page.keyboard.insertText(separator);
    await page.keyboard.insertText(last);
    await expect(cell).toHaveJSProperty("textContent", first + separator + last, { timeout: 1800 });
    const offset = /** Counts actual paragraph text before the caret. @returns UTF16 units. */ () =>
      cell.evaluate(
        /** Reads a native range. @param element - Paragraph. @returns Offset. */ (element) => {
          const selection = window.getSelection();
          if (!selection?.focusNode || !element.contains(selection.focusNode)) return -1;
          const range = document.createRange();
          range.selectNodeContents(element);
          range.setEnd(selection.focusNode, selection.focusOffset);
          return range.toString().length;
        },
      );
    await cell.click({ position: { x: 8, y: 6 } });
    await page.keyboard.press("End");
    expect(await offset()).toBe(first.length + Number(separator !== "\n"));
    await page.keyboard.press("ArrowDown");
    expect(await offset()).toBeGreaterThan(first.length + 1);
    await page.keyboard.press("Home");
    expect(await offset()).toBe(first.length + 1);
    await page.keyboard.press("ArrowLeft");
    expect(await offset()).toBe(first.length);
    await page.keyboard.press("ArrowRight");
    expect(await offset()).toBe(first.length + 1);
    await page.keyboard.press("Shift+ArrowLeft");
    expect(await offset()).toBe(first.length);
    await page.keyboard.insertText("!");
    await expect(cell).toHaveJSProperty("textContent", first + "!" + last, { timeout: 1800 });
  });
}

for (const method of ["keyboard", "mouse"])
  test(`Writer table picker returns typing to the first cell after ${method} insertion`, /** Tests immediate text entry without refocusing the document. @param fixtures - Browser context. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    if (method === "mouse")
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    else {
      for (const key of ["ArrowRight", "ArrowRight", "ArrowDown", "Control+Enter"])
        await page.keyboard.press(key);
    }
    const table = page.getByRole("table", { name: "Table1" });
    await expect(table.locator("th,td")).toHaveCount(4);
    await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused({
      timeout: 2000,
    });
    await page.keyboard.type("Alpha");
    await expect(table.locator("th,td").first()).toContainText("Alpha", { timeout: 2000 });
    await page.keyboard.press("Tab");
    await page.keyboard.type("Beta");
    await expect(table.locator("th,td").nth(1)).toContainText("Beta");
  });

test("Writer table picker preview follows the active corner in a short viewport", /** Checks live dimensions at both extremes of the scrolled popup. @param fixtures - Browser context. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 300 });
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  const grid = page.getByLabel("Table size");
  for (const key of ["ArrowDown", "ArrowUp"]) {
    for (let i = 0; i < (key === "ArrowDown" ? 15 : 14); i++) await page.keyboard.press(key);
    const row = key === "ArrowDown" ? 15 : 1;
    const cell = grid.getByRole("button", { name: `1 columns, ${row} rows`, exact: true });
    const tip = page.getByText(`1 × ${row}`, { exact: true });
    await expect(cell).toBeInViewport({ ratio: 0.99 });
    await expect(tip).toBeInViewport({ ratio: 0.99, timeout: 1800 });
    const corner = await cell.boundingBox(),
      box = await tip.boundingBox();
    if (!corner || !box) throw new Error("Missing grid corner or dimension tip");
    expect(box.x).toBeGreaterThan(corner.x + corner.width);
    expect(Math.abs(box.y - corner.y)).toBeLessThan(60);
  }
  const right = grid.getByRole("button", { name: "10 columns, 15 rows", exact: true });
  await right.hover();
  const dimensions = page.getByText("10 × 15", { exact: true });
  await expect(dimensions).toBeInViewport({ ratio: 0.99 });
  const end = await right.boundingBox(),
    tipBox = await dimensions.boundingBox();
  if (!end || !tipBox) throw new Error("Missing last cell or dimension tip");
  expect(tipBox.x + tipBox.width).toBeLessThanOrEqual(end.x);
  expect(tipBox.y + tipBox.height).toBeLessThanOrEqual(end.y);
  await page.mouse.move(tipBox.x + 2, tipBox.y + 2);
  await expect(dimensions).toHaveCount(0);
  await page.keyboard.press("Escape");
});

test("Writer table picker dismisses on direct focus return but keeps internal travel", /** Verifies focus leaving the popup never captures a later Escape. @param fixtures - Browser context. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  const grid = page.getByLabel("Table size");
  await page.keyboard.press("Tab");
  await expect(grid.locator("..").getByRole("button", { name: "More Options" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(grid).toBeFocused();
  await page.keyboard.press("Control+F6");
  const body = page.getByLabel("Writer document body", { exact: true });
  await expect(body).toBeFocused({ timeout: 2000 });
  await expect(grid).toHaveCount(0, { timeout: 2000 });
  await page.keyboard.press("Escape");
  await expect(body).toBeFocused();
});

for (const short of ["", "X"])
  test(`Writer forced lines retain the caret across a short row length=${short.length}`, /** Verifies actual character offsets at forced breaks and across a cell edge. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
    const word = "MMMMMMMM";
    await first.click();
    const key = page.keyboard;
    await key.type(word);
    await key.press("Shift+Enter");
    if (short) await key.type(short);
    await key.press("Shift+Enter");
    await key.type(word);
    await second.click();
    await key.type(word);
    const last = word.length + 2 + short.length;
    const middle = word.length + 1 + short.length;
    for (const [direction, expected] of [
      ["ArrowUp", last + word.length],
      ["ArrowUp", middle],
      ["ArrowUp", word.length],
      ["ArrowDown", middle],
      ["ArrowDown", last + word.length],
    ] as const) {
      await key.press(direction);
      const offset = await first.evaluate(
        /** Counts the characters preceding the actual caret. @param el - Cell text. @returns Offset or -1 outside. */ (
          el,
        ) => {
          const sel = window.getSelection();
          if (!sel?.focusNode || !el.contains(sel.focusNode)) return -1;
          const range = document.createRange();
          range.selectNodeContents(el);
          range.setEnd(sel.focusNode, sel.focusOffset);
          return range.toString().length;
        },
      );
      expect(offset, `${direction} to ${expected}`).toBe(expected);
    }
    await key.press("ArrowDown");
    await key.type("!");
    await expect(second).toHaveText(word + "!");
  });

for (const down of [false, true])
  for (const hidden of [false, true])
    test(`Writer forced lines centered beside a blank line down=${down} scrolled=${hidden}`, /** Checks paragraph boundaries outside the browser hit-test area. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1200, height: 460 });
      await insertTable(page);
      const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
      await first.click();
      await page.keyboard.type("M");
      await page.keyboard.press("Shift+Enter");
      await page.keyboard.press("Shift+Enter");
      await page.keyboard.type(down ? "Wi" : "M");
      if (down) await page.keyboard.press("Shift+Enter");
      await page
        .getByRole("toolbar", { name: "Writer formatting toolbar" })
        .getByRole("button", { name: "Center", exact: true })
        .click();
      await expect(first).toHaveCSS("text-align", "center");
      await page.keyboard.press("ArrowUp");
      if (down) await page.keyboard.press("ArrowUp");
      await page.keyboard.press("Home");
      const canvas = page.getByRole("region", { name: "Writer document canvas" });
      if (hidden) {
        await canvas.evaluate(
          /** Scrolls away without moving the caret. @param el - Document canvas. @returns Nothing. */ (
            el,
          ) => {
            el.scrollTop = el.scrollHeight;
          },
        );
        await expect(first).not.toBeInViewport({ timeout: 1500 });
      }
      await page.keyboard.press(down ? "ArrowDown" : "ArrowUp");
      await page.keyboard.type("!");
      if (down) expect(await first.textContent()).toBe("M\n\nW!i\n");
      else expect(await first.textContent()).toMatch(/^(?:M!|!M)\n\nM$/);
    });

test("Writer forced lines keep the centered final blank line as the arrow origin", /** Verifies the paragraph mark after a final manual break. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("Wi");
  await page.keyboard.press("Shift+Enter");
  await page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { name: "Center", exact: true })
    .click();
  await expect(first).toHaveCSS("text-align", "center");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.type("!");
  expect(await first.textContent()).toBe("W!i\n");
});

for (const kind of ["empty", "wrapped", "manual"])
  for (const scrolled of [false, true])
    test(`Writer formatted boundary ${kind} scrolled=${scrolled}`, /** Checks the insertion position after travel from the start of a new character portion. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1200, height: 460 });
      await insertTable(page);
      const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
      await cell.click();
      const key = page.keyboard;
      const first = kind === "wrapped" ? "W".repeat(14) + " " : "Wi\n";
      if (kind === "wrapped") await key.insertText(first);
      else {
        await key.type("Wi");
        await key.press("Shift+Enter");
      }
      await key.press("Control+b");
      if (kind === "empty") await key.press("Shift+Enter");
      const last = kind === "wrapped" ? "M".repeat(14) : "Wi";
      await key.insertText(last);
      if (kind !== "wrapped") {
        await page
          .getByRole("toolbar", { name: "Writer formatting toolbar" })
          .getByRole("button", { name: "Center", exact: true })
          .click();
        await expect(cell).toHaveCSS("text-align", "center");
      }
      if (kind === "empty") await key.press("ArrowUp");
      await key.press("Home");
      const origin = await cell.evaluate(
        /** Reads the starting offset in the cell. @param el - Paragraph. @returns UTF16 offset. */ (
          el,
        ) => {
          const sel = window.getSelection();
          const range = document.createRange();
          if (!sel?.focusNode) return -1;
          range.selectNodeContents(el);
          range.setEnd(sel.focusNode, sel.focusOffset);
          return range.toString().length;
        },
      );
      expect(origin).toBe(first.length);
      if (scrolled) {
        await page.getByRole("region", { name: "Writer document canvas" }).evaluate(
          /** Scrolls the caret out of view. @param el - Document viewport. @returns Nothing. */ (
            el,
          ) => {
            el.scrollTop = el.scrollHeight;
          },
        );
        await expect(cell).not.toBeInViewport({ timeout: 1800 });
      }
      await key.press("ArrowUp");
      if (kind === "wrapped") {
        await key.press("Shift+ArrowDown");
        expect(
          await page.evaluate(
            /** Returns the selected line. @returns Range text. */ () =>
              window.getSelection()?.toString(),
          ),
        ).toBe(first);
        await key.press("Shift+ArrowUp");
        expect(
          await page.evaluate(
            /** Checks reversal. @returns Whether the mark was released. */ () =>
              window.getSelection()?.isCollapsed,
          ),
        ).toBe(true);
      }
      await key.type("!");
      const content = await cell.textContent();
      expect(content).toBe(kind === "empty" ? "W!i\n\nWi" : "!" + first + last);
    });

test("Writer word arrows follow editing punctuation across cells", /** Verifies edit_word boundaries, reverse selection and subsequent typing. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await second.click();
  await page.keyboard.type("  next");
  await first.click();
  await page.keyboard.type("alpha_beta.txt");
  await page.keyboard.press("Home");
  const offset = () => page.evaluate(() => getSelection()?.focusOffset);
  for (const stop of [5, 6, 10, 11, 14]) {
    await page.keyboard.press("Control+ArrowRight");
    await expect.poll(offset, { timeout: 1600 }).toBe(stop);
  }
  await page.keyboard.press("Control+ArrowRight");
  await expect.poll(() => caret(page)).toBe("Row 1 column 2 paragraph 1");
  expect(await offset()).toBe(2);
  await page.keyboard.press("Home");
  await page.keyboard.press("Control+ArrowLeft");
  await expect.poll(() => caret(page)).toBe("Row 1 column 1 paragraph 1");
  for (const stop of [11, 10]) {
    await page.keyboard.press("Control+ArrowLeft");
    await expect.poll(offset, { timeout: 1600 }).toBe(stop);
  }
  await page.keyboard.press("Control+Shift+ArrowLeft");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("beta");
  await page.keyboard.type("new");
  await expect(first).toHaveText("alpha_new.txt");
  await page.keyboard.press("Control+Backspace");
  await expect(first).toHaveText("alpha_.txt");
  await page.keyboard.press("Home");
  await page.keyboard.press("Control+Delete");
  await expect(first).toHaveText("_.txt");
});

for (const selected of [false, true])
  test(`Writer word deletion at a cell edge selected=${selected}`, /** Checks the resulting text, undo and the next insertion at an internal cell edge. @param fixtures - Browser inputs. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
    await first.click();
    await page.keyboard.type("last");
    await page.keyboard.press("Tab");
    await page.keyboard.type("next");
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("End");
    if (selected) {
      await page.keyboard.press("Home");
      await page.keyboard.press("Control+Shift+ArrowRight");
      expect(
        await page.evaluate(
          /** Reads the selected word. @returns Selected text. */ () => getSelection()?.toString(),
        ),
      ).toBe("last");
    } else {
      await page.keyboard.insertText("\u00a0\u00a0");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("Control+ArrowRight");
      expect(
        await page.evaluate(
          /** Reads the end of the trailing spaces. @returns Caret index. */ () =>
            getSelection()?.focusOffset,
        ),
      ).toBe(6);
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("ArrowLeft");
    }
    await page.keyboard.press("Control+Delete");
    await expect
      .poll(
        /** Reads spaces without text normalization. @returns First cell. */ () =>
          first.textContent(),
        { timeout: 2000 },
      )
      .toBe("last");
    expect(
      await page.evaluate(
        /** Checks for a stale selection. @returns Whether collapsed. */ () =>
          getSelection()?.isCollapsed,
      ),
    ).toBe(true);
    if (!selected) {
      await page.keyboard.press("Control+z");
      await expect
        .poll(/** Verifies restored spaces. @returns First cell. */ () => first.textContent())
        .toBe("last\u00a0\u00a0");
    } else {
      await page.keyboard.type("!");
      await expect(first).toHaveText("last!");
    }
    await expect(second).toHaveText("next");
  });

test("Writer searches back from the table end after Find All at a cell edge", /** Checks the actual DOM match after restarting backward search. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const last = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("needle");
  await last.click();
  await page.keyboard.type("last needle");
  await page.keyboard.press("Control+h");
  const dialog = page.getByRole("dialog", { name: "Find and Replace", exact: true });
  await dialog.getByLabel("Find", { exact: true }).fill("needle");
  await dialog.getByRole("button", { name: "Find All", exact: true }).click();
  await expect(dialog.getByRole("status")).toHaveText("2 results");
  await dialog.getByRole("button", { name: "Find Previous", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect.poll(() => caret(page), { timeout: 1800 }).toBe("Row 2 column 2 paragraph 1");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("needle");
});

test("Writer table overflow mirrors the clipped command images and selection state", /** Exercises the contextual toolbar in both scroll positions. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
  await page.setViewportSize({ width: 390, height: 800 });
  const bar = page.getByRole("toolbar", { name: "Writer table toolbar" });
  const strip = bar.locator("[data-toolbar-strip]");
  const more = bar.getByRole("button", { name: "More Commands" });
  const menu = bar.getByRole("menu", { name: "More Commands" });
  await more.click();
  await expectOverflowImages(menu);
  await page.keyboard.press("Escape");
  await strip.evaluate(
    /** Reveals the final commands. @param row - Toolbar strip. @returns Nothing. */ (row) => {
      row.scrollLeft = row.scrollWidth;
    },
  );
  await expect.poll(() => strip.evaluate((row) => row.scrollLeft)).toBeGreaterThan(200);
  await more.click();
  await expectOverflowImages(menu);
});

test("Writer accepts the same formula operand again after an operator", /** Reuses a cell without crossing a different box. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const a = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const b = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await a.click();
  await page.keyboard.insertText("4");
  await b.click();
  await page.keyboard.press("F2");
  const entry = page.getByRole("textbox", { name: "Formula Text" });
  await expect(entry).toBeFocused({ timeout: 2000 });
  await a.click();
  await expect(entry).toHaveValue("=<A1>", { timeout: 2000 });
  await page.keyboard.type("+");
  await a.click();
  await expect(entry).toHaveValue("=<A1>+<A1>", { timeout: 2000 });
  await expect(entry).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("Enter");
  await expect(b).toHaveText("8", { timeout: 2500 });
});

for (const [draft, start, end, expected, pos, limit] of [
  ["<B1>+5", 0, 0, "<A1><B1>+5", 4, 4],
  ["=<A1>+5", 3, 3, "=<A1>+5", 3, 3],
  ["=<A1>+5", 4, 5, "=<A1>+5", 4, 5],
  ["=<B1>+5", 4, 5, "=<A1>+5", 5, 5],
  ["=<B1>+5", 1, 5, "=<A1>+5", 5, 5],
] as const) {
  test(`Writer formula range pick in ${draft} at ${start}-${end}`, /** Verifies reference replacement and selection after refocusing. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
    await page.keyboard.press("F2");
    const entry = page.getByRole("textbox", { name: "Formula Text" });
    await entry.fill(draft);
    await entry.evaluate(
      /** Places the selection. @param input - Formula. @param bounds - Offsets. */ (
        input: HTMLInputElement,
        bounds: { start: number; end: number },
      ) => input.setSelectionRange(bounds.start, bounds.end),
      { start, end },
    );
    await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
    await expect(entry).toBeFocused({ timeout: 2000 });
    await expect(entry).toHaveValue(expected, { timeout: 2000 });
    expect(
      await entry.evaluate(
        /** Reads selection. @param input - Formula. @returns Offsets. */ (
          input: HTMLInputElement,
        ) => [input.selectionStart, input.selectionEnd],
      ),
    ).toEqual([pos, limit]);
  });
}

test("Writer formula drag pick replaces the reference and accepts the sum", /** Checks live range replacement. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const a = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const b = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  const target = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
  await a.click();
  await page.keyboard.insertText("2");
  await b.click();
  await page.keyboard.insertText("4");
  await target.click();
  await page.keyboard.press("F2");
  const entry = page.getByRole("textbox", { name: "Formula Text" });
  await entry.fill("=sum <B2>");
  await page.keyboard.press("ArrowLeft");
  await a.hover();
  await page.mouse.down();
  await b.hover();
  await page.mouse.up();
  await expect(entry).toHaveValue("=sum <A1:B1>", { timeout: 2000 });
  await expect(entry).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("Enter");
  await expect(target).toHaveText("6", { timeout: 2500 });
});

for (const inTable of [true, false]) {
  test(`Writer formula ignores a non-operand click from table=${inTable}`, /** Returns focus without inserting an address. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const body = page.getByLabel("Writer document text", { exact: true }).last();
    const target = inTable ? cell : body;
    const other = inTable ? body : cell;
    await target.click();
    await page.keyboard.press("F2");
    const entry = page.getByRole("textbox", { name: "Formula Text" });
    await entry.fill("=3+");
    await other.click();
    await expect(entry).toHaveValue("=3+");
    await expect(entry).toBeFocused({ timeout: 2000 });
    await page.keyboard.type("4");
    await page.keyboard.press("Enter");
    const result = inTable ? target : body.locator("[data-writer-field-expansion]");
    await expect(result).toHaveText("7", { timeout: 2500 });
    await expect(other).toHaveText("");
  });
}

test("Writer formula across tables qualifies the other table only", /** Checks mixed local and external references. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByRole("table", { name: "Table1", exact: true });
  const second = page.getByRole("table", { name: "Table2", exact: true });
  const source = first.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await source.click();
  await page.keyboard.insertText("3");
  await page.getByLabel("Writer document text", { exact: true }).last().click();
  await page.keyboard.insertText("Between");
  await page.keyboard.press("Enter");
  await addTable(page);
  const local = second.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const target = second.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await local.click({ timeout: 3500 });
  await page.keyboard.insertText("4");
  await target.click();
  await page.keyboard.press("F2");
  const entry = page.getByRole("textbox", { name: "Formula Text" });
  await expect(entry).toBeFocused();
  await source.click();
  await expect(entry).toHaveValue("=<Table1.A1>", { timeout: 2000 });
  await page.keyboard.type("+");
  await local.click();
  await expect(entry).toHaveValue("=<Table1.A1>+<A1>", { timeout: 2000 });
  await page.keyboard.press("Enter");
  await expect(target).toHaveText("7", { timeout: 2500 });
});

for (const [from, to, address] of [
  [0, 3, "A1:B2"],
  [3, 0, "A1:B2"],
  [1, 2, "B1:A2"],
  [2, 1, "B1:A2"],
] as const) {
  test(`Writer diagonal formula from ${from} to ${to} keeps cursor endpoints`, /** Checks GetBoxNms and rectangular evaluation. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "3 columns, 3 rows", exact: true }).click();
    const cells = [
      page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }),
      page.getByLabel("Row 1 column 2 paragraph 1", { exact: true }),
      page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }),
      page.getByLabel("Row 2 column 2 paragraph 1", { exact: true }),
    ] as const;
    for (const [index, cell] of cells.entries()) {
      await cell.click();
      await page.keyboard.insertText(String(1 << index));
    }
    const target = page.getByLabel("Row 3 column 3 paragraph 1", { exact: true });
    await target.click();
    await page.keyboard.press("F2");
    const entry = page.getByRole("textbox", { name: "Formula Text" });
    await entry.fill("=sum ");
    await cells[from].hover();
    await page.mouse.down();
    await cells[to].hover();
    await page.mouse.up();
    await expect.soft(entry).toHaveValue(`=sum <${address}>`, { timeout: 1500 });
    await expect(entry).toBeFocused({ timeout: 2000 });
    await page.keyboard.press("Enter");
    await expect(target).toHaveText("15", { timeout: 2500 });
  });
}

for (const reverse of [false, true]) {
  for (const key of ["Escape", "Enter"]) {
    test(`Writer preselected formula ${key} reverse=${reverse}`, /** Checks the stored table cursor independently of operand picks. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
      page,
    }) => {
      await insertTable(page);
      const a = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
      const b = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
      const source = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
      for (const [cell, value] of [
        [a, "1"],
        [b, "2"],
        [source, "8"],
      ] as const) {
        await cell.click();
        await page.keyboard.insertText(value);
      }
      const start = reverse ? b : a;
      const end = reverse ? a : b;
      await start.hover();
      await page.mouse.down();
      await end.hover();
      await page.mouse.up();
      const selected = page.locator("[data-writer-editor-selected]");
      await expect(selected).toHaveCount(2);
      await page.keyboard.press("F2");
      const entry = page.getByRole("textbox", { name: "Formula Text" });
      await expect(entry).toBeFocused({ timeout: 2000 });
      await expect
        .soft(page.getByRole("textbox", { name: "Formula Type" }))
        .toHaveValue("B1", { timeout: 500 });
      await expect(page.locator("[data-writer-editor-selected]")).toHaveText(["", ""], {
        timeout: 1500,
      });
      await source.click();
      await expect(entry).toHaveValue("=<A2>", { timeout: 2000 });
      await page.keyboard.press(key);
      await expect(entry).toBeHidden({ timeout: 2000 });
      await expect(source).toHaveText("8");
      if (key === "Escape") {
        await expect.soft(selected).toHaveCount(2, { timeout: 1000 });
      } else {
        await expect.soft(start).toHaveText("", { timeout: 1000 });
        await expect.soft(end).toHaveText("8", { timeout: 1000 });
        await page.keyboard.press("ControlOrMeta+z");
      }
      await expect(a).toHaveText("1", { timeout: 2000 });
      await expect(b).toHaveText("2", { timeout: 2000 });
      if (key === "Enter") {
        await page.keyboard.press("Control+y");
        await expect(start).toHaveText("", { timeout: 2000 });
        await expect(end).toHaveText("8", { timeout: 2000 });
      }
    });
  }
}

for (const [anchorValue, targetValue] of [
  ["", ""],
  ["3", ""],
  ["", "5"],
] as const) {
  test(`Writer sparse formula selection anchor=${anchorValue} target=${targetValue}`, /** Distinguishes a cell format change from replacing deleted target text. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const anchor = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const target = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
    const source = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
    for (const [cell, value] of [
      [anchor, anchorValue],
      [target, targetValue],
      [source, "9"],
    ] as const) {
      if (!value) continue;
      await cell.click();
      await page.keyboard.insertText(value);
    }
    await anchor.hover();
    await page.mouse.down();
    await target.hover();
    await page.mouse.up();
    await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(2);
    await page.keyboard.press("F2");
    const entry = page.getByRole("textbox", { name: "Formula Text" });
    await expect(entry).toBeFocused({ timeout: 2000 });
    await source.click();
    await expect(entry).toHaveValue("=<A2>", { timeout: 2000 });
    await page.keyboard.press("Enter");
    await expect(anchor).toHaveText("", { timeout: 1500 });
    await expect(target).toHaveText("9", { timeout: 1500 });
    await page.keyboard.press("Control+z");
    await expect(anchor).toHaveText(anchorValue, { timeout: 1500 });
    // SwUndoTableNumFormat retains the expansion when no target text was deleted.
    await expect.soft(target).toHaveText(targetValue || "9", { timeout: 1500 });
    await expect(source).toHaveText("9");
    await target.click();
    await page.keyboard.press("F2");
    await expect(entry).toHaveValue("=", { timeout: 1500 });
    await page.keyboard.press("Escape");
    await expect(entry).toBeHidden();
    await page.keyboard.press("Control+y");
    await expect(anchor).toHaveText("", { timeout: 1500 });
    await expect(target).toHaveText("9", { timeout: 1500 });
    await target.click();
    await page.keyboard.press("F2");
    await expect(entry).toHaveValue("=<A2>", { timeout: 1500 });
  });
}

for (const anchorColumn of [1, 3]) {
  for (const [key, row, column, text] of [
    ["ArrowLeft", 2, 2, "abcXd"],
    ["ArrowRight", 2, 3, "X"],
    ["ArrowUp", 1, 2, "X"],
    ["ArrowDown", 3, 2, "X"],
  ] as const) {
    test(`Writer arrow releases dragged cells from column ${anchorColumn} with ${key}`, /** Tests KillPams at the moving point before the arrow step. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/writer");
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "3 columns, 3 rows", exact: true }).click();
      const active = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
      const anchor = page.getByLabel(`Row 2 column ${anchorColumn} paragraph 1`, { exact: true });
      const destination = page.getByLabel(`Row ${row} column ${column} paragraph 1`, {
        exact: true,
      });
      await active.click();
      await page.keyboard.insertText("abcd");
      await anchor.hover();
      await page.mouse.down();
      await active.hover();
      await page.mouse.up();
      const selected = page.locator("[data-writer-editor-selected]");
      await expect(selected).toHaveCount(2);
      await page.keyboard.press(key);
      await expect(selected).toHaveCount(0, { timeout: 1500 });
      await page.keyboard.type("X");
      await expect(destination).toHaveText(text, { timeout: 1500 });
      if (key !== "ArrowLeft") await expect(active).toHaveText("abcd");
    });
  }
}

for (const [key, offset, expected] of [
  ["ArrowLeft", 0, "Xabcd"],
  ["ArrowUp", 0, "Xabcd"],
  ["ArrowLeft", 2, "aXbcd"],
  ["ArrowRight", 2, "abcXd"],
] as const) {
  test(`Writer arrow releases at offset ${offset} with ${key}`, /** Checks blocked travel and in-text mouse endpoints. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
    await first.click();
    await page.keyboard.insertText("abcd");
    await second.click();
    await page.keyboard.insertText("other");
    await second.hover();
    await page.mouse.down();
    const hit = await first.evaluate(
      /** Measures the insertion point. @param p - Paragraph. @param index - UTF-16 offset. @returns Client coordinates. */ (
        p,
        index,
      ) => {
        const range = document.createRange();
        const node = document.createTreeWalker(p, NodeFilter.SHOW_TEXT).nextNode();
        if (!node) throw new Error("Missing cell text");
        range.setStart(node, index);
        range.collapse(true);
        const rect = range.getBoundingClientRect();
        return { x: rect.left + 1, y: rect.top + rect.height / 2 };
      },
      offset,
    );
    await page.mouse.move(hit.x, hit.y);
    await page.mouse.up();
    const selected = page.locator("[data-writer-editor-selected]");
    await expect(selected).toHaveCount(2);
    await page.keyboard.press(key);
    await expect(selected).toHaveCount(0, { timeout: 1500 });
    await page.keyboard.type("X");
    await expect(first).toHaveText(expected, { timeout: 1500 });
    await expect(second).toHaveText("other");
  });
}

for (const hidden of [false, true]) {
  test(`Writer vertical wrap space stays beyond the caret scrolled=${hidden}`, /** Checks the last portion of a wrapped line in SwTextCursor. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1200, height: 460 });
    await insertTable(page);
    const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    await cell.click();
    const first = "W".repeat(10),
      last = "W".repeat(17);
    await page.keyboard.insertText(first + " " + last);
    await page.keyboard.press("End");
    if (hidden) {
      await page.getByRole("region", { name: "Writer document canvas" }).evaluate(
        /** Moves only the viewport. @param canvas - Page area. */ (canvas) => {
          canvas.scrollTop = canvas.scrollHeight;
        },
      );
      await expect(cell).not.toBeInViewport({ timeout: 1500 });
    }
    await page.keyboard.press("ArrowUp");
    await expect(cell).toBeInViewport({ timeout: 1500 });
    await page.keyboard.insertText("!");
    await expect(cell).toHaveText(first + "! " + last, { timeout: 1500 });
  });
}

for (const wrapped of [false, true]) {
  test(`Writer vertical wrap space entering a lower cell wrapped=${wrapped}`, /** Distinguishes paragraph-final spaces from a wrapping separator. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await insertTable(page);
    const upper = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const lower = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
    const first = "W".repeat(10),
      last = "W".repeat(17);
    await lower.click();
    await page.keyboard.insertText(first + "  " + (wrapped ? last : ""));
    await upper.click();
    await page.keyboard.insertText(last);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.insertText("!");
    expect(await lower.textContent()).toBe(first + (wrapped ? " ! " + last : "  !"));
  });
}

/** Inserts an inline field into the second row and supplies a scroll-only action. @param page - Writer. @param label - Field menu item. @param hidden - Move the table outside the viewport before each arrow. @returns Mounted cells and field. */
async function fieldTable(
  page: Page,
  label: "Page Number Field" | "Date (fixed)",
  hidden: boolean,
) {
  await page.setViewportSize({ width: 1200, height: 460 });
  await insertTable(page);
  const upper = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const lower = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
  if (label === "Page Number Field") {
    await upper.click();
    await page.keyboard.insertText("11111");
  }
  await lower.click();
  if (label === "Page Number Field") await page.keyboard.insertText("1111");
  await openBrowserMenu(page, "Insert");
  await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Field", exact: true }));
  await page.getByRole("menuitem", { name: label, exact: true }).click({ timeout: 3500 });
  const field = lower.locator("[data-writer-field-expansion]");
  await expect(field).toBeVisible({ timeout: 2000 });
  const scrollAway =
    /** Moves the viewport independently of the cursor. @returns Completion. */ async () => {
      if (!hidden) return;
      await page.getByRole("region", { name: "Writer document canvas" }).evaluate(
        /** Scrolls to the bottom. @param canvas - Page area. */ (canvas) => {
          canvas.scrollTop = canvas.scrollHeight;
        },
      );
      await expect(lower).not.toBeInViewport({ timeout: 1500 });
    };
  return { upper, lower, field, scrollAway };
}

for (const hidden of [false, true]) {
  test(`Writer field caret crosses a table row at the end of a page number scrolled=${hidden}`, /** Checks field geometry in both directions. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { upper, lower, field, scrollAway } = await fieldTable(page, "Page Number Field", hidden);
    await page.keyboard.press("End");
    await scrollAway();
    await page.keyboard.press("ArrowUp");
    await page.keyboard.insertText("!");
    await expect.soft(upper).toHaveText("11111!", { timeout: 1200 });
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowLeft");
    await scrollAway();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.insertText("?");
    await expect(field).toHaveText("1", { timeout: 1200 });
    expect(await lower.textContent()).toMatch(/1\?$/);
  });
}

for (const hidden of [false, true]) {
  test(`Writer field caret inside a wide date honors the trailing hit area scrolled=${hidden}`, /** Checks SwFieldPortion hit testing with a multi-digit expansion. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { upper, lower, field, scrollAway } = await fieldTable(page, "Date (fixed)", hidden);
    const date = await field.innerText();
    expect(date.length).toBeGreaterThan(5);
    await upper.click();
    await page.keyboard.insertText(date.slice(0, -2));
    await scrollAway();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.insertText("!");
    await expect(field).toHaveText(date, { timeout: 1200 });
    expect(await lower.textContent()).toBe("!\u0001" + date);
  });
}

test("Writer field caret stops before the manual break after an offscreen date", /** Checks the model length of a displayed field. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { lower, field, scrollAway } = await fieldTable(page, "Date (fixed)", true);
  const date = await field.innerText();
  await page.keyboard.press("End");
  await page.keyboard.press("Shift+Enter");
  await page.keyboard.insertText("WWWWWWWW");
  await scrollAway();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.insertText("!");
  expect(await lower.textContent()).toBe("\u0001" + date + "!\nWWWWWWWW");
});

for (const trailing of [false, true]) {
  test(`Writer inline date click returns to the field start trailing=${trailing}`, /** Checks the non-input field correction after a press. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { lower, field } = await fieldTable(page, "Date (fixed)", false);
    const date = await field.innerText();
    const box = await field.boundingBox();
    if (!box) throw Error("Missing date field");
    expect(box.width).toBeGreaterThan(box.height * 2);
    await page.mouse.click(
      box.x + box.width - (trailing ? box.height / 4 : box.height * 0.8),
      box.y + box.height / 2,
    );
    await page.keyboard.insertText("!");
    await expect(field).toHaveText(date, { timeout: 1200 });
    expect(await lower.textContent()).toBe("!\u0001" + date);
  });
}

for (const forward of [true, false]) {
  test(`Writer inline date is a single horizontal step forward=${forward}`, /** Checks ordinary and selected traversal of an atomic field. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { lower, field } = await fieldTable(page, "Date (fixed)", false);
    const date = await field.innerText();
    const key = page.keyboard;
    await key.press("Home");
    await key.insertText("L");
    await key.press("End");
    await key.insertText("R");
    await expect(lower).toHaveText("L\u0001" + date + "R", { timeout: 1500 });
    await key.press(forward ? "Home" : "End");
    const step = forward ? "ArrowRight" : "ArrowLeft";
    await key.press(step);
    await key.press(step);
    await key.insertText("!");
    expect
      .soft(await lower.textContent())
      .toBe(forward ? "L\u0001" + date + "!R" : "L!\u0001" + date + "R");
    await key.press(forward ? "Home" : "End");
    await key.press(step);
    await key.press("Shift+" + step);
    await key.insertText("X");
    expect(await lower.textContent()).toBe(forward ? "LX!R" : "L!XR");
  });
}

for (const trailing of [false, true])
  test(`Writer inline date drag tracks the moving endpoint trailing=${trailing}`, /** Checks the moving selection endpoint at a field. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { lower, field } = await fieldTable(page, "Date (fixed)", false);
    const date = await field.innerText();
    await page.keyboard.press("Home");
    await page.keyboard.insertText("ABCD");
    const box = await field.boundingBox(),
      paragraph = await lower.boundingBox();
    if (!box || !paragraph) throw Error("Missing date field or paragraph");
    const y = box.y + box.height / 2;
    await page.mouse.move(paragraph.x + 1, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width - (trailing ? box.height / 4 : box.height * 0.8), y, {
      steps: 6,
    });
    await page.mouse.up();
    await page.keyboard.insertText("!");
    expect(await lower.textContent()).toBe(trailing ? "!" : "!\u0001" + date);
  });

test("Writer inline date Shift click extends from the existing selection anchor", /** Checks SwWrtShell::SttSelect before the field press correction. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { lower, field } = await fieldTable(page, "Date (fixed)", false);
  const date = await field.innerText();
  await page.keyboard.press("Home");
  await page.keyboard.insertText("ABCD");
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Shift+ArrowRight");
  await field.click({ modifiers: ["Shift"] });
  await page.keyboard.insertText("!");
  expect(await lower.textContent()).toBe("A!\u0001" + date);
});
