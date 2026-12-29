/** @fileoverview Calc input window line count, drag thresholds and toolbar focus. */
import { expect, test } from "@playwright/test";

test("Formula bar resizes one line per threshold crossing without losing the draft", /** Exercises live capture and direction reversal. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const grip = page.getByRole("separator", { name: "Resize formula bar" });
  await line.fill("first\nsecond\nthird");
  const rect = await grip.boundingBox();
  if (!rect) throw Error("Missing input window resize strip");
  const x = rect.x + rect.width / 2,
    edge = rect.y + rect.height;
  await page.mouse.move(x, edge - 2);
  await page.mouse.down();
  await page.mouse.move(x, edge + 15);
  await expect(line).toHaveAttribute("rows", "1", { timeout: 1500 });
  await page.mouse.move(x, edge + 16);
  await expect(line).toHaveAttribute("rows", "2");
  await expect(line).toHaveCSS("overflow-y", "hidden");
  await page.mouse.move(x, edge + 110);
  await expect(line).toHaveAttribute("rows", "3");
  await expect(line).toHaveCSS("overflow-y", "scroll");
  await page.mouse.move(x, edge + 95);
  await expect(line).toHaveAttribute("rows", "3");
  await page.mouse.move(x, edge + 94);
  await expect(line).toHaveAttribute("rows", "2");
  await page.mouse.up();
  await expect(line).toBeFocused();
  await expect(line).toHaveValue("first\nsecond\nthird");
  await page.getByRole("button", { name: "Collapse formula bar" }).click();
  await expect(line).toHaveAttribute("rows", "1");
  await page.getByRole("button", { name: "Expand formula bar" }).click();
  await expect(line).toHaveAttribute("rows", "2");
});

test("Keyboard expansion returns the backward selection to the active input line", /** Uses actual input selection and keyboard activation. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const expand = page.getByRole("button", { name: "Expand formula bar" });
  await line.fill("alpha beta");
  await line.press("End");
  for (let index = 0; index < 4; index++) await page.keyboard.press("Shift+ArrowLeft");
  await expand.press("Space");
  await expect(line).toHaveAttribute("rows", "6");
  await expect(line).toBeFocused({ timeout: 1500 });
  await expect(line).toHaveCSS("overflow-x", "hidden");
  expect(
    await line.evaluate(
      /** Reads DOM endpoints. @param element - Input. @returns Direction and offsets. */ (
        element: HTMLTextAreaElement,
      ) => [element.selectionStart, element.selectionEnd, element.selectionDirection],
    ),
  ).toEqual([6, 10, "backward"]);
  await page.keyboard.type("new");
  await expect(line).toHaveValue("alpha new");
});

test("The top editor wraps long input at the bar width even in the one-line view", /** Checks the edit engine paper width through real DOM scrolling. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 780, height: 620 });
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const draft = "=" + "A1+".repeat(42) + "B2";
  await line.fill(draft);
  await line.press("Control+End");
  const size = await line.evaluate(
    /** Reads the scroll dimensions. @param element - Input. @returns Pixel overflow. */ (
      element,
    ) => ({
      x: element.scrollWidth - element.clientWidth,
      y: element.scrollHeight - element.clientHeight,
    }),
  );
  expect(size.x).toBeLessThanOrEqual(1);
  expect(size.y).toBeGreaterThan(20);
  await page.getByRole("button", { name: "Expand formula bar" }).click();
  await expect(line).toBeFocused();
  await expect(line).toHaveValue(draft);
  await page.keyboard.type("+1");
  await expect(line).toHaveValue(draft + "+1");
});

