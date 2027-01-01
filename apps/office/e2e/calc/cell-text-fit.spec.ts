/** @fileoverview Measures the actual Calc text fit through Format Cells and grid resizing. */
import { checkNumberFormatWidth } from "../shared/number-format";
import { expectCommandImages } from "../shared/command-images";
import { expect, test, type Page } from "@playwright/test";

/** Opens the actual Calc alignment page through the menu. @param page - Workbook page. @returns Alignment dialog. */
async function alignment(page: Page) {
  await page.getByRole("menuitem", { name: "Format", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Format Cells/ }).click();
  const dialog = page.getByRole("dialog", { name: "Format Cells" });
  await dialog.getByRole("tab", { name: "Alignment" }).click();
  return dialog;
}

/** Edits the actual active cell. @param page - Workbook page. @param value - Text to enter. @returns Completion. */
async function enter(page: Page, value: string): Promise<void> {
  await page.getByRole("textbox", { name: "Input line", exact: true }).fill(value);
  await page.getByRole("button", { name: "Accept input", exact: true }).click();
}

/** Sets width using Calc's original column dialog. @param page - Workbook page. @param width - Metric width. @returns Completion. */
async function resizeColumn(page: Page, width: string): Promise<void> {
  await page.getByRole("menuitem", { name: "Format", exact: true }).click();
  await page.getByRole("menuitem", { name: "Columns", exact: true }).click();
  await page.getByRole("menuitem", { name: "Column Width…", exact: true }).click();
  await page.getByRole("spinbutton", { name: "Width", exact: true }).fill(width);
  await page.getByRole("button", { name: "OK", exact: true }).click();
}

test("fills with whole styled runs and keeps the cell accessible name through width changes and undo", /** Uses actual browser text metrics in the cell. @param fixtures - Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await enter(page, "AB");
  const cell = page.getByRole("gridcell", { name: "A1 AB", exact: true });
  const dialog = await alignment(page);
  await dialog
    .getByRole("combobox", { name: "Horizontal", exact: true })
    .selectOption({ label: "Filled" });
  await dialog.getByRole("button", { name: "OK", exact: true }).click();

  const repetitions = cell
    .locator('span[aria-hidden="true"]:visible')
    .filter({ hasText: /^AB(?:AB)*$/u });
  await expect(repetitions).toHaveCount(1);
  const old = (await repetitions.textContent())?.length ?? 0;
  await resizeColumn(page, "2in");
  await expect
    .poll(
      /** Measures the additional visual runs after resizing. @returns New repeated text length. */ async () =>
        (await repetitions.textContent())?.length ?? 0,
    )
    .toBeGreaterThan(old);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(repetitions).toHaveText("AB".repeat(old / 2));
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("A1:B1");
  await name.press("Enter");
  await page.getByRole("menuitem", { name: "Format", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge and Unmerge Cells", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge Cells", exact: true }).click();
  await expect(cell).toHaveAttribute("aria-colspan", "2");
  await expect
    .poll(
      /** Measures the wider merged text box. @returns Text length of whole additional copies. */ async () =>
        (await repetitions.textContent())?.length ?? 0,
    )
    .toBeGreaterThan(old);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(repetitions).toHaveText("AB".repeat(old / 2));
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(repetitions).toHaveCount(0);
  await expect(cell).toHaveCount(1);
});

test("shrinks only while needed and gives line wrapping priority", /** Measures rendered font sizes as Calc applies and overrides shrinking. @param fixtures - Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const value = "The full Calc cell text is wider than one column";
  await enter(page, value);
  const cell = page.getByRole("gridcell", { name: `A1 ${value}`, exact: true });
  const painted = cell.getByText(value, { exact: true }).filter({ visible: true });
  const fontSize = /** Reads the actual rendered font size. @returns CSS pixels. */ () =>
    painted.evaluate(
      /** Reads the DOM font size. @param node - Rendered script run. @returns CSS pixel size. */ (
        node,
      ) => parseFloat(getComputedStyle(node).fontSize),
    );
  const original = await fontSize();
  const dialog = await alignment(page);
  await dialog.getByRole("checkbox", { name: "Shrink to fit cell size" }).check();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect.poll(fontSize).toBeLessThan(original);

  await resizeColumn(page, "6in");
  await expect.poll(fontSize).toBe(original);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect.poll(fontSize).toBeLessThan(original);
  await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
  await expect(cell).toHaveCSS("white-space", "pre-wrap");
  await expect.poll(fontSize).toBe(original);
});

