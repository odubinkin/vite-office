/** @fileoverview Actual Calc shared menu and native grid accelerator selection over canonical row/column marks. */
import { expect, test, type Page } from "@playwright/test";
for (const width of [1280, 390]) {
  test(`Calc row and column selection at ${width}px`, /** Checks visible range expansion,cursor retention,shared menu routing and real platform keys. @param fixtures - Browser fixtures. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Records actual page failures. @param error - Browser exception. @returns Nothing. */ (
        error,
      ) => {
        errors.push(error.message);
      },
    );
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/ }).click({ modifiers: ["Shift"] });
    await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
    await expect(grid.getByRole("gridcell", { name: /^A2(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^A4(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
    await expect(grid).toBeFocused();
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select Column", exact: true }).click();
    await expect(grid.getByRole("gridcell", { name: /^B1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await page.keyboard.press("Shift+Space");
    await expect(grid.getByRole("gridcell", { name: /^A2(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    const mac = await page.evaluate(
      /** Reads the real browser platform for the original accelerator variant. @returns Whether Mac. */ () =>
        /Mac/.test(navigator.platform),
    );
    await page.keyboard.press(mac ? "Alt+Space" : "Control+Space");
    await expect(grid.getByRole("gridcell", { name: /^B1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^C1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await page.screenshot({ path: `output/playwright/task33-cell-selection-${width}.png` });
    expect(errors).toEqual([]);
  });
}
test("Calc keeps the moving Shift endpoint visible and reveals the anchor again on normal movement", /** Checks actual viewport positions at data and sheet edges. @param fixtures - Browser fixture. @param fixtures.page - Sheet view. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 960, height: 620 });
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("B80");
  await name.press("Enter");
  const input = page.getByRole("textbox", { name: "Input line", exact: true });
  await input.fill("Target");
  await page.getByRole("button", { name: "Accept input", exact: true }).click();
  await name.fill("B2");
  await name.press("Enter");
  const anchor = grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  await anchor.click();
  await page.keyboard.press("Control+Shift+ArrowDown");
  const end = grid.getByRole("gridcell", { name: /^B80(?:\s|$)/ });
  await expect(name).toHaveValue("B2:B80", { timeout: 2000 });
  await expect(end).toHaveAttribute("aria-selected", "true");
  await expect(end).toBeInViewport({ ratio: 1 });
  const body = await grid.boundingBox(),
    edge = await end.boundingBox();
  if (!body || !edge) throw Error("Missing visible Calc rows");
  expect(Math.abs(edge.y + edge.height / 2 - body.y - body.height / 2)).toBeLessThan(
    edge.height * 2,
  );
  await page.keyboard.press("Shift+ArrowDown");
  const next = grid.getByRole("gridcell", { name: /^B81(?:\s|$)/ });
  await expect(name).toHaveValue("B2:B81");
  await expect(next).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Control+Shift+ArrowDown");
  const last = grid.getByRole("gridcell", { name: /^B1048576(?:\s|$)/ });
  await expect(last).toHaveAttribute("aria-selected", "true");
  await expect(last).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("ArrowRight");
  const current = grid.getByRole("gridcell", { name: /^C2(?:\s|$)/ });
  await expect(current).toBeInViewport({ ratio: 1 });
  await expect(name).toHaveValue("C2");
  await expect(anchor).toHaveAttribute("aria-selected", "false");
});

/** Creates a merge with hidden neighbors on both axes. @param page - Calc window. @returns Completion. */
async function prepareMergedGrid(page: Page) {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("C3:D4");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  const merged = grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ });
  await expect(merged).toHaveAttribute("aria-colspan", "2");
  await expect(merged).toHaveAttribute("aria-rowspan", "2");
  await grid.getByRole("gridcell", { name: /^E5(?:\s|$)/ }).click();
  for (const command of ["Format", "Columns", "Hide Columns"])
    await page.getByRole("menuitem", { name: command, exact: true }).click();
  await grid.getByRole("gridcell", { name: /^B5(?:\s|$)/ }).click();
  for (const command of ["Format", "Rows", "Hide Rows"])
    await page.getByRole("menuitem", { name: command, exact: true }).click();
}

test("Calc collapses a formula reference at the sheet edge after crossing hidden and merged cells", /** Checks area movement with and without Shift. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await prepareMergedGrid(page);
  const grid = page.getByRole("grid");
  const line = page.getByRole("textbox", { name: "Input line" });
  for (const [origin, arrow, range, end] of [
    ["C7", "ArrowUp", "C1:C6", "C1"],
    ["G3", "ArrowLeft", "A3:F3", "A3"],
  ] as const) {
    await grid.getByRole("gridcell", { name: new RegExp(`^${origin}\\b`) }).click();
    await page.keyboard.press("=");
    await page.keyboard.press(arrow);
    await page.keyboard.press(`Shift+${arrow}`);
    await page.keyboard.press(`Control+Shift+${arrow}`);
    await expect(line).toHaveValue(`=${range}`, { timeout: 2000 });
    await page.keyboard.press(`Control+Shift+${arrow}`);
    await expect(line).toHaveValue(`=${range}`);
    await page.keyboard.press(`Control+${arrow}`);
    await expect(line).toHaveValue(`=${end}`, { timeout: 2000 });
    await page.keyboard.press("Escape");
    await expect(grid).toBeFocused();
  }
});

test("Calc restores the incoming axis through a merge and skips hidden neighbors", /** Verifies actual sheet commands and keyboard paths in both directions. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await prepareMergedGrid(page);
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^B4(?:\s|$)/ }).click();
  for (const [key, address] of [
    ["ArrowRight", "C3:D4"],
    ["ArrowRight", "F4"],
    ["ArrowLeft", "C3:D4"],
    ["ArrowDown", "C6"],
    ["ArrowRight", "D6"],
    ["ArrowUp", "C3:D4"],
    ["ArrowUp", "D2"],
    ["ArrowDown", "C3:D4"],
    ["ArrowLeft", "B3"],
    ["Shift+ArrowRight", "B3:D4"],
    ["Shift+ArrowRight", "B3:F4"],
    ["Shift+ArrowLeft", "B3:D4"],
    ["Shift+ArrowLeft", "B3:B4"],
    ["Shift+ArrowDown", "B3:B6"],
    ["Shift+ArrowUp", "B3:B4"],
    ["Shift+ArrowUp", "B3"],
    ["ArrowDown", "B4"],
    ["Tab", "C3:D4"],
    ["Tab", "F4"],
    ["Enter", "B6"],
    ["Shift+Enter", "B4"],
    ["Tab", "C3:D4"],
    ["Shift+Tab", "B4"],
    ["Enter", "B6"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(name).toHaveValue(address, { timeout: 2000 });
  }
});

test("Calc traversal keeps the marked rectangle through input and reverse wrapping", /** Checks row-major and column-major mark navigation. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  const first = grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  const last = grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ });
  await first.click();
  await last.click({ modifiers: ["Shift"] });
  await expect(name).toHaveValue("B2:C3");
  let value = 0;
  for (const [key, col, row] of [
    ["Shift+Tab", 2, 2],
    ["Tab", 1, 1],
    ["Shift+Enter", 2, 2],
    ["Enter", 1, 1],
    ["Tab", 2, 1],
    ["Tab", 1, 2],
    ["Enter", 2, 1],
    ["Shift+Enter", 1, 2],
  ] as const) {
    await page.keyboard.press(String(++value));
    await page.keyboard.press(key);
    await expect(grid).toHaveAttribute("aria-activedescendant", new RegExp(`-0-${col}-${row}$`), {
      timeout: 2500,
    });
    await expect(first).toHaveAttribute("aria-selected", "true", { timeout: 2500 });
    await expect(last).toHaveAttribute("aria-selected", "true", { timeout: 2500 });
    await expect(name).toHaveValue("B2:C3", { timeout: 2500 });
    await expect(grid).toBeFocused();
  }
  for (const address of ["B2 5", "C2 8", "B3 7", "C3 4"])
    await expect(grid.getByRole("gridcell", { name: address, exact: true })).toBeVisible({
      timeout: 2500,
    });
});

test("Calc traversal remembers the original input column until ordinary movement", /** Checks live input focus and sequence termination. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ }).click();
  for (const [key, expected] of [
    ["Shift+Tab", "B3"],
    ["Shift+Enter", "C2"],
    ["Tab", "D2"],
    ["Tab", "E2"],
    ["Enter", "C3"],
    ["Tab", "D3"],
    ["ArrowRight", "E3"],
    ["Enter", "E4"],
  ] as const) {
    if (key !== "ArrowRight") await page.keyboard.press("5");
    await page.keyboard.press(key);
    await expect(name).toHaveValue(expected, { timeout: 2500 });
    await expect(grid).toBeFocused();
  }
});

test("Calc moves the cursor while preserving a marked range for one shortcut", /** Checks temporary ADD behavior through the grid dispatcher. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const origin = grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  const end = grid.getByRole("gridcell", { name: /^C2(?:\s|$)/ });
  await origin.click();
  await page.keyboard.press("Shift+ArrowRight");
  await page.keyboard.press("Control+Alt+Shift+Home");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-0-1$/);
  await expect(origin).toHaveAttribute("aria-selected", "true");
  await expect(end).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowDown");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-0-2$/);
  await expect(end).toHaveAttribute("aria-selected", "false");
});

test("Alt+Enter fills the marked rectangle once and continues from the input cell", /** Checks block input, relative references and history. @param fixtures - Browser. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  const cells = ["B2", "C2", "B3", "C3"].map((address) =>
    grid.getByRole("gridcell", { name: new RegExp("^" + address + "(?:\\s|$)") }),
  );
  const [first, , , last] = cells;
  if (!first || !last) throw Error("Missing range endpoints");
  await first.click();
  await last.click({ modifiers: ["Shift"] });
  await page.keyboard.type("27");
  await page.keyboard.press("Alt+Enter");
  for (const cell of cells) await expect(cell).toHaveText("27", { timeout: 3000 });
  await expect(name).toHaveValue("B2:C3");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
  await expect(grid).toBeFocused();
  await page.keyboard.press("Control+z");
  for (const cell of cells) await expect(cell).toHaveText("");
  await page.keyboard.press("Control+y");
  for (const cell of cells) await expect(cell).toHaveText("27");
  await first.click();
  await last.click({ modifiers: ["Shift"] });
  await page.keyboard.type("=ROW(A1)*10+COLUMN(A1)");
  await page.keyboard.press("Alt+Enter");
  for (const [i, cell] of cells.entries())
    await expect(cell).toHaveText(String([11, 12, 21, 22][i]));
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
  const line = page.getByRole("textbox", { name: "Input line", exact: true });
  await line.fill("block");
  await line.press("Alt+Enter");
  for (const cell of cells) await expect(cell).toHaveText("block");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-2$/);
  await page.keyboard.press("F2");
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type("edited");
  await page.keyboard.press("Shift+Alt+Enter");
  for (const cell of cells) await expect(cell).toHaveText("edited");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
});

test("Right accepts the common AutoInput prefix before grid travel", /** Checks real selected text and subsequent typing. @param fixtures - Browser. @param fixtures.page - Calc view. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  for (const value of ["Simple", "Sing"]) {
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  await page.keyboard.type("S");
  const editor = page.getByRole("textbox", { name: "Edit cell A3" });
  await expect(editor).toHaveValue("Si");
  await page.keyboard.press("ArrowRight");
  await expect(editor).toBeFocused({ timeout: 2000 });
  await page.keyboard.type("ze");
  await page.keyboard.press("ArrowRight");
  await expect(grid.getByRole("gridcell", { name: /^A3 / })).toHaveText("Size");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-2$/);
});

test("Calc hiding the current column or row enters a merge along the incoming axis", /** Exercises both hide commands and the next physical arrow. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("C3:D4");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  for (const [cell, axis, key, next] of [
    ["B4", "Columns", "ArrowRight", "E4"],
    ["D2", "Rows", "ArrowDown", "D5"],
  ] as const) {
    await grid.getByRole("gridcell", { name: new RegExp("^" + cell + "(?:\\s|$)") }).click();
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
    await expect(name).toHaveValue("C3:D4", { timeout: 2000 });
    await page.keyboard.press(key);
    await expect(name).toHaveValue(next, { timeout: 2000 });
  }
});

test("Calc Shift Home and End select from the merged origin", /** Checks fixed origin and reversal through the grid. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid"),
    name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await grid.getByRole("gridcell", { name: /^G2(?:\s|$)/ }).click();
  await page.keyboard.type("7");
  await page.keyboard.press("Enter");
  await name.fill("C3:D4");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  await grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ }).click();
  for (const [key, address] of [
    ["Shift+Home", "A3:D4"],
    ["Shift+End", "C3:G4"],
    ["Shift+ArrowLeft", "C3:F4"],
    ["Control+Shift+Home", "A1:D4"],
    ["Shift+End", "C3:G4"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(name).toHaveValue(address, { timeout: 2500 });
  }
});

test("Calc Shift arrows reveal the unchanged selection edge behind hidden rows and columns", /** Drives hide commands and scrolls the active range out of view. @param fixtures - Fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  for (const [axis, range] of [
    ["Columns", "A1:C1"],
    ["Rows", "D1:D3"],
  ] as const) {
    await name.fill(range);
    await name.press("Enter");
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
  }
  const first = grid.getByRole("gridcell", { name: "D4", exact: true });
  await first.click();
  await page.mouse.wheel(1050, 960);
  await expect(first).not.toBeInViewport({ timeout: 2500 });
  await page.keyboard.press("Shift+ArrowUp");
  await expect(first).toBeInViewport({ ratio: 0.99, timeout: 2500 });
  await expect(name).toHaveValue("D4");
  await page.keyboard.press("Shift+ArrowDown");
  await expect(name).toHaveValue("D4:D5");
  const last = grid.getByRole("gridcell", { name: "D5", exact: true });
  await last.hover();
  await page.mouse.wheel(1050, 960);
  await expect(last).not.toBeInViewport({ timeout: 2500 });
  await page.keyboard.press("Shift+ArrowLeft");
  await expect(last).toBeInViewport({ ratio: 0.99, timeout: 2500 });
  await expect(name).toHaveValue("D4:D5");
  await page.keyboard.press("Shift+ArrowUp");
  await expect(first).toBeInViewport({ ratio: 0.99, timeout: 2500 });
  const original = await first.boundingBox();
  await first.hover();
  await page.mouse.wheel(19, 9);
  await expect.poll(() => first.boundingBox(), { timeout: 2500 }).not.toEqual(original);
  await page.keyboard.press("Shift+ArrowLeft");
  await expect.poll(() => first.boundingBox(), { timeout: 2500 }).toEqual(original);
  await expect(name).toHaveValue("D4");
});

test("Calc marked travel wraps over merged cells and hidden rows and columns", /** Moves in both directions without losing the range. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("C2:D3");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  await grid.getByRole("gridcell", { name: "E4", exact: true }).click();
  for (const axis of ["Columns", "Rows"]) {
    if (axis === "Rows") await grid.getByRole("gridcell", { name: "B4", exact: true }).click();
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
  }
  await name.fill("B2:F5");
  await name.press("Enter");
  for (const [key, col, row] of [
    ["Tab", 2, 1],
    ["Tab", 5, 1],
    ["Tab", 1, 2],
    ["Tab", 5, 2],
    ["Tab", 1, 4],
    ["Shift+Tab", 5, 2],
    ["Enter", 5, 4],
    ["Enter", 1, 1],
    ["Shift+Tab", 5, 4],
    ["Shift+Enter", 5, 2],
    ["Shift+Enter", 5, 1],
    ["Shift+Enter", 3, 4],
  ] as const) {
    await page.keyboard.press(key);
    await expect(grid).toHaveAttribute("aria-activedescendant", new RegExp(`-0-${col}-${row}$`), {
      timeout: 2000,
    });
    await expect(name).toHaveValue("B2:F5", { timeout: 2000 });
  }
});

test("Calc traversal keeps the Tab origin when a right arrow cannot move", /** ScTabView::SetCursor skips CursorPosChanged at the same address. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("XFC2");
  await name.press("Enter");
  await page.keyboard.press("Tab");
  await expect(name).toHaveValue("XFD2", { timeout: 2000 });
  await page.keyboard.press("ArrowRight");
  await expect(name).toHaveValue("XFD2", { timeout: 2000 });
  await page.keyboard.press("Enter");
  await expect(name).toHaveValue("XFC3", { timeout: 2000 });
});

test("Calc cycles a marked merge past hidden rows and columns in both directions", /** Checks row and column walks through the visible anchor cells. @param fixtures - Browser fixture. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("C3:D12");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  const merged = grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ });
  await expect(merged).toHaveAttribute("aria-colspan", "2");
  await expect(merged).toHaveAttribute("aria-rowspan", "10");
  await grid.getByRole("gridcell", { name: /^E5(?:\s|$)/ }).click();
  for (const command of ["Format", "Columns", "Hide Columns"])
    await page.getByRole("menuitem", { name: command, exact: true }).click();
  await name.fill("B5:B12");
  await name.press("Enter");
  for (const command of ["Format", "Rows", "Hide Rows"])
    await page.getByRole("menuitem", { name: command, exact: true }).click();

  await name.fill("B3:F13");
  await name.press("Enter");
  const first = grid.getByRole("gridcell", { name: /^B3(?:\s|$)/ });
  const last = grid.getByRole("gridcell", { name: /^F13(?:\s|$)/ });
  await expect(grid).toBeFocused();
  for (const [key, path] of [
    ["Tab", ["B3", "C3", "F3", "B4", "F4", "B13", "C13", "D13", "F13"]],
    ["Enter", ["B3", "B4", "B13", "C3", "C13", "D13", "F3", "F4", "F13"]],
  ] as const) {
    for (const reverse of [false, true]) {
      const targets = path.slice(1);
      if (reverse) targets.reverse();
      for (const address of [...targets, "B3"]) {
        const col = address.charCodeAt(0) - 65;
        const row = Number(address.slice(1)) - 1;
        await page.keyboard.press((reverse ? "Shift+" : "") + key);
        if (address === "F4") {
          await expect(grid).toHaveAttribute("aria-activedescendant", /-0-5-3$/);
          await name.fill("$B$3:$F$13");
          await name.press("Enter");
          await expect(grid).toBeFocused();
        }
        await expect(grid, key + " to " + address).toHaveAttribute(
          "aria-activedescendant",
          new RegExp("-0-" + col + "-" + row + "$"),
          { timeout: 2000 },
        );
        await expect(name).toHaveValue("B3:F13", { timeout: 2000 });
        await expect(first).toHaveAttribute("aria-selected", "true");
        await expect(last).toHaveAttribute("aria-selected", "true");
      }
    }
  }
  await page.keyboard.press("ArrowRight");
  await expect(name).toHaveValue("C3:D12");
  await expect(last).toHaveAttribute("aria-selected", "false");
});

test("Calc drag scrolling samples outside moves and stops at release", /** Checks the selection watchdog, reentry and mouseup against a real scroll viewport. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const cell = grid.getByRole("gridcell", { name: "B2", exact: true });
  await cell.hover();
  const rect = await grid.boundingBox();
  if (!rect) throw Error("Missing Calc grid");
  const x = rect.x + 155,
    y = rect.y + rect.height + 4;
  const scroll = /** Reads the current native scroll projection. @returns Grid top offset. */ () =>
    grid.evaluate(
      /** Reads the element. @param element - Worksheet. @returns Pixels. */ (element) =>
        element.scrollTop,
    );
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.mouse.down();
  await page.mouse.move(x, y);
  const first = await scroll();
  expect(first).toBeGreaterThan(0);
  await page.mouse.move(x + 2, y + 1);
  await page.mouse.move(x + 4, y + 2);
  expect(await scroll()).toBe(first);
  await page.clock.runFor(300);
  expect(await scroll()).toBeGreaterThan(first);
  await page.mouse.move(x, rect.y + 80);
  const inside = await scroll();
  await page.clock.runFor(400);
  expect(await scroll()).toBe(inside);
  await page.mouse.move(x, y);
  const beforeRelease = await scroll();
  expect(beforeRelease).toBeGreaterThan(inside);
  await page.mouse.up();
  await page.clock.runFor(400);
  expect(await scroll()).toBe(beforeRelease);
});

test("Calc keeps the block drop frame under the pointer during edge scrolling", /** Verifies the actual copied destination against the live row beneath the handle. @param fixtures - Browser fixtures. @param fixtures.page - Calc frame. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "B3", exact: true }).click();
  await page.keyboard.type("22");
  await page.keyboard.press("Enter");
  await grid.getByRole("gridcell", { name: "A2", exact: true }).click();
  const source = grid.getByRole("gridcell", { name: "B3 22", exact: true });
  await source.click({ modifiers: ["Shift"] });
  await source.hover();
  const cell = await source.boundingBox(),
    bounds = await grid.boundingBox();
  if (!cell || !bounds) throw Error("Missing marked block");
  const x = cell.x + cell.width / 2,
    y =
      bounds.y +
      (await grid.evaluate(
        /** Measures the last body pixel before the scrollbar. @param element - Grid. @returns Pixels. */ (
          element,
        ) => element.clientTop + element.clientHeight,
      )) -
      8;
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.mouse.down();
  await page.mouse.move(x, y);
  await expect(grid).toHaveCSS("cursor", "move");
  await page.keyboard.down("ControlOrMeta");
  await expect(grid).toHaveCSS("cursor", "copy");
  await page.clock.runFor(150);
  const frame = await page.locator("[data-calc-drag-rect] > div").boundingBox();
  if (!frame) throw Error("Missing drop frame");
  expect(frame.y + frame.height).toBeGreaterThan(y);
  expect(frame.y + frame.height - cell.height).toBeLessThanOrEqual(y);
  const target = await page.evaluate(
    /** Reads the actual row under the drag handle. @param point - Client coordinates. @returns Cell label. */ (
      point,
    ) =>
      document
        .elementFromPoint(point.x, point.y)
        ?.closest('[role="gridcell"]')
        ?.getAttribute("aria-label"),
    { x, y },
  );
  expect(target).toMatch(/^B\d+$/u);
  await page.mouse.up();
  await page.keyboard.up("ControlOrMeta");
  await page.clock.resume();
  await expect(grid.getByRole("gridcell", { name: target + " 22", exact: true })).toBeVisible();
});

for (const subtract of [false, true])
  test(`Calc shrinks the last ${subtract ? "subtracted" : "added"} rectangle without changing prior marks`, /** Checks extension and reversal after a physical release. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    /** Gets one cell in the active sheet. @param name - Cell reference. @returns Grid cell. */
    const cell = (name: string) => grid.getByRole("gridcell", { name, exact: true });
    await cell("A1").click();
    await cell(subtract ? "H8" : "B2").click({ modifiers: ["Shift"] });
    await page.keyboard.down("ControlOrMeta");
    await cell("D4").hover();
    await page.mouse.down();
    await cell("G7").hover();
    await page.mouse.up();
    await page.keyboard.up("ControlOrMeta");
    await expect(cell("G7")).toHaveAttribute("aria-selected", String(!subtract), { timeout: 2000 });
    await cell("E5").click({ modifiers: ["ControlOrMeta", "Shift"] });
    await expect(cell("D4")).toHaveAttribute("aria-selected", String(!subtract));
    await expect(cell("E5")).toHaveAttribute("aria-selected", String(!subtract));
    await expect(cell("G7")).toHaveAttribute("aria-selected", String(subtract), { timeout: 2000 });
    await expect(cell("A1")).toHaveAttribute("aria-selected", "true");
    await cell("C3").click({ modifiers: ["Shift"] });
    await expect(cell("C3")).toHaveAttribute("aria-selected", String(!subtract));
    await expect(cell("E5")).toHaveAttribute("aria-selected", String(subtract));
    await expect(cell("B2")).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Shift+ArrowRight");
    await expect(cell("C3")).toHaveAttribute("aria-selected", String(subtract), { timeout: 2000 });
    await expect(cell("D4")).toHaveAttribute("aria-selected", String(!subtract));
    await expect(cell("A1")).toHaveAttribute("aria-selected", "true");
  });

for (const draft of ["abcdefgh", "=B2+12345", "abcdefghijklmnopqrstuvwxyz0123456789"])
  test(`Calc places the edit caret at the double click for ${draft}`, /** Compare initial placement with a single click in the live EditView. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
    await cell.click();
    await page.keyboard.type(draft);
    await page.keyboard.press("Enter");
    const box = await cell.boundingBox();
    if (!box) throw Error("Missing A1");
    const x = box.x + 16,
      y = box.y + box.height / 2;
    await page.mouse.dblclick(x, y);
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    await expect(editor).toBeFocused();
    /** Reads the collapsed UTF-16 position in either plain text or formatted formula runs. @param element - Active editor. @returns Insertion point. */
    function offset(element: HTMLElement | SVGElement): number {
      if (element instanceof HTMLInputElement) return element.selectionStart ?? -1;
      const selection = element.ownerDocument.getSelection();
      if (!selection?.isCollapsed || !selection.focusNode || !element.contains(selection.focusNode))
        return -1;
      const range = element.ownerDocument.createRange();
      range.selectNodeContents(element);
      range.setEnd(selection.focusNode, selection.focusOffset);
      return range.toString().length;
    }
    const initial = await editor.evaluate(offset);
    await page.keyboard.type("7");
    const line = page.getByRole("textbox", { name: "Input line" });
    const changed = await line.inputValue();
    await page.keyboard.press("Escape");
    await page.keyboard.press("F2");
    await expect(editor).toBeFocused();
    expect(await editor.evaluate(offset)).toBe(draft.length);
    await page.keyboard.press("Home");
    await page.mouse.click(x, y);
    const clicked = await editor.evaluate(offset);
    expect(clicked).toBeGreaterThan(0);
    expect(clicked).toBeLessThan(draft.length);
    expect(initial).toBe(clicked);
    expect(changed).toBe(draft.slice(0, clicked) + "7" + draft.slice(clicked));
  });

test("Calc continues a single Ctrl click with Shift and arrows", /** Checks the two isolated cells from i3875 and the active block anchor without a drag. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  /** Locates one empty spreadsheet cell. @param name - Address. @returns Visible cell. */
  const cell = (name: string) => grid.getByRole("gridcell", { name, exact: true });
  await cell("B2").click();
  await cell("E5").click({ modifiers: ["ControlOrMeta"] });
  await expect(cell("B2")).toHaveAttribute("aria-selected", "true");
  await expect(cell("E5")).toHaveAttribute("aria-selected", "true");
  await expect(cell("D4")).toHaveAttribute("aria-selected", "false");
  await cell("G7").click({ modifiers: ["Shift"] });
  await expect(cell("G7")).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Shift+ArrowLeft");
  await expect(cell("G7")).toHaveAttribute("aria-selected", "false");
  await expect(cell("F7")).toHaveAttribute("aria-selected", "true");
  await expect(cell("B2")).toHaveAttribute("aria-selected", "true");
  await cell("E5").click({ modifiers: ["ControlOrMeta"] });
  await expect(cell("E5")).toHaveAttribute("aria-selected", "false");
  await expect(cell("F7")).toHaveAttribute("aria-selected", "true");
  await expect(cell("B2")).toHaveAttribute("aria-selected", "true");
});

test("Calc cycles disjoint marks across a merge and a hidden row", /** Checks ScTable::GetNextPos in both orders after adding an isolated cell. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  /** Looks up a visible grid cell including one with numeric content. @param address - Address. @returns Visible cell. */
  const cell = (address: string) =>
    grid.getByRole("gridcell", { name: new RegExp("^" + address + "(?:\\s|$)") });
  await name.fill("C2:D3");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  await cell("B4").click();
  for (const command of ["Format", "Rows", "Hide Rows"])
    await page.getByRole("menuitem", { name: command, exact: true }).click();
  await name.fill("B2:D5");
  await name.press("Enter");
  await cell("F3").click({ modifiers: ["ControlOrMeta"] });
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-5-2$/);
  await page.keyboard.press("7");
  for (const [key, col, row] of [
    ["Tab", 1, 4],
    ["Shift+Tab", 5, 2],
    ["Enter", 1, 1],
    ["Enter", 1, 2],
    ["Enter", 1, 4],
    ["Enter", 2, 1],
    ["Enter", 2, 4],
    ["Enter", 3, 4],
    ["Enter", 5, 2],
    ["Shift+Enter", 3, 4],
    ["Tab", 1, 1],
    ["Tab", 2, 1],
    ["Tab", 1, 2],
    ["Tab", 5, 2],
    ["Shift+Tab", 1, 2],
    ["Shift+Tab", 2, 1],
  ] as const) {
    await page.keyboard.press(key);
    await expect(grid).toHaveAttribute("aria-activedescendant", new RegExp(`-0-${col}-${row}$`), {
      timeout: 2000,
    });
    await expect(cell("F3")).toHaveAttribute("aria-selected", "true");
    await expect(cell("B2")).toHaveAttribute("aria-selected", "true");
    await expect(cell("E3")).toHaveAttribute("aria-selected", "false");
  }
  await expect(cell("F3")).toHaveText("7");
});

test("Calc wraps marked travel across the viewport past a merged corner and hidden neighbors", /** Checks both travel orders against visible targets at opposite ends of a selection. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  /** Moves through the name box. @param address - Sheet range. @returns Completion. */
  async function select(address: string) {
    await name.fill(address);
    await name.press("Enter");
  }
  await select("AA99:AB100");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  for (const [address, axis] of [
    ["Z98", "Columns"],
    ["Y98", "Rows"],
  ] as const) {
    await select(address);
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
  }
  await select("B2:AB100");
  for (const [key, address, col, row] of [
    ["Shift+Tab", "Y100", 24, 99],
    ["Tab", "B2", 1, 1],
    ["Shift+Enter", "AB97", 27, 96],
    ["Enter", "B2", 1, 1],
  ] as const) {
    await page.keyboard.press(key);
    await expect(grid).toHaveAttribute("aria-activedescendant", new RegExp(`-0-${col}-${row}$`), {
      timeout: 2000,
    });
    await expect(grid.getByRole("gridcell", { name: address, exact: true })).toBeInViewport({
      ratio: 0.99,
      timeout: 2000,
    });
    await expect(name).toHaveValue("B2:AB100");
    if (key.startsWith("Shift+")) {
      await select("B2:AB100");
      await expect(grid.getByRole("gridcell", { name: "B2", exact: true })).toBeInViewport({
        ratio: 0.99,
      });
      // The next Tab or Enter must still wrap from the distant cell.
    }
  }
});

for (const multiline of [false, true])
  test(`Calc preserves the caret at edit line boundaries multiline=${multiline}`, /** Checks the edge of the first and last paragraphs in EditView. @param fixtures - Browser fixtures. @param fixtures.page - Sheet frame. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }),
      editor = page.getByRole("textbox", { name: "Edit cell A1" }),
      line = page.getByRole("textbox", { name: "Input line" });
    await cell.click();
    await page.keyboard.press("F2");
    await page.keyboard.type("123456");
    if (multiline) {
      await page.keyboard.press("Control+Enter");
      await page.keyboard.type("123XYZ");
    }
    await expect(line).toHaveValue(multiline ? "123456\n123XYZ" : "123456");
    for (const key of ["Home", "ArrowRight", "ArrowRight", "ArrowDown"])
      await page.keyboard.press(key);
    await page.keyboard.type("7");
    await expect(line).toHaveValue(multiline ? "123456\n1273XYZ" : "1273456", { timeout: 1500 });
    if (multiline) await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.type("8");
    await expect(editor).toBeFocused();
    await expect(line).toHaveValue(multiline ? "1238456\n1273XYZ" : "12783456", { timeout: 1500 });
    await page.keyboard.press("Escape");
  });

test("Calc double click edits the second line of a committed cell", /** Checks insertion at the hit line, selection replacement, and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Sheet frame. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }),
    editor = page.getByRole("textbox", { name: "Edit cell A1" }),
    line = page.getByRole("textbox", { name: "Input line" });
  await cell.click();
  await page.keyboard.press("F2");
  await page.keyboard.type("first");
  await page.keyboard.press("Control+Enter");
  await page.keyboard.type("second");
  await page.keyboard.press("Enter");
  const box = await cell.boundingBox();
  if (!box) throw Error("Missing multiline cell");
  expect(box.height).toBeGreaterThan(25);
  await page.mouse.dblclick(box.x + 4, box.y + box.height * 0.75);
  await expect(editor).toBeFocused();
  await page.keyboard.type("X");
  await expect(line).toHaveValue("first\nXsecond", { timeout: 1800 });
  await page.keyboard.press("Shift+End");
  await page.keyboard.type("Y");
  await expect(line).toHaveValue("first\nXY", { timeout: 1800 });
  await page.keyboard.press("Escape");
  await page.keyboard.press("F2");
  await expect(line).toHaveValue("first\nsecond", { timeout: 1800 });
});

test("Calc keeps blank paragraphs and a backward edit selection", /** Checks insertion after consecutive breaks and editing across the final line. @param fixtures - Browser fixtures. @param fixtures.page - Sheet frame. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  const line = page.getByRole("textbox", { name: "Input line" });
  await page.keyboard.press("F2");
  await page.keyboard.type("one");
  await page.keyboard.press("Control+Enter");
  await page.keyboard.press("Control+Enter");
  await page.keyboard.type("three");
  await expect(line).toHaveValue("one\n\nthree", { timeout: 1800 });
  await page.keyboard.press("Shift+Home");
  await page.keyboard.press("Shift+ArrowDown");
  await page.keyboard.type("X");
  await expect(line).toHaveValue("one\n\nX", { timeout: 1800 });
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("End");
  await page.keyboard.press("Delete");
  await expect(line).toHaveValue("one\nX", { timeout: 1800 });
  await page.keyboard.press("Control+End");
  await page.keyboard.type("Y");
  await expect(line).toHaveValue("one\nXY", { timeout: 1800 });
});

test("Calc Alt+Down opens the data selection list before row sizing", /** Checks the original grid accelerator after committing an edited cell. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await page.keyboard.type("Apple");
  await page.keyboard.press("Enter");
  const row = grid.getByRole("rowheader", { name: "Row 2", exact: true });
  const before = await row.boundingBox();
  await page.keyboard.press("Alt+ArrowDown");
  const list = page.getByRole("listbox", { name: "Selection list values" });
  await expect(list.getByRole("option", { name: "Apple" })).toBeVisible({ timeout: 2500 });
  expect((await row.boundingBox())?.height).toBe(before?.height);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(grid.getByRole("gridcell", { name: "A2 Apple" })).toBeVisible({ timeout: 2500 });
});

for (const wrapped of [false, true])
  test(`Calc grows the live editor through visible rows wrapped=${wrapped}`, /** Checks the live draft before commit and after cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }),
      editor = page.getByRole("textbox", { name: "Edit cell A1" });
    await cell.click();
    if (wrapped) await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
    await page.keyboard.press("F2");
    await page.keyboard.type("first");
    const base = await cell.boundingBox(),
      initial = await editor.boundingBox();
    if (!base || !initial) throw Error("Missing editor");
    if (wrapped) await page.keyboard.type(" second third fourth fifth");
    else await page.keyboard.press("Control+Enter");
    const grown = await editor.boundingBox();
    if (!grown) throw Error("Missing draft");
    expect(grown.height).toBeGreaterThanOrEqual(initial.height + base.height);
    expect((await cell.boundingBox())?.height).toBe(base.height);
    expect(
      await editor.evaluate(
        /** Reads internal vertical overflow. @param el - Active surface. @returns Clipped height. */ (
          el,
        ) => el.scrollHeight - el.clientHeight,
      ),
    ).toBeLessThanOrEqual(3);
    await page.keyboard.press("Backspace");
    expect((await editor.boundingBox())?.height).toBe(grown.height);
    await page.keyboard.press("Escape");
    await expect(cell).toHaveText("");
    await page.keyboard.press("F2");
    expect((await editor.boundingBox())?.height).toBe(initial.height);
  });