test("Dragging past the worksheet limit leaves the grid available", /** Confirms the grid cap and release outside the bar. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 860, height: 500 });
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const grip = page.getByRole("separator", { name: "Resize formula bar" });
  const rect = await grip.boundingBox();
  const cells = await grid.boundingBox();
  if (!rect || !cells) throw Error("Missing sheet bounds");
  const x = rect.x + 40,
    edge = rect.y + rect.height;
  await page.mouse.move(x, edge - 2);
  await page.mouse.down();
  await page.mouse.move(x, cells.y + cells.height);
  await expect(grip).toHaveAttribute("aria-valuenow", "1");
  await page.mouse.up();
  await page.mouse.move(x, edge + 40);
  await expect(grip).toHaveAttribute("aria-valuenow", "1");
  await grid.focus();
  await page.getByRole("button", { name: "Expand formula bar" }).click();
  await expect(grid).toBeFocused();
  await expect(grip).toHaveAttribute("aria-valuenow", "6");
});

for (const vertical of [false, true]) {
  test(`Calc mirrors input line selection in a long ${vertical ? "multiline" : "single line"} draft`, /** Checks selection paint and local scroll without moving the grid. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const line = page.getByRole("textbox", { name: "Input line" });
    const grid = page.getByRole("grid");
    const surface = page.locator("[data-calc-edit-mirror]");
    const value = "Start 😀" + (vertical ? "\nRow" : " abc").repeat(120) + "End";
    await line.fill(value);
    await expect(surface).toBeVisible();
    const origin = await grid.evaluate((el) => [el.scrollLeft, el.scrollTop]);
    /** Reads the selected text and checks that the active end is in the edit view. @returns Selection details. */
    function selected() {
      return surface.evaluate((el) => {
        const ranges = Array.from(CSS.highlights.get("calc-input-selection") ?? []);
        const range = ranges[0];
        if (!(range instanceof Range) || !el.contains(range.commonAncestorContainer)) return null;
        const rect = range.getBoundingClientRect();
        const bounds = el.getBoundingClientRect();
        return {
          text: range.toString(),
          visible:
            rect.left >= bounds.left - 1 &&
            rect.right <= bounds.right + 1 &&
            rect.top >= bounds.top - 1 &&
            rect.bottom <= bounds.bottom + 1,
        };
      });
    }
    for (let i = 0; i < 3; i++) await line.press("Shift+ArrowLeft");
    await expect.poll(selected, { timeout: 2000 }).toEqual({ text: "End", visible: true });
    await line.press("ControlOrMeta+a");
    await line.press("ArrowLeft");
    // SID_SELECTALL ends at the document end. Left steps back from that endpoint.
    await line.press("Shift+ArrowRight");
    await expect.poll(selected, { timeout: 2000 }).toEqual({ text: "d", visible: true });
    await line.press("Control+Home");
    for (let i = 0; i < 7; i++) await line.press("Shift+ArrowRight");
    await expect.poll(selected, { timeout: 2000 }).toEqual({ text: "Start 😀", visible: true });
    await expect(line).toBeFocused();
    expect(await grid.evaluate((el) => [el.scrollLeft, el.scrollTop])).toEqual(origin);
    await line.press("ArrowRight");
    await expect.poll(selected).toBeNull();
    await line.press("Shift+ArrowLeft");
    await expect.poll(selected).toEqual({ text: vertical ? "\n" : " ", visible: true });
    await line.press("ArrowLeft");
    await line.press("Shift+ArrowRight");
    await expect.poll(selected).toEqual({ text: "😀", visible: true });
    await line.press("Escape");
    await expect(surface).toHaveCount(0);
    expect(await grid.evaluate(() => CSS.highlights.has("calc-input-selection"))).toBe(false);
  });
}

