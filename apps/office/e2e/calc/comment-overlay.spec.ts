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
