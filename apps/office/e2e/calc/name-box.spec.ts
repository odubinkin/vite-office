/** @fileoverview Calc name box keyboard travel through the live formula toolbar. */
import { expect, test } from "@playwright/test";
import { expectDialogPanel } from "../shared/dialog-panel";

test("Name Box separates list travel from direct picks", /** Uses a named cell and a different cursor position. @param fixtures - Fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const field = page.getByRole("textbox", { name: "Name Box", exact: true });
  const menu = page.getByRole("menu", { name: "Named ranges" });
  const grid = page.getByRole("grid");
  for (const text of ["D5", "Quarter", "B2"]) {
    await field.fill(text);
    await field.press("Enter");
    await expect(grid).toBeFocused();
  }
  await field.press("ArrowDown");
  await expect(field).toHaveValue("Manage Names...", { timeout: 2000 });
  await expect(menu).toBeHidden();
  await field.press("ArrowDown");
  await expect(field).toHaveValue("Quarter");
  await expect(field).toBeFocused();
  await expect(page.getByRole("tooltip")).toHaveText("Select Range");
  await field.press("Escape");
  await expect(field).toHaveValue("Quarter");
  await field.press("Escape");
  await expect(field).toHaveValue("B2");
  await expect(grid).toBeFocused();
  await field.press("Alt+ArrowDown");
  await expect(menu).toBeVisible();
  await page.keyboard.press("Alt+ArrowUp");
  await expect(menu).toBeHidden();
  await expect(field).toBeFocused();
  await field.press("ArrowUp");
  await field.press("PageDown");
  await expect(field).toHaveValue("Quarter");
  await field.press("Enter");
  await expect(grid).toBeFocused();
  await grid.press("ArrowRight");
  await expect(field).toHaveValue("E5");
});

test("Escape returns to the active formula line without committing the draft", /** Checks input ownership during entry. @param fixtures - Fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const field = page.getByRole("textbox", { name: "Name Box", exact: true });
  const line = page.getByRole("textbox", { name: "Input line" });
  await page.getByRole("button", { name: "Formula", exact: true }).click();
  await line.fill("=SUM(");
  await field.click();
  await expect(field).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(line).toBeFocused();
  await expect(line).toHaveValue("=SUM(");
  await page.keyboard.type("1)");
  await expect(line).toHaveValue("=SUM(1)");
});

for (const mode of ["direct", "repeat", "sheet"]) {
  test(`Name Box aligns ${mode} jumps with the worksheet pane`, /** Checks position-box jumps after manual scrolling and sheet restoration. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const field = page.getByRole("textbox", { name: "Name Box", exact: true });
    /** Dispatches an address without scrolling the grid via pointer actions. @param address - Cell or range. @returns Completion. */
    async function jump(address: string) {
      await field.fill(address);
      await field.press("Enter");
      await expect(grid).toBeFocused();
    }
    const cell = grid.getByRole("gridcell", { name: "AZ500", exact: true });
    if (mode === "repeat") {
      await jump("AZ500");
      await expect(cell).toBeInViewport();
      await grid.evaluate(
        /** Pans away without moving the worksheet cursor. @param el - Grid. @returns Nothing. */ (
          el,
        ) => el.scrollTo(0, 0),
      );
      await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toBeInViewport();
      await expect(field).toHaveValue("AZ500");
    } else if (mode === "sheet") {
      await jump("L90");
      await page.getByRole("button", { name: "Insert Sheet" }).click();
      await expect(page.getByRole("tab", { name: "Sheet2", exact: true })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      // The requested cell is already on screen on the outgoing sheet only.
      await jump("AZ500");
      await expect(cell).toBeInViewport();
    }
    await jump(mode === "sheet" ? "Sheet1.AZ500" : mode === "direct" ? "AZ500:BB510" : "AZ500");
    if (mode === "sheet")
      await expect(page.getByRole("tab", { name: "Sheet1", exact: true })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    await expect(cell).toBeInViewport({ ratio: 1, timeout: 2000 });
    const pane = await grid.boundingBox(),
      target = await cell.boundingBox();
    if (!pane || !target) throw new Error("Missing worksheet bounds");
    expect(Math.abs(target.x + target.width / 2 - pane.x - pane.width / 2)).toBeLessThan(
      target.width + 48,
    );
    expect(Math.abs(target.y + target.height / 2 - pane.y - pane.height / 2)).toBeLessThan(
      target.height + 24,
    );
    const before = await grid.evaluate(
      /** Reads the centered pane origin. @param el - Grid. @returns Pixel offsets. */ (el) => [
        el.scrollLeft,
        el.scrollTop,
      ],
    );
    await jump("BA501");
    expect(
      await grid.evaluate(
        /** Checks an already visible destination. @param el - Grid. @returns Pixel offsets. */ (
          el,
        ) => [el.scrollLeft, el.scrollTop],
      ),
    ).toEqual(before);
  });
}

