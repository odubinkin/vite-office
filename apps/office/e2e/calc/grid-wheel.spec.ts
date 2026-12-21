/** @fileoverview Checks wheel travel in worksheet units independently of compressed scroll tracks. */
import { expect, test } from "@playwright/test";

for (const zoom of [100, 150]) {
  test(`Calc grid wheel preserves worksheet pixels at ${zoom}%`, /** Compares cell geometry after wheel events on the real grid. @param fixtures - Chromium fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid", { name: "Spreadsheet" });
    if (zoom !== 100) {
      await page.getByRole("button", { name: "Zoom: 100%" }).click({ button: "right" });
      await page
        .getByRole("menu", { name: "Zoom presets" })
        .getByRole("menuitem", { name: zoom + "%", exact: true })
        .click();
      await expect(page.getByRole("button", { name: "Zoom: " + zoom + "%" })).toBeVisible();
    }
    const cell = grid.getByRole("gridcell", { name: "C7", exact: true });
    await cell.click();
    const before = await cell.boundingBox();
    if (!before) throw new Error("Missing C7");
    const name = page.getByRole("textbox", { name: "Name Box" });
    await page.mouse.wheel(32, 45);
    await expect
      .poll(async () => Math.round((await cell.boundingBox())?.y ?? -1), { timeout: 2500 })
      .toBe(Math.round(before.y) - 45);
    await expect
      .poll(async () => Math.round((await cell.boundingBox())?.x ?? -1), { timeout: 2500 })
      .toBe(Math.round(before.x) - 32);
    await expect(name).toHaveValue("C7");
    await page.mouse.wheel(0, 1);
    await expect
      .poll(async () => Math.round((await cell.boundingBox())?.y ?? -1), { timeout: 2500 })
      .toBe(Math.round(before.y) - 46);
    await page.mouse.wheel(-32, -46);
    await expect.poll(() => cell.boundingBox(), { timeout: 2500 }).toEqual(before);
    await expect(name).toHaveValue("C7");
  });
}

test("Calc grid wheel exposes a full trailing cell without a second scroll on arrow travel", /** Checks both axes against the measured worksheet bounds. @param fixtures - Chromium fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid", { name: "Spreadsheet" });
  const first = grid.getByRole("gridcell", { name: "A1", exact: true });
  const origin = await first.boundingBox();
  if (!origin) throw new Error("Missing A1");
  const bounds = await grid.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return {
      right: box.left + element.clientLeft + element.clientWidth,
      bottom: box.top + element.clientTop + element.clientHeight,
    };
  });
  const columns = Math.floor((bounds.right - origin.x) / origin.width);
  const rows = Math.floor((bounds.bottom - origin.y) / origin.height);
  const current = grid.getByRole("gridcell", {
    name: String.fromCharCode(64 + columns) + rows,
    exact: true,
  });
  await current.click();
  const targetName = String.fromCharCode(65 + columns) + (rows + 1);
  const target = grid.getByRole("gridcell", { name: targetName, exact: true });
  await page.mouse.wheel(origin.width - 1, origin.height - 1);
  await expect
    .poll(() => first.boundingBox())
    .toEqual({ ...origin, x: origin.x - origin.width + 1, y: origin.y - origin.height + 1 });
  const before = await target.boundingBox();
  if (!before) throw new Error("Missing " + targetName);
  expect(before.x + before.width).toBeLessThanOrEqual(bounds.right);
  expect(before.y + before.height).toBeLessThanOrEqual(bounds.bottom);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue(targetName);
  expect(await target.boundingBox()).toEqual(before);
});