test("shows overflow marks for a number that cannot shrink into the cell", /** Keeps the original number after the bounded scale attempt. @param fixtures - Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await enter(page, "12345");
  const cell = page.getByRole("gridcell", { name: "A1 12345", exact: true });
  const dialog = await alignment(page);
  await dialog.getByRole("checkbox", { name: "Shrink to fit cell size" }).check();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await resizeColumn(page, "0.02in");
  await expect(cell.getByText("###", { exact: true }).filter({ visible: true })).toHaveCount(1);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(cell.getByText("###", { exact: true })).toHaveCount(0);
  await expect(cell).toHaveAccessibleName("A1 12345");
});

for (const asian of [true, false])
  test(`Calc vertical draft keeps Asian writing mode enabled=${asian}`, /** Checks native writing mode, travel, vertical growth and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await enter(page, "漢字仮名");
    const cell = page.getByRole("gridcell", { name: "A1 漢字仮名", exact: true });
    await cell.click();
    const dialog = await alignment(page);
    await dialog.getByRole("checkbox", { name: "Vertically stacked" }).check();
    if (asian) await dialog.getByRole("checkbox", { name: "Asian layout mode" }).check();
    await dialog.getByRole("button", { name: "OK", exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await cell.click();
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    await expect(editor).toBeFocused();
    await expect(editor).toHaveCSS("writing-mode", asian ? "vertical-rl" : "horizontal-tb", {
      timeout: 1500,
    });
    const base = await editor.boundingBox();
    if (!base) throw Error("Missing edit view");
    await page.keyboard.press("Home");
    // Step back from the moving edge of a two-character selection.
    await page.keyboard.press(asian ? "Shift+ArrowDown" : "Shift+ArrowRight");
    await page.keyboard.press(asian ? "Shift+ArrowDown" : "Shift+ArrowRight");
    await page.keyboard.press(asian ? "ArrowUp" : "ArrowLeft");
    if (asian) await page.keyboard.press("ArrowRight");
    await page.keyboard.press(asian ? "Shift+ArrowDown" : "Shift+ArrowRight");
    await page.keyboard.insertText("語");
    const line = page.getByRole("textbox", { name: "Input line", exact: true });
    await expect(line).toHaveValue("漢語仮名", { timeout: 1500 });
    if (asian) {
      await page.keyboard.press("ArrowUp");
      await page.keyboard.insertText("日");
      await expect(line).toHaveValue("漢日語仮名", { timeout: 1500 });
      await page.keyboard.press("End");
      await page.keyboard.insertText("春夏秋冬春夏秋冬");
      const grown = await editor.boundingBox();
      if (!grown) throw Error("Missing extended draft");
      expect(grown.height).toBeGreaterThan(base.height);
      expect(grown.width).toBe(base.width);
      await page.keyboard.press("Control+Enter");
      await page.keyboard.insertText("春夏秋冬");
      await page.keyboard.press("Home");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.insertText("東");
      await expect(line).toHaveValue("漢東日語仮名春夏秋冬春夏秋冬\n春夏秋冬", { timeout: 1500 });
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.insertText("西");
      await expect(line).toHaveValue("漢東日語仮名春夏秋冬春夏秋冬\n春夏西秋冬", { timeout: 1500 });
      await page.keyboard.press("Shift+PageUp");
      await page.keyboard.insertText("北");
      await expect(line).toHaveValue("漢東日北秋冬", { timeout: 1500 });
    }
    await page.keyboard.press("Escape");
    await expect(cell).toHaveText("漢字仮名");
    if (asian) {
      await page.keyboard.press("F2");
      await page.keyboard.press("Home");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.insertText("語");
      await page.keyboard.press("Enter");
      await expect(
        page.getByRole("gridcell", { name: "A1 漢語字仮名", exact: true }),
      ).toBeVisible();
      await page.getByRole("button", { name: "Undo", exact: true }).click();
      await expect(cell).toHaveText("漢字仮名");
    }
  });

for (const mode of ["plain", "wrapped", "vertical", "formatted"]) {
  test(`Calc tracks the live IME candidate in a mixed ${mode} draft`, /** Exercises the browser IME across candidate changes and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await enter(page, "A字B");
    const cell = page.getByRole("gridcell", { name: "A1 A字B", exact: true });
    await cell.click();
    if (mode === "vertical") {
      const dialog = await alignment(page);
      await dialog.getByRole("checkbox", { name: "Vertically stacked" }).check();
      await dialog.getByRole("checkbox", { name: "Asian layout mode" }).check();
      await dialog.getByRole("button", { name: "OK", exact: true }).click();
      await expect(dialog).toHaveCount(0);
    } else if (mode === "wrapped")
      await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
    await cell.click();
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    const line = page.getByRole("textbox", { name: "Input line", exact: true });
    await expect(editor).toBeFocused();
    if (mode === "formatted") {
      await page.keyboard.press("End");
      await page.keyboard.press("Shift+ArrowLeft");
      const size = page.getByRole("combobox", { name: "Font Size", exact: true });
      await size.fill("24");
      await size.press("Enter");
      await expect(editor).toBeFocused();
    }
    const cdp = await page.context().newCDPSession(page);
    /** Updates the provisional text. @param text - Candidate or empty cancellation. @returns Browser acknowledgement. */
    function compose(text: string) {
      return cdp.send("Input.imeSetComposition", {
        text,
        selectionStart: text.length,
        selectionEnd: text.length,
      });
    }
    try {
      await page.keyboard.press("Home");
      await page.keyboard.press(mode === "vertical" ? "ArrowDown" : "ArrowRight");
      const base = await editor.boundingBox();
      if (!base) throw Error("Missing edit view");
      await compose("にほんごにほんごにほんご");
      await expect(line).toHaveValue("Aにほんごにほんごにほんご字B", { timeout: 1500 });
      const allowed = await editor.evaluate(
        /** Sends Enter with the IME process code between candidate updates. @param host - Cell editor. @returns Whether Chrome retains the key. */ (
          host,
        ) =>
          host.dispatchEvent(
            new KeyboardEvent("keydown", {
              key: "Enter",
              keyCode: 229,
              bubbles: true,
              cancelable: true,
            }),
          ),
      );
      expect(allowed).toBe(true);
      await expect(editor).toBeFocused();
      const draft = await editor.boundingBox();
      if (!draft) throw Error("Missing candidate");
      if (mode === "plain" || mode === "formatted") expect(draft.width).toBeGreaterThan(base.width);
      else expect(draft.height).toBeGreaterThan(base.height);
      await compose("日本");
      await expect(line).toHaveValue("A日本字B", { timeout: 1500 });
      await compose("");
      await expect(line).toHaveValue("A字B", { timeout: 1500 });
      await compose("かな");
      await cdp.send("Input.insertText", { text: "仮名" });
      await expect(line).toHaveValue("A仮名字B", { timeout: 1500 });
      await expect(editor).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("gridcell", { name: "A1 A仮名字B", exact: true })).toBeVisible({
        timeout: 1500,
      });
      if (mode === "formatted") {
        const glyph = await page
          .getByRole("gridcell", { name: "A1 A仮名字B", exact: true })
          .getByText("B", { exact: true })
          .boundingBox();
        expect(glyph?.height).toBeGreaterThan(24);
      }
      await page.getByRole("button", { name: "Undo", exact: true }).click();
      await expect(cell).toHaveText("A字B");
    } finally {
      await cdp.detach();
    }
  });
}

