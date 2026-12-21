/** @fileoverview Calc keyboard movement in a form with protected gaps. */
import { expect, test } from "@playwright/test";

test("Calc traverses only permitted form fields with arrows, Tab and Enter", /** Uses actual protection and movement commands. @param fixtures - Fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box" });
  const menus = page.getByRole("menubar");
  await name.fill("B4097");
  await name.press("Enter");
  await grid.press("7");
  await page.keyboard.press("Enter");
  for (const cell of ["B4097", "D2", "B5", "B2"]) {
    await name.fill(cell);
    await name.press("Enter");
    await menus.getByRole("menuitem", { name: "Edit", exact: true }).click();
    await page.getByRole("menuitemcheckbox", { name: "Cell Protection" }).click();
  }
  await menus.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitemcheckbox", { name: /^Protect Sheet/ }).click();
  const dialog = page.getByRole("dialog", { name: "Protect Sheet" });
  await dialog.getByRole("checkbox", { name: "Select protected cells" }).uncheck();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(dialog).toBeHidden();
  await grid.focus();
  await expect(name).toHaveValue("B2");
  for (const [key, address] of [
    ["Shift+ArrowRight", "B2"],
    ["ArrowRight", "D2"],
    ["ArrowLeft", "B2"],
    ["ArrowDown", "B5"],
    ["ArrowUp", "B2"],
    ["Enter", "B5"],
    ["Enter", "B4097"],
    ["Shift+Enter", "B5"],
    ["Shift+Enter", "B2"],
    ["Tab", "D2"],
    ["Enter", "B5"],
    ["Tab", "B4097"],
    ["Tab", "B2"],
    ["Shift+Tab", "B4097"],
    ["Shift+Tab", "B5"],
    ["Shift+Tab", "D2"],
    ["Tab", "B5"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(name, key).toHaveValue(address, { timeout: 2500 });
    await expect(grid).toBeFocused();
  }
});