test("Calc grows the live editor up to the worksheet edge", /** Checks overflow at the bottom of a short pane. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 960, height: 520 });
  await page.goto("/calc");
  const grid = page.getByRole("grid"),
    editor = page.getByRole("textbox", { name: "Edit cell A1" });
  await page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  await page.keyboard.press("F2");
  await page.keyboard.type("a");
  for (let n = 0; n < 24; n++) await page.keyboard.press("Control+Enter");
  const frame = await grid.boundingBox(),
    box = await editor.boundingBox();
  if (!frame || !box) throw Error("Missing worksheet");
  expect(box.y + box.height).toBeLessThanOrEqual(frame.y + frame.height + 1);
  expect(box.y + box.height).toBeGreaterThan(frame.y + frame.height - 24);
  await expect(editor).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(editor).toHaveCount(0);
});

for (const [key, expected] of [
  ["Home", "aaaaaaa bbbbbbb Xccccccc"],
  ["End", "aaaaaaaX bbbbbbb ccccccc"],
  ["ArrowUp", "aaaaaaa bbXbbbbb ccccccc"],
  ["ArrowDown", "aaaaaaa bbXbbbbb ccccccc"],
  ["Shift+End", "aaX bbbbbbb ccccccc"],
  ["Shift+Home", "aaaaaaa bbbbbbb X"],
  ["Shift+ArrowUp", "aaaaaaa bbXccccc"],
  ["Shift+ArrowDown", "aaXbbbbb ccccccc"],
  ["Control+ArrowUp", "aaaaaaa bbXbbbbb ccccccc"],
  ["Control+Shift+ArrowDown", "aaXbbbbb ccccccc"],
  ["Control+Home", "Xaaaaaaa bbbbbbb ccccccc"],
  ["Control+End", "aaaaaaa bbbbbbb cccccccX"],
] as const)
  test(`Calc moves within soft-wrapped lines with ${key}`, /** Tests real editor movement and replacement without paragraph breaks. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
    await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
    await page.keyboard.press("F2");
    await page.keyboard.type("aaaaaaa bbbbbbb ccccccc");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    await expect(editor).toBeFocused();
    if (key.endsWith("ArrowUp")) {
      for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowLeft");
    } else if (!key.endsWith("Home")) {
      await page.keyboard.press("Control+Home");
      for (let i = 0; i < 2; i++) await page.keyboard.press("ArrowRight");
    }
    await page.keyboard.press(key);
    await page.keyboard.type("X");
    await expect(page.getByRole("textbox", { name: "Input line" })).toHaveValue(expected, {
      timeout: 1000,
    });
  });

for (const columns of [false, true]) {
  test(`Calc arrows preserve the visible axis of a hidden merge origin columns=${columns}`, /** Checks the address and visible focus while traversing the remaining part of a merge. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await name.fill("C3:D4");
    await name.press("Enter");
    await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
    await grid.getByRole("gridcell", { name: columns ? "C2" : "B3", exact: true }).click();
    const axis = columns ? "Columns" : "Rows";
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
    const start = columns ? "D2" : "B4";
    await grid.getByRole("gridcell", { name: start, exact: true }).click();
    const forward = columns ? "ArrowDown" : "ArrowRight";
    const reverse = columns ? "ArrowUp" : "ArrowLeft";
    for (const [key, address] of [
      [forward, "C3:D4"],
      [forward, columns ? "D5" : "E4"],
      [reverse, "C3:D4"],
      [reverse, start],
      ["Shift+" + forward, columns ? "C2:D4" : "B3:D4"],
    ] as const) {
      await page.keyboard.press(key);
      await expect(name).toHaveValue(address, { timeout: 2000 });
      if (address === "C3:D4") {
        const id = await grid.getAttribute("aria-activedescendant");
        await expect(grid.locator(`[id="${id}"]`)).toBeInViewport();
      }
    }
  });
}

for (const columns of [false, true]) {
  test(`Calc whole axis reversal crosses a merge and a hidden gap columns=${columns}`, /** Checks keyboard extension and contraction without moving the active cell. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await name.fill("D4:E5");
    await name.press("Enter");
    await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
    const axis = columns ? "Columns" : "Rows";
    await grid.getByRole("gridcell", { name: "C3", exact: true }).click();
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
    await grid.getByRole("gridcell", { name: "B2", exact: true }).click();
    const mac = await page.evaluate(() => /Mac/.test(navigator.platform));
    await page.keyboard.press(columns ? (mac ? "Alt+Space" : "Control+Space") : "Shift+Space");
    const initial = await name.inputValue();
    const reverse = columns ? "Shift+ArrowLeft" : "Shift+ArrowUp";
    const outside = grid.getByRole("gridcell", { name: columns ? "E2" : "B5", exact: true });
    await page.keyboard.press(columns ? "Shift+ArrowRight" : "Shift+ArrowDown");
    await expect(outside).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press(reverse);
    await expect(outside).toHaveAttribute("aria-selected", "false");
    await expect(name).not.toHaveValue(initial);
    await page.keyboard.press(reverse);
    await expect(name).toHaveValue(initial);
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
    await page.keyboard.press(columns ? "ArrowRight" : "ArrowDown");
    await expect(name).toHaveValue(columns ? "D2" : "B4");
  });
}

for (const keep of [false, true]) {
  test(`Calc Scroll Lock moves the viewport independently of the cell cursor (keep selection: ${keep})`, /** Checks the browser key indicator, visible cell geometry and normal travel on release. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid", { name: "Spreadsheet" });
    const cell = grid.getByRole("gridcell", { name: "C7", exact: true });
    await cell.click();
    if (keep) await page.keyboard.press("Shift+ArrowRight");
    const before = await cell.boundingBox();
    if (!before) throw new Error("Missing C7");
    for (const key of ["ArrowDown", "ArrowRight"]) {
      await grid.dispatchEvent("keydown", {
        key,
        modifierScrollLock: true,
        ctrlKey: keep,
        shiftKey: keep,
        altKey: keep,
      });
    }
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-6$/);
    await expect
      .poll(async () => Math.round((await cell.boundingBox())?.y ?? -1))
      .toBe(Math.round(before.y - before.height));
    await expect
      .poll(async () => Math.round((await cell.boundingBox())?.x ?? -1))
      .toBe(Math.round(before.x - before.width));
    if (keep)
      await expect(grid.getByRole("gridcell", { name: "D7", exact: true })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("D7");
  });
}

test("Calc Scroll Lock preserves the typed formula and its active reference", /** Checks scrolling, range expansion and release in the real editor. @param fixtures - Browser fixtures. @param fixtures.page - Calc document. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const cell = grid.getByRole("gridcell", { name: "C7", exact: true });
  await cell.click();
  await page.keyboard.press("=");
  const editor = page.getByRole("textbox", { name: "Edit cell C7" });
  const before = await cell.boundingBox();
  if (!before) throw new Error("Missing C7");
  await editor.dispatchEvent("keydown", { key: "ArrowDown", modifierScrollLock: true });
  await expect(editor).toHaveValue("=");
  await expect
    .poll(async () => Math.round((await cell.boundingBox())?.y ?? -1))
    .toBe(Math.round(before.y - before.height));
  await page.keyboard.press("ArrowRight");
  await expect(editor).toHaveValue("=D7");
  await editor.dispatchEvent("keydown", { key: "PageDown", modifierScrollLock: true });
  await expect(editor).toBeFocused();
  await expect(editor).toHaveValue("=D7");
  await editor.dispatchEvent("keydown", { key: "PageUp", modifierScrollLock: true });
  await page.keyboard.press("Shift+ArrowRight");
  await expect(editor).toHaveValue("=D7:E7");
  await page.keyboard.press("Escape");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-6$/);
});

test("Calc traversal distinguishes input line paragraphs from reverse cell travel", /** Checks marked travel across input modes. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const line = page.getByRole("textbox", { name: "Input line", exact: true });
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
  await page.keyboard.press("Shift+ArrowRight");
  await page.keyboard.press("Shift+ArrowDown");
  await expect(name).toHaveValue("B2:C3");
  await line.click();
  await page.keyboard.type("first");
  await page.keyboard.press("Shift+Enter");
  await page.keyboard.type("second");
  await expect(line).toBeFocused();
  await expect(line).toHaveValue("first\nsecond");
  await page.keyboard.press("Shift+Tab");
  await expect(grid).toBeFocused();
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-2$/);
  await expect(name).toHaveValue("B2:C3");
  await page.keyboard.press("7");
  await page.keyboard.press("Shift+Enter");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-1$/);
  await page.keyboard.press("Shift+Tab");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
  await expect(line).toHaveValue("first\nsecond");
  await expect(name).toHaveValue("B2:C3");
});

test("Calc traversal keeps the block endpoint independent of the active cell", /** Checks ExpandBlock after marked travel. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
  await page.keyboard.press("Shift+ArrowRight");
  await page.keyboard.press("Shift+ArrowDown");
  await page.keyboard.press("Tab");
  for (const [key, range] of [
    ["Shift+ArrowRight", "B2:D3"],
    ["Shift+ArrowLeft", "B2:C3"],
    ["Shift+ArrowUp", "B2:C2"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(name).toHaveValue(range, { timeout: 2500 });
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-1$/);
  }
  await page.keyboard.press("ArrowDown");
  await expect(name).toHaveValue("C3");
});

for (const destination of ["D4", "D4:F7", "AZ500"]) {
  test(`Calc address jumps focus the correct visible cursor at ${destination}`, /** Verifies merged anchors, selection and viewport following. @param fixtures - Browser session. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    /** Jumps through the position box. @param address - Target address. @returns Completion. */
    async function jump(address: string) {
      await name.fill(address);
      await name.press("Enter");
      await expect(grid).toBeFocused();
    }
    await jump("C3:D4");
    await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
    await jump("A1");
    await jump(destination);
    if (destination === "AZ500") {
      await expect(grid.getByRole("gridcell", { name: "AZ500", exact: true })).toBeInViewport({
        ratio: 1,
        timeout: 1800,
      });
      await jump("D4");
    }
    await expect(name).toHaveValue(destination === "D4:F7" ? destination : "C3:D4", {
      timeout: 1800,
    });
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-2$/, { timeout: 1800 });
    await expect(grid.getByRole("gridcell", { name: "C3", exact: true })).toBeInViewport({
      ratio: 1,
    });
    await page.keyboard.press("ArrowRight");
    await expect(name).toHaveValue("E3");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowDown");
    await expect(name).toHaveValue("C5");
  });
}

