/** @fileoverview Actual shared Calc alignment controls,explicit menu semantics and plain-cell geometry in Chromium. */
import { expect, test } from "@playwright/test";
for (const width of [1280, 390]) {
  test(`Calc native alignment at ${width}px`, /** Formats real cells exclusively through shared visible widgets. @param fixtures - Browser. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Records application failures. @param error - Browser exception. @returns Nothing. */ (
        error,
      ) => {
        errors.push(error.message);
      },
    );
    await page.goto("/calc");
    const input = page.getByRole("textbox", { name: "Input line", exact: true }),
      a1 = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }),
      b1 = page.getByRole("gridcell", { name: /^B1(?:\s|$)/ });
    await input.fill("17");
    await page.getByRole("button", { name: "Accept input", exact: true }).click();
    await b1.click();
    await input.fill("Tall");
    await page.getByRole("button", { name: "Accept input", exact: true }).click();
    await page.getByRole("combobox", { name: "Font Size", exact: true }).fill("36");
    await page.getByRole("combobox", { name: "Font Size", exact: true }).press("Tab");
    await a1.click();
    await expect(a1).toHaveCSS("text-align", "right");
    const left = page.getByRole("button", { name: "Align Left", exact: true });
    await left.click();
    await expect(left).toHaveAttribute("aria-pressed", "true");
    await expect(a1).toHaveCSS("text-align", "left");
    await left.click();
    await expect(left).toHaveAttribute("aria-pressed", "false");
    await expect(a1).toHaveCSS("text-align", "right");
    await page.getByRole("button", { name: "Align Center", exact: true }).click();
    await expect(a1).toHaveCSS("text-align", "center");
    const cellText = a1.locator(":scope > div");
    await page.getByRole("button", { name: "Align Top", exact: true }).click();
    const top = await cellText.boundingBox();
    await page.getByRole("button", { name: "Center Vertically", exact: true }).click();
    const middle = await cellText.boundingBox();
    await page.getByRole("button", { name: "Align Bottom", exact: true }).click();
    const bottom = await cellText.boundingBox();
    expect(top).not.toBeNull();
    expect(middle).not.toBeNull();
    expect(bottom).not.toBeNull();
    if (!top || !middle || !bottom) throw new Error("Missing actual cell text geometry");
    expect(middle.y).toBeGreaterThan(top.y + 5);
    expect(bottom.y).toBeGreaterThan(middle.y + 5);
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect
      .poll(
        /** Reads the restored text position. @returns Cell text bounds. */
        () => cellText.boundingBox(),
      )
      .toMatchObject({ y: middle.y });
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect
      .poll(
        /** Reads the redone text position. @returns Cell text bounds. */
        () => cellText.boundingBox(),
      )
      .toMatchObject({ y: bottom.y });
    for (let count = 0; count < 2; count++) {
      await page.getByRole("menuitem", { name: "Format", exact: true }).click();
      await page.getByRole("menuitem", { name: "Align Text", exact: true }).click();
      await page.getByRole("menuitemcheckbox", { name: "Right", exact: true }).click();
      await expect(a1).toHaveCSS("text-align", "right");
      await expect(page.getByRole("button", { name: "Align Right", exact: true })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    }
    await a1.click();
    await page.keyboard.press("Control+l");
    await expect(a1).toHaveCSS("text-align", "left");
    await page.keyboard.press("Control+l");
    await expect(a1).toHaveCSS("text-align", "right");
    await page.screenshot({ path: test.info().outputPath(`calc-alignment-${width}.png`) });
    expect(errors).toEqual([]);
  });
}