for (const wrap of [false, true])
  test(`Calc completes the IME candidate only after confirmation wrap=${wrap}`, /** Checks column completion and selected suffix. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await enter(page, "日本語");
    await page.getByRole("gridcell", { name: "A2", exact: true }).click();
    if (wrap) await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell A2" });
    await expect(editor).toBeFocused();
    const line = page.getByRole("textbox", { name: "Input line", exact: true });
    const cdp = await page.context().newCDPSession(page);
    try {
      await cdp.send("Input.imeSetComposition", { text: "日", selectionStart: 1, selectionEnd: 1 });
      await expect(line).toHaveValue("日", { timeout: 1500 });
      await cdp.send("Input.insertText", { text: "日本" });
      await expect(line).toHaveValue("日本語", { timeout: 1500 });
      await page.keyboard.insertText("人");
      await expect(line).toHaveValue("日本人", { timeout: 1500 });
    } finally {
      await cdp.detach();
    }
  });

test("Format Cells keeps actions reachable and scroll local to each page", /** Checks the compact notebook. @param fixtures - Browser page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const dialog = await alignment(page);
  await page.setViewportSize({ width: 390, height: 480 });
  const strip = dialog.getByRole("tablist", { name: "Format Cells tabs" });
  const panel = dialog.locator('form > [role="tabpanel"]:visible');
  for (const tab of await strip.getByRole("tab").all()) {
    await tab.click();
    await expect(panel).toBeInViewport({ ratio: 1 });
    expect(
      await panel.evaluate(
        /** Measures excess width. @param el - Active page. @returns Horizontal overflow. */ (el) =>
          el.scrollWidth - el.clientWidth,
      ),
    ).toBe(0);
    await expect(dialog.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
      ratio: 1,
    });
  }
  await strip.getByRole("tab", { name: "Numbers" }).click();
  await panel.locator("input:visible").first().focus();
  await panel.evaluate(
    /** Scrolls the Numbers page. @param el - Active page. @returns Nothing. */ (el) =>
      (el.scrollTop = 100),
  );
  await expect(panel).toHaveJSProperty("scrollTop", 100);
  await page.keyboard.press("Control+PageDown");
  await expect(strip.getByRole("tab", { name: "Font", exact: true })).toBeFocused();
  await expect(panel).toHaveJSProperty("scrollTop", 0);
  await page.keyboard.press("Control+PageUp");
  await expect(panel).toHaveJSProperty("scrollTop", 100);
  await page.keyboard.press("ArrowLeft");
  await expect(strip.getByRole("tab", { name: "Cell Protection" })).toBeFocused();
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();
});