for (const top of [false, true]) {
  test(`Calc EditEngine word selection and deletion in ${top ? "the input line" : "a cell"}`, /** Exercises directional selection, word deletion and undo through the worksheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const line = page.getByRole("textbox", { name: "Input line" });
    await line.fill("alpha_beta.txt");
    await line.press("Enter");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press(top ? "Control+Shift+F2" : "F2");
    const editor = top ? line : page.getByRole("textbox", { name: "Edit cell A1" });
    await expect(editor).toBeFocused();
    await page.keyboard.press("Home");
    await page.keyboard.press("Control+ArrowRight");
    await page.keyboard.press("Control+ArrowRight");
    await page.keyboard.press("Control+Shift+ArrowRight");
    const selected = () =>
      editor.evaluate((el) =>
        el instanceof HTMLTextAreaElement
          ? el.value.slice(el.selectionStart, el.selectionEnd)
          : getSelection()?.toString(),
      );
    await expect.poll(selected, { timeout: 1500 }).toBe("beta");
    await page.keyboard.press("Control+Shift+ArrowLeft");
    await expect.poll(selected, { timeout: 1500 }).toBe("");
    await page.keyboard.press("Control+Shift+ArrowLeft");
    await expect.poll(selected, { timeout: 1500 }).toBe("_");
    await page.keyboard.type("-");
    await expect(line).toHaveValue("alpha-beta.txt");
    await page.keyboard.press("Control+Delete");
    await expect(line).toHaveValue("alpha-.txt", { timeout: 1500 });
    await page.keyboard.press("Control+Backspace");
    await expect(line).toHaveValue("alpha.txt", { timeout: 1500 });
    await page.keyboard.press("Enter");
    await expect(page.getByRole("gridcell", { name: "A1 alpha.txt", exact: true })).toBeVisible();
    await page.keyboard.press("Control+z");
    await expect(
      page.getByRole("gridcell", { name: "A1 alpha_beta.txt", exact: true }),
    ).toBeVisible();
  });

  test(`Calc EditEngine word travel across paragraph breaks in ${top ? "the input line" : "a cell"}`, /** Exercises the immediate forward transition, blank paragraph and reverse stop. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const line = page.getByRole("textbox", { name: "Input line" });
    await line.fill("one two\n\nnext line");
    await line.press("Enter");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press(top ? "Control+Shift+F2" : "F2");
    await expect(top ? line : page.getByRole("textbox", { name: "Edit cell A1" })).toBeFocused();
    for (const key of ["Control+Home", "Control+ArrowRight", "Control+ArrowRight"])
      await page.keyboard.press(key);
    await page.keyboard.type("X");
    await expect(line).toHaveValue("one two\nX\nnext line", { timeout: 1500 });
    await page.keyboard.press("Control+ArrowRight");
    await page.keyboard.press("Control+ArrowLeft");
    await page.keyboard.type("Y");
    await expect(line).toHaveValue("one two\nXY\nnext line", { timeout: 1500 });
    await page.keyboard.press("Control+Shift+Backspace");
    await expect(line).toHaveValue("one two\n\nnext line", { timeout: 1500 });
    await page.keyboard.press("Control+Shift+Delete");
    await expect(line).toHaveValue("one two\n", { timeout: 1500 });
    await page.keyboard.press("Escape");
    await expect(line).toHaveValue("one two\n\nnext line");
  });
}

test("Calc EditEngine word deletion joins paragraphs without eating the next word", /** Verifies DeleteLeftOrRight when WordRight advances beyond trailing spaces. @param fixtures - Browser fixtures. @param fixtures.page - Calc input. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  await line.fill("one   \nnext line");
  await line.evaluate((el: HTMLTextAreaElement) => el.setSelectionRange(3, 3));
  await line.press("Control+Delete");
  await expect(line).toHaveValue("one\nnext line", { timeout: 1500 });
  await line.press("Control+Delete");
  await expect(line).toHaveValue("onenext line", { timeout: 1500 });
  await expect(line).toHaveJSProperty("selectionStart", 3);
  await line.fill("   \nnext line");
  await line.press("Control+Home");
  await line.press("Control+Delete");
  await expect(line).toHaveValue("   next line", { timeout: 1500 });
  await expect(line).toHaveJSProperty("selectionStart", 3);
  await line.press("Control+Delete");
  await expect(line).toHaveValue("    line", { timeout: 1500 });
});

test("Calc EditEngine word movement reveals intermediate input lines", /** Checks explicit keyboard moves inside a collapsed formula bar. @param fixtures - Browser fixtures. @param fixtures.page - Calc input. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  await line.fill("item\n".repeat(20) + "last");
  await line.press("Control+End");
  await expect
    .poll(() => line.evaluate((el) => el.scrollTop), { timeout: 1500 })
    .toBeGreaterThan(300);
  await line.press("Control+Home");
  await expect(line).toHaveJSProperty("scrollTop", 0, { timeout: 1500 });
  for (let i = 0; i < 5; i++) await line.press("Control+ArrowRight");
  await expect(line).toHaveJSProperty("selectionStart", 25);
  await expect
    .poll(() => line.evaluate((el) => el.scrollTop), { timeout: 1500 })
    .toBeGreaterThan(85);
  await line.press("Control+Shift+ArrowLeft");
  await expect(line).toHaveJSProperty("selectionStart", 24);
  await expect.poll(() => line.evaluate((el) => el.scrollTop), { timeout: 1500 }).toBeLessThan(90);
});

for (const top of [false, true])
  for (const [modifier, middle] of [
    ["", ""],
    ["Control+", ""],
    ["", "1"],
  ] as const)
    test(`Calc EditEngine vertical travel in ${top ? "the input line" : "a cell"} with ${modifier || "plain"} arrows through a ${middle ? "short" : "blank"} line`, /** Verifies a stable column across a short or empty paragraph and both outer limits. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const line = page.getByRole("textbox", { name: "Input line" });
      await line.fill(`12345\n${middle}\n12345`);
      await line.press("Enter");
      await page.keyboard.press("ArrowUp");
      await page.keyboard.press(top ? "Control+Shift+F2" : "F2");
      await expect(top ? line : page.getByRole("textbox", { name: "Edit cell A1" })).toBeFocused();
      for (const key of [
        "Control+Home",
        "ArrowRight",
        "ArrowRight",
        modifier + "ArrowUp",
        modifier + "ArrowDown",
        top ? "Alt" : "Meta",
        modifier + "ArrowDown",
        modifier + "Shift+ArrowDown",
      ])
        await page.keyboard.press(key);
      await page.keyboard.type("X");
      await expect(line).toHaveValue(`12345\n${middle}\n12X345`, { timeout: 1500 });
      for (const key of ["Shift+ArrowUp", "Shift+ArrowUp", "Shift+ArrowUp"])
        await page.keyboard.press(modifier + key);
      await page.keyboard.type("Y");
      await expect(line).toHaveValue("123Y345", { timeout: 1500 });
    });

for (const top of [false, true])
  for (const reverse of [false, true])
    test(`Calc EditEngine character travel after ${reverse ? "backward" : "forward"} selection in ${top ? "the input line" : "a cell"}`, /** Checks the moving endpoint across graphemes and paragraph breaks. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const line = page.getByRole("textbox", { name: "Input line" });
      const original = "Ae\u0301\n😀B";
      await line.fill(original);
      await line.press("Enter");
      await page.keyboard.press("ArrowUp");
      await page.keyboard.press(top ? "Control+Shift+F2" : "F2");
      await expect(top ? line : page.getByRole("textbox", { name: "Edit cell A1" })).toBeFocused();
      const edge = reverse ? "Control+End" : "Control+Home";
      const step = reverse ? "ArrowLeft" : "ArrowRight";
      const back = reverse ? "ArrowRight" : "ArrowLeft";
      for (const key of [edge, "Shift+" + step, "Shift+" + step, back])
        await page.keyboard.press(key);
      await page.keyboard.type("X");
      await expect(line).toHaveValue(reverse ? "Ae\u0301\n😀XB" : "AXe\u0301\n😀B", {
        timeout: 1500,
      });
      for (const key of [edge, "Shift+" + step, "Shift+" + step, "Shift+" + step, step])
        await page.keyboard.press(key);
      await page.keyboard.type("Y");
      await expect(line).toHaveValue(reverse ? "Ae\u0301Y\n😀XB" : "AXe\u0301\nY😀B", {
        timeout: 1500,
      });
      await page.keyboard.press("Escape");
      await expect(line).toHaveValue(original);
    });

for (const [axis, key, range, reverse, contracted] of [
  ["Rows", "Shift+PageUp", "E2:E6", "Shift+ArrowDown", "E3:E6"],
  ["Columns", "Alt+Shift+PageUp", "B6:E6", "Shift+ArrowRight", "C6:E6"],
  ["Rows", "Control+Shift+ArrowUp", "E2:E6", "Shift+ArrowDown", "E3:E6"],
  ["Columns", "Control+Shift+ArrowLeft", "B6:E6", "Shift+ArrowRight", "C6:E6"],
] as const) {
  test(`Calc keeps the reached selection at a hidden sheet edge with ${key}`, /** Checks long movement, repeated boundary attempts and reversal. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
    await grid.getByRole("gridcell", { name: "E6", exact: true }).click();
    await page.keyboard.press(key);
    await expect(name).toHaveValue(range, { timeout: 1500 });
    await page.keyboard.press(key);
    await expect(name).toHaveValue(range, { timeout: 1500 });
    await page.keyboard.press(reverse);
    await expect(name).toHaveValue(contracted, { timeout: 1500 });
  });
}

test("Calc contracts Shift arrows across a merge beside hidden rows and columns", /** Checks the moving edge and perpendicular extent after reversal. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("C3:D4");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  await expect(grid.getByRole("gridcell", { name: "C3", exact: true })).toHaveAttribute(
    "aria-colspan",
    "2",
  );
  for (const [address, axis] of [
    ["B5", "Columns"],
    ["E2", "Rows"],
  ] as const) {
    await grid.getByRole("gridcell", { name: address, exact: true }).click();
    for (const command of ["Format", axis, "Hide " + axis])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
  }
  for (const [start, out, back, ranges] of [
    ["F3", "Left", "Right", ["E3:F3", "C3:F4", "A3:F4", "C3:F4", "E3:F4", "F3:F4"]],
    ["C6", "Up", "Down", ["C5:C6", "C3:D6", "C1:D6", "C3:D6", "C5:D6", "C6:D6"]],
  ] as const) {
    await grid.getByRole("gridcell", { name: start, exact: true }).click();
    for (const [index, range] of ranges.entries()) {
      await page.keyboard.press("Shift+Arrow" + (index < 3 ? out : back));
      await expect(name).toHaveValue(range, { timeout: 1500 });
    }
  }
});

for (const [axis, forward, reverse, addresses] of [
  ["Columns", "Right", "Left", ["A1", "B1", "D1", "F1", "H1"]],
  ["Rows", "Down", "Up", ["A1", "A2", "A4", "A6", "A8"]],
] as const) {
  test(`Calc follows visible data runs and gaps across hidden ${axis}`, /** Checks both directions with and without a retained anchor. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    const line = page.getByRole("textbox", { name: "Input line" });
    for (const address of addresses) {
      await name.fill(address);
      await name.press("Enter");
      await line.fill("1");
      await line.press("Enter");
    }
    for (const address of axis === "Rows" ? ["A3", "A6"] : ["C1", "F1"]) {
      await name.fill(address);
      await name.press("Enter");
      for (const command of ["Format", axis, "Hide " + axis])
        await page.getByRole("menuitem", { name: command, exact: true }).click();
    }
    await name.fill("A1");
    await name.press("Enter");
    const [, , edge, , next] = addresses;
    for (const [direction, expected] of [
      [forward, edge],
      [forward, next],
      [reverse, edge],
      [reverse, "A1"],
    ] as const) {
      await page.keyboard.press("Control+Arrow" + direction);
      await expect(name).toHaveValue(expected, { timeout: 2000 });
    }
    const grid = page.getByRole("grid");
    for (const [direction, expected] of [
      [forward, "A1:" + edge],
      [forward, "A1:" + next],
      [reverse, "A1:" + edge],
      [reverse, "A1"],
    ] as const) {
      await page.keyboard.press("Control+Shift+Arrow" + direction);
      await expect(name).toHaveValue(expected, { timeout: 2000 });
      await expect(grid).toHaveAttribute("aria-activedescendant", /-0-0-0$/);
    }
  });
}

test("Calc Shift End stops at the same formula endpoint as End on a tall merge", /** Checks backward travel to the used column. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  const line = page.getByRole("textbox", { name: "Input line" });
  await grid.getByRole("gridcell", { name: /^C2\b/ }).click();
  await page.keyboard.type("7");
  await page.keyboard.press("Enter");
  await name.fill("C3:C8");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  await grid.getByRole("gridcell", { name: /^F3\b/ }).click();
  await page.keyboard.press("=");
  await page.keyboard.press("End");
  await expect(line).toHaveValue("=C3", { timeout: 2000 });
  await page.keyboard.press("ArrowRight");
  await expect(line).toHaveValue("=D3");
  await page.keyboard.press("Shift+End");
  await expect(line).toHaveValue("=C3:D3", { timeout: 2000 });
  await page.keyboard.press("Shift+Home");
  await expect(line).toHaveValue("=A3:D3");
  await page.keyboard.press("End");
  await expect(line).toHaveValue("=C3");
  await page.keyboard.press("Escape");
  await expect(name).toHaveValue("F3");
});

test("Calc follows Ctrl+End from the column reached across a hidden merge neighbor", /** Checks the last input address and distinguishes vertical and diagonal jumps. @param fixtures - Browser fixtures. @param fixtures.page - Calc grid. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 640 });
  await prepareMergedGrid(page);
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  const grid = page.getByRole("grid");
  await name.fill("F80");
  await name.press("Enter");
  await page.keyboard.type("end");
  await page.keyboard.press("Enter");
  const target = grid.getByRole("gridcell", { name: /^F80(?:\s|$)/ });
  for (const diagonal of [true, false]) {
    await page.keyboard.press("Control+Home");
    await grid.getByRole("gridcell", { name: "B4", exact: true }).click();
    await page.keyboard.press("ArrowRight");
    await expect(name).toHaveValue("C3:D4");
    if (!diagonal) {
      await page.keyboard.press("ArrowRight");
      await expect(name).toHaveValue("F4");
    }
    await page.keyboard.press("Control+End");
    await expect(name).toHaveValue("F80");
    await expect(target).toBeInViewport({ ratio: 0.99 });
    const body = await grid.boundingBox(),
      cell = await target.boundingBox();
    if (!body || !cell) throw Error("Missing grid or endpoint");
    const offset = cell.y + cell.height / 2 - body.y;
    if (diagonal) expect(offset).toBeGreaterThan(body.height * 0.8);
    else expect(Math.abs(offset - body.height / 2)).toBeLessThan(cell.height * 2);
  }
});

for (const vertical of [true, false]) {
  test(
    "Calc hidden data jumps across " + (vertical ? "rows" : "columns"),
    /** Drives the first lane of ucalc testFindAreaPosVertical and testFindAreaPosColRight. @param fixtures - Browser. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const grid = page.getByRole("grid");
      const name = page.getByRole("textbox", { name: "Name Box", exact: true });
      const address =
        /** Maps a one-based index to the test lane. @param n - Position. @returns Address. */ (
          n: number,
        ) => (vertical ? "A" + n : String.fromCharCode(64 + n) + "1");
      const cell = /** Resolves an empty or occupied cell. @param id - Address. @returns Cell. */ (
        id: string,
      ) => grid.getByRole("gridcell", { name: new RegExp("^" + id + "(?:\\s|$)") });
      for (const n of [2, 3, 5, 6, 7]) {
        await cell(address(n)).click();
        await page.keyboard.type("1");
        await page.keyboard.press("Enter");
      }
      await cell(address(5)).click();
      const axis = vertical ? "Rows" : "Columns";
      for (const command of ["Format", axis, "Hide " + axis])
        await page.getByRole("menuitem", { name: command, exact: true }).click();
      await expect(cell(address(5))).toBeHidden();
      await cell("A1").click();
      const forward = vertical ? "ArrowDown" : "ArrowRight";
      const back = vertical ? "ArrowUp" : "ArrowLeft";
      const limit = vertical ? "A1048576" : "XFD1";
      for (const id of [address(2), address(3), address(6), address(7), limit]) {
        await page.keyboard.press("Control+" + forward);
        await expect(name).toHaveValue(id, { timeout: 2000 });
        await expect(cell(id)).toBeInViewport({ ratio: 1, timeout: 2000 });
      }
      // A reverse extension keeps the anchor at the sheet limit while the
      // moving end returns from the compressed scrollbar to the occupied lane.
      await page.keyboard.press("Control+Shift+" + back);
      await expect(name).toHaveValue(address(7) + ":" + limit, { timeout: 2000 });
      await expect(cell(address(7))).toBeInViewport({ ratio: 1, timeout: 2000 });
      await page.keyboard.press("Control+Shift+" + forward);
      await expect(name).toHaveValue(limit, { timeout: 2000 });
      await expect(cell(limit)).toBeInViewport({ ratio: 1, timeout: 2000 });
      await page.keyboard.press("Control+" + back);
      await expect(name).toHaveValue(address(7), { timeout: 2000 });
      await expect(cell(address(7))).toBeInViewport({ ratio: 1, timeout: 2000 });
      for (const n of [6, 3, 2, 1]) {
        await page.keyboard.press("Control+Shift+" + back);
        await expect(name).toHaveValue(address(n) + ":" + address(7), { timeout: 2000 });
        await expect(cell(address(n))).toHaveAttribute("aria-selected", "true");
      }
    },
  );
}

