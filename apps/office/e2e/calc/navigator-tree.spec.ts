/** @fileoverview Calc Navigator contents tree through the real dock. */
import { expect, test } from "@playwright/test";

test("Navigator separates keyboard selection from activation and retains tree settings", /** Changes sheet through the contents tree. @param fixtures - Fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await page.getByRole("button", { name: "Insert Sheet", exact: true }).click();
  await grid.press("F5");
  const panel = page.getByRole("complementary", { name: "Calc Navigator" });
  const toggle = panel.getByRole("button", { name: "Scenarios" });
  const tree = panel.getByRole("tree", { name: "Contents" });
  const sheets = tree.getByRole("treeitem", { name: "Sheets" });
  const first = tree.getByRole("treeitem", { name: "Sheet1" });
  const second = tree.getByRole("treeitem", { name: "Sheet2" });
  await expect(panel).toBeVisible();
  await expect(sheets).toHaveAttribute("aria-expanded", "false", { timeout: 2000 });
  await expect(sheets).toHaveAttribute("aria-selected", "true");
  await expect(tree.getByRole("treeitem")).toHaveCount(4);
  await expect(tree.getByRole("treeitem", { name: "Comments" })).toBeDisabled();
  await sheets.click();
  await expect(first).toBeHidden();
  await sheets.locator("svg").click();
  await expect(first).toBeVisible();
  await sheets.dblclick();
  await expect(first).toBeHidden();
  await toggle.press("Tab");
  await expect(sheets).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(sheets).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowDown");
  await expect(first).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(second).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(sheets).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(first).toBeHidden();
  await page.keyboard.press("Enter");
  await first.click();
  await page.keyboard.press("Space");
  await expect(first).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tab", { name: "Sheet2" })).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tab", { name: "Sheet1" })).toHaveAttribute("aria-current", "page");
  await expect(grid).toBeFocused();
  await panel.getByRole("button", { name: "Close Navigator" }).click();
  await grid.press("F5");
  await toggle.press("Tab");
  await expect(first).toBeFocused();
  await page.keyboard.press("End");
  await expect(tree.getByRole("treeitem", { name: "Comments" })).toBeFocused();
  await page.keyboard.press("Home");
  await expect(sheets).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("combobox", { name: "Navigator document" })).toBeFocused();
  await second.dblclick();
  await expect(page.getByRole("tab", { name: "Sheet2" })).toHaveAttribute("aria-current", "page");
  await expect(grid).toBeFocused();
});

test("Navigator keeps the worksheet and tree reachable in compact windows", /** Checks retained selection and the real dock geometry. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await page.getByRole("button", { name: "Insert Sheet", exact: true }).click();
  await grid.press("F5");
  const panel = page.getByRole("complementary", { name: "Calc Navigator" });
  const sheets = panel.getByRole("treeitem", { name: "Sheets" });
  const last = panel.getByRole("treeitem", { name: "Comments" });
  const doc = panel.getByRole("combobox", { name: "Navigator document" });
  await sheets.press("ArrowRight");
  for (const [width, height] of [
    [320, 360],
    [640, 360],
    [320, 600],
    [1280, 800],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect
      .poll(async () => panel.evaluate((el) => el.scrollWidth - el.clientWidth), { timeout: 1500 })
      .toBe(0);
    const first = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
    await expect(first).toBeInViewport({ timeout: 1600 });
    await first.click({ timeout: 1800 });
    await expect(grid).toBeFocused();
    await sheets.press("End");
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport({ ratio: 1, timeout: 1600 });
    await page.keyboard.press("Tab");
    await expect(doc).toBeFocused();
    await expect(doc).toBeInViewport({ ratio: 1, timeout: 1600 });
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Home");
    await expect(sheets).toBeInViewport({ ratio: 1, timeout: 1600 });
  }
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("F5");
  await expect(panel).toBeHidden({ timeout: 1800 });
  await expect(grid).toBeFocused({ timeout: 1800 });
  await page.keyboard.press("F5");
  await expect(panel.getByRole("treeitem", { name: "Sheet1" })).toHaveAttribute(
    "aria-selected",
    "true",
    { timeout: 1800 },
  );
});

test("Navigator resolves a sheet-local range before the same global name", /** Checks scope precedence across two navigation surfaces. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const field = page.getByRole("textbox", { name: "Name Box" });
  /** Enters an address or a global name. @param label - Position box text. @returns Completion. */
  async function enter(label: string): Promise<void> {
    await field.fill(label);
    await field.press("Enter");
  }
  await enter("D5:E6");
  await enter("Totals");
  await enter("B2:C3");
  await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
  await page.getByRole("menuitem", { name: "Named Ranges and Expressions" }).click();
  await page.getByRole("menuitem", { name: "Define Name…", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Define Name" });
  await dialog.getByRole("combobox", { name: "Scope" }).selectOption({ label: "Sheet1" });
  await dialog.getByRole("textbox", { name: "Name", exact: true }).fill("Totals");
  await dialog.getByRole("button", { name: "Add", exact: true }).click({ timeout: 3000 });
  await enter("Totals");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-3-4$/, { timeout: 3000 });
  await grid.press("F5");
  const tree = page.getByRole("tree", { name: "Contents" });
  await tree.getByRole("treeitem", { name: "Range names" }).press("Enter");
  await expect(tree.getByRole("treeitem", { name: "Totals (Sheet1)" })).toBeVisible({
    timeout: 3000,
  });
  await tree.getByRole("treeitem", { name: "Totals", exact: true }).press("Enter");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/, { timeout: 3000 });
  await expect(field).toHaveValue("Totals (Sheet1)");
  await expect(grid).toBeFocused();
  await grid.press("Tab");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-1$/);
});
