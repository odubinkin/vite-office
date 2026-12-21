/** @fileoverview Keyboard and pointer navigation in the active Calc outline window. */
import { expect, test, type Page } from "@playwright/test";

/** Groups a real worksheet range through the existing menu. @param page - Calc window. @param range - Selected range. @returns Completion. */
async function groupRows(page: Page, range: string): Promise<void> {
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill(range);
  await name.press("Enter");
  for (const command of ["Data", "Group and Outline", "Group…"])
    await page.getByRole("menuitem", { name: command, exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Group", exact: true });
  await dialog.getByRole("radio", { name: "Rows" }).check();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(dialog).toHaveCount(0);
}

test("Calc outline follows the focused group and cycles through visible levels", /** Checks native arrow, Tab and level travel. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  for (const range of ["A2:B5", "A8:B13", "A9:B10"]) await groupRows(page, range);
  const outline = page.getByRole("group", { name: "Row outline", exact: true });
  const first = outline.getByRole("button", { name: "Collapse rows 2–5" });
  const second = outline.getByRole("button", { name: "Collapse rows 8–13" });
  const child = outline.getByRole("button", { name: "Collapse rows 9–10" });
  const top = outline.getByRole("button", { name: "Row outline level 1" });
  const last = outline.getByRole("button", { name: "Row outline level 3" });
  await first.press("ArrowRight");
  await expect(first).toBeFocused({ timeout: 2000 });
  await first.press("ArrowDown");
  await expect(second).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(child).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(second).toBeFocused();
  await second.press("Tab");
  await expect(outline.getByRole("button", { name: "Row outline level 2" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(child).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(last).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(top).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(last).toBeFocused();
  await child.press("Control+1");
  await expect(child).toHaveCount(0);
  await expect(outline.getByRole("button", { name: "Row outline level 2" })).toBeFocused();
  await page.keyboard.press("Control+3");
  await expect(child).toBeVisible();
  await child.press("Enter");
  await expect(outline.getByRole("button", { name: "Expand rows 9–10" })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(child).toBeFocused();
  await page.keyboard.press("Control+F6");
  await expect(page.getByRole("grid")).toBeFocused({ timeout: 2000 });
});

test("Calc outline pointer toggles rows without taking the grid keyboard focus", /** Checks pointer activation and subsequent cursor travel. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await groupRows(page, "A3:B5");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A2(?:\s|$)/ }).click();
  await page.getByRole("button", { name: "Collapse rows 3–5" }).click();
  await expect(page.getByRole("button", { name: "Expand rows 3–5" })).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("textbox", { name: "Name Box", exact: true })).toHaveValue("A6", {
    timeout: 2000,
  });
});

test("Calc outline tracks the full bracket and cancels a drag off its button", /** Exercises the native outline hit region and tracking. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await groupRows(page, "A3:B6");
  const button = page.getByRole("button", { name: "Collapse rows 3–6" });
  const image = button.locator("img").first();
  await expect(image).toHaveJSProperty("naturalWidth", 12);
  await expect(image).toHaveJSProperty("naturalHeight", 12);
  const bounds = await button.boundingBox();
  if (!bounds) throw Error("Missing group control");
  await page.mouse.move(bounds.x + 6, bounds.y + 6);
  await page.mouse.down();
  await page.mouse.move(bounds.x + 26, bounds.y + 6);
  await page.mouse.up();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.mouse.dblclick(bounds.x + 10, bounds.y + 25);
  await expect(page.getByRole("button", { name: "Expand rows 3–6" })).toBeVisible({
    timeout: 2000,
  });
});

test("Calc outline skips controls clipped below the visible pane", /** Exercises the extra paint rows beyond the grid viewport. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/calc");
  await groupRows(page, "A2:B3");
  await groupRows(page, "A17:B18");
  const outline = page.getByRole("group", { name: "Row outline", exact: true });
  const first = outline.getByRole("button", { name: "Collapse rows 2–3" });
  const second = outline.getByRole("button", { name: "Collapse rows 17–18" });
  const header = outline.getByRole("button", { name: "Row outline level 1" });
  await first.press("ArrowDown");
  await expect(second).toBeFocused();
  const box = await second.boundingBox();
  const pane = await outline.boundingBox();
  if (!box || !pane) throw Error("Missing outline geometry");
  await page.setViewportSize({
    width: 1280,
    height: Math.floor(900 - (pane.y + pane.height - box.y) - 3),
  });
  await expect(second).not.toBeInViewport();
  await expect(header).toBeFocused({ timeout: 2000 });
  await first.press("ArrowDown");
  await expect(header).toBeFocused({ timeout: 2000 });
  await header.press("Shift+Tab");
  await expect(outline.getByRole("button", { name: "Row outline level 2" })).toBeFocused();
});