for (const vertical of [true, false]) {
  test(
    "Calc frozen corner retains the scrolling pane after selecting a whole " +
      (vertical ? "column" : "row"),
    /** Checks both the moving end and the stationary panes after reversing a selection. @param fixtures - Browser. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const grid = page.getByRole("grid");
      const corner = grid.getByRole("gridcell", { name: "A1", exact: true });
      const start = grid.getByRole("gridcell", { name: "C3", exact: true });
      await start.click();
      await page
        .getByRole("button", { name: "Freeze Panes", exact: true })
        .click({ timeout: 3000 });
      await page.keyboard.press("Control+ArrowUp");
      await page.keyboard.press("Control+ArrowLeft");
      await expect(corner).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
      await grid.evaluate(
        /** Moves both scrolling panes away from the divider. @param node - Grid. */ (node) => {
          node.scrollLeft = 820;
          node.scrollTop = 360;
        },
      );
      await expect(start).toHaveCount(0, { timeout: 2000 });
      await expect(corner).toBeInViewport({ ratio: 1 });
      const position = /** Reads the independent scroll tracks. @returns Grid offsets. */ () =>
        grid.evaluate(
          /** Reads both offsets. @param node - Grid. @returns Pixels. */ (node) => [
            node.scrollLeft,
            node.scrollTop,
          ],
        );
      const before = await position();
      const neighbor = grid.getByRole("gridcell", { name: vertical ? "A2" : "B1", exact: true });
      await page.keyboard.press(vertical ? "Control+Shift+ArrowDown" : "Control+Shift+ArrowRight");
      await expect(neighbor).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
      expect(await position()).toEqual(before);
      await page.keyboard.press(vertical ? "Control+Shift+ArrowUp" : "Control+Shift+ArrowLeft");
      await expect(neighbor).toHaveAttribute("aria-selected", "false", { timeout: 2000 });
      await expect(corner).toHaveAttribute("aria-selected", "true");
      expect(await position()).toEqual(before);

      // Ordinary movement does switch panes and realigns only the moved axis.
      await page.keyboard.press(vertical ? "Control+ArrowDown" : "Control+ArrowRight");
      const limit = grid.getByRole("gridcell", {
        name: vertical ? "A1048576" : "XFD1",
        exact: true,
      });
      await expect(limit).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
      await expect(limit).toBeInViewport({ ratio: 1, timeout: 2000 });
      await page.keyboard.press(vertical ? "Control+ArrowUp" : "Control+ArrowLeft");
      await expect(corner).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
      expect(await position()).toEqual(vertical ? [before[0], 0] : [0, before[1]]);
    },
  );
}

