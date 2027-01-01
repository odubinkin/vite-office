/** @fileoverview Verifies Calc header gestures against rendered sheet coordinates. */
import { expect, test } from "@playwright/test";

test("Calc sizes a right-to-left column from its inclusive starting pixel", /** Checks actual grid geometry after a resize. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page
    .getByRole("tablist", { name: "Sheets" })
    .getByRole("tab")
    .first()
    .click({ button: "right" });
  await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
  const grid = page.getByRole("grid");
  await expect(grid).toHaveAttribute("dir", "rtl");
  const header = grid.getByRole("columnheader", { name: "Column B", exact: true });
  const rect = await header.boundingBox();
  if (!rect) throw Error("Missing column");
  await grid.getByRole("button", { name: "Resize column B", exact: true }).hover();
  await page.mouse.down();
  await page.mouse.move(Math.trunc(rect.x + rect.width) - 96, rect.y + 6);
  await page.mouse.up();
  await expect
    .poll(
      /** Reads the actual committed size. @returns Width. */ async () =>
        (await header.boundingBox())?.width,
      { timeout: 2500 },
    )
    .toBe(96);
  await expect(grid).toBeFocused();
});

test("Calc previews a column width and row hiding without committing cancelled drags", /** Checks the existing tracking lifetime. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  for (const width of [true, false]) {
    const label = width ? "column B" : "row 3";
    const header = grid.getByRole(width ? "columnheader" : "rowheader", {
      name: width ? "Column B" : "Row 3",
      exact: true,
    });
    const rect = await header.boundingBox();
    if (!rect) throw Error("Missing header");
    await grid.getByRole("button", { name: "Resize " + label, exact: true }).hover();
    await page.mouse.down();
    await page.mouse.move(
      Math.trunc(rect.x) + (width ? 94 : 12),
      Math.trunc(rect.y) + (width ? 6 : 46),
    );
    const tip = page.getByRole("tooltip");
    await expect(tip).toHaveText(width ? 'Width: 1.00 "' : 'Height: 0.50 "', { timeout: 2000 });
    await expect(tip).toBeInViewport();
    await page.mouse.move(rect.x + (width ? -6 : 10), rect.y + (width ? 6 : -6));
    await expect(tip).toHaveText("Hide", { timeout: 2000 });
    await page.keyboard.press("Escape");
    await page.mouse.up();
    await expect(page.getByRole("tooltip", { name: "Hide", exact: true })).toHaveCount(0);
    expect(await header.boundingBox()).toEqual(rect);
    await expect(grid).toBeFocused();
  }
});

for (const columns of [true, false]) {
  test(`Calc extends and toggles whole ${columns ? "columns" : "rows"}`, /** Checks repeated header presses and modified selection. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const header =
      /** Finds one header button. @param i - One-based coordinate. @returns Header. */ (
        i: number,
      ) =>
        grid.getByRole("button", {
          name: columns ? "Column " + String.fromCharCode(64 + i) : "Row " + i,
          exact: true,
        });
    const cell = /** Finds one marked cell. @param i - One-based coordinate. @returns Cell. */ (
      i: number,
    ) =>
      grid.getByRole("gridcell", {
        name: columns ? String.fromCharCode(64 + i) + "1" : "A" + i,
        exact: true,
      });
    await page.getByRole("textbox", { name: "Name Box", exact: true }).focus();
    await header(2).click();
    await expect(grid).toBeFocused({ timeout: 2500 });
    await header(4).click({ modifiers: ["Shift"] });
    for (const i of [2, 3, 4])
      await expect(cell(i)).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
    await header(3).click({ modifiers: ["ControlOrMeta"] });
    await expect(cell(3)).toHaveAttribute("aria-selected", "false", { timeout: 2000 });
    for (const i of [2, 4])
      await expect(cell(i)).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
    await expect(grid).toBeFocused();
  });
}

