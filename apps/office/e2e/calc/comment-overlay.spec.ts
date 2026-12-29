/** @fileoverview Exercises Calc's transient grid note overlay and cell indicator. */
import { expect, test, type Page } from "@playwright/test";

/** Inserts a hidden comment through the existing cell menu. @param page - Calc window. @param address - Target cell. @returns Cell with a note. */
async function addComment(page: Page, address: string) {
  const cell = page.getByRole("gridcell", { name: address, exact: true });
  await cell.click();
  await cell.click({ button: "right" });
  await page
    .getByRole("menuitem", { name: "Insert Comment", exact: true })
    .click({ timeout: 3000 });
  const editor = page.getByRole("textbox", { name: "Comment text" });
  await editor.fill("Note " + address);
  await editor.press("Escape");
  await expect(cell.locator("[data-calc-note-mark]")).toBeVisible({ timeout: 3000 });
  return cell;
}

test("Calc switches adjacent comments and dismisses transient notes on press", /** Exercises pointer and keyboard ownership. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const a = await addComment(page, "A1"),
    b = await addComment(page, "B1");
  const tip = page.getByRole("tooltip");
  await a.hover();
  await expect(tip).toContainText("Note A1", { timeout: 2500 });
  await b.hover();
  await expect(tip).toContainText("Note B1", { timeout: 550 });
  await b.click();
  await expect(tip).toHaveCount(0, { timeout: 500 });
  await page.keyboard.press("Control+F1");
  await expect(tip).toContainText("Note B1", { timeout: 1500 });
  await a.hover();
  await expect(tip).toContainText("Note B1");
  await page.keyboard.press("Control+F1");
  await expect(tip).toHaveCount(0, { timeout: 500 });
  await page.keyboard.press("Control+F1");
  await expect(tip).toContainText("Note B1");
  await a.click();
  await expect(tip).toHaveCount(0, { timeout: 500 });
});

test("Calc scales comment indicators and clears the keyboard note on scroll", /** Exercises native zoom and grid scrolling. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const a = await addComment(page, "A5");
  const mark = a.locator("[data-calc-note-mark]");
  await expect(mark).toHaveCSS("width", "7px");
  await page.getByRole("button", { name: "Zoom: 100%" }).click({ button: "right" });
  await page
    .getByRole("menu", { name: "Zoom presets" })
    .getByRole("menuitem", { name: "150%", exact: true })
    .click();
  await expect(mark).toHaveCSS("width", "8px", { timeout: 2000 });
  await a.click();
  await page.keyboard.press("Control+F1");
  const tip = page.getByRole("tooltip");
  await expect(tip).toContainText("Note A5");
  await page.mouse.wheel(0, 2);
  await expect
    .poll(() => page.getByRole("grid").evaluate((element) => element.scrollTop), { timeout: 2500 })
    .toBeGreaterThan(0);
  await expect(a).toBeInViewport({ timeout: 2500 });
  await expect(tip).toHaveCount(0, { timeout: 1500 });
});

for (const selection of ["A1:D5", "C3:D5", "Sheet2"]) {
  test(`Navigator comment activation from ${selection} respects the worksheet selection`, /** Checks native comment jumps and editor ownership. @param fixtures - Browser session. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const cell = await addComment(page, "B2");
    const grid = page.getByRole("grid");
    const box = page.getByRole("textbox", { name: "Name Box", exact: true });
    await box.fill(selection === "Sheet2" ? "AZ500" : selection);
    await box.press("Enter");
    if (selection === "Sheet2") {
      await page.getByRole("button", { name: "Insert Sheet", exact: true }).click();
      await expect(page.getByRole("tab", { name: "Sheet2", exact: true })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    }
    await grid.press("F5");
    const tree = page.getByRole("tree", { name: "Contents" });
    await tree.getByRole("treeitem", { name: "Comments", exact: true }).press("ArrowRight");
    const note = tree.getByRole("treeitem", { name: "Note B2", exact: true });
    if (selection === "A1:D5") await note.press("Enter");
    else await note.dblclick();
    const editor = page.getByRole("textbox", { name: "Comment text" });
    await expect(editor).toBeFocused({ timeout: 2400 });
    await expect(editor).toHaveValue("Note B2");
    await expect(cell).toBeInViewport({ ratio: 1, timeout: 2000 });
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
    await expect(box).toHaveValue(selection === "A1:D5" ? selection : "B2", { timeout: 1600 });
    await editor.press("Escape");
    await expect(grid.getByRole("gridcell", { name: "D5", exact: true })).toHaveAttribute(
      "aria-selected",
      String(selection === "A1:D5"),
    );
  });
}

for (const width of [1280, 390, 320]) {
  test(`Calc boundary comment editor and help fit the worksheet at ${width}px`, /** Exercises the last fully visible cell and the three caption modes. @param fixtures - Browser session. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 660 });
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    await expect(grid.getByRole("gridcell", { name: "B2", exact: true })).toBeInViewport();
    const address = await grid.evaluate(
      /** Finds the bottom trailing visible cell. @param el - Grid. @returns A1 address. */ (
        el,
      ) => {
        const bounds = el.getBoundingClientRect();
        return Array.from(el.querySelectorAll('[role="gridcell"]'))
          .filter((cell) => {
            const rect = cell.getBoundingClientRect();
            return (
              rect.right <= bounds.x + el.clientWidth && rect.bottom <= bounds.y + el.clientHeight
            );
          })
          .at(-1)
          ?.getAttribute("aria-label");
      },
    );
    if (!address) throw new Error("No visible cell");
    const cell = grid.getByRole("gridcell", { name: address, exact: true });
    await cell.click();
    await cell.click({ button: "right" });
    await page
      .getByRole("menuitem", { name: "Insert Comment", exact: true })
      .click({ timeout: 3000 });
    const editor = page.getByRole("textbox", { name: "Comment text" });
    const note = "Last visible cell\nSecond line\nThird line\nFourth line";
    await expect(editor).toBeFocused();
    await editor.fill(note);
    await expect(editor).toBeInViewport({ ratio: 1, timeout: 1600 });
    const anchor = await cell.boundingBox(),
      caption = await editor.boundingBox();
    if (!anchor || !caption) throw new Error("Missing caption bounds");
    if (width === 1280) expect(caption.x + caption.width).toBeLessThan(anchor.x);
    if (width === 320) expect(caption.y + caption.height).toBeLessThan(anchor.y);
    await editor.press("Escape");
    await grid.press("Control+F1");
    const tip = page.getByRole("tooltip");
    await expect(tip).toContainText(note);
    await expect(tip).toBeInViewport({ ratio: 1, timeout: 1600 });
    await grid.press("Control+F1");
    await cell.click({ button: "right" });
    await page
      .getByRole("menuitem", { name: "Show Comment", exact: true })
      .click({ timeout: 3000 });
    const shown = page.getByRole("note");
    await expect(shown).toBeInViewport({ ratio: 1, timeout: 1600 });
    await expect(shown).toContainText(note);
  });
}