test("Calc number format gallery accepts a double-click in the compact notebook", /** Checks the shared gallery in Calc. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await enter(page, "42");
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
  await cell.click();
  const dialog = await alignment(page);
  await dialog.getByRole("tab", { name: "Numbers", exact: true }).click();
  await dialog.getByRole("listbox", { name: "Category" }).selectOption({ label: "Number" });
  const format = dialog.getByRole("listbox", { name: "Format", exact: true });
  await page.setViewportSize({ width: 320, height: 530 });
  await checkNumberFormatWidth(dialog);
  await format.scrollIntoViewIfNeeded();
  await expect(format).toBeInViewport({ ratio: 1, timeout: 2500 });
  await format.locator('option[value="0.00"]').dblclick({ timeout: 3000 });
  await expect(dialog).toBeHidden({ timeout: 2500 });
  await expect(cell).toHaveText("42.00");
});

test("Calc number format Reset keeps the original custom format after OK", /** Verifies that a pending removal is discarded in the workbook. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await enter(page, "42");
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
  await cell.click();
  const dialog = await alignment(page);
  const numbers = dialog.getByRole("tab", { name: "Numbers", exact: true });
  await numbers.click();
  const code = dialog.getByRole("textbox", { name: "Format Code" });
  const picture = '0.0" kg"';
  await code.fill(picture);
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  await ok.click();
  await expect(cell).toHaveText("42.0 kg");
  await alignment(page);
  await numbers.click();
  const remove = dialog.getByRole("button", { name: "Remove", exact: true });
  await remove.click();
  await expect(code).not.toHaveValue(picture);
  await dialog.getByRole("button", { name: "Reset" }).click();
  await expect(code).toHaveValue(picture);
  await expect(remove).toBeEnabled({ timeout: 2500 });
  await ok.click();
  await expect(dialog).toBeHidden();
  await expect(cell).toHaveText("42.0 kg");
  await alignment(page);
  await numbers.click();
  await expect(code).toHaveValue(picture);
  await expect(remove).toBeEnabled();
  await dialog.getByRole("button", { name: "Cancel" }).click();
});

for (const middle of ["", "春"])
  test(`Calc remembers the caret height across vertical columns middle=${middle}`, /** Verifies an empty or short column during forward travel, reversal and replacement. @param fixtures - Browser inputs. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await enter(page, "漢字仮名");
    const cell = page.getByRole("gridcell", { name: "A1 漢字仮名", exact: true });
    await cell.click();
    const dialog = await alignment(page);
    await dialog.getByRole("checkbox", { name: "Vertically stacked" }).check();
    await dialog.getByRole("checkbox", { name: "Asian layout mode" }).check();
    await dialog.getByRole("button", { name: "OK", exact: true }).click();
    await cell.click();
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    const line = page.getByRole("textbox", { name: "Input line", exact: true });
    await expect(editor).toHaveCSS("writing-mode", "vertical-rl");
    await page.keyboard.press("Control+Enter");
    if (middle) await page.keyboard.insertText(middle);
    await page.keyboard.press("Control+Enter");
    await page.keyboard.insertText("春夏秋冬");
    for (const key of [
      "Control+Home",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      middle ? "Meta" : "Alt",
      "ArrowLeft",
    ])
      await page.keyboard.press(key);
    await page.keyboard.insertText("東");
    await expect(line).toHaveValue(`漢字仮名\n${middle}\n春夏東秋冬`, { timeout: 1500 });
    for (const key of ["Shift+ArrowRight", "Shift+ArrowRight"]) await page.keyboard.press(key);
    await page.keyboard.insertText("西");
    await expect(line).toHaveValue("漢字仮西秋冬", { timeout: 1500 });
    await expect(editor).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(cell).toHaveText("漢字仮名");
  });

for (const vertical of [false, true])
  test(`Calc reveals the moving end of an overflowing draft vertical=${vertical}`, /** Measures the actual caret in a clipped edit view without scrolling the worksheet. @param fixtures - Browser inputs. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1000, height: 720 });
    await page.goto("/calc");
    const value = vertical
      ? "春夏秋冬".repeat(40)
      : "Start " + "word ".repeat(100) + "End\n" + "last ".repeat(100);
    await enter(page, vertical ? value.slice(0, 4) : value);
    const cell = page.getByRole("gridcell", { name: /^A1 / });
    await cell.click();
    if (vertical) {
      const dialog = await alignment(page);
      await dialog.getByRole("checkbox", { name: "Vertically stacked" }).check();
      await dialog.getByRole("checkbox", { name: "Asian layout mode" }).check();
      await dialog.getByRole("button", { name: "OK", exact: true }).click();
      await expect(dialog).toHaveCount(0);
      await cell.click();
    }
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    const grid = page.getByRole("grid");
    await expect(editor).toBeFocused();
    await expect(editor).toHaveAttribute("contenteditable", "plaintext-only");
    if (vertical) await page.keyboard.insertText(value.slice(4));
    const origin = await grid.evaluate((el) => [el.scrollLeft, el.scrollTop]);
    expect(
      await editor.evaluate(
        (el, v) => (v ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth),
        vertical,
      ),
    ).toBeGreaterThan(100);
    for (const key of ["Control+Home", "Shift+End", "Control+Shift+Home", "End", "Home"]) {
      await page.keyboard.press(key);
      await expect
        .poll(
          () =>
            editor.evaluate((el) => {
              const sel = getSelection();
              if (!sel?.focusNode || !el.contains(sel.focusNode)) return false;
              const range = document.createRange();
              range.setStart(sel.focusNode, sel.focusOffset);
              range.collapse(true);
              const caret = range.getBoundingClientRect();
              const bounds = el.getBoundingClientRect();
              const x = bounds.left + el.clientLeft,
                y = bounds.top + el.clientTop;
              return (
                caret.left >= x - 1 &&
                caret.right <= x + el.clientWidth + 1 &&
                caret.top >= y - 1 &&
                caret.bottom <= y + el.clientHeight + 1
              );
            }),
          { message: key, timeout: 1500 },
        )
        .toBe(true);
    }
    expect(await grid.evaluate((el) => [el.scrollLeft, el.scrollTop])).toEqual(origin);
    await page.keyboard.insertText("X");
    await expect(page.getByRole("textbox", { name: "Input line", exact: true })).toHaveValue(
      "X" + value,
    );
    await page.keyboard.press("Control+Shift+F2");
    const line = page.getByRole("textbox", { name: "Input line", exact: true });
    await expect(line).toBeFocused();
    const mirror = page.locator("[data-calc-edit-mirror]");
    await line.press("Control+Home");
    await line.press("Control+Shift+End");
    await expect
      .poll(() => mirror.evaluate((el, v) => (v ? el.scrollTop : el.scrollLeft), vertical))
      .toBeGreaterThan(0);
    await line.press("Control+Home");
    await expect
      .poll(() => mirror.evaluate((el, v) => (v ? el.scrollTop : el.scrollLeft), vertical))
      .toBe(0);
    expect(await grid.evaluate((el) => [el.scrollLeft, el.scrollTop])).toEqual(origin);
  });

test("Calc reveals the final empty line in an overflowing draft", /** Checks the terminal paragraph after a newline and after switching editor surfaces. @param fixtures - Browser inputs. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line", exact: true });
  await line.fill("row\n".repeat(80) + "end");
  await line.press("Enter");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("F2");
  await page.keyboard.press("Control+End");
  await page.keyboard.press("Control+Enter");
  for (const surface of [
    page.getByRole("textbox", { name: "Edit cell A1" }),
    page.locator("[data-calc-edit-mirror]"),
  ]) {
    await expect(surface).toBeVisible();
    await page.keyboard.press("Control+Home");
    await expect(surface).toHaveJSProperty("scrollTop", 0);
    await page.keyboard.press("Control+End");
    await expect
      .poll(
        () =>
          surface.evaluate((el) => {
            const rect = el.querySelector("br[data-edit-placeholder]")?.getBoundingClientRect();
            const top = el.getBoundingClientRect().top + el.clientTop;
            return (
              rect &&
              el.scrollTop > 0 &&
              rect.top >= top - 1 &&
              rect.bottom <= top + el.clientHeight + 1
            );
          }),
        { timeout: 1800 },
      )
      .toBe(true);
    if (!(await line.evaluate((el) => el === document.activeElement)))
      await page.keyboard.press("Control+Shift+F2");
  }
  await page.keyboard.type("X");
  await expect(line).toHaveValue("row\n".repeat(80) + "end\nX");
});

for (const rtl of [false, true])
  test(`Calc reveals the active selection in a single-line draft rtl=${rtl}`, /** Verifies both text edges during keyboard selection without moving the grid. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const word = (rtl ? "שלום" : "word").repeat(85);
    const text = word + " " + word;
    await enter(page, text);
    await page.getByRole("gridcell", { name: /^A1 / }).click();
    const grid = page.getByRole("grid");
    const origin = await grid.evaluate((el) => [el.scrollLeft, el.scrollTop]);
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    await expect(editor).toBeFocused();
    await expect(editor).toHaveCSS("direction", rtl ? "rtl" : "ltr");
    expect(await editor.evaluate((el) => el instanceof HTMLInputElement)).toBe(true);
    expect(await editor.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeGreaterThan(500);
    for (const [key, end] of [
      ["F2", true],
      ["Home", false],
      ["Shift+End", true],
      ["Home", false],
      ["End", true],
      ["Shift+Home", false],
    ] as const) {
      if (key !== "F2") await page.keyboard.press(key);
      await expect
        .poll(
          () =>
            editor.evaluate((el, atEnd) => {
              const input = el as HTMLInputElement;
              const focus =
                input.selectionDirection === "backward" ? input.selectionStart : input.selectionEnd;
              return {
                offset: focus,
                gap: Math.round(
                  (atEnd ? el.scrollWidth - el.clientWidth : 0) - Math.abs(el.scrollLeft),
                ),
              };
            }, end),
          { message: key, timeout: 1600 },
        )
        .toEqual({ offset: end ? text.length : 0, gap: 0 });
    }
    await page.keyboard.press("Home");
    await page.keyboard.press(rtl ? "Control+Shift+ArrowLeft" : "Control+Shift+ArrowRight");
    // Word commands can switch a plain input to the EditEngine surface.
    await expect
      .poll(
        () =>
          editor.evaluate((el) =>
            el instanceof HTMLInputElement
              ? el.value.slice(el.selectionStart ?? 0, el.selectionEnd ?? 0)
              : getSelection()?.toString(),
          ),
        { timeout: 1800 },
      )
      .toBe(word + " ");
    const gap = await editor.evaluate((el) => [
      Math.abs(el.scrollLeft),
      el.scrollWidth - el.clientWidth - Math.abs(el.scrollLeft),
    ]);
    expect(Math.min(...gap)).toBeGreaterThan(100);
    await page.keyboard.press("End");
    await page.keyboard.press("Shift+Home");
    expect(await grid.evaluate((el) => [el.scrollLeft, el.scrollTop])).toEqual(origin);
    await page.keyboard.insertText("X");
    await expect(page.getByRole("textbox", { name: "Input line", exact: true })).toHaveValue("X");
  });

test("Calc border preset images follow single cells and ranges", /** Checks native icon variants, keyboard travel and diagonal selection. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box" });
  const images = new Set<string>();
  for (const address of ["A1", "A1:A2", "A1:B1", "A1:B2"]) {
    await name.fill(address);
    await name.press("Enter");
    const dialog = await alignment(page);
    await dialog.getByRole("tab", { name: "Borders", exact: true }).click();
    const preview = dialog.getByRole("group", { name: "User-defined borders" });
    const diagonal = preview.getByRole("button", { name: "Top-left to bottom-right border" });
    const columns = address.includes("B") ? 2 : 1;
    const rows = address.includes("2") ? 2 : 1;
    await expect(diagonal.locator("span")).toHaveCount(rows * columns);
    const segment = await diagonal.locator("span").first().boundingBox();
    expect(Math.abs((segment?.width ?? 0) - 92 / columns)).toBeLessThan(2);
    expect(Math.abs((segment?.height ?? 0) - 92 / rows)).toBeLessThan(2);
    const presets = dialog.getByRole("group", { name: "Border presets" }).getByRole("button");
    await expect(presets).toHaveCount(5);
    await expectCommandImages(presets, 15);
    for (const image of await presets.locator("svg image").all())
      images.add((await image.getAttribute("href")) ?? "");
    await presets.first().click();
    await presets.first().press("Control+ArrowRight");
    await expect(presets.nth(1)).toBeFocused({ timeout: 1500 });
    await expect(presets.first()).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("End");
    await expect(presets.last()).toBeFocused();
    await expect(presets.last()).toHaveAttribute("aria-pressed", "true");
    await expect(presets.last()).toBeInViewport({ ratio: 1 });
    if (address === "A1") {
      await expect(presets.last()).toHaveAccessibleName("Diagonal Borders");
      await expect(
        dialog.getByRole("button", { name: "Top-left to bottom-right border" }),
      ).toHaveAttribute("data-writer-border-state", "0");
    }
    await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  }
  expect(images.size).toBe(20);
});

test("Calc shadow position persists across focus and distinguishes mixed cells", /** Checks the border shadow icon view. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/calc");
  for (const [step, address] of ["A1", "A1", "A1:A2"].entries()) {
    const name = page.getByRole("textbox", { name: "Name Box" });
    await name.fill(address);
    await name.press("Enter");
    const dialog = await alignment(page);
    await dialog.getByRole("tab", { name: "Borders", exact: true }).click();
    const group = dialog.getByRole("group", { name: "Position", exact: true });
    const buttons = group.getByRole("button");
    await expect(buttons).toHaveCount(5, { timeout: 1500 });
    await expectCommandImages(buttons);
    const right = group.getByRole("button", { name: "Cast Shadow to Bottom Right" });
    const color = dialog.getByLabel("Shadow color");
    const distance = dialog.getByRole("spinbutton", { name: "Shadow distance" });
    const left = dialog.getByRole("spinbutton", { name: /^Left padding/ });
    const bottom = dialog.getByRole("spinbutton", { name: /^Bottom padding/ });
    if (address === "A1:A2") {
      await expect(left).toHaveValue("");
      await expect(group.getByRole("button", { pressed: true })).toHaveCount(0);
      await expect(color).toBeDisabled();
      await expect(distance).toBeDisabled();
    } else if (step === 0) {
      await expect(buttons.first()).toHaveAttribute("aria-pressed", "true");
      await expect(color).toBeDisabled();
      await right.click();
      await page.keyboard.press("Tab");
      await expect(right).toHaveAttribute("aria-pressed", "true");
      await expect(color).toBeEnabled();
      await expect(distance).toBeEnabled();
      await expect(distance).toHaveValue(/ pt$/, { timeout: 1500 });
      await expect(left).toHaveAccessibleName("Left padding (pt)");
      await left.fill("1 pt");
      await left.press("ArrowUp");
      await expect(bottom).toHaveValue("2.0 pt");
      await distance.fill("0");
      await distance.press("Tab");
      await expect(distance).toHaveValue("1.4 pt");
      await distance.fill("4 pt");
      await distance.press("ArrowUp");
      await expect(distance).toHaveValue("5.0 pt");
      await expect(buttons.last()).toBeInViewport({ ratio: 1 });
      await dialog.getByRole("button", { name: "OK", exact: true }).click();
      continue;
    } else {
      await expect(right).toHaveAttribute("aria-pressed", "true");
      await expect(distance).toHaveValue("5.0 pt");
      await expect(left).toHaveValue("2.0 pt");
      await expect(bottom).toHaveValue("2.0 pt");
    }
    await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  }
});

test("Calc border preview separates inner lines and cell diagonals", /** Exercises real pointer hits and native arrow travel. @param fixtures - Browser fixtures. @param fixtures.page - Calc worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box" });
  await name.fill("A1:B2");
  await name.press("Enter");
  const dialog = await alignment(page);
  await dialog.getByRole("tab", { name: "Borders", exact: true }).click();
  const frame = dialog.getByRole("group", { name: "User-defined borders" });
  const selected = frame.getByRole("button", { pressed: true });
  await frame.click();
  await expect(selected).toHaveCount(2, { timeout: 1500 });
  await expect(selected.first()).toHaveAccessibleName("Horizontal border");
  await expect(selected.last()).toHaveAccessibleName("Vertical border");
  for (const x of [40, 86])
    for (const y of [40, 86]) {
      await frame.click({ position: { x, y } });
      await expect(selected).toHaveCount(2);
      await expect(selected.first()).toHaveAccessibleName("Top-left to bottom-right border");
      await expect(selected.last()).toHaveAccessibleName("Bottom-left to top-right border");
      await frame.click({ position: { x: x - 10, y: y + 9 } });
      await expect(selected).toHaveAccessibleName("Bottom-left to top-right border");
      await frame.press("ArrowLeft");
      await expect(selected).toHaveAccessibleName("Vertical border");
      await frame.press("ArrowLeft");
      await expect(selected).toHaveAccessibleName("Top-left to bottom-right border");
    }
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
});

test("Calc custom border thickness uses point increments and persists applied widths", /** Checks physical spin controls and round-trip through Format Cells. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/calc");
  const dialog = await alignment(page);
  const borders = dialog.getByRole("tab", { name: "Borders", exact: true });
  await borders.click();
  await dialog.getByRole("button", { name: "All Four Borders", exact: true }).click();
  const choices = dialog.getByRole("combobox", { name: "Border thickness" });
  await choices.selectOption("-1");
  const field = dialog.getByRole("spinbutton", { name: "Border thickness (pt)" });
  await field.press("ArrowUp");
  await expect(field).toHaveValue("1.00 pt", { timeout: 1500 });
  await field.press("PageUp");
  await expect(field).toHaveValue("2.00 pt");
  await dialog.getByRole("button", { name: "Decrease Border thickness (pt)" }).click();
  await expect(field).toHaveValue("1.75 pt");
  await field.fill("0.01");
  await field.press("Tab");
  await expect(field).toHaveValue("0.05 pt");
  const styles = dialog.getByRole("combobox", { name: "Border line style" });
  await expect(styles).toHaveCSS("background-image", /svg/, { timeout: 1500 });
  await styles.click();
  await expect(styles.getByRole("option")).toHaveCount(7);
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(styles).toHaveValue("15");
  await expect(styles).toBeFocused();
  await expect(field).toHaveAttribute("aria-valuemin", "1.1");
  await field.fill("1.25 pt");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await alignment(page);
  await borders.click();
  await expect(field).toHaveValue("1.25 pt");
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  // Double Thin is valid in Format Cells but absent from the compact toolbar list.
  const tool = page.getByRole("button", { name: "Border Style", exact: true });
  await tool.press("ArrowDown");
  const menu = page.getByRole("group", { name: "Border Style", exact: true });
  await expect(menu.getByRole("button", { name: "None", exact: true })).toBeFocused({
    timeout: 1500,
  });
  await expect(menu.getByRole("button", { pressed: true })).toHaveCount(0);
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("button", { name: "Solid", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(tool).toBeFocused();
  await tool.click();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(menu).toHaveCount(0);
  await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveCSS(
    "border-top-style",
    "dotted",
  );
});