test.describe("metric header hints", /** Selects Calc metric units and a decimal comma. @returns Nothing. */ () => {
  test.use({ locale: "de-DE" });
  test("Calc keeps an RTL row measurement on screen", /** Checks the delayed preview and live metric conversion in the mirrored sheet. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await page
      .getByRole("tablist", { name: "Sheets" })
      .getByRole("tab")
      .first()
      .click({ button: "right" });
    await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
    const grid = page.getByRole("grid");
    const header = grid.getByRole("rowheader", { name: "Row 3", exact: true });
    const rect = await header.boundingBox();
    if (!rect) throw Error("Missing row");
    await grid.getByRole("button", { name: "Resize row 3", exact: true }).hover();
    await page.mouse.down();
    const tip = page.getByRole("tooltip");
    await expect(tip).toHaveText(/^Height: \d+,\d{2} cm$/u, { timeout: 2500 });
    await page.mouse.move(rect.x + 8, Math.trunc(rect.y) + 46);
    await expect(tip).toHaveText("Height: 1,27 cm", { timeout: 2500 });
    await expect(tip).toBeInViewport({ ratio: 1, timeout: 2500 });
    await page.mouse.up();
    await expect(tip).toHaveCount(0, { timeout: 2000 });
    expect((await header.boundingBox())?.height).toBe(48);
  });
});

test("Calc drags a header range and sizes the whole selection together", /** Checks real pointer motion, group sizing and undo. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const columns = ["B", "C", "D"].map(
    /** Finds the header. @param name - Column name. @returns Visible header. */ (name) =>
      grid.getByRole("columnheader", { name: "Column " + name, exact: true }),
  );
  const [first, , last] = columns;
  if (!first || !last) throw Error("Missing range");
  const rect = await first.boundingBox();
  if (!rect) throw Error("Missing column");
  await first.hover();
  await page.mouse.down();
  await last.hover();
  await page.mouse.up();
  for (const name of ["B1", "C1", "D1"])
    await expect(grid.getByRole("gridcell", { name, exact: true })).toHaveAttribute(
      "aria-selected",
      "true",
      { timeout: 2500 },
    );
  await grid.getByRole("button", { name: "Resize column B", exact: true }).hover();
  await page.mouse.down();
  await page.mouse.move(Math.trunc(rect.x) + 110, rect.y + 5);
  await page.mouse.up();
  for (const column of columns) expect((await column.boundingBox())?.width).toBe(112);
  await page.keyboard.press("Control+z");
  for (const column of columns) expect((await column.boundingBox())?.width).toBe(rect.width);
});

