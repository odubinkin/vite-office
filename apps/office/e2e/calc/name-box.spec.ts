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
