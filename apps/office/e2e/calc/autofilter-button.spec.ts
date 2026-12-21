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
  await expect(button).toBeFocused();
});
