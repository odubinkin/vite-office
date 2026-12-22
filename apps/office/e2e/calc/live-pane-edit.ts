/** @fileoverview Geometry and caret checks for a bounded Calc edit view. */
import { expect, type Locator, type Page } from "@playwright/test";

/** Exercises the upper pane and both dividers. @param page - Browser. @param cell - Upper cell. @param lower - Cell below the divider. @param right - Cell beyond the column divider. @returns Completion. */
export async function checkPaneDraft(page: Page, cell: Locator, lower: Locator, right: Locator) {
  const start = await cell.boundingBox(),
    boundary = await lower.boundingBox();
  if (!start || !boundary) throw Error("Missing pane");
  await cell.click();
  await page.keyboard.press("F2");
  const editor = page.getByRole("textbox", { name: /^Edit cell / });
  await expect(editor).toBeFocused();
  await page.keyboard.type("a");
  for (let n = 0; n < 22; n++) await page.keyboard.press("Control+Enter");
  const draft = await editor.boundingBox();
  if (!draft) throw Error("Missing draft");
  expect(draft.y).toBeCloseTo(start.y + 2, 0);
  expect(draft.y + draft.height).toBeLessThanOrEqual(boundary.y);
  expect(draft.y + draft.height).toBeGreaterThan(boundary.y - start.height);
  /** Measures the gap between the visible viewport and either end of the draft. @param edge - Target endpoint. @returns Distance in pixels. */
  function gap(edge: "start" | "end") {
    return editor.evaluate(
      /** Reads the editor's own scroll range. @param el - Active surface. @param target - Draft endpoint. @returns Remaining pixels. */
      (el, target) =>
        target === "start" ? el.scrollTop : el.scrollHeight - el.clientHeight - el.scrollTop,
      edge,
    );
  }
  expect(await gap("end")).toBeLessThanOrEqual(2);
  await page.keyboard.press("Control+Home");
  expect(await gap("start")).toBe(0);
  await page.keyboard.press("Control+Shift+End");
  expect(await gap("end")).toBeLessThanOrEqual(2);
  await page.keyboard.press("Control+End");
  await page.keyboard.type("z");
  await page.keyboard.press("Control+Shift+Home");
  expect(await gap("start")).toBe(0);
  await page.keyboard.press("Control+End");
  expect(await gap("end")).toBeLessThanOrEqual(3);
  await page.keyboard.press("Escape");
  await expect(editor).toHaveCount(0);
  expect(await lower.boundingBox()).toEqual(boundary);
  const edge = await right.boundingBox();
  if (!edge) throw Error("Missing right pane");
  await page.keyboard.press("F2");
  await expect(editor).toBeFocused();
  await page.keyboard.insertText("M".repeat(80));
  const wide = await editor.boundingBox();
  if (!wide) throw Error("Missing wide draft");
  expect(wide.x).toBeCloseTo(start.x + 2, 0);
  expect(wide.x + wide.width).toBeLessThanOrEqual(edge.x);
  expect(wide.x + wide.width).toBeGreaterThan(edge.x - 12);
  await page.keyboard.press("Escape");
  expect(await right.boundingBox()).toEqual(edge);
}
