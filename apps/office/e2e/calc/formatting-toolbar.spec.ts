/** @fileoverview Native cell formatting composition rendered by actual shared Writer controls at desktop/mobile sizes. */
import { expectCommandImages } from "../shared/command-images";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
const labels = [
  "Font Name",
  "Font Size",
  "Bold",
  "Italic",
  "Underline",
  "Font Color",
  "Background Color",
  "Align Left",
  "Align Center",
  "Align Right",
  "Align Top",
  "Center Vertically",
  "Align Bottom",
  "Wrap Text",
  "Merge and Center Cells",
  "Merge Cells",
  "Unmerge Cells",
  "Currency",
  "Percent",
  "Number",
  "Date",
  "Add Decimal Place",
  "Delete Decimal Place",
  "Increase",
  "Decrease",
  "Borders (Shift to overwrite)",
  "Border Style",
  "Border Color",
  "Conditional",
];
for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 600 },
]) {
  test(`native cell formatting toolbar at ${viewport.width}x${viewport.height}`, /** Checks actual production state and shared Writer geometry/accessibility. @param root0 - Isolated fixture. @param root0.page - Browser. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Records actual application failures. @param error - Browser error. @returns Nothing. */ (
        error,
      ) => {
        errors.push(error.message);
      },
    );
    await page.goto("/calc");
    const bar = page.getByRole("toolbar", { name: "Calc formatting toolbar" });
    await expect(bar.getByRole("combobox")).toHaveCount(2);
    const strip = bar.locator("[data-toolbar-strip]");
    const buttons = strip.locator("button:not([data-office-combobox-toggle])");
    await expectCommandImages(buttons);
    await expect(buttons).toHaveCount(27);
    expect(
      await strip
        .locator('button:not([data-office-combobox-toggle]),input[role="combobox"],select')
        .evaluateAll(
          /** Reads actual resource order. @param nodes - Rendered controls. @returns Labels. */ (
            nodes,
          ) =>
            nodes
              .filter(
                /** Keeps actual toolbar placements outside palette dropdowns. @param node - Rendered node. @returns Whether a toolbar placement. */ (
                  node,
                ) => !node.closest("[data-office-palette]"),
              )
              .map(
                /** Reads native command label. @param node - Control. @returns Label. */ (node) =>
                  node.getAttribute("aria-label"),
              ),
        ),
    ).toEqual(labels);
    await expect(bar.getByRole("combobox", { name: "Font Name", exact: true })).toBeEnabled();
    await expect(bar.getByRole("combobox", { name: "Font Name", exact: true })).not.toHaveValue("");
    await expect(bar.getByRole("combobox", { name: "Font Size", exact: true })).toBeEnabled();
    await expect(bar.getByRole("combobox", { name: "Font Size", exact: true })).toHaveValue(
      "10 pt",
    );
    const unavailable = new Set([
      "Merge and Center Cells",
      "Merge Cells",
      "Unmerge Cells",
      "Border Style",
    ]);
    for (const button of await buttons.all()) {
      if (unavailable.has((await button.getAttribute("aria-label")) ?? ""))
        await expect(button).toBeDisabled();
      else await expect(button).toBeEnabled();
      const dropdown = (await button.getAttribute("aria-label")) === "Conditional";
      await expect(button.locator("svg")).toHaveCount(dropdown ? 2 : 1);
      if (dropdown) await expect(button.locator('svg[viewBox="0 0 7 4"]')).toBeVisible();
      await expect(button).toHaveText("");
      expect((await button.boundingBox())?.width).toBe(dropdown ? 39 : 28);
    }
    expect(
      await page.evaluate(
        /** Reads actual viewport overflow. @returns Document width. */ () =>
          document.documentElement.scrollWidth,
      ),
    ).toBeLessThanOrEqual(viewport.width);
    expect((await page.getByRole("grid").boundingBox())?.height).toBeGreaterThan(40);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.screenshot({
      path: test.info().outputPath(`calc-formatting-${viewport.width}.png`),
    });
    await page.getByRole("textbox", { name: "Input line", exact: true }).fill("9");
    await page.getByRole("button", { name: "Accept input", exact: true }).click();
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("9");
    await bar.getByRole("button", { name: "Conditional", exact: true }).click();
    await page.getByRole("menuitem", { name: /Formatting: Condition$/ }).click();
    await page.getByRole("menuitem", { name: /Greater Than/ }).click();
    const rules = page.getByRole("dialog", { name: "Highlight cells…" });
    await rules.getByRole("textbox", { name: "Value 1" }).fill("5");
    await rules.getByRole("combobox", { name: "Apply Style" }).selectOption("Good");
    await rules.getByRole("button", { name: "OK", exact: true }).click();
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveCSS(
      "background-color",
      "rgb(204, 255, 204)",
    );
    await bar.getByRole("button", { name: "Bold", exact: true }).click();
    const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
    await expect(cell).toHaveCSS("font-weight", "700");
    await expect(bar.getByRole("button", { name: "Bold", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.getByRole("grid").focus();
    await page.keyboard.press("Control+i");
    await expect(cell).toHaveCSS("font-style", "italic");
    await page.getByRole("menuitem", { name: "Format", exact: true }).click();
    await page.getByRole("menuitem", { name: "Text", exact: true }).click();
    await page.getByRole("menuitemcheckbox", { name: "Double Underline", exact: true }).click();
    await expect(cell).toHaveCSS("text-decoration-style", "double");
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(cell).toHaveCSS("text-decoration-line", "none");
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(cell).toHaveCSS("text-decoration-style", "double");
    await expect(bar.getByRole("button", { name: "Underline", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.screenshot({
      animations: "disabled",
      path: test.info().outputPath(`calc-character-formatting-${viewport.width}.png`),
    });
    expect(errors).toEqual([]);
  });
}

test("Calc Number Format panel uses an image button without overflowing the title", /** Verifies the actual keyboard path and the cell formatting command. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const sidebar = page.getByRole("complementary", { name: "Calc properties sidebar" });
  await sidebar.getByRole("button", { name: "Properties", exact: true }).click();
  const title = sidebar.getByRole("button", { name: "Number Format", exact: true });
  const options = sidebar
    .getByRole("toolbar", { name: "Number Format options" })
    .getByRole("button", { name: "More Options" });
  await expectCommandImages(options, 11);
  expect(
    await options.evaluate(
      /** Measures the title control. @param button - Options button. @returns Whether the image fits. */ (
        button,
      ) => button.scrollWidth <= button.clientWidth && button.scrollHeight <= button.clientHeight,
    ),
  ).toBe(true);
  await title.focus();
  await page.keyboard.press("Tab");
  await expect(options).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Format Cells" })).toBeVisible();
});

test("Calc toolbar press keeps arrow travel and typing on the grid", /** Checks the primary command, split action and undo focus. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1800, height: 850 });
  await page.goto("/calc");
  const grid = page.getByRole("grid"),
    name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
  await expect(grid).toBeFocused();
  for (const [command, address] of [
    ["Bold", "C2"],
    ["Currency", "D2"],
    ["Undo", "D2"],
  ] as const) {
    await page.getByRole("button", { name: command, exact: true }).click();
    await expect(grid).toBeFocused({ timeout: 1600 });
    await page.keyboard.press("ArrowRight");
    await expect(name).toHaveValue(address, { timeout: 1600 });
  }
  await page.keyboard.type("37");
  await page.keyboard.press("Enter");
  await expect(grid.getByRole("gridcell", { name: /^D2(?:\s|$)/ })).toHaveText("37", {
    timeout: 1800,
  });
});

for (const editor of ["Edit cell A1", "Input line"]) {
  test(`Calc toolbar press retains the ${editor} text selection`, /** Checks live edit ownership as the selection becomes rich text. @param fixtures - Browser fixtures. @param fixtures.page - Calc workspace. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const input = page.getByRole("textbox", { name: editor, exact: true });
    if (editor === "Input line") await input.click();
    else await page.getByRole("grid").press("F2");
    await expect(input).toBeFocused({ timeout: 2000 });
    await page.keyboard.type("abc");
    await page.keyboard.press("Shift+ArrowLeft");
    for (const command of ["Bold", "Italic"]) {
      const button = page.getByRole("button", { name: command, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true", { timeout: 2000 });
      await expect(input).toBeFocused({ timeout: 1600 });
    }
    await page.keyboard.type("Z");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("abZ", {
      timeout: 1800,
    });
  });
}

for (const layout of ["single", "multiple", "wrapped"])
  test(`Calc fits mixed font height after editing and history (${layout})`, /** Checks actual glyph and row geometry after formatting one character. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
    await cell.click();
    const base = await cell.boundingBox();
    if (!base) throw Error("Missing A1");
    if (layout === "wrapped")
      await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
    await page.keyboard.press("F2");
    if (layout === "multiple") {
      await page.keyboard.type("top");
      await page.keyboard.press("Control+Enter");
    }
    await page.keyboard.type(layout === "wrapped" ? "abc def ghi Z" : "abZ");
    await page.keyboard.press("Shift+ArrowLeft");
    const size = page.getByRole("combobox", { name: "Font Size", exact: true });
    await size.fill("32");
    await size.press("Enter");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    await expect(editor).toBeFocused({ timeout: 2000 });
    expect((await editor.boundingBox())?.height).toBeGreaterThan(32);
    await page.keyboard.press("Enter");
    const run = cell.getByText("Z", { exact: true });
    await expect(run).toBeVisible({ timeout: 2000 });
    const glyph = await run.boundingBox();
    if (!glyph) throw Error("Missing formatted glyph");
    expect(glyph.height).toBeGreaterThan(32);
    const content = await cell.locator("div.shrink-0").boundingBox();
    if (!content) throw Error("Missing cell text");
    if (layout !== "single") expect(content.height).toBeGreaterThan(glyph.height);
    const height = (await cell.boundingBox())?.height ?? 0;
    expect(height).toBeGreaterThanOrEqual(content.height);
    expect(height).toBeLessThan(content.height + base.height);
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(cell).toHaveText("", { timeout: 2000 });
    expect((await cell.boundingBox())?.height).toBe(base.height);
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(run).toBeVisible({ timeout: 2000 });
    expect((await cell.boundingBox())?.height).toBe(height);
  });

for (const accept of [false, true]) {
  test(`Calc resumes cell editing after Character accept=${accept}`, /** Checks live selection across a context menu and formatting dialog. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const input = page.getByRole("textbox", { name: "Edit cell A1" });
    await page.getByRole("grid").press("F2");
    await page.keyboard.type("abcdef");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Shift+Home");
    await expect(input).toHaveJSProperty("selectionStart", 0);
    await expect(input).toHaveJSProperty("selectionEnd", 5);
    await input.click({ button: "right", position: { x: 12, y: 10 } });
    await page.getByRole("menuitem", { name: /^Character/ }).click({ timeout: 2000 });
    const dialog = page.getByRole("dialog", { name: "Character", exact: true });
    await dialog
      .getByRole("spinbutton", { name: "Size", exact: true })
      .first()
      .fill("18", { timeout: 2000 });
    if (accept) await dialog.getByRole("button", { name: "OK", exact: true }).click();
    else await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(input).toBeFocused({ timeout: 1800 });
    if (accept) {
      await expect(input).toHaveAttribute("contenteditable", "plaintext-only", { timeout: 1800 });
      await input.click({ button: "right", position: { x: 12, y: 10 } });
      await page.getByRole("menuitem", { name: /^Character/ }).click({ timeout: 2000 });
      await expect(
        dialog.getByRole("spinbutton", { name: "Size", exact: true }).first(),
      ).toHaveValue("18", { timeout: 1800 });
      await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
      await expect(input).toBeFocused({ timeout: 1800 });
    }
    await page.keyboard.type("Z");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("Zf", {
      timeout: 1800,
    });
  });
}

for (const surface of ["rich", "plain", "input line"])
  test(`Calc retains the last ${surface} selection when focus moves immediately to Font Size`, /** Moves focus before the browser delivers selectionchange. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
    const editor = page.getByRole("textbox", {
      name: surface === "input line" ? "Input line" : "Edit cell A1",
      exact: true,
    });
    if (surface === "input line") await editor.click();
    else {
      await cell.click();
      if (surface === "rich")
        await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
      await page.keyboard.press("F2");
    }
    await page.keyboard.type("abc def ghi Z");
    await expect(editor).toBeFocused();
    const size = page.getByRole("combobox", { name: "Font Size", exact: true });
    await editor.evaluate(
      /** Changes selection and focus in the same browser task. @param el - Active edit view. @returns Nothing. */ (
        el,
      ) => {
        const selection = window.getSelection();
        const field = document.querySelector<HTMLInputElement>('input[aria-label="Font Size"]');
        if (!selection || !field) throw Error("Missing selection or font size");
        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
          el.setSelectionRange(el.value.length - 1, el.value.length, "backward");
        } else {
          selection.selectAllChildren(el);
          selection.collapseToEnd();
          selection.modify("extend", "backward", "character");
        }
        field.focus();
      },
    );
    await expect(size).toBeFocused();
    await size.fill("48");
    await size.press("Escape");
    await expect(editor).toBeFocused();
    const selected = await editor.evaluate(
      /** Reads the selected text after cancelling the pending size. @param el - Active edit view. @returns Selected text. */ (
        el,
      ) =>
        el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement
          ? el.value.slice(el.selectionStart ?? 0, el.selectionEnd ?? 0)
          : window.getSelection()?.toString(),
    );
    expect(selected).toBe("Z");
    await expect(size).not.toHaveValue(/48/);
    await size.fill("32");
    await size.press("Enter");
    await expect(editor).toBeFocused();
    await page.keyboard.press("Enter");
    const glyph = cell.getByText("Z", { exact: true });
    await expect(glyph).toBeVisible({ timeout: 2000 });
    expect((await glyph.boundingBox())?.height).toBeGreaterThan(32);
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(cell).toHaveText("", { timeout: 2000 });
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(glyph).toBeVisible({ timeout: 2000 });
    expect((await glyph.boundingBox())?.height).toBeGreaterThan(32);
  });