test("Calc Alt arrows size the cursor axes and measure pending input without committing it", /** Checks actual headers and editor lifetime. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  const col = grid.getByRole("columnheader", { name: "Column A", exact: true });
  const row = grid.getByRole("rowheader", { name: "Row 1", exact: true });
  const initial = await col.boundingBox(),
    base = await row.boundingBox();
  if (!initial || !base) throw Error("Missing headers");
  await page.keyboard.press("Alt+ArrowRight");
  await expect
    .poll(
      /** Reads actual width. @returns Pixels. */ async () => (await col.boundingBox())?.width,
      { timeout: 2500 },
    )
    .toBeGreaterThan(initial.width);
  await page.keyboard.press("Control+z");
  await expect
    .poll(
      /** Reads restored width. @returns Pixels. */ async () => (await col.boundingBox())?.width,
    )
    .toBe(initial.width);
  // The grid accelerator consumes Alt+Down even when there are no values.
  await page.keyboard.press("Alt+ArrowDown");
  expect((await row.boundingBox())?.height).toBe(base.height);
  await grid.getByRole("button", { name: "Resize row 1", exact: true }).hover();
  await page.mouse.down();
  await page.mouse.move(base.x + 5, base.y + base.height + 25);
  await page.mouse.up();
  await grid.focus();
  await expect
    .poll(
      /** Reads actual height. @returns Pixels. */ async () => (await row.boundingBox())?.height,
    )
    .toBeGreaterThan(base.height);
  await page.keyboard.press("Alt+Shift+ArrowUp");
  await expect
    .poll(
      /** Reads natural height. @returns Pixels. */ async () => (await row.boundingBox())?.height,
    )
    .toBe(base.height);
  await page.keyboard.type("Uncommitted wide input");
  await page.keyboard.press("Alt+Shift+ArrowLeft");
  await expect
    .poll(/** Reads input width. @returns Pixels. */ async () => (await col.boundingBox())?.width)
    .toBeGreaterThan(initial.width);
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
  await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toHaveText("");
  await page.keyboard.press("Alt+Shift+ArrowRight");
  await expect
    .poll(/** Reads default width. @returns Pixels. */ async () => (await col.boundingBox())?.width)
    .toBe(initial.width);
  await page.keyboard.type("Hi");
  await page.keyboard.press("Enter");
  await page.keyboard.type("A longer line on the second row");
  await page.keyboard.press("ArrowUp");
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("A1");
  await page.keyboard.press("Alt+Shift+ArrowLeft");
  await expect
    .poll(
      /** Measures only the short first row. @returns Pixels. */ async () =>
        (await col.boundingBox())?.width,
    )
    .toBeLessThan(initial.width);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Alt+Shift+ArrowRight");
  await expect
    .poll(
      /** Measures the longer second row. @returns Pixels. */ async () =>
        (await col.boundingBox())?.width,
    )
    .toBeGreaterThan(initial.width);
});

test("Calc corner selects on press and leaves formula input alone", /** Checks mouse timing, focus and reference text. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const corner = grid.getByRole("button", { name: "Select all cells" });
  const cell = grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  await cell.click();
  await corner.hover();
  await page.mouse.down();
  await expect(grid.getByRole("gridcell", { name: /^D4(?:\s|$)/ })).toHaveAttribute(
    "aria-selected",
    "true",
    { timeout: 2000 },
  );
  await expect(grid).toBeFocused();
  await page.mouse.up();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("C2");
  await page.keyboard.press("=");
  const editor = page.getByRole("textbox", { name: "Edit cell C2" });
  await expect(editor).toBeFocused();
  await corner.click();
  await expect(editor).toHaveValue("=");
  await expect(editor).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(editor).toHaveValue("=D2");
});

for (const columns of [true, false]) {
  test(`Calc fits disjoint ${columns ? "columns" : "rows"} on the second boundary press`, /** Verifies press timing, selection, drag suppression and one undo. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const headers = (
      columns ? ["Column B", "Column C", "Column D"] : ["Row 2", "Row 3", "Row 4"]
    ).map(
      /** Locates one header. @param name - Label. @returns Header. */ (name) =>
        grid.getByRole(columns ? "columnheader" : "rowheader", { name, exact: true }),
    );
    const [first, middle, last] = headers;
    if (!first || !last || !middle) throw Error("Missing headers");
    const axis = columns ? "width" : "height";
    const original = await middle.boundingBox();
    if (!original) throw Error("No middle header");
    await first.click();
    await last.click({ modifiers: ["ControlOrMeta"] });
    const boundary = grid.getByRole("button", {
      name: columns ? "Resize column B" : "Resize row 2",
      exact: true,
    });
    await boundary.hover();
    await page.mouse.down();
    await page.mouse.move(original.x + (columns ? 36 : 10), original.y + (columns ? 6 : 28));
    await page.mouse.up();
    const resized = (await first.boundingBox())?.[axis];
    expect(resized).toBeGreaterThan(original[axis]);
    expect((await last.boundingBox())?.[axis]).toBe(resized);
    await boundary.hover();
    await page.mouse.down();
    await page.mouse.up();
    await page.mouse.down({ clickCount: 2 });
    await expect(page.locator("[data-calc-resize-guide]")).toHaveCount(0, { timeout: 1200 });
    expect((await first.boundingBox())?.[axis]).not.toBe(resized);
    expect((await last.boundingBox())?.[axis]).not.toBe(resized);
    expect((await middle.boundingBox())?.[axis]).toBe(original[axis]);
    await page.mouse.up({ clickCount: 2 });
    await page.keyboard.press("Control+z");
    for (const header of [first, last]) expect((await header.boundingBox())?.[axis]).toBe(resized);
    await expect(grid).toBeFocused();
  });
}