test("Calc mirrors input line selection across colored formula references", /** Verifies a range across several paint runs without stealing input focus. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  await line.fill("=SUM(B2:C3)+D4");
  await line.press("Enter");
  await page.keyboard.press("ArrowUp");
  await line.click();
  await line.press("ControlOrMeta+a");
  const surface = page.locator("[data-calc-edit-mirror]");
  await expect
    .poll(() =>
      surface.evaluate((el) => {
        const range = Array.from(CSS.highlights.get("calc-input-selection") ?? [])[0];
        return range instanceof Range &&
          range.startContainer !== range.endContainer &&
          el.contains(range.commonAncestorContainer)
          ? range.toString()
          : null;
      }),
    )
    .toBe("=SUM(B2:C3)+D4");
  expect(
    await surface.evaluate(
      (el) => getComputedStyle(el, "::highlight(calc-input-selection)").backgroundColor,
    ),
  ).not.toBe("rgba(0, 0, 0, 0)");
  await expect(line).toBeFocused();
  await page.keyboard.type("123");
  await expect(surface).toHaveText("123");
  await expect
    .poll(() => surface.evaluate(() => CSS.highlights.has("calc-input-selection")))
    .toBe(false);
});

for (const multi of [true, false]) {
  test(`Calc input line focus follows the end of a ${multi ? "multiline" : "wrapped"} cell draft`, /** Checks switching from cell editing, returning to the grid and reopening. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 800, height: 630 });
    await page.goto("/calc");
    const line = page.getByRole("textbox", { name: "Input line" });
    const grid = page.getByRole("grid");
    const text = (multi ? "one\n" : "long text ").repeat(30) + "Last";
    await line.fill(text);
    await line.press("Enter");
    await page.keyboard.press("ArrowUp");
    await expect(line).toHaveValue(text);
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    await expect(editor).toBeFocused();
    await page.keyboard.press("Shift+ArrowLeft");
    await page.keyboard.press("Control+Shift+F2");
    await expect(line).toBeFocused({ timeout: 2000 });
    await expect(line).toHaveJSProperty("selectionStart", text.length);
    await expect(line).toHaveJSProperty("selectionEnd", text.length);
    const remaining = () => line.evaluate((el) => el.scrollHeight - el.clientHeight - el.scrollTop);
    await expect.poll(remaining, { timeout: 1800 }).toBeLessThanOrEqual(6);
    await page.keyboard.type("!");
    await expect(line).toHaveValue(text + "!");
    await line.press("Escape");
    await expect(grid).toBeFocused();
    await expect(line).toHaveValue(text);
    await expect(line).toHaveJSProperty("scrollTop", 0, { timeout: 1800 });
    await expect(line).toHaveJSProperty("scrollLeft", 0, { timeout: 1800 });
  });
}

for (const expanded of [false, true])
  test(`Calc input line boundaries with wrapping expanded=${expanded}`, /** Compares visual End against the following line start and checks explicit paragraph spaces. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 780, height: 620 });
    await page.goto("/calc");
    const line = page.getByRole("textbox", { name: "Input line" });
    const draft = "alpha ".repeat(40) + "omega\nlast  \n";
    await line.fill(draft);
    if (expanded) await page.getByRole("button", { name: "Expand formula bar" }).click();
    await line.press("Control+Home");
    await line.press("ArrowDown");
    const second = await line.evaluate((el: HTMLTextAreaElement) => el.selectionStart);
    expect(second).toBeGreaterThan(6);
    expect(second % 6).toBe(0);
    await line.press("Control+Home");
    await line.press("Shift+End");
    await expect(line).toHaveJSProperty("selectionEnd", second - 1, { timeout: 1500 });
    await line.press("ArrowRight");
    await line.press("ArrowRight");
    await line.press("Shift+Home");
    await expect(line).toHaveJSProperty("selectionStart", second, { timeout: 1500 });
    await expect(line).toHaveJSProperty("selectionDirection", "backward");
    await line.press("Control+End");
    await line.press("ArrowLeft");
    await line.press("Home");
    await line.press("Shift+End");
    await expect(line).toHaveJSProperty("selectionStart", draft.indexOf("last"));
    await expect(line).toHaveJSProperty("selectionEnd", draft.length - 1);
  });

test("Calc input line boundaries keep an unspaced emoji run intact", /** Exercises a shared wrap offset and the empty final paragraph. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 780, height: 620 });
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const draft = "😀".repeat(120) + "\n";
  await line.fill(draft);
  await line.press("Control+Home");
  await line.press("ArrowDown");
  const second = await line.evaluate((el: HTMLTextAreaElement) => el.selectionStart);
  expect(second).toBeGreaterThan(2);
  expect(second % 2).toBe(0);
  await line.press("Control+Home");
  await line.press("End");
  await expect(line).toHaveJSProperty("selectionStart", second, { timeout: 1500 });
  await line.press("Home");
  await expect(line).toHaveJSProperty("selectionStart", second, { timeout: 1500 });
  await line.press("Control+End");
  await line.press("Shift+Home");
  await expect(line).toHaveJSProperty("selectionStart", draft.length);
  await line.press("Shift+End");
  await expect(line).toHaveJSProperty("selectionEnd", draft.length);
});

for (const rows of [1, 6, 12])
  test(`Calc EditEngine page movement in the input line rows=${rows}`, /** Checks page height, horizontal hit testing, backward selection and document shortcuts. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const line = page.getByRole("textbox", { name: "Input line" });
    const draft = Array(20).fill("12345").join("\n");
    await line.fill(draft);
    if (rows > 1) await page.getByRole("button", { name: "Expand formula bar" }).click();
    const grip = page.getByRole("separator", { name: "Resize formula bar" });
    for (let i = 6; i < rows; i++) await grip.press("ArrowDown");
    const step = Math.ceil(0.9 * rows);
    await expect(line).toHaveJSProperty("rows", rows);
    for (const key of ["Control+Home", "ArrowRight", "ArrowRight", "PageDown"])
      await line.press(key);
    await expect(line).toHaveJSProperty("selectionStart", 2 + 6 * step, { timeout: 1500 });
    await line.press("Shift+PageUp");
    await expect(line).toHaveJSProperty("selectionStart", 2, { timeout: 1500 });
    await expect(line).toHaveJSProperty("selectionEnd", 2 + 6 * step);
    await expect(line).toHaveJSProperty("selectionDirection", "backward");
    await line.press("Control+PageDown");
    await expect(line).toHaveJSProperty("selectionStart", draft.length, { timeout: 1500 });
    await line.press("Control+Shift+PageUp");
    await expect(line).toHaveJSProperty("selectionStart", 0, { timeout: 1500 });
    await expect(line).toHaveJSProperty("selectionEnd", draft.length);
    await expect(line).toBeFocused();
    await line.press("Escape");
  });

test("Calc EditEngine page movement clamps to the outer lines in a cell", /** Verifies the column stays inside the first and last lines even with selection. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const draft = "12345\n12345\n12345";
  await line.fill(draft);
  await line.press("Enter");
  for (const key of [
    "ArrowUp",
    "F2",
    "Control+Home",
    "ArrowRight",
    "ArrowRight",
    "PageDown",
    "PageDown",
    "Shift+PageUp",
  ])
    await page.keyboard.press(key);
  await page.keyboard.type("X");
  await expect(line).toHaveValue("12X345", { timeout: 1500 });
  await page.keyboard.press("Escape");
  await expect(line).toHaveValue(draft);
});
