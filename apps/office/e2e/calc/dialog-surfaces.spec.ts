/** @fileoverview Checks the actual Calc dialog surfaces above an editable worksheet. */
import { expect, test, type Locator } from "@playwright/test";

/** Checks the opaque panel and its vertical layout independently of the worksheet. @param panel - Visible dialog. @returns Completion. */
async function checkPanel(panel: Locator) {
  await expect(panel).toBeVisible();
  await expect(panel).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(panel).toHaveCSS("flex-direction", "column");
  const visible = await panel.evaluate(
    /** Checks that content sits between the title and actions within the viewport. @param element - Dialog container. @returns Whether the surface fits. */
    (element) => {
      const bounds = element.getBoundingClientRect();
      const title = element.querySelector("h2")?.getBoundingClientRect();
      const content = element
        .querySelector(".office-dialog-content, .office-dialog-body")
        ?.getBoundingClientRect();
      const actions = element.querySelector(".office-dialog-actions")?.getBoundingClientRect();
      if (!title || !content || !actions) return false;
      return (
        bounds.left >= 0 &&
        bounds.right <= innerWidth &&
        bounds.top >= 0 &&
        bounds.bottom <= innerHeight &&
        title.bottom <= content.top &&
        content.bottom <= actions.top &&
        element.scrollWidth <= element.clientWidth
      );
    },
  );
  expect(visible).toBe(true);
}