test("Name Box preserves the Tab origin only for a repeated cell", /** Checks row return and replacement of a selection. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box" });
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "B3", exact: true }).click();
  await grid.press("Tab");
  await expect(name).toHaveValue("C3");
  await name.fill("$C$3");
  await name.press("Enter");
  await grid.press("Enter");
  await expect(name).toHaveValue("B4", { timeout: 2000 });
  await grid.press("Tab");
  await name.fill("D4");
  await name.press("Enter");
  await grid.press("Enter");
  await expect(name).toHaveValue("D5");
  await grid.press("Shift+ArrowLeft");
  await expect(name).toHaveValue("C5:D5");
  await name.fill("D5");
  await name.press("Enter");
  await expect(name).toHaveValue("D5");
  await grid.press("ArrowDown");
  await expect(name).toHaveValue("D6");
});

test("Name Box sets the Ctrl+End alignment origin after a direct jump", /** Checks vertical travel after moving directly into the final column. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box" });
  const grid = page.getByRole("grid");
  await name.fill("F100");
  await name.press("Enter");
  await page.keyboard.type("last");
  await page.keyboard.press("Enter");
  await grid.press("Control+Home");
  await name.fill("F2");
  await name.press("Enter");
  await grid.press("Control+End");
  await expect(name).toHaveValue("F100");
  const target = grid.getByRole("gridcell", { name: /^F100\b/ });
  await expect(target).toBeInViewport();
  const body = await grid.boundingBox();
  const cell = await target.boundingBox();
  if (!body || !cell) throw Error("Missing grid or endpoint");
  expect(Math.abs(cell.y + cell.height / 2 - body.y - body.height / 2)).toBeLessThan(
    cell.height * 2,
  );
});

test("Name Box reports invalid input without changing the selection", /** Checks modal ownership and keyboard return. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box" });
  const grid = page.getByRole("grid");
  await name.fill("C3:D5");
  await name.press("Enter");
  await name.fill("bad!");
  await name.press("Enter");
  const dialog = page.getByRole("alertdialog");
  await expectDialogPanel(dialog);
  await expect(dialog).toBeInViewport({ ratio: 1 });
  await expect(dialog).toHaveAccessibleDescription(
    "You must enter a valid reference or type a valid name for the selected range.",
  );
  const ok = dialog.getByRole("button", { name: "OK" });
  await expect(ok).toBeFocused();
  await expect(ok).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(grid).toBeFocused();
  await grid.press("Tab");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-3-2$/);
  await expect(name).toHaveValue("C3:D5");
});

test("Name Box reports disjoint marks before defining a range", /** Checks the rectangle requirement and keyboard dismissal. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box" });
  const grid = page.getByRole("grid");
  const first = grid.getByRole("gridcell", { name: "B2", exact: true });
  const second = grid.getByRole("gridcell", { name: "F3", exact: true });
  await first.click();
  await second.click({ modifiers: ["ControlOrMeta"] });
  await name.fill("Quarter");
  await name.press("Enter");
  const dialog = page.getByRole("alertdialog", { name: "Name Box" });
  await expectDialogPanel(dialog);
  await expect(dialog).toHaveAccessibleDescription(
    "The selection needs to be rectangular in order to name it.",
    { timeout: 3000 },
  );
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(grid).toBeFocused();
  await expect(first).toHaveAttribute("aria-selected", "true");
  await expect(second).toHaveAttribute("aria-selected", "true");
});

test("Name Box starts a reversed Excel range at its top left", /** Checks cursor and subsequent keyboard travel after conversion from R1C1. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Options/ }).click();
  const dialog = page.getByRole("dialog", { name: "Options" });
  await dialog.getByRole("treeitem", { name: "Formula", exact: true }).click();
  await dialog
    .getByRole("combobox", { name: /Formula syntax/ })
    .selectOption({ label: "Excel R1C1" });
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  const field = page.getByRole("textbox", { name: "Name Box", exact: true });
  const grid = page.getByRole("grid");
  await field.fill("R5C4:R2C2");
  await field.press("Enter");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/, { timeout: 3000 });
  await expect(field).toHaveValue("R2C2:R5C4");
  await grid.press("ArrowRight");
  await expect(field).toHaveValue("R2C3");
});

test("Name Box warns about a hidden sheet and keeps the current selection", /** Checks the original sheet, grid focus and Tab traversal after dismissal. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const insert = page.getByRole("button", { name: "Insert Sheet", exact: true });
  await insert.click();
  await insert.click();
  await page.getByRole("tab", { name: "Sheet2", exact: true }).click();
  await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
  await page.getByRole("menuitem", { name: "Hide Sheet", exact: true }).click();
  const first = page.getByRole("tab", { name: "Sheet1", exact: true });
  await first.click();
  const field = page.getByRole("textbox", { name: "Name Box" });
  for (const value of ["C3:D5", "Sheet2"]) {
    await field.fill(value);
    await field.press("Enter");
  }
  const alert = page.getByRole("alertdialog");
  await expect(alert).toHaveAccessibleDescription("Target sheet is hidden", { timeout: 3000 });
  await expect(first).toHaveAttribute("aria-selected", "true");
  await alert.getByRole("button", { name: "OK" }).click();
  const grid = page.getByRole("grid");
  await expect(grid).toBeFocused();
  await grid.press("Tab");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-3-2$/);
  await expect(field).toHaveValue("C3:D5");
});
