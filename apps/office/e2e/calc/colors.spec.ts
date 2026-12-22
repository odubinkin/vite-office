/** @fileoverview Actual shared Writer color palettes, native recent defaults, cell painting and Calc history in Chromium. */
import { expect, test } from "@playwright/test";
for (const width of [1280, 390]) {
  test(`Calc shared font/background colors at ${width}px`, /** Uses visible widgets and real native document history. @param fixtures - Browser fixture. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Records real application exceptions. @param error - Browser error. @returns Nothing. */ (
        error,
      ) => {
        errors.push(error.message);
      },
    );
    await page.goto("/calc");
    const a1 = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }),
      b2 = page.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
    await page.getByRole("textbox", { name: "Input line", exact: true }).fill("Color sample");
    await page.getByRole("button", { name: "Accept input", exact: true }).click();
    await page.getByRole("button", { name: "Font Color", exact: true }).click();
    await expect(a1).toHaveCSS("color", "rgb(201, 33, 30)");
    await page.getByLabel("Font Color palette", { exact: true }).click();
    await page.getByRole("button", { name: "Font Color #ff0000", exact: true }).click();
    await expect(a1).toHaveCSS("color", "rgb(255, 0, 0)");
    await page.getByRole("button", { name: "Background Color", exact: true }).click();
    await expect(a1).toHaveCSS("background-color", "rgb(255, 255, 0)");
    await page.getByLabel("Background Color palette", { exact: true }).click();
    await page.getByRole("button", { name: "Background Color #00a933", exact: true }).click();
    await expect(a1).toHaveCSS("background-color", "rgb(0, 169, 51)");
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(a1).toHaveCSS("background-color", "rgb(255, 255, 0)");
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(a1).toHaveCSS("background-color", "rgb(0, 169, 51)");
    await b2.click({ modifiers: ["Shift"] });
    await page.getByRole("button", { name: "Font Color", exact: true }).click();
    await expect(b2).toHaveCSS("color", "rgb(255, 0, 0)");
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(b2).toHaveCSS("color", "rgb(0, 0, 0)");
    await expect(a1).toHaveCSS("color", "rgb(255, 0, 0)");
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(b2).toHaveCSS("color", "rgb(255, 0, 0)");
    await page.getByLabel("Background Color palette", { exact: true }).click();
    await page.getByRole("button", { name: "None", exact: true }).click();
    await expect(a1).toHaveCSS("background-color", "oklch(0.962 0.018 272.314)");
    await page.getByLabel("Font Color palette", { exact: true }).click();
    await page.getByRole("button", { name: "Automatic", exact: true }).click();
    await expect(a1).toHaveCSS("color", "rgb(0, 0, 0)");
    await page.getByLabel("Background Color palette", { exact: true }).click();
    await page.getByRole("button", { name: "Background Color #000000", exact: true }).click();
    await expect(a1).toHaveCSS("color", "rgb(255, 255, 255)");
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(a1).toHaveCSS("color", "rgb(0, 0, 0)");
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(a1).toHaveCSS("color", "rgb(255, 0, 0)");
    await page.getByLabel("Background Color palette", { exact: true }).click();
    await page.getByRole("button", { name: "Background Color #ffff00", exact: true }).click();
    await page.screenshot({ path: test.info().outputPath(`calc-colors-${width}.png`) });
    expect(
      await page.evaluate(
        /** Reads real viewport overflow. @returns Actual document width. */ () =>
          document.documentElement.scrollWidth,
      ),
    ).toBeLessThanOrEqual(width);
    expect(errors).toEqual([]);
  });
}
test("split toolbar keys enter the color grid, border presets and currency list", /** Checks the production keyboard route and actual applied color. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const bar = page.getByRole("toolbar", { name: "Calc formatting toolbar" });
  const font = bar.getByRole("button", { name: "Font Color", exact: true });
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await font.press("ArrowDown");
  const palette = bar.locator("[data-office-palette]");
  await expect(palette).toBeVisible();
  const black = palette.getByLabel("Font Color #000000", { exact: true });
  await black.focus();
  await page.keyboard.press("ArrowDown");
  const yellow = palette.getByLabel("Font Color #ffff00", { exact: true });
  await expect(yellow).toBeFocused();
  expect((await yellow.boundingBox())?.x).toBe((await black.boundingBox())?.x);
  await expect(cell).not.toHaveCSS("color", "rgb(255, 255, 0)");
  await page.keyboard.press("Enter");
  await expect(cell).toHaveCSS("color", "rgb(255, 255, 0)");
  await font.press("ArrowUp");
  await expect(yellow).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(font).toBeFocused();
  const borders = bar.getByRole("button", { name: "Borders (Shift to overwrite)", exact: true });
  await borders.press("ArrowDown");
  await page.keyboard.press("ArrowLeft");
  await expect(bar.getByRole("button", { name: "No Borders", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(borders).toBeFocused();
  const currency = bar.getByRole("button", { name: "Currency", exact: true });
  await currency.press("ArrowDown");
  await expect(bar.getByRole("listbox", { name: "Currency formats" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(currency).toBeFocused();
});

test("Calc restores independent paint choices after reloading the toolbar", /** Verifies document slot defaults and actual primary actions. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const bar = page.getByRole("toolbar", { name: "Calc formatting toolbar" });
  const choices = [
    ["Font Color", "#ff0000", "rgb(255, 0, 0)"],
    ["Background Color", "#00a933", "rgb(0, 169, 51)"],
    ["Border Color", "#000000", "rgb(0, 0, 0)"],
  ] as const;
  for (const [label, rgb] of choices) {
    await bar.getByLabel(label + " palette", { exact: true }).click();
    await bar.getByRole("button", { name: label + " " + rgb, exact: true }).click();
  }
  await page.reload();
  const cell = page.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  await cell.click();
  for (const [label, , css] of choices) {
    const button = bar.getByRole("button", { name: label, exact: true });
    await expect(button.locator("span").last()).toHaveCSS("background-color", css, {
      timeout: 2500,
    });
    await button.click();
  }
  await expect(cell).toHaveCSS("color", "rgb(255, 0, 0)");
  await expect(cell).toHaveCSS("background-color", "rgb(0, 169, 51)");
});

test("Calc offers shared swatches and the current palette across color buttons", /** Exercises recent color transfer and border palette focus. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const bar = page.getByRole("toolbar", { name: "Calc formatting toolbar" });
  await bar.getByLabel("Font Color palette", { exact: true }).click();
  await bar
    .getByRole("combobox", { name: "Font Color palette collection" })
    .selectOption("LibreOffice");
  await bar.getByRole("button", { name: "Font Color #18a303", exact: true }).click();
  await bar.getByLabel("Background Color palette", { exact: true }).click();
  await expect(
    bar.getByRole("combobox", { name: "Background Color palette collection" }),
  ).toHaveValue("LibreOffice", { timeout: 2500 });
  const collection = bar.getByRole("combobox", { name: "Background Color palette collection" });
  await collection.selectOption("Standard");
  await expect(
    bar.getByRole("button", { name: "Background Color #ff0000", exact: true }),
  ).toBeVisible();
  await collection.selectOption("LibreOffice");
  await bar.getByRole("button", { name: "Background Color recent #18a303" }).click();
  await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveCSS(
    "background-color",
    "rgb(24, 163, 3)",
  );
  await bar.getByRole("button", { name: "Border Color", exact: true }).press("ArrowDown");
  const popup = bar.locator("[data-office-palette]");
  await expect(popup).toBeVisible();
  await expect(popup.getByRole("button", { name: "Automatic" })).toHaveCount(0);
  await expect(popup.getByRole("button", { name: /^Border Color #/ }).first()).toBeFocused();
});