for (const [width, height] of [
  [1280, 800],
  [390, 600],
  [320, 600],
  [640, 360],
] as const) {
  test(`Calc delete dialogs stay opaque and readable at ${width}px`, /** Checks both standalone modal variants through the grid and the sheet menu. @param fixtures - Playwright fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/calc");
    await page.getByRole("grid").press("Backspace");
    const contents = page.getByRole("dialog", { name: "Delete Contents" });
    await checkPanel(contents);
    const last = contents.getByRole("checkbox", { name: "Objects" });
    await last.evaluate((field) => field.scrollIntoView({ block: "center" }));
    await expect(last).toBeInViewport();
    await expect(contents.getByRole("button", { name: "OK" })).toBeInViewport();
    await contents.getByRole("checkbox", { name: "Delete all" }).check();
    await expect(contents.getByRole("checkbox", { name: "Text", exact: true })).toBeDisabled();
    await contents.getByRole("button", { name: "Cancel" }).click();
    await page.getByRole("button", { name: "Insert Sheet" }).click();
    await page
      .getByRole("grid")
      .getByRole("gridcell", { name: /^A1(?:\s|$)/u })
      .click();
    await page.keyboard.type("Keep");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("gridcell", { name: "A1 Keep", exact: true })).toHaveText("Keep");
    await page.getByRole("tab", { name: "Sheet2", exact: true }).click({ button: "right" });
    await page.getByRole("menuitem", { name: "Delete Sheet…", exact: true }).click();
    const question = page.getByRole("alertdialog", { name: "Delete Sheet" });
    await checkPanel(question);
    await question.getByRole("button", { name: "No", exact: true }).click();
    await expect(page.getByRole("tab", { name: "Sheet2", exact: true })).toBeVisible();
  });
}

test("Calc range picker keeps the worksheet visible and interactive", /** Exercises a modeless panel while selecting a formula reference. @param fixtures - Playwright fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/u }).click({ modifiers: ["Shift"] });
  await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Multiple Operations/u }).click();
  const panel = page.getByRole("dialog", { name: "Multiple operations" });
  await checkPanel(panel);
  await expect(panel).toHaveAttribute("aria-modal", "false");
  await panel.getByRole("button", { name: "Select formulas" }).click();
  await grid.getByRole("gridcell", { name: /^B5(?:\s|$)/u }).click();
  await expect(panel.getByRole("textbox").first()).toHaveValue(/B\$?5/i);
});

for (const name of ["Standard Filter", "Advanced Filter", "Zoom & View Layout"]) {
  test(`Calc keeps ${name} actions reachable when the viewport shrinks`, /** Checks the expanded controls and action row. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
    const panel = page.getByRole("dialog", { name });
    if (name === "Zoom & View Layout") {
      await page.getByRole("button", { name: "Zoom: 100%" }).click();
    } else {
      await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/u }).click({ modifiers: ["Shift"] });
      await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
      await page.getByRole("menuitem", { name: "More Filters" }).click();
      await page
        .getByRole("menuitem", { name: new RegExp("^" + name, "u") })
        .click({ timeout: 3000 });
      await panel.getByText("Options", { exact: true }).click();
    }
    for (const [width, height] of [
      [640, 360],
      [320, 600],
    ] as const) {
      await page.setViewportSize({ width, height });
      await expect(panel.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
        ratio: 1,
        timeout: 1500,
      });
      await checkPanel(panel);
      if (name !== "Zoom & View Layout") {
        const destination = panel.getByRole("textbox", { name: "Copy results to" });
        await destination.scrollIntoViewIfNeeded();
        await expect(destination).toBeInViewport({ ratio: 1 });
        expect((await destination.boundingBox())?.width).toBeGreaterThan(120);
        await expect(panel.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
          ratio: 1,
        });
      }
    }
    await panel.getByRole("button", { name: "Cancel" }).click();
    await expect(panel).toBeHidden();
  });
}

test("Calc name dialogs keep actions visible and preserve grid picking", /** Exercises the Sheet submenu and its name dialogs. @param fixtures - Browser fixtures. @param fixtures.page - Calc worksheet. @returns Completion. */ async ({
  page,
}) => {
  test.slow();
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  for (const [command, title, action] of [
    ["Define Name…", "Define Name", "Add"],
    ["Manage Names…", "Manage Names", "OK"],
    ["Insert…", "Paste Names", "Paste"],
    ["Define Labels…", "Define Label Range", "OK"],
    ["Create Names…", "Create Names", "OK"],
  ] as const) {
    await page.setViewportSize({ width: 1280, height: 800 });
    if (title === "Create Names") {
      await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
      await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/u }).click({ modifiers: ["Shift"] });
    }
    await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
    await page.getByRole("menuitem", { name: "Named Ranges and Expressions" }).click();
    await page.getByRole("menuitem", { name: command, exact: true }).click({ timeout: 3000 });
    const panel = page.getByRole("dialog", { name: title, exact: true });
    if (title === "Define Name") {
      await panel.getByRole("textbox", { name: "Name", exact: true }).fill("TotalRange");
      await panel.getByRole("button", { name: "Shrink" }).click();
      await grid.getByRole("gridcell", { name: /^B3(?:\s|$)/u }).click();
      await expect(panel.getByRole("textbox", { name: "Range or formula expression" })).toHaveValue(
        /B\$?3/u,
      );
      await panel.getByRole("button", { name: "Expand" }).click({ timeout: 3000 });
    }
    if (title === "Manage Names" || title === "Define Name")
      await panel.getByText("Range Options").click();
    for (const [width, height] of [
      [640, 360],
      [320, 600],
    ] as const) {
      await page.setViewportSize({ width, height });
      await expect(panel.getByRole("button", { name: action, exact: true })).toBeInViewport({
        ratio: 1,
        timeout: 2000,
      });
      await checkPanel(panel);
    }
    if (title === "Define Label Range") {
      await page.setViewportSize({ width: 640, height: 360 });
      await panel.getByRole("textbox", { name: "Range", exact: true }).fill("A1:C1");
      await panel.getByRole("textbox", { name: "For data range" }).fill("???");
      await panel.getByRole("button", { name: "OK", exact: true }).click();
      const warning = panel.getByRole("alertdialog", { name: "Invalid range" });
      await expect(warning.getByRole("button", { name: "OK" })).toBeInViewport({
        ratio: 1,
        timeout: 2000,
      });
      await page.keyboard.press("Escape");
      await expect(warning).toBeHidden();
    }
    if (title === "Paste Names") {
      await panel.getByRole("button", { name: "Paste", exact: true }).click();
      await expect(page.getByRole("textbox", { name: "Input line", exact: true })).toHaveValue(
        /^=TotalRange\s*$/u,
      );
      await page.keyboard.press("Escape");
    } else
      await panel
        .getByRole("button", { name: title === "Define Name" ? "Add" : "Cancel", exact: true })
        .click();
    await expect(panel).toBeHidden();
  }
});

