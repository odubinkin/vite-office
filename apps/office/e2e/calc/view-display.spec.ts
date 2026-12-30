/** @fileoverview Calc display options through the actual grid and Options dialog. */
import { expect, test } from "@playwright/test";

test("colors the actual formula and paints one hint marker at the merged cell edge", /** Exercises native View and Options menu commands in Chromium. @param fixtures - Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const input = page.getByRole("textbox", { name: "Input line", exact: true });
  await input.fill("=1+2");
  await page.getByRole("button", { name: "Accept input", exact: true }).click();
  const cell = page.getByRole("gridcell", { name: "A1 3", exact: true });
  const marker = cell.locator("[data-calc-formula-mark]");
  await expect(marker).toHaveCount(0);

  await page.getByRole("menuitem", { name: "View", exact: true }).click();
  await page.getByRole("menuitemcheckbox", { name: "Value Highlighting", exact: true }).click();
  await expect(cell).toHaveCSS("color", "rgb(0, 128, 0)");

  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("A1:B2");
  await name.press("Enter");
  await page.getByRole("menuitem", { name: "Format", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge and Unmerge Cells", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge Cells", exact: true }).click();
  await expect(cell).toHaveAttribute("aria-rowspan", "2");
  await expect(cell).toHaveAttribute("aria-colspan", "2");

  await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Options/ }).click();
  const dialog = page.getByRole("dialog", { name: "Options" });
  await dialog.getByRole("treeitem", { name: "View", exact: true }).click();
  await expect(dialog.getByRole("checkbox", { name: "Value highlighting" })).toBeChecked();
  await dialog.getByRole("checkbox", { name: "Formula indicator and hint" }).check();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();

  await expect(page.locator("[data-calc-formula-mark]")).toHaveCount(1);
  await expect(marker).toBeVisible();
  await expect(cell).toHaveAttribute("title", "=1+2");
  await expect(marker).toHaveCSS("bottom", "2px");
  await expect(marker).toHaveCSS("left", "0px");
  await expect(marker).toHaveCSS("width", "11px");
  for (const [before, after, size] of [
    [100, 150, 14],
    [150, 50, 8],
  ] as const) {
    await page.getByRole("button", { name: `Zoom: ${before}%` }).click({ button: "right" });
    await page
      .getByRole("menu", { name: "Zoom presets" })
      .getByRole("menuitem", { name: `${after}%`, exact: true })
      .click();
    await expect(marker).toHaveCSS("width", `${size}px`, { timeout: 2000 });
    await expect(marker).toHaveCSS("height", `${size}px`);
    await cell.hover();
    await expect(cell).toHaveAttribute("title", "=1+2");
  }
  await page.emulateMedia({ forcedColors: "active" });
  const fill = marker.locator("span");
  await expect
    .poll(() =>
      fill.evaluate((el) => {
        const style = getComputedStyle(el);
        return (
          el.parentElement && style.backgroundColor === getComputedStyle(el.parentElement).color
        );
      }),
    )
    .toBe(true);
});

test("Options tree keeps one tab stop and navigates visible pages with VCL keys", /** Checks keyboard and mouse travel in the live Calc dialog. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Options/ }).click();
  const dialog = page.getByRole("dialog", { name: "Options" });
  const tree = dialog.getByRole("tree");
  const root = tree.getByRole("treeitem", { name: "LibreOffice Calc", exact: true });
  const calculate = tree.getByRole("treeitem", { name: "Calculate" });
  const view = tree.getByRole("treeitem", { name: "View" });
  const last = tree.getByRole("treeitem", { name: "Sort Lists" });
  await expect(tree.getByRole("treeitem", { name: "General" })).toBeFocused({ timeout: 2000 });
  await expect(dialog.getByRole("heading")).toHaveText("Options - LibreOffice Calc - General");
  await calculate.click();
  await expect(calculate).toBeFocused({ timeout: 2000 });
  await expect(tree.locator('[tabindex="0"]')).toHaveCount(1);
  await page.keyboard.press("ArrowUp");
  await expect(view).toBeFocused();
  await expect(dialog.getByRole("checkbox", { name: "Value highlighting" })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(root).toBeFocused();
  await expect(dialog.getByRole("checkbox", { name: "Value highlighting" })).toBeVisible();
  const icon = root.locator("img");
  await expect(icon).toHaveCSS("width", "11px");
  const minus = await icon.getAttribute("src");
  await page.keyboard.press("ArrowLeft");
  await expect(view).toBeHidden();
  await expect(icon).not.toHaveAttribute("src", minus ?? "");
  await page.keyboard.press("End");
  await expect(root).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(root).toBeFocused();
  await page.keyboard.press("End");
  await expect(last).toBeFocused();
  await page.keyboard.press("Home");
  await expect(root).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(tree.getByRole("treeitem", { name: "General" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(view).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(tree.locator(":focus")).toHaveCount(0);
  await icon.click();
  await expect(view).toBeHidden();
  await root.dblclick();
  await expect(view).toBeVisible();
  await page.keyboard.press("-");
  await expect(view).toBeHidden();
  await page.keyboard.press("+");
  await expect(view).toBeVisible();
  await page.keyboard.press("PageDown");
  await expect(last).toBeFocused();
  await page.keyboard.press("PageUp");
  await expect(root).toBeFocused();
  await calculate.click();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Options tree restores the last page after Cancel and OK without retaining canceled edits", /** Exercises repeated menu requests against the same worksheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc session. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const dialog = page.getByRole("dialog", { name: "Options", exact: true });
  /** Opens a fresh options request. @returns Completion. */
  async function openOptions() {
    await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
    await page.getByRole("menuitem", { name: /^Options/ }).click();
    await expect(dialog).toBeVisible();
  }
  const view = dialog.getByRole("treeitem", { name: "View", exact: true });
  const zeros = dialog.getByRole("checkbox", { name: "Zero values" });
  const formula = dialog.getByRole("treeitem", { name: "Formula", exact: true });
  await openOptions();
  await view.click();
  await expect(zeros).toBeChecked();
  await zeros.uncheck();
  await view.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(view).toBeHidden();
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await openOptions();
  await expect(view).toBeFocused({ timeout: 2000 });
  await expect(dialog.getByRole("heading")).toHaveText("Options - LibreOffice Calc - View");
  await expect(zeros).toBeChecked();
  await formula.click();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await openOptions();
  await expect(formula).toBeFocused();
  await expect(dialog.getByRole("heading")).toHaveText("Options - LibreOffice Calc - Formula");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Options tree returns to the minimum change field after a rejected page switch or OK", /** Exercises Calc warning focus and correction in the browser. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Options/ }).click();
  const dialog = page.getByRole("dialog", { name: "Options", exact: true });
  const calc = dialog.getByRole("treeitem", { name: "Calculate" });
  const formula = dialog.getByRole("treeitem", { name: "Formula" });
  const field = dialog.getByLabel("Minimum change");
  const alert = page.getByRole("alertdialog");
  await calc.click();
  await dialog.getByRole("checkbox", { name: "Iterations" }).check();
  await field.fill("0");
  await formula.click();
  await expect(alert).toHaveAccessibleDescription("Invalid increment", { timeout: 2000 });
  await expect(alert.getByRole("button", { name: "OK" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(field).toBeFocused();
  await expect(calc).toHaveAttribute("aria-selected", "true");
  await field.fill("1e-3x");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(alert).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(field).toBeFocused();
  await expect(field).toHaveValue("1e-3x");
  await field.fill(" 2.5e-4 ");
  await formula.click();
  await expect(formula).toBeFocused();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(dialog).toBeHidden();
  await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Options/ }).click();
  await calc.click();
  await expect(field).toHaveValue("0.00025");
});

