/** @fileoverview Verifies Writer Page Style story toggles, confirmation and history in Chromium. */
import { expect, test } from "@playwright/test";
import { openBrowserMenu } from "../test-support/menu-pointer-e2e";

test("Writer Page Style enables both stories and confirms removal of an existing header", /** Exercises the actual command and physical page story paint. @param fixtures - Browser fixture. @param fixtures.page - Actual browser page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  await page.locator("[data-writer-paragraph-id]").first().click();
  const dialog = page.getByRole("dialog", { name: "Page Style", exact: true });
  const header = page.locator('[data-writer-page-story="header"]');
  const footer = page.locator('[data-writer-page-story="footer"]');

  /** Opens the original Page Style command from Format. @returns Completion. */
  async function open(): Promise<void> {
    await openBrowserMenu(page, "Format");
    await page.getByRole("menuitem", { name: /^Page Style…?$/ }).click();
    await expect(dialog).toBeVisible();
  }

  await open();
  await dialog.getByRole("tab", { name: "Header", exact: true }).click();
  await dialog.getByRole("checkbox", { name: "Header on" }).check();
  await expect(dialog.getByRole("checkbox", { name: "AutoFit height" })).toBeChecked();
  await dialog.getByRole("tab", { name: "Footer", exact: true }).click();
  await dialog.getByRole("checkbox", { name: "Footer on" }).check();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(header).toHaveCount(1);
  await expect(footer).toHaveCount(1);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(header).toHaveCount(0);
  await expect(footer).toHaveCount(0);
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(header).toHaveCount(1);

  await open();
  await dialog.getByRole("tab", { name: "Header", exact: true }).click();
  await dialog.getByRole("checkbox", { name: "Header on" }).click();
  const confirm = page.getByRole("alertdialog", { name: "Delete header?" });
  await expect(confirm).toBeVisible();
  await expect(confirm).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(confirm).toHaveCSS("flex-direction", "column", { timeout: 1500 });
  await expect(confirm.getByRole("button", { name: "No" })).toBeFocused();
  await page.setViewportSize({ width: 320, height: 480 });
  await expect(confirm.getByRole("button", { name: "Yes" })).toBeInViewport({ ratio: 1 });
  expect(await confirm.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  await confirm.getByRole("button", { name: "No" }).press("Escape");
  await expect(confirm).toBeHidden();
  await expect(dialog.getByRole("checkbox", { name: "Header on" })).toBeChecked();
  await dialog.getByRole("checkbox", { name: "Header on" }).click();
  await confirm.getByRole("button", { name: "Yes" }).click();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(header).toHaveCount(0);
  await expect(footer).toHaveCount(1);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(header).toHaveCount(1);
});

test("Writer Page Style margin arrows repeat while held and stop outside the button", /** Checks VCL spin capture and actual margin feedback. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.locator("[data-writer-paragraph-id]").first().click();
  await openBrowserMenu(page, "Format");
  await page.getByRole("menuitem", { name: /^Page Style…?$/ }).click();
  const dialog = page.getByRole("dialog", { name: "Page Style", exact: true });
  await dialog.getByRole("tab", { name: "Page", exact: true }).click();
  const input = dialog.getByRole("spinbutton", { name: /^Left \(/ });
  const up = dialog.getByRole("button", { name: /^Increase Left \(/ });
  await expect(up.locator('svg[aria-hidden="true"]')).toBeVisible({ timeout: 2500 });
  const before = await input.inputValue();
  await up.hover();
  let held: string;
  await page.mouse.down();
  try {
    await expect(input).toBeFocused();
    await expect(input).not.toHaveValue(before, { timeout: 2500 });
    await input.hover();
    held = await input.inputValue();
  } finally {
    await page.mouse.up();
  }
  await expect(input).toHaveValue(held);
  await input.press("ArrowUp");
  await expect(input).not.toHaveValue(held);
  await dialog.getByRole("button", { name: /^Decrease Left \(/ }).click();
  await expect(input).toHaveValue(held);
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(dialog).toBeHidden();
});
