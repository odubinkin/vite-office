/** @fileoverview Measures context popup origins and selection ownership on keyboard invocation. */
import { expect, test, type Locator } from "@playwright/test";

/** Measures the visible element in CSS pixels. @param item - Mounted control. @returns Current rectangle. */
async function bounds(item: Locator) {
  const box = await item.boundingBox();
  if (!box) throw new Error("Missing popup or anchor");
  return box;
}

for (const table of [false, true]) {
  test(
    "Writer anchors Shift+F10 to the empty paragraph table=" + table,
    /** Exercises native text and table shells. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/writer");
      if (table) {
        await page.getByRole("button", { name: "Insert Table", exact: true }).click();
        await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
      }
      const paragraph = table
        ? page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })
        : page.locator("[data-writer-paragraph-id]").first();
      await paragraph.click();
      const anchor = await bounds(paragraph);
      await page.keyboard.press("Shift+F10");
      const menu = page.getByRole("menu", { name: "Writer context menu", exact: true });
      await expect(menu).toBeFocused({ timeout: 3000 });
      const popup = await bounds(menu);
      expect(Math.abs(popup.x - anchor.x - (table ? anchor.width / 2 : 0))).toBeLessThan(3);
      expect(Math.abs(popup.y - anchor.y - anchor.height / 2)).toBeLessThan(4);
      await page.keyboard.press("Escape");
      await page.keyboard.type("Here");
      await expect(paragraph).toHaveText("Here");
    },
  );
}
test("Calc opens the keyboard popup at the lower left of a right-to-left cell", /** Checks sheet direction. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page
    .getByRole("tablist", { name: "Sheets" })
    .getByRole("tab")
    .first()
    .click({ button: "right" });
  await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
  const cell = page.getByRole("gridcell", { name: "G2", exact: true });
  await cell.click();
  const anchor = await bounds(cell);
  await page.keyboard.press("Shift+F10");
  const menu = page.getByRole("menu", { name: "Calc cell context menu", exact: true });
  await expect(menu).toBeFocused({ timeout: 3000 });
  const popup = await bounds(menu);
  expect(Math.abs(popup.x - anchor.x)).toBeLessThan(2);
  expect(Math.abs(popup.y - anchor.y - anchor.height)).toBeLessThan(2);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("grid")).toBeFocused();
});
test("Calc anchors Shift+F10 to the active end of an in-cell selection", /** Compares endpoints before and after reversing a selection. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("gridcell", { name: "B2", exact: true }).click();
  await page.keyboard.type("MMMMMM");
  await page.keyboard.press("F2");
  const editor = page.getByRole("textbox", { name: "Edit cell B2" });
  await expect(editor).toBeFocused();
  const anchor = await bounds(editor);
  const menu = page.getByRole("menu", { name: "Calc cell edit context menu" });
  const offsets = [];
  for (const key of ["End", "Home"]) {
    await page.keyboard.press(key === "End" ? "Home" : "End");
    await page.keyboard.press("Shift+" + key);
    await page.keyboard.press("Shift+F10");
    await expect(menu).toBeFocused({ timeout: 3000 });
    const popup = await bounds(menu);
    offsets.push(popup.x);
    expect(Math.abs(popup.y - anchor.y - anchor.height / 2)).toBeLessThan(3);
    await page.keyboard.press("Escape");
    await expect(editor).toBeFocused();
  }
  expect((offsets[0] as number) - (offsets[1] as number)).toBeGreaterThan(28);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.type("X");
  await expect(page.getByRole("textbox", { name: "Input line" })).toHaveValue("XMMMMMM");
});
test("Calc uses the formula bar popup at the center of the input line", /** Checks the dedicated upstream menu over the same editor draft. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  await line.fill("formula text");
  const anchor = await bounds(line);
  await line.press("Shift+F10");
  const menu = page.getByRole("menu", { name: /Calc .*context menu/ });
  await expect(menu).toBeFocused({ timeout: 3000 });
  await expect(menu.locator('[role^="menuitem"]')).toHaveCount(5, { timeout: 2000 });
  const popup = await bounds(menu);
  expect(Math.abs(popup.x - anchor.x - anchor.width / 2)).toBeLessThan(2);
  expect(Math.abs(popup.y - anchor.y - anchor.height / 2)).toBeLessThan(2);
  await menu.getByRole("menuitem", { name: "Select All", exact: true }).click();
  await page.keyboard.type("replacement");
  await expect(line).toHaveValue("replacement");
});

for (const writer of [true, false]) {
  test(`${writer ? "Writer" : "Calc"} restores context menu keyboard focus after hovering away from a submenu`, /** Checks pointer dismissal followed by keyboard travel and Escape. @param fixtures - Browser fixtures. @param fixtures.page - Suite page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto(writer ? "/writer" : "/calc");
    if (writer) {
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    }
    const cell = writer
      ? page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })
      : page.getByRole("gridcell", { name: "B2", exact: true });
    const owner = writer ? cell : page.getByRole("grid");
    await cell.click();
    await expect(owner).toBeFocused({ timeout: 2500 });
    await page.keyboard.press("Shift+F10");
    const menu = page.getByRole("menu", {
      name: writer ? "Writer context menu" : "Calc cell context menu",
      exact: true,
    });
    await expect(menu).toBeFocused();
    const trigger = menu.locator('[aria-haspopup="menu"]:enabled').first();
    await trigger.hover({ timeout: 2500 });
    const child = menu.getByRole("menu").first();
    await expect(child).toBeFocused({ timeout: 2000 });
    await menu
      .getByRole("menuitem", { name: "Copy", exact: true })
      .first()
      .hover({ timeout: 2500 });
    await expect(child).toHaveCount(0, { timeout: 2000 });
    await expect(menu).toBeFocused({ timeout: 1500 });
    await page.keyboard.press("Home");
    await expect(menu.locator('[role^="menuitem"]').first()).toHaveAttribute(
      "data-popup-highlighted",
      "true",
    );
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await expect(owner).toBeFocused({ timeout: 2500 });
    await page.keyboard.press("7");
    if (!writer) await page.keyboard.press("Enter");
    if (writer) await expect(cell).toHaveText("7");
    else await expect(page.getByRole("gridcell", { name: /^B2\s/ })).toHaveText("7");
  });
}

test("Writer popup drag inserts one row when released inside the child", /** Uses one continuous press from the Insert parent. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await cell.click();
  await page.keyboard.press("Shift+F10");
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  await menu.getByRole("menuitem", { name: "Insert", exact: true }).hover();
  await page.mouse.down();
  await menu.getByRole("menuitem", { name: "Insert Rows Above", exact: true }).hover();
  await page.mouse.up();
  await expect(menu).toHaveCount(0, { timeout: 2000 });
  const rows = page.getByRole("table", { name: "Table1" }).getByRole("row");
  await expect(rows).toHaveCount(3);
  await page.keyboard.press("Control+z");
  await expect(rows).toHaveCount(2);
});

test("Calc popup drag toggles only the sheet command under the release", /** Checks release across two sibling items. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const sheet = page.getByRole("tab", { name: "Sheet1", exact: true });
  await sheet.click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Calc sheet context menu" });
  const toggle = menu.getByRole("menuitemcheckbox", { name: "View Grid Lines" });
  await expect(toggle).toBeChecked();
  await menu.getByRole("menuitem", { name: "Duplicate Sheet", exact: true }).hover();
  await page.mouse.down();
  await toggle.hover();
  await page.mouse.up();
  await expect(menu).toHaveCount(0, { timeout: 2000 });
  await expect(page.getByRole("tablist", { name: "Sheets" }).getByRole("tab")).toHaveCount(1);
  await sheet.click({ button: "right" });
  await expect(toggle).not.toBeChecked();
});
