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

test("Calc Page Style keeps controls visible and restores each page when switching from fields", /** Checks compact page geometry and VCL shortcuts. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("status", { name: "Calc status bar" }).getByTitle("Page style").click();
  await page.setViewportSize({ width: 390, height: 500 });
  const dialog = page.getByRole("dialog", { name: "Page Style" });
  const panel = dialog.getByRole("tabpanel");
  await expect(dialog.locator("form")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  for (const title of ["Page", "Borders", "Background", "Header", "Footer", "Sheet", "General"]) {
    await dialog.getByRole("tab", { name: title, exact: true }).click();
    await expect.soft(dialog.getByRole("button", { name: "OK" })).toBeInViewport({ ratio: 1 });
    const overflow = await panel.evaluate(
      /** Measures clipped page content. @param element - Visible panel. @returns Horizontal overflow. */ (
        element,
      ) => element.scrollWidth - element.clientWidth,
    );
    expect.soft(overflow, title).toBeLessThanOrEqual(1);
  }
  await panel.getByRole("textbox", { name: "Name" }).focus();
  await page.keyboard.press("Control+PageDown");
  await expect(dialog.getByRole("tab", { name: "Page", exact: true })).toBeFocused({
    timeout: 2000,
  });
  const left = panel.getByRole("spinbutton", { name: "Left", exact: true });
  const initial = await left.inputValue();
  await expect(
    panel.getByRole("button", { name: "Increase Left", exact: true }).locator("svg"),
  ).toBeVisible();
  await left.press("Control+PageDown");
  await expect(dialog.getByRole("tab", { name: "Borders", exact: true })).toBeFocused();
  await page.keyboard.press("Control+PageUp");
  await expect(left).toHaveValue(initial);
  await panel.evaluate(
    /** Scrolls down the page. @param element - Active panel. @returns Offset. */ (element) =>
      (element.scrollTop = 100),
  );
  await expect(panel).toHaveJSProperty("scrollTop", 100);
  await page.keyboard.press("Control+PageDown");
  await expect(panel).toHaveJSProperty("scrollTop", 0);
  await page.keyboard.press("Control+PageUp");
  await expect(panel).toHaveJSProperty("scrollTop", 100);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Calc Page Style routes shortcuts to the innermost header and character tabs", /** Checks nested notebooks and cancellation. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("status", { name: "Calc status bar" }).getByTitle("Page style").click();
  const dialog = page.getByRole("dialog", { name: "Page Style" });
  await dialog.getByRole("tab", { name: "Header" }).click();
  await dialog.getByRole("checkbox", { name: "Header on" }).check();
  await dialog.getByRole("checkbox", { name: "Same content on first page" }).uncheck();
  const edit = dialog.getByRole("button", { name: "Edit…" });
  await edit.click();
  await page.setViewportSize({ width: 390, height: 500 });
  const variants = page.getByRole("tablist", { name: "Header and footer variants" });
  const tabs = variants.getByRole("tab");
  const editor = page.getByRole("dialog", { name: /^Headers/ });
  await expect(editor).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(editor.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
    ratio: 1,
  });
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Control+PageDown");
  await expect(tabs.nth(1)).toBeFocused({ timeout: 2000 });
  await page.getByRole("button", { name: "Text Attributes" }).click();
  const attributes = page.getByRole("dialog", { name: "Text Attributes" });
  await expect(attributes).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await attributes.getByRole("textbox", { name: "Font Name" }).focus();
  await page.keyboard.press("Control+PageUp");
  await expect(attributes.getByRole("tab", { name: "Position" })).toBeFocused();
  await page.setViewportSize({ width: 280, height: 480 });
  await expect(attributes.getByRole("tab", { name: "Position" })).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("ArrowRight");
  await expect(attributes.getByRole("tab", { name: "Font", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(edit).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
