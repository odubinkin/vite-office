/** @fileoverview Exercises interrupted tracking through the production Calc grid. */
import { expect, test, type Page } from "@playwright/test";

/** Models a release that never reaches the tracking window. @param page - Sheet. @returns Completion. */
async function missRelease(page: Page) {
  await page.evaluate(() => {
    window.addEventListener("pointerup", (event) => event.stopImmediatePropagation(), {
      capture: true,
      once: true,
    });
  });
  await page.mouse.up();
}

test("Calc stops marking on the first hover after a missed release", /** Checks the last accepted endpoint. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box" });
  await grid.getByRole("gridcell", { name: "B2", exact: true }).hover();
  await page.mouse.down();
  await grid.getByRole("gridcell", { name: "D4", exact: true }).hover();
  await expect(name).toHaveValue("B2:D4", { timeout: 2000 });
  await missRelease(page);
  await grid.getByRole("gridcell", { name: "F6", exact: true }).hover();
  await grid.getByRole("gridcell", { name: "G7", exact: true }).hover();
  await expect(name).toHaveValue("B2:D4", { timeout: 1500 });
  await grid.getByRole("gridcell", { name: "C3", exact: true }).click();
  await expect(name).toHaveValue("C3", { timeout: 1500 });
});

test("Calc cancels a pending fill on reentry without the primary button", /** Ensures Enter cannot apply a stale fill. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "B2", exact: true }).click();
  await page.keyboard.press("2");
  await page.keyboard.press("Enter");
  await grid.getByRole("gridcell", { name: "B2 2", exact: true }).click();
  await page.locator("[data-calc-auto-fill-handle]").hover();
  await page.mouse.down();
  await grid.getByRole("gridcell", { name: "B5", exact: true }).hover();
  const preview = page.locator("[data-calc-fill-preview]");
  await expect(preview).toBeVisible({ timeout: 2000 });
  await missRelease(page);
  await grid.getByRole("gridcell", { name: "B7", exact: true }).hover();
  await expect(preview).toHaveCount(0, { timeout: 1500 });
  await page.keyboard.press("Enter");
  await expect(grid.getByRole("gridcell", { name: "B5", exact: true })).toBeVisible({
    timeout: 1500,
  });
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("B3");
});

test("Calc discards the resize guide on lost header capture", /** Checks the real browser capture release without forwarding pointerup. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const header = grid.getByRole("columnheader", { name: "Column B", exact: true });
  const before = await header.boundingBox();
  if (!before) throw Error("Missing column header");
  await grid.getByRole("button", { name: "Resize column B", exact: true }).hover();
  await page.mouse.down();
  await page.mouse.move(before.x + before.width + 36, before.y + 6);
  const guide = page.locator("[data-calc-resize-guide]");
  await expect(guide).toBeVisible();
  await missRelease(page);
  await expect(guide).toHaveCount(0, { timeout: 1500 });
  await expect(grid).toBeFocused();
  await page.keyboard.press("Enter");
  expect(await header.boundingBox()).toEqual(before);
});