for (const alignment of ["Standard", "Left", "Center", "Right", "Wrapped", "RTL"] as const)
  test(`Calc horizontal draft growth for ${alignment}`, /** Verifies live editing across occupied cells and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = page.getByRole("gridcell", { name: /^C1(?:\s|$)/ });
    const neighbor = page.getByRole("gridcell", {
      name: alignment === "Right" || alignment === "RTL" ? /^B1(?:\s|$)/ : /^D1(?:\s|$)/,
    });
    await neighbor.click();
    await page.keyboard.type("kept");
    await page.keyboard.press("Enter");
    await cell.click();
    if (alignment !== "Standard" && alignment !== "RTL")
      await page
        .getByRole("button", {
          name: alignment === "Wrapped" ? "Wrap Text" : `Align ${alignment}`,
          exact: true,
        })
        .click();
    const origin = await cell.boundingBox();
    if (!origin) throw Error("Missing cell");
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell C1" });
    await expect(editor).toBeFocused();
    const base = await editor.boundingBox();
    if (!base) throw Error("Missing draft");
    await page.keyboard.insertText(alignment === "RTL" ? "אבגדהוזחטיכלמנסע" : "MMMMMMMMMMM");
    const grown = await editor.boundingBox();
    if (!grown) throw Error("Missing draft");
    const before = alignment === "Right" || alignment === "Center" || alignment === "RTL" ? 1 : 0;
    const after =
      alignment === "Left" || alignment === "Standard" || alignment === "Center" ? 1 : 0;
    expect(grown.width).toBeCloseTo(base.width + (before + after) * origin.width, 0);
    expect(grown.x).toBeCloseTo(base.x - before * origin.width, 0);
    expect(await cell.boundingBox()).toEqual(origin);
    if (alignment === "Right" || alignment === "Center" || alignment === "Left")
      await expect(editor).toHaveCSS("text-align", alignment.toLowerCase());
    await page.keyboard.press("Control+Enter");
    await expect(editor).toBeFocused();
    expect((await editor.boundingBox())?.width).toBeCloseTo(grown.width, 0);
    expect((await editor.boundingBox())?.x).toBeCloseTo(grown.x, 0);
    await page.keyboard.press("Escape");
    await expect(neighbor).toHaveText("kept");
    await expect(cell).toHaveText("");
  });

test("Calc keeps horizontal draft bounds when replacing a wrapped numeric cell", /** Checks edit mode against the numeric display exception. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await cell.click();
  await page.keyboard.type("123");
  await page.keyboard.press("Enter");
  await cell.click();
  await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
  await page.keyboard.press("F2");
  const editor = page.getByRole("textbox", { name: "Edit cell A1" });
  await expect(editor).toBeFocused();
  const base = await editor.boundingBox();
  if (!base) throw Error("Missing numeric cell");
  await page.keyboard.press("Control+a");
  await page.keyboard.insertText("long words instead of a number");
  expect((await editor.boundingBox())?.width).toBe(base.width);
  expect((await editor.boundingBox())?.height).toBeGreaterThan(base.height);
  await page.keyboard.press("Escape");
  await expect(cell).toHaveText("123");
});

for (const rtl of [false, true])
  test(`Calc positions uneven drafts in physical columns rtl=${rtl}`, /** Checks actual edit bounds with adjacent columns of different widths. @param fixtures - Chrome fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    if (rtl) {
      await page
        .getByRole("tablist", { name: "Sheets" })
        .getByRole("tab")
        .first()
        .click({ button: "right" });
      await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
      await expect(grid).toHaveAttribute("dir", "rtl");
    }
    const header = grid.getByRole("columnheader", { name: "Column C", exact: true });
    const rect = await header.boundingBox();
    if (!rect) throw Error("Missing column");
    await grid.getByRole("button", { name: "Resize column C", exact: true }).hover();
    await page.mouse.down();
    await page.mouse.move(Math.trunc(rtl ? rect.x + rect.width - 145 : rect.x + 144), rect.y + 6);
    await page.mouse.up();
    const wide = (await header.boundingBox())?.width;
    if (!wide || wide <= rect.width) throw Error("Missing resized column");
    for (const [address, alignment] of [
      ["D1", "Left"],
      ["D2", "Right"],
      ["D3", "Center"],
      ["B4", "Center"],
    ] as const) {
      const cell = grid.getByRole("gridcell", { name: address, exact: true });
      await cell.click();
      await page.getByRole("button", { name: `Align ${alignment}`, exact: true }).click();
      await page.keyboard.press("F2");
      const editor = page.getByRole("textbox", { name: `Edit cell ${address}` });
      await expect(editor).toBeFocused();
      const origin = await editor.boundingBox();
      if (!origin) throw Error("Missing editor");
      await page.keyboard.insertText("MMMMMMMMMMM");
      const draft = await editor.boundingBox();
      if (!draft) throw Error("Missing draft");
      const narrow = rect.width;
      // C is on the opposite side of B and D. Mirroring swaps those sides.
      const left = (address === "B4") !== rtl ? narrow : wide;
      const right = left === wide ? narrow : wide;
      const before = alignment === "Left" ? 0 : left;
      const after = alignment === "Right" ? 0 : right;
      // The centered paper width is limited by the nearer pane edge.
      const extra = address === "B4" ? 2 * (narrow + (narrow - origin.width) / 2) : before + after;
      expect(draft.width).toBeCloseTo(origin.width + extra, 0);
      const center = origin.x + origin.width / 2 + (after - before) / 2;
      expect(draft.x + draft.width / 2).toBeCloseTo(center, 0);
      await page.keyboard.type("Z");
      expect(await editor.boundingBox()).toEqual(draft);
      await page.keyboard.press("Escape");
    }
  });

test("Calc replacement alignment follows the first key and respects explicit alignment", /** Checks typed alignment against stored numeric contents and cancellation. @param fixtures - Browser fixture. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  const editor = page.getByRole("textbox", { name: "Edit cell A1" });
  await cell.click();
  await page.keyboard.type("123");
  await expect(editor).toHaveCSS("text-align", "right");
  await page.keyboard.press("Enter");
  await cell.click();
  await page.keyboard.type("a1");
  await expect(editor).toHaveCSS("text-align", "left");
  await page.keyboard.press("Escape");
  await page.keyboard.press("F2");
  await expect(editor).toHaveCSS("text-align", "right");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Align Center", exact: true }).click();
  await page.keyboard.type("7");
  await expect(editor).toHaveCSS("text-align", "center");
  await page.keyboard.press("Escape");
  await expect(cell).toHaveText("123");
});

for (const rtl of [false, true]) {
  test(`Calc keeps existing text alignment when the draft changes direction rtl=${rtl}`, /** Checks F2 and double-click placement after replacing existing text with the opposite direction. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = page.getByRole("gridcell", { name: /^E3(?:\s|$)/ });
    const editor = page.getByRole("textbox", { name: "Edit cell E3" });
    const original = rtl ? "שלום" : "word";
    await cell.click();
    await page.keyboard.press("F2");
    await expect(editor).toBeFocused();
    await page.keyboard.insertText(original);
    await page.keyboard.press("Enter");
    await expect(cell).toHaveText(original);
    if (rtl) await cell.dblclick();
    else {
      await cell.click();
      await page.keyboard.press("F2");
    }
    await expect(editor).toBeFocused();
    const base = await editor.boundingBox();
    if (!base) throw Error("Missing cell editor");
    await page.keyboard.press("Control+a");
    await page.keyboard.insertText((rtl ? "Latin" : "שלום").repeat(6));
    const grown = await editor.boundingBox();
    if (!grown) throw Error("Missing expanded editor");
    expect(grown.width).toBeGreaterThan(base.width);
    expect(grown.x + (rtl ? grown.width : 0)).toBeCloseTo(base.x + (rtl ? base.width : 0), 0);
    await expect(editor).toHaveCSS("text-align", rtl ? "right" : "left", { timeout: 2000 });
    await page.keyboard.press("Escape");
    await expect(cell).toHaveText(original);
  });
}