for (const direction of ["ltr", "rtl", "vertical"] as const) {
  test(`Calc drags the far side of a hidden ${direction} boundary from its zero-size origin`, /** Checks which entry owns the shared border of two hidden entries. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const rtl = direction === "rtl",
      columns = direction !== "vertical";
    if (rtl) {
      await page
        .getByRole("tablist", { name: "Sheets" })
        .getByRole("tab")
        .first()
        .click({ button: "right" });
      await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
      await expect(grid).toHaveAttribute("dir", "rtl");
    }
    const header =
      /** Finds a visible header. @param n - One-based entry. @returns Header locator. */ (
        n: number,
      ) =>
        grid.getByRole(columns ? "columnheader" : "rowheader", {
          name: columns ? "Column " + String.fromCharCode(64 + n) : "Row " + n,
          exact: true,
        });
    await header(2).click();
    await header(3).click({ modifiers: ["Shift"] });
    const axis = columns ? "Columns" : "Rows";
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
    await expect(header(2)).toHaveCount(0);
    await expect(header(3)).toHaveCount(0);
    await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
    const a = await header(1).boundingBox();
    if (!a) throw Error("No leading header");
    const edge = Math.trunc(columns ? (rtl ? a.x : a.x + a.width) : a.y + a.height);
    const move =
      /** Places the pointer relative to the coincident boundaries. @param distance - Distance into the next header. @returns Pointer movement. */ (
        distance: number,
      ) =>
        page.mouse.move(
          columns ? edge + (rtl ? -distance : distance) : a.x + 7,
          columns ? a.y + 7 : edge + distance,
        );
    await move(rtl ? 5 : 4);
    await expect(
      grid.getByRole("button", { name: columns ? "Resize column A" : "Resize row 1", exact: true }),
    ).toHaveCSS("cursor", /resize/);
    await page.mouse.down();
    await move(rtl ? 36 : 34);
    await page.mouse.up();
    await expect(header(3)).toBeVisible({ timeout: 1500 });
    await expect(header(2)).toHaveCount(0);
    const size = columns ? "width" : "height";
    expect((await header(3).boundingBox())?.[size]).toBe(36);
    expect((await header(1).boundingBox())?.[size]).toBe(a[size]);
    await page.keyboard.press("Control+z");
    await expect(header(3)).toHaveCount(0);
    await expect(header(2)).toHaveCount(0);
  });
}

