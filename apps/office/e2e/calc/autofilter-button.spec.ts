/** @fileoverview Verifies the live AutoFilter grid button against ScDPFieldButton geometry and query state. */
import { expect, test } from "@playwright/test";

test("Calc AutoFilter marks the filtered header and scales the popup button", /** Uses the existing toolbar and in-cell popup. @param fixtures - Browser fixtures. @param fixtures.page - Calc workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  for (const [address, value] of [
    ["A1", "Quantity"],
    ["A2", "2"],
    ["A3", "5"],
  ] as const) {
    await grid.getByRole("gridcell", { name: new RegExp("^" + address + "(?:\\s|$)") }).click();
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  await page.getByRole("button", { name: "AutoFilter", exact: true }).click();
  const button = grid.getByRole("button", { name: "AutoFilter A1" }),
    marker = button.locator("svg rect");
  await expect(button).toHaveCSS("width", "18px", { timeout: 2500 });
  const cell = await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).boundingBox();
  if (!cell) throw new Error("Missing header geometry");
  await expect(button).toHaveCSS("height", Math.min(18, cell.height - 1) + "px", { timeout: 2500 });
  await expect(marker).toHaveCount(0);
  const normal = await button.evaluate(
    /** Reads the actual system button face. @param node - Filter control. @returns Computed color. */ (
      node,
    ) => getComputedStyle(node).backgroundColor,
  );
  const popup = page.getByRole("dialog", { name: "AutoFilter A1" });
  await button.hover();
  await page.mouse.down();
  try {
    await expect(popup).toBeVisible({ timeout: 2000 });
  } finally {
    await page.mouse.up();
  }
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(button).not.toHaveCSS("background-color", normal);
  await popup.getByRole("checkbox", { name: "5", exact: true }).click();
  await popup.getByRole("button", { name: "OK", exact: true }).click();
  await expect(marker).toBeVisible({ timeout: 2500 });
  await expect(button).not.toHaveCSS("background-color", normal);
  await expect(marker).toHaveAttribute("width", "3");
  await page.getByRole("button", { name: "Zoom: 100%" }).click({ button: "right" });
  await page
    .getByRole("menu", { name: "Zoom presets" })
    .getByRole("menuitem", { name: "150%", exact: true })
    .click();
  await expect(button).toHaveCSS("width", "25px");
  await expect(button).toHaveCSS("height", "25px");
  await expect(marker).toBeVisible();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(marker).toHaveCount(0);
  await expect(button).toHaveCSS("background-color", normal);
  await button.press("Enter");
  await expect(popup).toBeVisible({ timeout: 2000 });
  await popup.getByRole("searchbox").press("Escape");
  await expect(grid).toBeFocused({ timeout: 2000 });
});

test("AutoFilter separates search acceptance from keyboard checks and locked matches", /** Checks travel and submission on a real sheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  for (const value of ["Region", "East", "North", "West"]) {
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  await page.getByRole("button", { name: "AutoFilter", exact: true }).click();
  await page
    .getByRole("dialog", { name: "AutoFilter", exact: true })
    .getByRole("button", { name: "Yes" })
    .click();
  const button = grid.getByRole("button", { name: "AutoFilter A1" });
  await button.click();
  const popup = page.getByRole("dialog", { name: "AutoFilter A1" });
  const query = popup.getByRole("searchbox");
  const east = popup.getByRole("checkbox", { name: "East" });
  const north = popup.getByRole("checkbox", { name: "North" });
  const west = popup.getByRole("checkbox", { name: "West" });
  await expect(query).toBeFocused();
  await east.press("ArrowDown");
  await expect(north).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("Enter");
  await expect(north).not.toBeChecked();
  await page.keyboard.press("End");
  await expect(west).toBeFocused();
  await page.keyboard.press("Space");
  await expect(west).not.toBeChecked();
  await popup.getByRole("checkbox", { name: "Lock" }).click();
  await query.fill("West");
  await expect(east).toBeDisabled();
  await expect(west).toBeChecked();
  await query.press("Enter");
  await expect(popup).toBeHidden();
  await expect(grid).toBeFocused({ timeout: 2000 });
  await expect(grid.getByRole("gridcell", { name: /^A3(?:\s|$)/ })).toHaveCount(0);
  await expect(grid.getByRole("gridcell", { name: /^A4(?:\s|$)/ })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("textbox", { name: "Name Box", exact: true })).toHaveValue("B1");
});

test("AutoFilter date keys expand and collapse without changing checks and return to the parent", /** Traverses a year and month in the real filter tree. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const header = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await header.click();
  for (let month = 0; month <= 12; month++) {
    await page.keyboard.type(month ? "2024-" + String(month).padStart(2, "0") + "-10" : "Date");
    await page.keyboard.press("Enter");
  }
  await header.click();
  await page.getByRole("button", { name: "AutoFilter", exact: true }).click();
  await grid.getByRole("button", { name: "AutoFilter A1" }).click({ timeout: 3000 });
  const popup = page.getByRole("dialog", { name: "AutoFilter A1" });
  const year = popup.getByRole("checkbox", { name: "2024", exact: true });
  const months = popup
    .getByRole("group", { name: "2024", exact: true })
    .getByRole("group")
    .getByRole("checkbox");
  const month = months.first();
  const day = popup.getByRole("checkbox", { name: "10", exact: true });
  await year.press("ArrowDown", { timeout: 3000 });
  await expect(month).toBeFocused();
  await expect(months).toHaveCount(12);
  const pageStep = await month.evaluate(
    /** Counts whole rows and retains the VCL page overlap. @param node - First month. @returns Page increment. */
    (node) => {
      const list = node.closest("fieldset");
      const row = node.parentElement;
      if (!list || !row) throw Error("Missing checklist geometry");
      return Math.floor(list.clientHeight / row.offsetHeight) - 2;
    },
  );
  await page.keyboard.press("PageDown");
  await expect(months.nth(pageStep)).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("PageUp");
  await expect(month).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(day).toBeVisible({ timeout: 2000 });
  await page.keyboard.press("ArrowRight");
  await expect(month).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(day).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(month).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(day).toBeHidden();
  await page.keyboard.press("ArrowLeft");
  await expect(year).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(month).toBeHidden();
  await expect(year).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
});
