/** @fileoverview Checks the selection list attached to a Calc cell. */
import { expect, test } from "@playwright/test";

test("Calc anchors the validity dropdown to the row bottom and opens on press", /** Exercises list geometry and input through the real sheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const cell = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await cell.click();
  for (const name of ["Format", "Rows", "Row Height…"])
    await page.getByRole("menuitem", { name, exact: true }).click();
  await page.getByRole("spinbutton", { name: "Height", exact: true }).fill("1in");
  await page.getByRole("button", { name: "OK", exact: true }).click();
  await expect(cell).toHaveCSS("height", "96px");
  await page.getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Validity/ }).click();
  const panel = page.getByRole("dialog", { name: "Validity", exact: true });
  await panel.getByRole("combobox", { name: "Allow", exact: true }).selectOption("literal-list");
  await panel.getByRole("textbox", { name: "Entries", exact: true }).fill("Alpha\nBeta");
  await panel.getByRole("button", { name: "OK", exact: true }).click();
  const button = page.getByRole("button", { name: "Selection list", exact: true });
  await expect(button).toBeVisible();
  const box = await button.boundingBox(),
    bounds = await cell.boundingBox();
  if (!box || !bounds) throw Error("Missing validation geometry");
  expect(box.y + box.height).toBeCloseTo(bounds.y + bounds.height, 0);
  expect(box.x).toBeCloseTo(bounds.x + bounds.width, 0);
  await expect(button.locator("svg")).toBeVisible();
  const list = page.getByRole("listbox", { name: "Selection list values" });
  await button.hover();
  await page.mouse.down();
  try {
    await expect(list).toBeFocused({ timeout: 2000 });
  } finally {
    await page.mouse.up();
  }
  await expect(list).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
  await button.press("Enter");
  await expect(list).toBeFocused();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(cell).toContainText("Beta");
  await expect(grid).toBeFocused();
});