test("Calc includes the last RTL pixel of the selected column during header drag", /** Drags from B to the trailing edge of C and crosses one pixel into D. @param fixtures - Browser fixture. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page
    .getByRole("tablist", { name: "Sheets" })
    .getByRole("tab")
    .first()
    .click({ button: "right" });
  await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
  const grid = page.getByRole("grid");
  await expect(grid).toHaveAttribute("dir", "rtl");
  const rect = await grid
    .getByRole("columnheader", { name: "Column C", exact: true })
    .boundingBox();
  if (!rect) throw Error("Missing column C");
  await grid.getByRole("button", { name: "Column B", exact: true }).hover();
  await page.mouse.down();
  const y = rect.y + rect.height / 2;
  const d = grid.getByRole("gridcell", { name: "D3", exact: true });
  await page.mouse.move(rect.x - 1, y);
  await expect(d).toHaveAttribute("aria-selected", "true", { timeout: 1800 });
  await page.mouse.move(rect.x, y);
  await page.mouse.up();
  await expect(d).toHaveAttribute("aria-selected", "false", { timeout: 1800 });
  await expect(grid.getByRole("gridcell", { name: "C3", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

for (const columns of [true, false]) {
  const axis = columns ? "column" : "row";
  test(`Calc header menu via keyboard keeps the selection outside the focused ${axis}`, /** Checks the non-mouse path in ScHeaderControl::Command. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await name.fill("B2:D4");
    await name.press("Enter");
    const header = page
      .getByRole("grid")
      .getByRole("button", { name: columns ? "Column A" : "Row 1", exact: true });
    await header.press("Shift+F10");
    const menu = page.getByRole("menu", { name: `Calc ${axis} header context menu` });
    await expect(menu).toBeVisible({ timeout: 2000 });
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(name).toHaveValue("B2:D4", { timeout: 1500 });
  });
  for (const action of ["menu", "click", "keyboard", "drag"] as const) {
    const origin = action === "menu" ? "range origin" : "first visible cell";
    test(`Calc header ${action} for a scrolled ${axis} retains the viewport and starts travel at the ${origin}`, /** Checks cursor alignment for an offscreen range start. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const grid = page.getByRole("grid");
      const name = page.getByRole("textbox", { name: "Name Box", exact: true });
      const header = grid.getByRole("button", {
        name: columns ? "Column B" : "Row 2",
        exact: true,
      });
      await grid.evaluate(
        /** Scrolls the axis perpendicular to the header. @param node - Grid. @param vertical - Scroll direction. */ (
          node,
          vertical,
        ) => node.scrollTo(vertical ? 0 : 600, vertical ? 200 : 0),
        columns,
      );
      await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toHaveCount(0, {
        timeout: 2000,
      });
      const before = await grid.evaluate(
        /** Reads both scroll tracks. @param node - Grid. @returns Offsets. */ (node) => [
          node.scrollLeft,
          node.scrollTop,
        ],
      );
      const destination = grid
        .getByRole("gridcell", { name: columns ? /^C[0-9]+$/ : /^[A-Z]+3$/ })
        .first();
      const expected =
        action === "menu" ? (columns ? "C1" : "A3") : await destination.getAttribute("aria-label");
      if (!expected) throw new Error("Missing first visible cell");
      if (action === "menu") {
        await header.click({ button: "right", timeout: 2500 });
        const menu = page.getByRole("menu", { name: `Calc ${axis} header context menu` });
        await expect(menu).toBeVisible({ timeout: 2000 });
        await page.keyboard.press("Escape");
        await expect(menu).toBeHidden();
      } else if (action === "drag") {
        await grid
          .getByRole("button", { name: columns ? "Column A" : "Row 1", exact: true })
          .dragTo(header);
      } else if (action === "click") await header.click();
      else await header.press("Enter");
      await expect(grid).toBeFocused({ timeout: 1500 });
      expect
        .soft(
          await grid.evaluate(
            /** Measures retained offsets. @param node - Grid. @returns Offsets. */ (node) => [
              node.scrollLeft,
              node.scrollTop,
            ],
          ),
        )
        .toEqual(before);
      await page.keyboard.press(columns ? "ArrowRight" : "ArrowDown");
      await expect(name).toHaveValue(expected, { timeout: 1500 });
    });
  }
  test(`Calc header menu on a marked ${axis} completes input and retains the mark`, /** Checks intersecting rather than full header selection. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await name.fill("B2:D4");
    await name.press("Enter");
    await page.keyboard.press("F2");
    await page.keyboard.type("42");
    await grid
      .getByRole("button", { name: columns ? "Column C" : "Row 3", exact: true })
      .click({ button: "right", timeout: 2500 });
    await expect(page.getByRole("menu", { name: `Calc ${axis} header context menu` })).toBeVisible({
      timeout: 2000,
    });
    await expect(grid.getByRole("gridcell", { name: /^B2\s/ })).toHaveText("42", { timeout: 1500 });
    await page.keyboard.press("Escape");
    await expect(name).toHaveValue("B2:D4", { timeout: 1500 });
  });
}
