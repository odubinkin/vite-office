/** @fileoverview Calc name box keyboard travel through the live formula toolbar. */
import { expect, test } from "@playwright/test";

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