test("Options tree Calculate spin fields normalize entries and honor VCL boundaries", /** Verifies step, precision and persisted limits through the worksheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc session. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const dialog = page.getByRole("dialog", { name: "Options", exact: true });
  /** Opens Calculate using the normal commands. @returns Completion. */
  async function openCalculate() {
    await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
    await page.getByRole("menuitem", { name: /^Options/ }).click();
    await dialog.getByRole("treeitem", { name: "Calculate" }).click();
  }
  await openCalculate();
  const steps = dialog.getByRole("spinbutton", { name: "Steps", exact: true });
  const digits = dialog.getByRole("spinbutton", { name: "Decimal places", exact: true });
  const limit = dialog.getByRole("checkbox", { name: "Limit decimals for general number format" });
  await expect(steps).toBeDisabled();
  await dialog.getByRole("checkbox", { name: "Iterations" }).check();
  await steps.fill("48000");
  await steps.press("Tab");
  await expect(steps).toHaveValue("32767", { timeout: 2000 });
  await steps.press("PageDown");
  await expect(steps).toHaveValue("1");
  await expect(dialog.getByRole("button", { name: "Decrease Steps" })).toBeDisabled();
  await dialog.getByRole("button", { name: "Increase Steps" }).click();
  await expect(steps).toBeFocused();
  await expect(steps).toHaveValue("2");
  await steps.press("ArrowDown");
  await expect(steps).toHaveValue("1");
  await steps.press("PageUp");
  await expect(steps).toHaveValue("32767");
  await steps.fill("17.6");
  await steps.press("Tab");
  await expect(steps).toHaveValue("18");
  await expect(digits).toBeDisabled();
  await limit.check();
  await digits.press("PageUp");
  await expect(digits).toHaveValue("20");
  await digits.press("ArrowDown");
  await expect(digits).toHaveValue("19");
  await digits.hover();
  await page.mouse.wheel(0, 100);
  await expect(digits).toHaveValue("18");
  await limit.uncheck();
  await expect(digits).toBeDisabled();
  await limit.check();
  await expect(digits).toHaveValue("18");
  await digits.fill("4");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await openCalculate();
  await expect(steps).toHaveValue("18");
  await expect(digits).toHaveValue("4");
  await digits.fill("-3");
  await digits.press("Tab");
  await expect(digits).toHaveValue("0");
  await dialog.getByRole("button", { name: "Reset" }).click();
  await expect(digits).toHaveValue("4");
});
