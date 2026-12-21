/** @fileoverview Calc selection and summary status popup interaction. */
import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test(`Calc selection and summary status menus at ${width}px`, /** Checks native status controls with the live grid. @param fixtures - Browser fixture. @param fixtures.page - Calc client. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto("/calc");
    const status = page.getByRole("status", { name: "Calc status bar" });
    const mode = status.getByRole("button", { name: "Selection mode" });
    await expect(mode).toHaveCSS("width", "32px");
    const image = mode.locator("img");
    await expect(image).toHaveJSProperty("naturalWidth", 32);
    const standard = await image.getAttribute("src");
    if (!standard) throw new Error("Missing standard selection icon");
    await mode.click();
    const options = page.getByRole("menu", { name: "Selection mode" });
    await expect(options).toBeInViewport({ ratio: 0.99 });
    await expect(options.getByRole("menuitemradio")).toHaveCount(3);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(mode).toHaveAttribute("title", /Extending selection/);
    await expect(image).not.toHaveAttribute("src", standard);
    const grid = page.getByRole("grid");
    await expect(grid).toBeFocused();
    await page.keyboard.press("Shift+F8");
    await expect(mode).toHaveAttribute("title", /Adding selection/);
    await mode.click({ button: "right" });
    await expect(
      options.getByRole("menuitemradio", { name: "Adding selection", checked: true }),
    ).toBeVisible();
    await options.getByRole("menuitemradio", { name: "Standard selection" }).click();
    await expect(image).toHaveAttribute("src", standard);
    const summary = status.getByRole("button", { name: /Selection summary/ });
    const menu = page.getByRole("menu", { name: "Status bar functions" });
    await expect(summary).toHaveCSS("text-align", "center");
    await summary.click();
    await expect(menu).toBeHidden();
    for (let i = 0; i < 2; i++) {
      await summary.click({ button: "right" });
      await expect(menu).toBeInViewport({ ratio: 0.99 });
      const items = menu.getByRole("menuitemcheckbox");
      await expect(items).toHaveCount(8);
      await expect(items.locator("span:last-child")).toHaveText([
        "Average",
        "CountA",
        "Count",
        "Maximum",
        "Minimum",
        "Sum",
        "Selection count",
        "None",
      ]);
      const none = menu.getByRole("menuitemcheckbox", { name: "None" });
      await expect(none).toHaveAttribute("aria-checked", String(i === 1));
      await none.click();
      await expect(menu).toBeHidden();
      await expect(grid).toBeFocused();
      await expect(summary).toHaveText("");
    }
    await summary.press("Enter");
    await expect(menu.getByRole("menuitemcheckbox", { checked: true })).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(summary).toBeFocused();
    for (const [field, popup] of [
      [mode, options],
      [summary, menu],
    ] as const) {
      await field.press("Shift+F10");
      await expect(popup).toBeInViewport({ ratio: 0.99 });
      await page.keyboard.press("Escape");
      await expect(field).toBeFocused();
    }
  });
}

test("Calc status images follow document edits and manual calculation", /** Checks the existing display and toggle without a file operation. @param fixtures - Chrome fixture. @param fixtures.page - Calc client. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const status = page.getByRole("status", { name: "Calc status bar" });
  const saved = status.getByRole("img", { name: "Document saved" });
  await expect(saved).toHaveJSProperty("naturalWidth", 16);
  const initial = await saved.getAttribute("src");
  if (!initial) throw new Error("Missing unmodified image");
  const grid = page.getByRole("grid");
  await grid.press("4");
  await page.keyboard.press("Enter");
  const modified = status.getByRole("img", { name: "Document modified" });
  await expect(modified).toHaveJSProperty("naturalWidth", 16);
  await expect(modified).not.toHaveAttribute("src", initial);
  await page.keyboard.press("Control+z");
  await expect(saved).toHaveAttribute("src", initial);
  const summary = status.getByRole("button", { name: /Selection summary/ });
  const before = await summary.boundingBox();
  await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: "Calculate", exact: true }).click();
  await page.getByRole("menuitemcheckbox", { name: "AutoCalculate" }).click();
  const automatic = status.getByRole("button", { name: "Enable automatic calculation" });
  await expect(automatic.locator("img")).toHaveJSProperty("naturalWidth", 16);
  await expect(automatic).toHaveText("");
  await expect(automatic).toHaveAttribute("title", "AutoCalculate: Off\nClick to enable.");
  expect(await summary.boundingBox()).toEqual(before);
  await automatic.hover();
  await page.mouse.down();
  try {
    await expect(automatic).toBeHidden({ timeout: 1500 });
  } finally {
    await page.mouse.up();
  }
  await expect(automatic).toBeHidden();
  await expect(grid).toBeFocused();
});

test("Calc dispatches sheet and style status fields on press", /** Checks activation before mouse release. @param fixtures - Fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const status = page.getByRole("status", { name: "Calc status bar" });
  for (const [field, target] of [
    [
      status.getByRole("button", { name: "Sheet 1 of 1" }),
      page.getByRole("complementary", { name: "Calc Navigator" }),
    ],
    [status.getByTitle("Page style"), page.getByRole("dialog", { name: "Page Style" })],
  ] as const) {
    await field.hover();
    await page.mouse.down();
    try {
      await expect(target).toBeVisible({ timeout: 2000 });
    } finally {
      await page.mouse.up();
    }
    await expect(target).toBeVisible();
  }
});