test("Calc keeps Consolidate references and actions usable on compact screens", /** Checks the expanded options and collapsed reference picker. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Consolidate/u }).click();
  const panel = page.getByRole("dialog", { name: "Consolidate" });
  await panel.locator("summary").click();
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  for (const [width, height] of [
    [640, 360],
    [320, 600],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
    await checkPanel(panel);
    for (const name of ["Source data ranges", "Copy results to"]) {
      const input = panel.getByRole("textbox", { name });
      await input.scrollIntoViewIfNeeded();
      expect((await input.boundingBox())?.width).toBeGreaterThan(120);
      await expect(input).toBeInViewport({ ratio: 1 });
    }
    await panel.getByRole("checkbox", { name: "Link to source data" }).check();
    await expect(ok).toBeInViewport({ ratio: 1 });
  }
  const source = panel.getByRole("textbox", { name: "Source data ranges" });
  await source.fill("$Unknown.$A$1:$A$2");
  await panel.getByRole("button", { name: "Add", exact: true }).click();
  const warning = panel.getByRole("alertdialog", { name: "Invalid sheet reference." });
  await expect(warning).toBeInViewport({ ratio: 1 });
  await warning.getByRole("button", { name: "OK" }).click();
  await expect(source).toBeFocused();
  await expect(source).toBeInViewport({ ratio: 1 });
  await panel.getByRole("button", { name: "Shrink Source data ranges" }).click();
  await expect(panel.getByRole("textbox", { name: "Source data ranges" })).toBeInViewport({
    ratio: 1,
  });
  await panel.getByRole("button", { name: "Expand Source data ranges" }).click();
  await panel.getByRole("button", { name: "Cancel" }).click();
  await expect(panel).toBeHidden();
});

/** Checks that an open category fits and its actions remain reachable after scrolling. @param panel - Current Calc window. @returns Completion. */
async function checkSettings(panel: Locator) {
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
  await checkPanel(panel);
  const body = panel.locator(".office-dialog-body");
  expect(await body.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  const last = body.locator("input:visible, select:visible, textarea:visible").last();
  await last.evaluate((field) => field.scrollIntoView({ block: "center" }));
  await expect(last).toBeInViewport({ ratio: 1, timeout: 1500 });
  await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
}

for (const title of ["Options", "Validity"]) {
  test(`Calc keeps ${title} settings and actions accessible at compact sizes`, /** Exercises each settings page and the nested calculation or range controls. @param fixtures - Playwright fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await page.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
    await page
      .getByRole("menubar")
      .getByRole("menuitem", { name: title === "Options" ? "Tools" : "Data", exact: true })
      .click();
    await page.getByRole("menuitem", { name: new RegExp("^" + title, "u") }).click();
    const panel = page.getByRole("dialog", { name: title, exact: true });
    await expect(panel).toBeVisible();
    for (const [width, height] of [
      [640, 360],
      [320, 600],
      [1280, 800],
    ] as const) {
      await page.setViewportSize({ width, height });
      if (title === "Options") {
        for (const name of ["Calculate", "General", "View", "Sort Lists", "Formula"]) {
          await panel.getByRole("treeitem", { name, exact: true }).click();
          await checkSettings(panel);
          if (name === "Sort Lists") {
            if (width === 640) {
              await panel.getByRole("button", { name: "New", exact: true }).click();
              await panel
                .getByRole("textbox", { name: "Entries", exact: true })
                .fill("LongEntry".repeat(10) + "\nFinish");
              await panel.getByRole("button", { name: "Add", exact: true }).click();
            }
            await panel.getByRole("button", { name: "Delete", exact: true }).click();
            const question = page.getByRole("alertdialog", { name: "Sort Lists" });
            await checkPanel(question);
            const message = question.locator("p");
            await expect(message).toContainText("Finish");
            expect(await message.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
            await question.getByRole("button", { name: "No", exact: true }).click();
            await expect(panel).toHaveAttribute("aria-modal", "true");
          }
        }
        await panel.getByRole("radio", { name: /^Custom/ }).check();
        await panel.getByRole("button", { name: /^Details/ }).click();
        const details = page.getByRole("dialog", { name: "Detailed Calculation Settings" });
        await checkSettings(details);
        await details.getByRole("button", { name: "Cancel" }).click();
        await expect(panel).toHaveAttribute("aria-modal", "true");
      } else {
        for (const name of ["Input Help", "Error Alert", "Criteria"]) {
          await panel.getByRole("tab", { name }).click();
          await checkSettings(panel);
        }
        await panel
          .getByRole("combobox", { name: "Allow", exact: true })
          .selectOption({ label: "Cell range" });
        await checkSettings(panel);
        await panel.getByRole("button", { name: "Select source range" }).click();
        await expect(panel.getByRole("textbox")).toBeInViewport({ ratio: 1 });
        await panel.getByRole("button", { name: "Expand dialog" }).click();
        await checkSettings(panel);
      }
    }
    await panel.getByRole("button", { name: "Cancel" }).click();
    await expect(panel).toBeHidden();
  });
}