test("Calc reverses Shift arrows across staggered merges on both axes", /** Checks repeated block expansion and contraction with a stationary cursor. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  for (const address of ["C3:D4", "D2:F2", "F3:G4"]) {
    await name.fill(address);
    await name.press("Enter");
    await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
    await expect(
      grid.getByRole("gridcell", { name: address.slice(0, 2), exact: true }),
    ).toHaveAttribute("aria-colspan", address === "D2:F2" ? "3" : "2");
  }
  for (const [start, steps] of [
    [
      "B2",
      [
        ["Shift+ArrowDown", "B2:B3"],
        ["Shift+ArrowRight", "B2:G4"],
        ["Shift+ArrowLeft", "B2:B4"],
        ["Shift+ArrowUp", "B2:B3"],
        ["ArrowDown", "B3"],
      ],
    ],
    [
      "H4",
      [
        ["Shift+ArrowUp", "H3:H4"],
        ["Shift+ArrowUp", "H2:H4"],
        ["Shift+ArrowLeft", "C2:H4"],
        ["Shift+ArrowRight", "H2:H4"],
        ["Shift+ArrowDown", "H3:H4"],
        ["ArrowUp", "H3"],
      ],
    ],
    [
      "D1",
      [
        ["Shift+ArrowDown", "D1:F2"],
        ["Shift+ArrowDown", "C1:G4"],
        ["Shift+ArrowUp", "D1:G2"],
        ["Shift+ArrowUp", "D1:G1"],
        ["ArrowRight", "E1"],
      ],
    ],
    [
      "D5",
      [
        ["Shift+ArrowLeft", "C5:D5"],
        ["Shift+ArrowUp", "C3:D5"],
        ["Shift+ArrowUp", "C2:G5"],
        ["Shift+ArrowDown", "C3:D5"],
        ["Shift+ArrowDown", "C5:D5"],
        ["ArrowRight", "E5"],
      ],
    ],
  ] as const) {
    const anchor = grid.getByRole("gridcell", { name: start, exact: true });
    await anchor.click();
    const anchorId = await anchor.getAttribute("id");
    if (!anchorId) throw new Error("Missing active cell ID");
    for (const [key, address] of steps) {
      await page.keyboard.press(key);
      await expect(name).toHaveValue(address, { timeout: 2000 });
      if (key.startsWith("Shift+"))
        await expect(grid).toHaveAttribute("aria-activedescendant", anchorId);
      // Each 2x2 merge replaces four cells and the middle 3x1 replaces three.
      if (address === "B2:G4" || address === "C2:H4")
        await expect(grid.getByRole("gridcell", { selected: true })).toHaveCount(10, {
          timeout: 2000,
        });
      if (address === "C1:G4" || address === "C2:G5")
        await expect(grid.getByRole("gridcell", { selected: true })).toHaveCount(12, {
          timeout: 2000,
        });
    }
  }
  expect(await page.pageErrors()).toEqual([]);
});

for (const [anchor, end, range, steps] of [
  [
    "B2",
    "D4",
    "B2:D4",
    [
      ["Shift+ArrowLeft", "B2:C4"],
      ["Shift+ArrowUp", "B2:C3"],
      ["ArrowRight", "C2"],
    ],
  ],
  [
    "D4",
    "B2",
    "B2:D4",
    [
      ["Shift+ArrowRight", "C2:D4"],
      ["Shift+ArrowDown", "C3:D4"],
      ["ArrowLeft", "C4"],
    ],
  ],
  [
    "D2",
    "B4",
    "B2:D4",
    [
      ["Shift+ArrowUp", "B2:D3"],
      ["Shift+ArrowRight", "C2:D3"],
      ["ArrowDown", "D3"],
    ],
  ],
  [
    "B4",
    "D2",
    "B2:D4",
    [
      ["Shift+ArrowDown", "B3:D4"],
      ["Shift+ArrowLeft", "B3:C4"],
      ["ArrowUp", "B3"],
    ],
  ],
  [
    "A1",
    "C3",
    "A1:C3",
    [
      ["ArrowLeft", "A1:C3"],
      ["ArrowUp", "A1:C3"],
      ["Shift+ArrowLeft", "A1:B3"],
      ["ArrowDown", "A2"],
    ],
  ],
] as const) {
  test(`Calc mouse range arrows from ${anchor} to ${end}`, /** Verifies stationary cursor and moving block corner. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    const origin = grid.getByRole("gridcell", { name: anchor, exact: true });
    await origin.hover();
    await page.mouse.down();
    await grid.getByRole("gridcell", { name: end, exact: true }).hover();
    await page.mouse.up();
    await expect(name).toHaveValue(range, { timeout: 2000 });
    for (const [key, expected] of steps) {
      const active = expected.includes(":")
        ? origin
        : grid.getByRole("gridcell", { name: expected, exact: true });
      await page.keyboard.press(key);
      await expect(name).toHaveValue(expected, { timeout: 1500 });
      await expect(grid).toHaveAttribute(
        "aria-activedescendant",
        (await active.getAttribute("id")) ?? "",
        { timeout: 1500 },
      );
    }
  });
}

test("Calc merged mouse arrows keep the original active cell across expansion and contraction", /** Checks the corner after dragging onto a merged cell. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("C3:D4");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  const merged = grid.getByRole("gridcell", { name: "C3", exact: true });
  await expect(merged).toHaveAttribute("aria-colspan", "2");
  const bounds = await merged.boundingBox();
  if (!bounds) throw new Error("Missing merged cell");
  const lower = { x: bounds.width * 0.75, y: bounds.height * 0.75 };
  await grid.getByRole("gridcell", { name: "B2", exact: true }).click();
  await page.mouse.click(bounds.x + lower.x, bounds.y + lower.y);
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-2$/, { timeout: 1500 });
  for (const [start, range, steps] of [
    [
      "B3",
      "B3:D4",
      [
        ["Shift+ArrowLeft", "B3:B4"],
        ["Shift+ArrowUp", "B3"],
        ["ArrowDown", "B4"],
      ],
    ],
    [
      "E4",
      "C3:E4",
      [
        ["Shift+ArrowRight", "E3:E4"],
        ["Shift+ArrowDown", "E4"],
        ["ArrowUp", "E3"],
      ],
    ],
    [
      "D2",
      "C2:D4",
      [
        ["Shift+ArrowUp", "C2:D2"],
        ["ArrowRight", "E2"],
      ],
    ],
    [
      "C5",
      "C3:D5",
      [
        ["Shift+ArrowDown", "C5:D5"],
        ["ArrowLeft", "B5"],
      ],
    ],
  ] as const) {
    await grid.getByRole("gridcell", { name: start, exact: true }).hover();
    await page.mouse.down();
    await merged.hover({ position: lower, timeout: 2000 });
    await page.mouse.up();
    await expect(name).toHaveValue(range, { timeout: 1500 });
    for (const [key, expected] of steps) {
      await page.keyboard.press(key);
      await expect.soft(name, `${start} ${key}`).toHaveValue(expected, { timeout: 1000 });
    }
  }
});

for (const mode of ["selection", "editing", "frozen"]) {
  test(`Calc merged context preserves the mark in ${mode} mode`, /** Checks the lower half of an inactive merge within a selection. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await name.fill("B2:C4");
    await name.press("Enter");
    await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
    const merged = grid.getByRole("gridcell", { name: "B2", exact: true });
    await expect(merged).toHaveAttribute("aria-rowspan", "3");
    const editing = mode !== "selection";
    if (mode === "frozen") {
      const divider = grid.getByRole("gridcell", { name: "E6", exact: true });
      await divider.click();
      await page.getByRole("button", { name: "Freeze Panes", exact: true }).click();
      await grid.evaluate(
        /** Scrolls the other panes. @param node - Sheet. */ (node) => node.scrollTo(500, 300),
      );
      await expect(divider).toHaveCount(0, { timeout: 2000 });
    }
    const first = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
    const last = grid.getByRole("gridcell", { name: "D5", exact: true });
    await first.click();
    await last.click({ modifiers: ["Shift"] });
    await expect(name).toHaveValue("A1:D5");
    const editor = page.getByRole("textbox", { name: "Edit cell A1" });
    if (editing) {
      await page.keyboard.press("F2");
      await expect(editor).toBeFocused({ timeout: 1500 });
      await page.keyboard.type("42");
      await editor.click({ button: "right", timeout: 2000 });
      const editMenu = page.getByRole("menu", { name: "Calc cell edit context menu" });
      await expect(editMenu).toBeVisible({ timeout: 1500 });
      await page.keyboard.press("Escape");
      await expect(editMenu).toBeHidden();
      await expect(editor).toBeFocused({ timeout: 1500 });
      await expect(last).toHaveAttribute("aria-selected", "true", { timeout: 1500 });
    }
    const bounds = await merged.boundingBox();
    if (!bounds) throw new Error("Missing merged cell");
    const click = {
      button: "right" as const,
      position: { x: bounds.width * 0.75, y: bounds.height * 0.8 },
      timeout: 2000,
    };
    await merged.click(click);
    const menu = page.getByRole("menu", { name: "Calc cell context menu" });
    await expect(menu).toBeVisible({ timeout: 2000 });
    if (editing) {
      await expect.soft(editor).toHaveCount(0, { timeout: 1000 });
      await expect.soft(first).toHaveText("42", { timeout: 1000 });
    }
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-0-0$/);
    await expect(last).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(name).toHaveValue("A1:D5", { timeout: 1500 });
    await last.click();
    await merged.click(click);
    await expect(menu).toBeVisible({ timeout: 2000 });
    await expect(grid).toHaveAttribute(
      "aria-activedescendant",
      (await merged.getAttribute("id")) ?? "",
      { timeout: 2000 },
    );
    await expect(last).toHaveAttribute("aria-selected", "false");
  });
}
