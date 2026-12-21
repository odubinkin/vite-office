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
