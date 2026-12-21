/** @fileoverview Checks upstream menu key names and their effects in both editors. */
import { expect, test } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../../test-support/menu-pointer-e2e";

test("Writer displays VCL punctuation as keys in Format Text", /** Checks the mounted nested menu. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await openBrowserMenu(page, "Format");
  await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Text", exact: true }));
  for (const [name, key] of [
    ["Increase", "]"],
    ["Decrease", "["],
    ["Subscript", "#"],
  ] as const) {
    await expect(
      page.getByRole(name === "Subscript" ? "menuitemcheckbox" : "menuitem", { name, exact: true }),
    ).toContainText("Ctrl+" + key, { timeout: 3000 });
  }
});

test("Calc applies percent and general from the shifted number row", /** Checks keyboard shortcuts against real cell output. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const cell = page.getByRole("gridcell", { name: /^A1(?: |$)/ });
  await cell.click();
  await page.keyboard.type("2");
  await page.keyboard.press("Enter");
  await cell.click();
  await page.keyboard.press("Control+Shift+Digit5");
  await expect(cell).toContainText("200", { timeout: 3000 });
  await page.keyboard.press("Control+Shift+Digit6");
  await expect(cell).toHaveText("2", { timeout: 3000 });
});

test("Calc routes cell and group accelerators through the active grid", /** Checks keyboard entry points on an unedited sheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const cell = page.getByRole("gridcell", { name: "A1", exact: true });
  for (const [shortcut, name] of [
    ["Control+Shift+Equal", "Insert Cells"],
    ["Control+Minus", "Delete Cells"],
    ["F12", "Group"],
    ["Alt+c", "Character"],
  ] as const) {
    await cell.click();
    if (name === "Group") await page.keyboard.press("Shift+ArrowDown");
    if (name === "Character") await page.keyboard.press("F2");
    await page.keyboard.press(shortcut);
    const dialog = page.getByRole("dialog", { name, exact: true });
    await expect(dialog).toBeVisible({ timeout: 3000 });
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden({ timeout: 3000 });
  }
});
test("Writer Alt+P edits the current paragraph style", /** Verifies accelerator dispatch from text focus. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.locator("[data-writer-paragraph-id]").first().click();
  await page.keyboard.press("Alt+p");
  await expect(page.getByRole("dialog")).toHaveAccessibleName(/Paragraph Style/, { timeout: 3000 });
});

test("Calc keeps native clipboard shortcuts and routes Insert alternatives on the grid", /** Exercises the platform event and command routes with the same selection. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/calc");
  const source = page.getByRole("gridcell", { name: /^A1(?: |$)/ });
  await source.click();
  await page.keyboard.type("fromA");
  await page.keyboard.press("Enter");
  await source.click();
  await expect(source).toHaveText("fromA", { timeout: 2500 });
  await page.keyboard.press("ControlOrMeta+c");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ControlOrMeta+v");
  const middle = page.getByRole("gridcell", { name: /^B1(?: |$)/ });
  await expect(middle).toHaveText("fromA", { timeout: 3000 });
  await page.keyboard.press("Escape");
  await middle.click();
  await page.keyboard.type("fromB");
  await page.keyboard.press("Enter");
  await middle.click();
  await page.keyboard.press("Control+Insert");
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()), { timeout: 3000 })
    .toContain("fromB");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Shift+Insert");
  await expect(page.getByRole("gridcell", { name: /^C1(?: |$)/ })).toHaveText("fromB", {
    timeout: 3000,
  });
  await page.keyboard.press("Escape");
  await source.click();
  await page.keyboard.press("Control+x");
  await expect(source).toHaveText("", { timeout: 3000 });
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Control+v");
  await expect(page.getByRole("gridcell", { name: /^A2(?: |$)/ })).toHaveText("fromA", {
    timeout: 3000,
  });
});
