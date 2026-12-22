/** @fileoverview Verifies Writer list keyboard editing and history inside table cells. */
import { expect, test, type Page } from "@playwright/test";
/** Starts an ordered list in the first cell of a table. @param page - Writer. @param text - Initial item text. @returns First two paragraphs and neighboring cell. */
async function startCellList(page: Page, text = "") {
  await page.goto("/writer");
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
  const cell = page.getByRole("textbox", { name: "Row 1 column 1 paragraph 1", exact: true }),
    tail = page.getByRole("textbox", { name: "Row 1 column 1 paragraph 2", exact: true }),
    neighbor = page.getByRole("textbox", { name: "Row 1 column 2 paragraph 1", exact: true });
  if (text) await cell.fill(text);
  else await cell.click();
  await page.getByRole("menuitem", { name: "Format", exact: true }).click();
  await page.getByRole("menuitem", { name: "Lists", exact: true }).click();
  await page.getByRole("menuitemradio", { name: "Ordered List", exact: true }).click();
  return { cell, tail, neighbor };
}

test("Writer Enter ends an empty cell list without inserting a paragraph", /** Exercises native Enter and history with real DOM selection. @param fixtures - Browser fixtures. @param fixtures.page - Chromium page. @returns Completion. */ async ({
  page,
}) => {
  const { cell, tail, neighbor } = await startCellList(page);
  await page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { name: "Increase", exact: true })
    .click();
  await expect(cell).toHaveAttribute("data-list-level", "1");
  await cell.press("Enter");
  await expect(cell).toHaveAttribute("data-list-kind", "none");
  await expect(cell).toHaveAttribute("data-list-level", "0");
  await expect(tail).toHaveCount(0);
  await expect(neighbor).toHaveAttribute("data-list-kind", "none");
  await cell.press("Control+z");
  await expect(cell).toHaveAttribute("data-list-kind", "numbered");
  await expect(cell).toHaveAttribute("data-list-level", "1");
  await expect(tail).toHaveCount(0);
  await cell.press("Control+y");
  await expect(cell).toHaveAttribute("data-list-kind", "none");
  await cell.press("Enter");
  await expect(tail).toBeVisible();
  await expect(tail).toHaveAttribute("data-list-kind", "none");
  await page.keyboard.type("After");
  await expect(tail).toHaveText("After");
  await expect(neighbor).toHaveText("");
});

for (const key of ["Backspace", "Alt+Enter"])
  test(`Writer cell list handles ${key} after a Tab demotion`, /** Tests actual key sequences, continuation and history in a grid cell. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { cell, tail, neighbor } = await startCellList(page, "Item");
    await cell.press("Home");
    await page.keyboard.press("Tab");
    await expect(cell).toHaveAttribute("data-list-level", "1");
    if (key === "Backspace") {
      await page.keyboard.press("Tab");
      await expect(cell).toHaveAttribute("data-list-level", "2");
      await page.keyboard.press("Backspace");
      await expect(cell).toHaveAttribute("data-list-level", "1", { timeout: 2000 });
      await expect(cell).toHaveAttribute("data-list-marker", /\d/);
      await page.keyboard.press("Shift+Backspace");
      await expect(cell).toHaveAttribute("data-list-level", "0");
      await page.keyboard.press("Control+z");
      await expect(cell).toHaveAttribute("data-list-level", "1");
      await page.keyboard.press("Control+y");
      await expect(cell).toHaveAttribute("data-list-level", "0");
      await expect(cell).toHaveText("Item");
      await expect(tail).toHaveCount(0);
    } else {
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("Alt+Enter");
      await expect(tail).toHaveText("em", { timeout: 2000 });
      await expect(tail).toHaveAttribute("data-list-level", "1");
      await expect(tail).toHaveAttribute("data-list-kind", "numbered");
      expect(await tail.getAttribute("data-list-marker")).toBeFalsy();
      await expect(cell).toHaveText("It");
      await page.keyboard.press("Control+z");
      await expect(tail).toHaveCount(0);
      await expect(cell).toHaveText("Item");
      await page.keyboard.press("Control+y");
      await expect(tail).toHaveText("em");
      expect(await tail.getAttribute("data-list-marker")).toBeFalsy();
      await page.keyboard.type("X");
      await expect(tail).toHaveText("Xem");
      await page.keyboard.press("End");
      await page.keyboard.press("Enter");
      const next = page.getByRole("textbox", { name: "Row 1 column 1 paragraph 3", exact: true });
      await expect(next).toHaveAttribute("data-list-level", "1");
      await expect(next).toHaveAttribute("data-list-marker", /^2\./, { timeout: 2000 });
    }
    await expect(neighbor).toHaveText("");
    await expect(neighbor).toHaveAttribute("data-list-kind", "none");
  });
