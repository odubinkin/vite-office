/** @fileoverview Checks the actual Calc dialog surfaces above an editable worksheet. */
import { fileURLToPath } from "node:url";
import { expectDialogPanel } from "../shared/dialog-panel";
import { expectCommandImages } from "../shared/command-images";
import { expect, test, type Locator, type Page } from "@playwright/test";

/** Checks the opaque panel and its vertical layout independently of the worksheet. @param panel - Visible dialog. @returns Completion. */
async function checkPanel(panel: Locator) {
  await expectDialogPanel(panel);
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
    const ok = contents.getByRole("button", { name: "OK", exact: true });
    const cancel = contents.getByRole("button", { name: "Cancel", exact: true });
    await expect(ok).toBeFocused();
    const primary = await ok.evaluate((button) => getComputedStyle(button).backgroundColor);
    await page.keyboard.press("ArrowLeft");
    await expect(cancel).toBeFocused();
    await expect(cancel).toHaveCSS("background-color", primary, { timeout: 1500 });
    await expect(ok).not.toHaveCSS("background-color", primary);
    await page.keyboard.press("Shift+Tab");
    await expect(contents.getByRole("checkbox", { name: "Objects" })).toBeFocused();
    await expect(ok).toHaveCSS("background-color", primary);
    await expect(cancel).not.toHaveCSS("background-color", primary);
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

test("Calc delete options preserve the native pairs across compact and desktop layouts", /** Checks the two-column resource grid and narrow fallback. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("grid").press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  await expect(dialog).toBeVisible();
  // Overlay scrollbars leave the entire grid width available.
  await page.addStyleTag({ content: ".office-dialog-content{scrollbar-width:none}" });
  for (const [width, height, cols] of [
    [1280, 800, 2],
    [480, 360, 2],
    [440, 600, 2],
    [320, 480, 2],
    [280, 480, 1],
  ] as const) {
    await page.setViewportSize({ width, height });
    await checkPanel(dialog);
    const rows = await dialog.locator("fieldset label").evaluateAll(
      /** Reads the rows in DOM tab order. @param labels - Options including Delete all. @returns Row groups. */
      (labels) => {
        const groups = new Map<number, string[]>();
        for (const label of labels.slice(1)) {
          const y = label.getBoundingClientRect().top;
          groups.set(y, [...(groups.get(y) ?? []), label.textContent?.trim() ?? ""]);
        }
        return [...groups.values()];
      },
    );
    const pairs = [
      ["Text", "Numbers"],
      ["Date & time", "Formulas"],
      ["Comments", "Formats"],
      ["Objects"],
    ];
    expect(rows, String(width)).toEqual(
      cols === 2
        ? pairs
        : pairs
            .flat()
            .map(
              /** Places one option per row. @param label - Checkbox text. @returns Single option row. */ (
                label,
              ) => [label],
            ),
    );
  }
});

test("Calc delete option labels stay visible during keyboard navigation with enlarged text", /** Checks the full label when only the checkbox would fit. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("grid").press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  await expect(dialog.getByRole("button", { name: "OK", exact: true })).toBeFocused();
  await page.addStyleTag({ content: ":root{font-size:24px}" });
  await page.setViewportSize({ width: 390, height: 360 });
  const labels = dialog.locator("fieldset label");
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    await expect(labels.nth(i).locator("input")).toBeFocused();
    await expect(labels.nth(i)).toBeInViewport({ ratio: 1, timeout: 900 });
  }
  await page.keyboard.press("Escape");
  await expect(page.getByRole("grid")).toBeFocused();
});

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
  await panel.getByRole("button", { name: "OK", exact: true }).click();
  const notice = page.getByRole("alertdialog", { name: "Multiple operations" });
  const cancel = notice.getByRole("button", { name: "Cancel" });
  await expect(cancel).toBeFocused({ timeout: 2000 });
  await expect(cancel).toHaveClass(/office-dialog-primary/);
  await page.keyboard.press("ArrowLeft");
  await expect(notice.getByRole("button", { name: "OK" })).toHaveClass(/office-dialog-primary/);
  await page.keyboard.press("Alt+c");
  await expect(panel.getByRole("textbox", { name: "Formulas:" })).toBeFocused();
  const shrink = panel.getByRole("button", { name: "Select formulas" });
  await expectCommandImages(shrink);
  await expect(shrink).toHaveAttribute("title", "Shrink");
  const startImage = await shrink.locator("image").getAttribute("href");
  await shrink.click();
  await grid.getByRole("gridcell", { name: /^B5(?:\s|$)/u }).click();
  await expect(panel.getByRole("textbox").first()).toHaveValue(/B\$?5/i);
  const expand = panel.getByRole("button", { name: "Expand dialog" });
  await expect(expand).toBeVisible({ timeout: 1800 });
  await expectCommandImages(expand);
  await expect(expand).toHaveAttribute("title", "Expand");
  expect(await expand.locator("image").getAttribute("href")).not.toBe(startImage);
  await page.keyboard.press("Enter");
  const formulas = panel.getByRole("textbox", { name: "Formulas:" });
  await expect(formulas).toBeFocused();
  await panel.getByRole("button", { name: "Select column input cell" }).focus();
  await grid.getByRole("gridcell", { name: /^D4(?:\s|$)/u }).hover();
  await page.mouse.down();
  try {
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/u }).hover();
    await expect(expand).toBeVisible({ timeout: 1800 });
  } finally {
    await page.mouse.up();
  }
  const column = panel.getByRole("textbox", { name: "Column input cell:" });
  await expect(column).toHaveValue("$B$2");
  await expect(column).toBeFocused();
  await expect(formulas).toHaveValue("$B$5");
  await panel.getByRole("button", { name: "Select row input cell" }).click();
  await page.keyboard.press("Escape");
  await expect(panel.getByRole("textbox", { name: "Row input cell:" })).toBeFocused();
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await checkSettings(panel);
    expect((await column.boundingBox())?.width).toBeGreaterThan(115);
  }
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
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
      if (name === "Standard Filter") {
        await expectCommandImages(panel.getByRole("button", { name: /^Remove criterion/ }));
      } else {
        const pick = panel.getByRole("button", { name: "Pick criteria range" });
        await expectCommandImages(pick);
        await pick.click();
        await expect(pick).toHaveAttribute("title", "Expand");
        await pick.click();
        await expect(pick).toHaveAttribute("title", "Shrink");
      }
      await panel.getByText("Options", { exact: true }).click();
      await expectCommandImages(panel.getByRole("button", { name: "Pick destination" }));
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
      const labelRange = panel.getByRole("textbox", { name: "Range", exact: true });
      await labelRange.fill("D1:F1");
      await panel.getByRole("button", { name: "Add", exact: true }).click();
      await labelRange.fill("A1:C1");
      await panel.getByRole("textbox", { name: "For data range" }).fill("???");
      await panel.getByRole("button", { name: "OK", exact: true }).click();
      const warning = page.getByRole("alertdialog", { name: "Invalid sheet name." });
      await expect(warning).toHaveAttribute("aria-modal", "true", { timeout: 1800 });
      await expect(panel).toHaveJSProperty("inert", true);
      await checkPanel(warning);
      await expect(warning.getByRole("button", { name: "OK" })).toBeInViewport({
        ratio: 1,
        timeout: 2000,
      });
      await page.keyboard.press("Escape");
      await expect(warning).toBeHidden();
      await expect(panel).toBeHidden({ timeout: 1800 });
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
      await page.getByRole("menuitem", { name: "Named Ranges and Expressions" }).click();
      await page.getByRole("menuitem", { name: command, exact: true }).click();
      const entries = panel
        .getByRole("listbox", { name: "Label ranges" })
        .locator("option:enabled");
      await expect(entries).toHaveCount(1, { timeout: 2000 });
      await expect(entries).toContainText("$D$1:$F$1");
      await panel.getByRole("button", { name: "Cancel", exact: true }).click();
      continue;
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
  const warning = page.getByRole("alertdialog", { name: "Invalid sheet reference." });
  await expect(warning).toBeInViewport({ ratio: 1 });
  await expect(warning).toHaveAttribute("aria-modal", "true", { timeout: 1500 });
  await expect(panel).toBeHidden();
  const dismiss = warning.getByRole("button", { name: "OK" });
  await expect(dismiss).toBeFocused();
  await expect(warning.locator('img[alt=""]')).toBeInViewport({ ratio: 1 });
  await page.keyboard.down("Enter");
  await expect(dismiss).toHaveAttribute("data-held", "true");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(dismiss).toBeFocused();
  await page.keyboard.press("Alt+o");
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
        await page.keyboard.press("Enter");
        await expect(panel.getByRole("button", { name: "Select source range" })).toBeVisible({
          timeout: 1800,
        });
        await expect(panel.getByRole("textbox")).toBeFocused();
        await panel.getByRole("button", { name: "Select source range" }).click();
        await panel.getByRole("button", { name: "Expand dialog" }).click();
        await checkSettings(panel);
      }
    }
    await panel.getByRole("button", { name: "Cancel" }).click();
    await expect(panel).toBeHidden();
  });
}

const dialogSizes = [
  [640, 360],
  [320, 600],
  [1280, 800],
] as const;

test("Calc document properties keep editable rows inside the dialog", /** Switches all notebook pages and edits a property without losing the actions. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menubar").getByRole("menuitem", { name: "File", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Properties/ }).click();
  const panel = page.getByRole("dialog", { name: /^Properties of/ });
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    for (const name of ["General", "Description", "Font", "Statistics", "Custom Properties"]) {
      await panel.getByRole("tab", { name, exact: true }).click();
      await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
      const pane = panel.getByRole("tabpanel", { name, exact: true });
      if (name === "Custom Properties") {
        await panel.getByRole("button", { name: "Add Property" }).click();
        await panel.getByLabel("Property name 1").fill("Reviewed");
        expect((await panel.getByLabel("Property name 1").boundingBox())?.width).toBeGreaterThan(
          100,
        );
        await panel.getByLabel("Property type 1").selectOption("boolean");
        await panel.getByLabel("Property value 1").selectOption("true");
        await expect(panel.getByLabel("Property value 1")).toBeInViewport({
          ratio: 1,
          timeout: 1500,
        });
      }
      expect(await pane.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      if (name === "Custom Properties")
        await panel.getByRole("button", { name: "Remove property 1" }).click();
    }
    await checkPanel(panel);
  }
  await panel.getByRole("button", { name: "Cancel" }).click();
  await expect(panel).toBeHidden();
});

test("Calc text conversion keeps the preview and actions usable", /** Checks fixed and separated modes and applies a real split. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
  await cell.click();
  await page.keyboard.type("Alpha,Beta,Gamma,Delta,Epsilon,Zeta");
  await page.keyboard.press("Enter");
  await cell.click();
  /** Opens the same command to compare cancellation and acceptance. @returns Completion. */
  async function openConversion() {
    await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
    await page.getByRole("menuitem", { name: /^Text to Columns/ }).click();
  }
  await openConversion();
  const panel = page.getByRole("dialog", { name: "Text to Columns" });
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  await page.keyboard.press("Alt+f");
  await expect(panel.getByRole("radio", { name: "Fixed width" })).toBeChecked();
  await page.keyboard.press("Shift+Tab");
  await expect(ok).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("radio", { name: "Fixed width" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(cell).toHaveText("Alpha,Beta,Gamma,Delta,Epsilon,Zeta");
  await openConversion();
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
    await checkPanel(panel);
    for (const name of ["Fixed width", "Separated by"]) {
      await panel.getByRole("radio", { name }).check();
      if (name === "Separated by") await panel.getByRole("checkbox", { name: "Comma" }).check();
      const preview = panel.getByRole("table", { name: "Import preview" });
      await preview.scrollIntoViewIfNeeded();
      await expect(preview).toBeInViewport();
      expect(
        await panel
          .locator(".office-dialog-body")
          .evaluate((el) => el.scrollWidth - el.clientWidth),
      ).toBe(0);
      await expect(ok).toBeInViewport({ ratio: 1 });
    }
  }
  await ok.click();
  await expect(panel).toBeHidden();
  for (const [index, value] of ["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta"].entries()) {
    const name = "ABCDEF"[index] + "1 " + value;
    await expect(page.getByRole("gridcell", { name, exact: true })).toHaveText(value);
  }
});

test("Calc text import keeps locale controls and pasted columns reachable", /** Checks the clipboard variant without modifying the system clipboard. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await grid.evaluate(
    /** Provides a local two-row tab-separated paste. @param element - Grid event target. @returns Nothing. */ (
      element,
    ) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", "10\t20\n30\t40");
      element.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
      );
    },
  );
  const panel = page.getByRole("dialog", { name: "Text Import" });
  const locale = panel.getByRole("combobox", { name: "Locale", exact: true });
  const last = panel
    .getByRole("table", { name: "Import preview" })
    .getByText("40", { exact: true });
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  await expect(panel).toBeVisible();
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await checkPanel(panel);
    for (const control of [locale, last]) {
      await control.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await expect(control).toBeInViewport({ ratio: 1, timeout: 1500 });
      await expect(ok).toBeInViewport({ ratio: 1 });
    }
    expect(
      await panel.locator(".office-dialog-body").evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBe(0);
  }
  await ok.click();
  await expect(grid.getByRole("gridcell", { name: "B2 40", exact: true })).toHaveText("40");
});

test("Calc paste confirmation keeps its warning and buttons reachable", /** Checks overwrite confirmation without system clipboard access. @param fixtures - Browser fixtures. @param fixtures.page - Spreadsheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await page.keyboard.type("41");
  await page.keyboard.press("Enter");
  const cell = grid.getByRole("gridcell", { name: "A1 41", exact: true });
  await grid.getByRole("gridcell", { name: "B1", exact: true }).click();
  await page.keyboard.type("42");
  await page.keyboard.press("Enter");
  await grid.getByRole("gridcell", { name: "B1 42", exact: true }).click();
  const transfer = await grid.evaluateHandle(
    /** Copies the active selection into a page-local clipboard. @param el - Worksheet. @returns Native clipboard payload. */ (
      el,
    ) => {
      const clipboardData = new DataTransfer();
      el.dispatchEvent(
        new ClipboardEvent("copy", { clipboardData, bubbles: true, cancelable: true }),
      );
      return clipboardData;
    },
  );
  await cell.click();
  /** Issues the same paste again to compare rejection and acceptance. @returns Event completion. */
  const paste = () =>
    grid.evaluate(
      /** Pastes the original range. @param el - Worksheet. @param clipboardData - Page-local transfer. @returns Nothing. */ (
        el,
        clipboardData,
      ) => {
        el.dispatchEvent(
          new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
        );
      },
      transfer,
    );
  await paste();
  const panel = page.getByRole("alertdialog", { name: "Paste" });
  const yes = panel.getByRole("button", { name: "Yes" });
  await expect(yes).toBeFocused();
  await expect(yes).toHaveClass(/office-dialog-primary/, { timeout: 1500 });
  await expect(panel.locator('img[alt=""]')).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.down("Alt");
  await expect(panel.locator(".office-dialog-actions u")).toHaveText(["N", "Y"], { timeout: 1500 });
  await page.keyboard.up("Alt");
  await expect(panel.locator(".office-dialog-actions u")).toHaveCount(0);
  for (const [width, height] of [[360, 280], ...dialogSizes] as const) {
    await page.setViewportSize({ width, height });
    await expect(yes).toBeInViewport({ ratio: 1, timeout: 1500 });
    await checkPanel(panel);
    await panel.getByRole("checkbox").scrollIntoViewIfNeeded();
    await expect(yes).toBeInViewport({ ratio: 1 });
  }
  await page.keyboard.press("Tab");
  const warn = panel.getByRole("checkbox");
  await expect(warn).toBeFocused({ timeout: 1500 });
  await page.keyboard.down("Space");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Space");
  await expect(warn).toBeChecked();
  await page.keyboard.press("Shift+Tab");
  await expect(yes).toBeFocused();
  await page.keyboard.down("Enter");
  await expect(yes).toHaveAttribute("data-held", "true");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(yes).toBeFocused();
  await page.keyboard.press("Control+ArrowLeft");
  await expect(panel.getByRole("button", { name: "No" })).toBeFocused();
  await page.keyboard.press("Alt+n");
  await expect(panel).toHaveCount(0);
  await expect(cell).toHaveText("41");
  await cell.click();
  await paste();
  await transfer.dispose();
  await expect(yes).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("Alt+y");
  await expect(grid.getByRole("gridcell", { name: "A1 42", exact: true })).toBeVisible();
  await page.keyboard.press("Control+z");
  await expect(cell).toBeVisible();
});

test("Calc delete contents exposes category descriptions and shows shortcut letters while Alt is held", /** Checks the native access keys without moving the checkbox labels. @param fixtures - Browser fixtures. @param fixtures.page - Calc workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("grid").press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  await expect(dialog).toHaveAccessibleDescription(
    "Specifies the contents to be deleted from the active cell or from a selected cell range.",
    { timeout: 2000 },
  );
  const formats = dialog.getByRole("checkbox", { name: "Formats", exact: true });
  await expect(formats).toHaveAccessibleDescription(
    "Deletes format attributes applied to cells. All cell content remains unchanged.",
  );
  const labels = dialog.locator("fieldset label");
  const cues = labels.locator("u");
  const geometry =
    /** Captures the option positions before and after modifier changes. @returns Row rectangles. */ () =>
      labels.evaluateAll(
        /** Reads the entire label rectangle. @param rows - Labels. @returns Positions. */ (rows) =>
          rows.map(
            /** Reads one label. @param row - Label. @returns Rectangle. */ (row) =>
              row.getBoundingClientRect().toJSON(),
          ),
      );
  const before = await geometry();
  await expect(cues).toHaveCount(0);
  await page.keyboard.down("Alt");
  await expect(cues).toHaveText(["a", "T", "N", "D", "F", "C", "m", "O"]);
  await expect(cues.first()).toHaveCSS("text-decoration-line", "underline");
  expect(await geometry()).toEqual(before);
  await page.keyboard.press("m");
  await expect(formats).toBeFocused();
  await expect(formats).toBeChecked();
  await page.keyboard.press("a");
  await expect(formats).toBeDisabled();
  await expect(cues).toHaveCount(8);
  await page.keyboard.up("Alt");
  await expect(cues).toHaveCount(0);
  await expect(dialog.locator("input[type=checkbox][aria-description]")).toHaveCount(8);
  await page.keyboard.press("Escape");
});

test("Calc delete contents keeps keyboard focus and applies only accepted choices", /** Exercises VCL keyboard navigation and checkbox mnemonics from the sheet. @param fixtures - Browser page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await page.keyboard.type("Keep");
  await page.keyboard.press("Enter");
  await grid.getByRole("gridcell", { name: "A1 Keep", exact: true }).click();
  await page.keyboard.press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  const all = dialog.getByRole("checkbox", { name: "Delete all" });
  const text = dialog.getByRole("checkbox", { name: "Text", exact: true });
  const numbers = dialog.getByRole("checkbox", { name: "Numbers" });
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  await expect(ok).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(all).toBeFocused({ timeout: 1000 });
  await page.keyboard.press("Shift+Tab");
  await expect(ok).toBeFocused({ timeout: 1000 });
  await ok.press("Alt+t");
  await expect(text).not.toBeChecked({ timeout: 1500 });
  await expect(text).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(numbers).toBeFocused();
  for (const [letter, label] of [
    ["n", "Numbers"],
    ["d", "Date & time"],
    ["f", "Formulas"],
    ["c", "Comments"],
    ["m", "Formats"],
    ["o", "Objects"],
  ] as const) {
    const box = dialog.getByRole("checkbox", { name: label, exact: true });
    const initial = await box.isChecked();
    await page.keyboard.press("Alt+" + letter);
    await expect(box).toBeFocused();
    await expect(box).toBeChecked({ checked: !initial });
    await page.keyboard.press("Alt+" + letter);
    await expect(box).toBeChecked({ checked: initial });
  }
  await page.keyboard.press("Alt+a");
  await expect(all).toBeChecked();
  await expect(text).toBeDisabled();
  await page.keyboard.press("Alt+t");
  await expect(text).not.toBeChecked();
  await page.keyboard.press("Alt+a");
  await expect(text).toBeEnabled();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden({ timeout: 1500 });
  await expect(grid).toBeFocused();
  await expect(grid.getByRole("gridcell", { name: "A1 Keep", exact: true })).toBeVisible();
  await page.keyboard.press("Backspace");
  await expect(text).not.toBeChecked();
  await page.keyboard.press("Alt+t");
  await expect(text).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
  await page.keyboard.press("Backspace");
  await expect(text).not.toBeChecked();
  await page.keyboard.press("Alt+t");
  await page.keyboard.press("Enter");
  await expect(grid).toBeFocused();
  await expect(grid.getByRole("gridcell", { name: "A1 Keep", exact: true })).toHaveCount(0);
});

/** Opens the deletion question for a sheet with data. @param page - Calc tab. @returns Worksheet and question controls. */
async function populatedSheetQuestion(page: Page) {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Insert Sheet" }).click();
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await page.keyboard.type("Keep");
  await page.keyboard.press("Enter");
  const sheet = page.getByRole("tab", { name: "Sheet2", exact: true });
  /** Requests deletion from the selected sheet menu. @returns Completion. */
  async function requestDelete() {
    await sheet.click({ button: "right" });
    await page.getByRole("menuitem", { name: "Delete Sheet…", exact: true }).click();
  }
  await requestDelete();
  const dialog = page.getByRole("alertdialog", { name: "Delete Sheet" });
  const yes = dialog.getByRole("button", { name: "Yes", exact: true });
  await expect(yes).toBeFocused();

  return { grid, sheet, requestDelete, dialog, yes };
}

for (const key of ["Enter", "Space"]) {
  test(`Calc sheet question held ${key} can be disarmed before deletion`, /** Checks cancellation during repeat and intentional activation. @param fixtures - Browser session. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    const { grid, sheet, requestDelete, dialog, yes } = await populatedSheetQuestion(page);
    for (const answer of [yes, dialog.getByRole("button", { name: "No", exact: true })]) {
      await answer.focus();
      await page.keyboard.down(key);
      await page.keyboard.down(key);
      await expect(answer).toBeFocused({ timeout: 1200 });
      await page.keyboard.press("Escape");
      await page.keyboard.up(key);
      await expect(answer).toBeFocused({ timeout: 1200 });
    }
    await page.keyboard.press("Escape");
    await expect(grid).toBeFocused();
    await expect(sheet).toBeVisible();
    await expect(grid.getByRole("gridcell", { name: "A1 Keep", exact: true })).toBeVisible();
    await requestDelete();
    await page.keyboard.down(key);
    await expect(yes).toBeFocused();
    await page.keyboard.up(key);
    await expect(sheet).toHaveCount(0);
    await expect(grid).toBeFocused();
  });
}

test("Calc sheet question moves between answers without activating them", /** Checks keyboard cancellation on a populated sheet. @param fixtures - Browser page. @returns Completion. */ async ({
  page,
}) => {
  const { grid, sheet, requestDelete, dialog, yes } = await populatedSheetQuestion(page);
  const no = dialog.getByRole("button", { name: "No", exact: true });
  const primary = await yes.evaluate((button) => getComputedStyle(button).backgroundColor);
  await page.keyboard.press("ArrowLeft");
  await expect(no).toBeFocused({ timeout: 1500 });
  await expect(no).toHaveCSS("background-color", primary, { timeout: 1500 });
  await expect(yes).not.toHaveCSS("background-color", primary);
  const icon = dialog.locator("img");
  await expect(icon).toHaveCSS("width", "32px");
  await icon.evaluate(
    /** Decodes the deployed question mark. @param image - Native icon. @returns Decode completion. */ (
      image: HTMLImageElement,
    ) => image.decode(),
  );
  await page.keyboard.down("Alt");
  await expect(dialog.locator("u")).toHaveText(["N", "Y"]);
  await page.keyboard.up("Alt");
  await expect(dialog.locator("u")).toHaveCount(0);
  await page.keyboard.press("Enter");
  await expect(grid).toBeFocused();
  await expect(sheet).toBeVisible();
  await expect(grid.getByRole("gridcell", { name: "A1 Keep", exact: true })).toBeVisible();
  await requestDelete();
  await yes.press("Alt+n");
  await expect(grid).toBeFocused();
  await expect(sheet).toBeVisible();
  await requestDelete();
  await yes.press("Alt+y");
  await expect(sheet).toHaveCount(0);
  await expect(grid).toBeFocused();
  await page.keyboard.press("Control+z");
  await expect(sheet).toBeVisible();
  await sheet.click();
  await expect(grid.getByRole("gridcell", { name: "A1 Keep", exact: true })).toBeVisible();
});

for (const [title, tabs] of [
  ["Sort", ["Sort Criteria", "Options"]],
  ["Subtotals", ["1st Group", "2nd Group", "3rd Group", "Options"]],
  ["Validity", ["Criteria", "Input Help", "Error Alert"]],
] as const) {
  test(`Calc data notebook ${title} routes field shortcuts and keeps actions visible`, /** Checks keyboard travel, validation and compact settings. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
    for (const key of ["3", "Tab", "2", "Enter", "1", "Tab", "4", "Enter"])
      await page.keyboard.press(key);
    await page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
    await page.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click({ modifiers: ["Shift"] });
    await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
    await page
      .getByRole("menuitem", {
        name: title === "Sort" ? /^Sort(…|\.\.\.|$)/ : new RegExp("^" + title),
      })
      .click({ timeout: 3000 });
    const dialog = page.getByRole("dialog", { name: title, exact: true });
    await expect(dialog).toBeVisible({ timeout: 3000 });
    await dialog.getByRole("combobox").first().focus();
    await page.keyboard.press("Control+PageUp");
    await expect(dialog.getByRole("tab").last()).toBeFocused({ timeout: 2000 });
    if (title === "Sort") {
      const copy = dialog.getByRole("checkbox", { name: /Copy sort results/ });
      await copy.check();
      const destination = dialog.getByRole("textbox", { name: "Destination" });
      await destination.fill("???");
      await page.keyboard.press("Control+PageDown");
      await expect(destination).toBeFocused();
      await expect(destination).toHaveAttribute("aria-invalid", "true");
      await destination.fill("D1");
      await dialog.getByRole("tab").last().focus();
    }
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByRole("tab").first()).toBeFocused();
    for (const [width, height] of [
      [320, 600],
      [640, 360],
    ] as const) {
      await page.setViewportSize({ width, height });
      for (const name of tabs) {
        await expect(dialog.getByRole("tab", { name, exact: true })).toHaveAttribute(
          "aria-selected",
          "true",
        );
        await checkSettings(dialog);
        await page.keyboard.press("Control+PageDown");
      }
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
}

test("Calc document properties switch from a field without losing the draft", /** Checks native page travel and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menubar").getByRole("menuitem", { name: "File", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Properties/ }).click();
  const dialog = page.getByRole("dialog", { name: /^Properties of/ });
  await dialog.getByRole("tab", { name: "Description" }).click();
  const title = dialog.getByRole("textbox", { name: "Title", exact: true });
  await title.fill("Draft title");
  await page.keyboard.press("Control+PageDown");
  await expect(dialog.getByRole("tab", { name: "Custom Properties" })).toBeFocused({
    timeout: 1800,
  });
  await page.keyboard.press("Control+PageUp");
  await expect(title).toHaveValue("Draft title");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

/** Opens a real SUM draft. @param page - Calc window. @returns Wizard and first argument field. */
async function openSumDraft(page: Page) {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Function Wizard", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Function Wizard" });
  await expect(dialog).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await dialog.getByRole("combobox", { name: "Category" }).selectOption("2");
  await dialog.getByRole("textbox", { name: "Search" }).fill("SUM");
  await dialog.getByRole("listbox", { name: "Function" }).selectOption("SUM");
  await dialog.getByRole("button", { name: "Next >" }).click();
  const argument = dialog.getByRole("textbox", { name: "Number 1", exact: true });
  return { dialog, argument };
}

test("Calc function wizard keeps the formula visible on compact pages", /** Checks keyboard navigation and wizard geometry. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const { dialog, argument } = await openSumDraft(page);
  await argument.fill("23");
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await checkPanel(dialog);
    const body = dialog.locator(".office-dialog-content");
    expect(await body.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await argument.scrollIntoViewIfNeeded();
    await expect(argument).toBeInViewport({ ratio: 1, timeout: 1500 });
    expect((await argument.boundingBox())?.width).toBeGreaterThan(60);
    const formula = dialog.getByRole("textbox", { name: "Formula", exact: true });
    await formula.scrollIntoViewIfNeeded();
    await expect(formula).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect
      .soft(dialog.getByRole("button", { name: "Cancel" }))
      .toBeInViewport({ ratio: 1, timeout: 1000 });
  }
  await argument.focus();
  await page.keyboard.press("Control+PageDown");
  await expect(dialog.getByRole("tab", { name: "Structure" })).toBeFocused({ timeout: 1800 });
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("tab", { name: "Functions" })).toBeFocused();
  await expect(argument).toHaveValue("23");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Calc function wizard replaces only selected argument text when picking a cell", /** Checks RefInputStartBefore and RefInputDoneAfter. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const { dialog, argument } = await openSumDraft(page);
  await argument.fill("23+45");
  await argument.press("End");
  await argument.press("Shift+ArrowLeft");
  await argument.press("Shift+ArrowLeft");
  await dialog.getByRole("button", { name: "Select range for Number 1", exact: true }).click();
  await expect(argument).toBeFocused();
  await page.getByRole("gridcell", { name: /^B3(?:\s|$)/ }).click();
  await expect(argument).toHaveValue("23+B3", { timeout: 2000 });
  await page.keyboard.press("Escape");
  await expect(dialog.getByRole("tab", { name: "Functions" })).toBeVisible();
  await expect(argument).toBeFocused();
  await expect(dialog.getByRole("textbox", { name: "Formula", exact: true })).toHaveValue(
    "=SUM(23+B3)",
  );
  await argument.fill("12+34+56");
  await argument.press("End");
  for (let i = 0; i < 5; i++) await argument.press("ArrowLeft");
  await argument.press("Shift+ArrowRight");
  await argument.press("Shift+ArrowRight");
  await expect(argument).toHaveJSProperty("selectionStart", 3, { timeout: 1000 });
  await expect(argument).toHaveJSProperty("selectionEnd", 5, { timeout: 1000 });
  await dialog.getByRole("button", { name: "Select range for Number 1", exact: true }).click();
  await expect(argument).toHaveJSProperty("selectionStart", 3, { timeout: 1000 });
  await expect(argument).toHaveJSProperty("selectionEnd", 5, { timeout: 1000 });
  await page.getByRole("gridcell", { name: /^C4(?:\s|$)/ }).click();
  const expand = dialog.getByRole("button", { name: "Expand formula dialog" });
  await expectCommandImages(expand);
  await expand.click();
  await expect(argument).toBeFocused();
  await expect(argument).toHaveValue("12+C4+56");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Calc reference picker returns to name drafts on Escape and Enter", /** Checks both RefEdit and RefButton activation without closing the parent. @param fixtures - Browser fixture. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  for (const [command, title, field, button] of [
    ["Define Name…", "Define Name", "Range or formula expression", "Shrink"],
    ["Manage Names…", "Manage Names", "Range or formula expression", "Shrink"],
    ["Define Labels…", "Define Label Range", "Range", "Shrink Range"],
  ] as const) {
    await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
    await page.getByRole("menuitem", { name: "Named Ranges and Expressions" }).click();
    await page.getByRole("menuitem", { name: command, exact: true }).click();
    const dialog = page.getByRole("dialog", { name: title, exact: true });
    if (title === "Define Name")
      await dialog.getByRole("textbox", { name: "Name", exact: true }).fill("ReferenceDraft");
    const edit = dialog.getByRole("textbox", { name: field, exact: true });
    const shrink = dialog.getByRole("button", { name: button, exact: true });
    for (const key of ["Escape", "Enter"]) {
      await shrink.click();
      await expect(edit).toBeFocused();
      await page.getByRole("gridcell", { name: /^B3(?:\s|$)/ }).click();
      await expect(edit).toHaveValue(/B\$?3/);
      if (key === "Enter") await dialog.getByRole("button", { name: /^Expand/ }).focus();
      await page.keyboard.press(key);
      await expect(shrink).toBeVisible({ timeout: 1800 });
      await expect(edit).toBeFocused();
      await expect(edit).toHaveValue(/B\$?3/);
      await expect(shrink.locator("svg")).toHaveCount(1);
    }
    if (title === "Define Label Range") {
      await edit.fill("A1:C1");
      const data = dialog.getByRole("textbox", { name: "For data range", exact: true });
      await dialog.getByRole("button", { name: "Shrink For data range" }).click();
      await expect(data).toBeFocused();
      await data.fill("A2:C5");
      await page.keyboard.press("Enter");
      await expect(edit).toBeVisible({ timeout: 1800 });
      await expect(data).toBeFocused({ timeout: 1800 });
      await expect(data).toHaveValue("$Sheet1.$A$2:$C$5");
    }
    if (title === "Define Name") {
      await expect(dialog.getByRole("textbox", { name: "Name", exact: true })).toHaveValue(
        "ReferenceDraft",
      );
      await dialog.getByRole("button", { name: "Add", exact: true }).click();
    } else await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  }
});

test("Calc consolidation picker returns each range to its own field", /** Exercises source and destination selection. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Consolidate/ }).click();
  const dialog = page.getByRole("dialog", { name: "Consolidate" });
  const source = dialog.getByRole("textbox", { name: "Source data ranges" });
  for (const [field, key, value] of [
    ["Source data ranges", "Enter", "$Sheet1.$B$2:$C$4"],
    ["Copy results to", "Escape", "$Sheet1.$B$2"],
  ] as const) {
    const input = dialog.getByRole("textbox", { name: field });
    const shrink = dialog.getByRole("button", { name: "Shrink " + field });
    await shrink.click();
    await expect(input).toBeFocused();
    await page
      .getByRole("gridcell", { name: /^C4(?:\s|$)/ })
      .dragTo(page.getByRole("gridcell", { name: /^B2(?:\s|$)/ }));
    await expect(input).toHaveValue(value, { timeout: 2000 });
    await page.keyboard.press(key);
    await expect(shrink).toBeVisible({ timeout: 1800 });
    await expect(input).toBeFocused();
    await expect(source).toHaveValue("$Sheet1.$B$2:$C$4");
    await expect(shrink.locator("svg")).toHaveCount(1);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Calc database range picker preserves draft and compact actions", /** Checks the modeless database editor and its reference button. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: "Define Range…", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Define Database Range" });
  const name = dialog.getByRole("combobox", { name: "Name", exact: true });
  const range = dialog.getByRole("textbox", { name: "Range", exact: true });
  const select = dialog.getByRole("button", { name: "Select Range", exact: true });
  await name.fill("ReportData");
  await select.click();
  await page.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
  await expect(range).toHaveValue("$Sheet1.$B$2");
  await page.keyboard.press("Enter");
  await expect(select).toBeVisible({ timeout: 1800 });
  await expect(range).toBeFocused();
  await expect(name).toHaveValue("ReportData");
  await expect(select.locator("svg")).toHaveCount(1);
  await select.click();
  await dialog.getByRole("button", { name: "Expand", exact: true }).press("Escape");
  await expect(range).toBeFocused();
  await dialog.locator("summary").click();
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await checkSettings(dialog);
  }
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await name.fill("ReportData");
  await page.setViewportSize({ width: 320, height: 480 });
  const remove = dialog.getByRole("button", { name: "Delete", exact: true });
  await remove.click();
  const question = page.getByRole("alertdialog", { name: "Delete Database Range" });
  await checkPanel(question);
  await expect(question.getByRole("button", { name: "Yes" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(question.getByRole("button", { name: "No" })).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Enter");
  await expect(remove).toBeFocused();
  await expect(name).toHaveValue("ReportData");
  await remove.click();
  await page.keyboard.press("Enter");
  await expect(name).toBeFocused();
  await expect(name).toHaveValue("");
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();
});

/** Opens the modeless print range editor. @param page - Calc sheet. @returns Editor. */
async function openPrintRanges(page: Page) {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Format", exact: true }).click();
  await page.getByRole("menuitem", { name: "Print Ranges", exact: true }).click();
  await page
    .getByRole("menu", { name: "Print Ranges menu" })
    .getByRole("menuitem", { name: "Edit…", exact: true })
    .click();
  return page.getByRole("dialog", { name: "Edit Print Ranges" });
}

test("Calc print range picker replaces only the selected area and restores focus", /** Checks native multi-area replacement and repeat references. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openPrintRanges(page);
  const area = dialog.getByRole("textbox", { name: "Print Range", exact: true });
  await area.fill("$A$1;$B$2;$C$3");
  await area.press("End");
  for (let i = 0; i < 5; i++) await area.press("ArrowLeft");
  for (let i = 0; i < 4; i++) await area.press("Shift+ArrowLeft");
  await expect(area).toHaveJSProperty("selectionStart", 5);
  await expect(area).toHaveJSProperty("selectionEnd", 9);
  for (const [name, value, key] of [
    ["Print Range", "$A$1;$B$2:$D$4;$C$3", "Enter"],
    ["Rows to Repeat", "$2:$4", "Escape"],
    ["Columns to Repeat", "$B:$D", "Enter"],
  ] as const) {
    const field = dialog.getByRole("textbox", { name, exact: true });
    const select = dialog.getByRole("button", { name: "Select " + name, exact: true });
    await select.click();
    await expect(field).toBeFocused();
    const before = await field.inputValue();
    const corner = page.getByRole("button", { name: "Select all cells", exact: true });
    await corner.click();
    await expect(field).toHaveValue(before, { timeout: 1500 });
    await expect(field).toBeFocused();
    await corner.evaluate(
      /** Activates the keyboard click path. @param button - Sheet corner. @returns Nothing. */ (
        button: HTMLElement,
      ) => button.click(),
    );
    await expect(field).toHaveValue(before, { timeout: 1500 });
    await page
      .getByRole("gridcell", { name: /^D4(?:\s|$)/ })
      .dragTo(page.getByRole("gridcell", { name: /^B2(?:\s|$)/ }));
    await expect(field).toHaveValue(value, { timeout: 2000 });
    if (name === "Print Range") {
      await expect(field).toHaveJSProperty("selectionStart", 5);
      await expect(field).toHaveJSProperty("selectionEnd", 14);
    }
    if (name === "Rows to Repeat")
      await dialog.getByRole("button", { name: "Expand Edit Print Ranges" }).focus();
    await page.keyboard.press(key);
    await expect(select).toBeVisible({ timeout: 2000 });
    await expect(field).toBeFocused({ timeout: 2000 });
    await expect(field).toHaveValue(value);
  }
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();
});

test("Calc print range controls fit compact windows", /** Checks readable reference inputs and reachable actions. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openPrintRanges(page);
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await checkPanel(dialog);
    for (const field of await dialog.getByRole("textbox").all()) {
      await field.scrollIntoViewIfNeeded();
      await expect(field).toBeInViewport({ ratio: 1, timeout: 1500 });
      expect((await field.boundingBox())?.width).toBeGreaterThan(115);
    }
    await expect(dialog.getByRole("button", { name: "OK" })).toBeInViewport({
      ratio: 1,
      timeout: 1500,
    });
  }
});

/** Opens the connected modeless Goal Seek dialog. @param page - Calc window. @returns Goal Seek controls. */
async function openGoalSeek(page: Page) {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Goal Seek/ }).click();
  return page.getByRole("dialog", { name: "Goal Seek", exact: true });
}

test("Calc Goal Seek distinguishes manual picking from a temporary drag", /** Verifies reference ownership and explicit return. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openGoalSeek(page);
  const formula = dialog.getByRole("textbox", { name: /^Formula cell/ });
  const variable = dialog.getByRole("textbox", { name: /^Variable cell/ });
  const target = dialog.getByRole("textbox", { name: /^Target value/ });
  await target.fill("42");
  await dialog.getByRole("button", { name: "Select variable cell" }).click();
  const b2 = page.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  const d4 = page.getByRole("gridcell", { name: /^D4(?:\s|$)/ });
  await d4.click();
  await expect(variable).toHaveValue("$D$4");
  const expand = dialog.getByRole("button", { name: "Expand dialog" });
  await expect(expand).toBeVisible({ timeout: 1600 });
  await d4.dragTo(b2);
  await expect(variable).toHaveValue("$B$2");
  await expect(expand).toBeVisible();
  await expand.press("Escape");
  await expect(variable).toBeFocused();
  await expect(target).toHaveValue("42");
  await target.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Select formula cell" })).toBeFocused();
  await expect(formula).toHaveJSProperty("selectionStart", 0);
  await expect(formula).toHaveJSProperty("selectionEnd", 4);
  await d4.dragTo(b2);
  await expect(formula).toHaveValue("$B$2");
  await expect(target).toBeVisible();
  await expect(formula).toBeFocused();
  await dialog.getByRole("button", { name: "Select formula cell" }).click();
  await d4.click();
  await page.keyboard.press("Enter");
  await expect(formula).toBeFocused();
  await expect(formula).toHaveValue("$D$4");
  await expect(variable).toHaveValue("$B$2");
  await page.setViewportSize({ width: 320, height: 420 });
  await dialog.getByRole("button", { name: "Select variable cell" }).click();
  await page.keyboard.press("Enter");
  await expect(variable).toBeFocused();
  await expect(variable).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Calc Goal Seek selects reference text and keeps compact fields usable", /** Checks focus, modal validation and field widths. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openGoalSeek(page);
  const formula = dialog.getByRole("textbox", { name: /^Formula cell/ });
  await expect(formula).toBeFocused();
  await expect(formula).toHaveJSProperty("selectionStart", 0, { timeout: 1500 });
  await expect(formula).toHaveJSProperty("selectionEnd", 4, { timeout: 1500 });
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await checkSettings(dialog);
    for (const edit of await dialog.getByRole("textbox").all()) {
      expect((await edit.boundingBox())?.width).toBeGreaterThan(115);
    }
  }
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  const warning = page.getByRole("alertdialog", { name: "Goal Seek" });
  await checkPanel(warning);
  await page.keyboard.press("Escape");
  await expect(dialog.getByRole("textbox", { name: /^Target value/ })).toBeFocused();
});

for (const [title, field, picker] of [
  ["Analysis of Variance (ANOVA)", "Input range:", "Select input range"],
  ["Correlation", "Input range:", "Select input range"],
  ["Covariance", "Input range:", "Select input range"],
  ["Moving Average", "Input range:", "Select input range"],
  ["Exponential Smoothing", "Input range:", "Select input range"],
  ["Test of Independence (Chi-Square)", "Input range:", "Select input range"],
  ["z-test", "Variable 2 range:", "Select Variable 2 range"],
  ["Paired t-test", "Variable 2 range:", "Select Variable 2 range"],
  ["Descriptive Statistics", "Input range:", "Select input range"],
  ["F-test", "Variable 2 range:", "Select Variable 2 range"],
  ["Sampling", "Input range:", "Select input range"],
  ["Random Number Generator", "Cell range:", "Select cell range"],
] as const) {
  test(`Calc statistics picker in ${title} keeps manual and temporary selection distinct`, /** Checks the connected dialog, grid picking and compact controls. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const random = title === "Random Number Generator";
    if (random) {
      await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
      await page.getByRole("menuitem", { name: /^Fill Cells/ }).click({ timeout: 2000 });
      await page.getByRole("menuitem", { name: /Random/i }).click({ timeout: 2000 });
    } else {
      await page.getByRole("menuitem", { name: "Data", exact: true }).click();
      await page.getByRole("menuitem", { name: "Statistics", exact: true }).click();
      await page
        .getByRole("menuitem", {
          name: title.includes("Chi-Square")
            ? /chi-square test/i
            : new RegExp(title.split(" (")[0] ?? title, "i"),
        })
        .click({ timeout: 2000 });
    }
    const dialog = page.getByRole("dialog", { name: title, exact: true });
    const input = dialog.getByRole("textbox", { name: field, exact: true });
    const select = dialog.getByRole("button", { name: picker });
    const b2 = page.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
    const d4 = page.getByRole("gridcell", { name: /^D4(?:\s|$)/ });
    await select.click({ timeout: 2200 });
    await d4.dragTo(b2);
    await expect(input).toHaveValue("$Sheet1.$B$2:$D$4", { timeout: 2000 });
    const expand = dialog.getByRole("button", { name: "Expand dialog" });
    await expect(expand).toBeVisible({ timeout: 1600 });
    await expect(expand.locator("svg")).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(input).toBeFocused();
    await expect(select).toBeVisible();
    if (!random) {
      const output = dialog.getByRole("textbox", { name: "Results to:" });
      await dialog.getByRole("button", { name: "Select output range" }).focus();
      await d4.hover();
      await page.mouse.down();
      try {
        await b2.hover();
        await expect(expand).toBeVisible({ timeout: 1600 });
      } finally {
        await page.mouse.up();
      }
      await expect(expand).toBeHidden();
      await expect(output).toHaveValue("$B$2", { timeout: 1800 });
      await expect(output).toBeFocused();
      await expect(input).toHaveValue("$Sheet1.$B$2:$D$4");
    }
    for (const [width, height] of dialogSizes) {
      await page.setViewportSize({ width, height });
      await checkSettings(dialog);
      expect((await input.boundingBox())?.width).toBeGreaterThan(115);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
}

test("Calc deletion dialogs keep enlarged text and controls inside compact panels", /** Verifies both dialog variants after text and viewport resizing. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Insert Sheet" }).click();
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await page.keyboard.type("Keep");
  await page.keyboard.press("Enter");
  await grid.press("Backspace");
  const contents = page.getByRole("dialog", { name: "Delete Contents" });
  await checkPanel(contents);
  const style = await page.addStyleTag({ content: ":root{font-size:24px}" });
  for (const [width, height] of [
    [320, 480],
    [480, 320],
    [390, 420],
  ] as const) {
    await page.setViewportSize({ width, height });
    await checkPanel(contents);
    const body = contents.locator(".office-dialog-content");
    expect(
      await body.evaluate(
        /** Measures horizontal overflow. @param el - Scrolling pane. @returns Overflow in pixels. */ (
          el,
        ) => el.scrollWidth - el.clientWidth,
      ),
    ).toBeLessThanOrEqual(1);
    expect(
      await body.evaluate(
        /** Reads available space. @param el - Scrolling pane. @returns Height in pixels. */ (el) =>
          el.clientHeight,
      ),
    ).toBeGreaterThanOrEqual(96);
    const last = contents.getByRole("checkbox", { name: "Objects" });
    await last.evaluate(
      /** Centers the entire option in the scrolling pane. @param field - Objects checkbox. @returns Nothing. */
      (field) => field.closest("label")?.scrollIntoView({ block: "center" }),
    );
    await expect(contents.locator("label:has(#objects)")).toBeInViewport({ ratio: 1 });
    await expect(last).toBeInViewport({ ratio: 1, timeout: 800 });
    await expect(contents.getByRole("button", { name: "OK" })).toBeInViewport({
      ratio: 1,
      timeout: 800,
    });
  }
  await contents.getByRole("button", { name: "Cancel" }).click();
  await style.evaluate(
    /** Restores normal text for the menu. @param el - Custom rule. @returns Nothing. */ (el) => {
      el.parentNode?.removeChild(el);
    },
  );
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.getByRole("tab", { name: "Sheet2", exact: true }).click({ button: "right" });
  await page.getByRole("menuitem", { name: "Delete Sheet…", exact: true }).click();
  const question = page.getByRole("alertdialog", { name: "Delete Sheet" });
  await page.addStyleTag({ content: ":root{font-size:24px}" });
  await page.setViewportSize({ width: 320, height: 400 });
  await checkPanel(question);
  expect(
    await question
      .locator(".office-dialog-content")
      .evaluate(
        /** Checks the full deletion warning. @param el - Message pane. @returns Hidden height. */ (
          el,
        ) => el.scrollHeight - el.clientHeight,
      ),
  ).toBeLessThanOrEqual(1);
  await expect(question.getByRole("button", { name: "No", exact: true })).toBeInViewport({
    ratio: 1,
  });
  await question.getByRole("button", { name: "No", exact: true }).click();
});

for (const name of ["Standard Filter", "Advanced Filter"]) {
  test(`Calc filter reference input in ${name} separates manual and drag picking`, /** Checks RefInputDone for the explicit button and a temporary drag. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
    await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/u }).click({ modifiers: ["Shift"] });
    await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
    await page.getByRole("menuitem", { name: "More Filters" }).click();
    await page.getByRole("menuitem", { name: new RegExp("^" + name, "u") }).click();
    const panel = page.getByRole("dialog", { name });
    const ok = panel.getByRole("button", { name: "OK", exact: true });
    const criteria = panel.getByRole("textbox", { name: "Read Filter Criteria From" });
    const destination = panel.getByRole("textbox", { name: "Copy results to" });
    const advanced = name === "Advanced Filter";
    const end = grid.getByRole("gridcell", { name: /^B2(?:\s|$)/u });
    const start = grid.getByRole("gridcell", { name: /^D4(?:\s|$)/u });
    if (advanced) {
      await panel.getByRole("button", { name: "Pick criteria range" }).click();
      await expect(criteria).toBeFocused({ timeout: 1500 });
      await start.click({ timeout: 3000 });
      await expect(ok).toBeHidden({ timeout: 1500 });
      await expect(criteria).toHaveValue("$Sheet1.$D$4");
      await page.keyboard.press("Escape");
      await expect(criteria).toBeFocused();
      await expect(ok).toBeVisible();
      await start.hover();
      await page.mouse.down();
      try {
        await end.hover();
        await expect(ok).toBeHidden({ timeout: 1800 });
      } finally {
        await page.mouse.up();
      }
      await expect(criteria).toHaveValue("$Sheet1.$B$2:$D$4");
      await expect(criteria).toBeFocused();
    }
    await panel.getByText("Options", { exact: true }).click();
    await panel.getByRole("checkbox", { name: "Copy results to:" }).check();
    await panel.getByRole("button", { name: "Pick destination" }).click();
    await expect(destination).toBeFocused({ timeout: 1500 });
    await start.click({ timeout: 3000 });
    await grid.getByRole("button", { name: "Select all cells", exact: true }).click();
    await expect(destination).toHaveValue("$Sheet1.$D$4");
    await expect(ok).toBeHidden({ timeout: 1500 });
    await page.keyboard.press("Enter");
    await expect(destination).toBeFocused();
    await expect(ok).toBeVisible();
    await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/u }).hover({ timeout: 3000 });
    await page.mouse.down();
    try {
      await end.hover();
      await expect(ok).toBeHidden({ timeout: 1800 });
    } finally {
      await page.mouse.up();
    }
    await expect(destination).toHaveValue("$Sheet1.$B$2");
    await expect(destination).toBeFocused();
    if (advanced) await expect(criteria).toHaveValue("$Sheet1.$B$2:$D$4");
    await panel.getByRole("button", { name: "Cancel" }).click();
    await expect(panel).toBeHidden();
  });
}

test("Calc filter reference headers select whole axes and ignore the sheet corner", /** Checks reverse header gestures. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  const name = "Advanced Filter";
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/u }).click({ modifiers: ["Shift"] });
  await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: "More Filters" }).click();
  await page.getByRole("menuitem", { name: new RegExp("^" + name, "u") }).click();
  const panel = page.getByRole("dialog", { name });
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  const criteria = panel.getByRole("textbox", { name: "Read Filter Criteria From" });

  await panel.getByRole("button", { name: "Pick criteria range" }).click();
  await grid.getByRole("columnheader", { name: "Column B", exact: true }).click();
  await expect(criteria).toHaveValue("$Sheet1.$B$1:$B$1048576", { timeout: 2000 });
  await page.keyboard.press("Enter");
  for (const [role, from, to, expected] of [
    ["columnheader", "Column D", "Column B", "$Sheet1.$B$1:$D$1048576"],
    ["rowheader", "Row 4", "Row 2", "$Sheet1.$A$2:$XFD$4"],
  ] as const) {
    await grid.getByRole(role, { name: from, exact: true }).hover();
    await page.mouse.down();
    try {
      await expect(ok).toBeHidden({ timeout: 1800 });
      await grid.getByRole(role, { name: to, exact: true }).hover();
    } finally {
      await page.mouse.up();
    }
    await expect(criteria).toHaveValue(expected, { timeout: 2000 });
    await expect(criteria).toBeFocused();
    await expect(ok).toBeVisible();
  }
  await panel.getByRole("button", { name: "Cancel" }).click();
});

test("Calc Show Changes keeps range picking active until explicit completion", /** Checks a tracked workbook and both native button images. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page
    .getByLabel("Browse")
    .setInputFiles(
      fileURLToPath(
        new URL(
          "../../../../vendor/libreoffice-reference/sc/qa/unit/data/ods/change-tracking.ods",
          import.meta.url,
        ),
      ),
    );
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
  await page.getByRole("menuitem", { name: "Track Changes", exact: true }).click();
  await page.getByRole("menuitem", { name: "Show…", exact: true }).click();
  const panel = page.getByRole("dialog", { name: "Show Changes" });
  await checkPanel(panel);
  const select = panel.getByRole("button", { name: "Select range" });
  const expand = panel.getByRole("button", { name: "Expand Show Changes" });
  const field = panel.getByRole("textbox", { name: "Range", exact: true });
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  await panel.getByRole("checkbox", { name: "Filter by range" }).check();
  await panel.getByRole("checkbox", { name: "Date", exact: true }).check();
  await panel.getByRole("combobox", { name: "Date Condition" }).selectOption({ label: "between" });
  const clocks = panel.getByRole("button", { name: /Set current .* time and date/u });
  await expect(clocks).toHaveCount(2);
  await expectCommandImages(clocks);
  await expectCommandImages(select);
  await select.click();
  await expectCommandImages(expand);
  await expect(field).toBeFocused();
  await expect(ok).toBeHidden();
  for (const name of ["B2", "D4"]) {
    await page
      .getByRole("gridcell", { name: new RegExp("^" + name + "(?:\\s|$)", "u") })
      .click({ timeout: 3000 });
    await expect(field).toHaveValue("$Tabelle1.$" + name[0] + "$" + name[1]);
    await expect(expand).toBeVisible();
  }
  await expand.focus();
  await page.keyboard.press("Enter");
  await expect(field).toBeFocused();
  await expect(field).toBeInViewport({ ratio: 1 });
  await expect(ok).toBeVisible();
  await select.click();
  await field.press("Escape");
  await expect(field).toBeFocused();
  await expect(field).toHaveValue("$Tabelle1.$D$4");
  for (const [width, height] of dialogSizes) {
    await page.setViewportSize({ width, height });
    await checkPanel(panel);
    const body = panel.locator(".office-dialog-content");
    expect(
      await body.evaluate(
        /** Measures overflow in the filter controls. @param el - Scroll body. @returns Excess width. */ (
          el,
        ) => el.scrollWidth - el.clientWidth,
      ),
    ).toBeLessThanOrEqual(1);
  }
  await panel.getByRole("button", { name: "Cancel" }).click();
});

test("Calc conditional formatting picker replaces the range and restores focus", /** Exercises explicit and temporary RefInput modes. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page
    .getByRole("toolbar", { name: "Calc formatting toolbar" })
    .getByRole("button", { name: "Conditional", exact: true })
    .click();
  await page.getByRole("menuitem", { name: /Formatting: Condition$/ }).click();
  await page.getByRole("menuitem", { name: /Greater Than/ }).click();
  const dialog = page.getByRole("dialog", { name: "Highlight cells…" });
  const range = dialog.getByRole("textbox", { name: "Range", exact: true });
  const operand = dialog.getByRole("textbox", { name: "Value 1" });
  const select = dialog.getByRole("button", { name: "Select Range", exact: true });
  const expand = dialog.getByRole("button", { name: "Expand", exact: true });
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  const first = page.getByRole("gridcell", { name: /^B2(?:\s|$)/u });
  const last = page.getByRole("gridcell", { name: /^D4(?:\s|$)/u });
  await range.fill("A1:A4");
  await range.press("End");
  await expectCommandImages(select);
  await select.click();
  await expectCommandImages(expand);
  await expect(range).toBeFocused();
  await first.click();
  await last.click();
  await expect(range).toHaveValue("$D$4");
  await expect(ok).toBeHidden();
  await expand.press("Escape");
  await expect(range).toBeFocused();
  await operand.fill("42");
  await last.hover();
  await page.mouse.down();
  try {
    await first.hover();
    await expect(ok).toBeHidden({ timeout: 1600 });
  } finally {
    await page.mouse.up();
  }
  await expect(range).toHaveValue("$B$2:$D$4");
  await expect(range).toBeFocused();
  await expect(operand).toHaveValue("42");
  await select.click();
  await range.press("Enter");
  await expect(ok).toBeVisible();
  await dialog.getByRole("button", { name: "Cancel" }).click();
});

test("Calc function wizard finishes manual picking with Enter and restores temporary drags", /** Checks argument focus and preserved wizard drafts. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  const { dialog, argument } = await openSumDraft(page);
  const select = dialog.getByRole("button", { name: "Select range for Number 1", exact: true });
  const first = page.getByRole("gridcell", { name: /^B2(?:\s|$)/u });
  const last = page.getByRole("gridcell", { name: /^C3(?:\s|$)/u });
  await select.click();
  await first.click();
  await argument.press("Enter");
  await expect(select).toBeVisible({ timeout: 1800 });
  await expect(argument).toBeFocused();
  await expect(argument).toHaveJSProperty("selectionStart", 0);
  await expect(argument).toHaveJSProperty("selectionEnd", 2);

  await last.hover();
  await page.mouse.down();
  try {
    await first.hover();
    await expect(dialog.getByRole("tab", { name: "Functions" })).toBeHidden({ timeout: 1800 });
  } finally {
    await page.mouse.up();
  }
  await expect(select).toBeVisible();
  await expect(argument).toBeFocused();
  await expect(argument).toHaveValue("$B$2:$C$3");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

for (const [width, height] of [
  [320, 600],
  [390, 700],
  [640, 360],
  [1280, 800],
] as const) {
  test(`Calc Data Form keeps fields and record actions reachable at ${width}px`, /** Checks the native record editor and default button. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const header = "CustomerReferenceNumberWithoutSpaces";
    if (width === 390) {
      await page
        .getByRole("grid")
        .getByRole("gridcell", { name: /^A1(?:\s|$)/u })
        .click();
      await page.keyboard.type(header);
      await page.keyboard.press("Enter");
    }
    const box = page.getByRole("textbox", { name: "Name Box" });
    await box.fill("A1:B4");
    await box.press("Enter");
    await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
    await page.getByRole("menuitem", { name: "Form…", exact: true }).click();
    const panel = page.getByRole("dialog", { name: "Data Form" });
    if (width === 390) {
      await expect(panel.getByRole("textbox", { name: header })).toBeVisible();
      await page.addStyleTag({ content: ":root{font-size:22px}" });
    }
    await page.setViewportSize({ width, height });
    const fields = panel.getByRole("textbox");
    await expect(fields).toHaveCount(2);
    await expect(fields.first()).toBeFocused();
    await expect(fields.first()).toBeInViewport({ ratio: 1 });
    expect(
      await fields.first().evaluate(
        /** Checks that labels and the full edit column fit without sideways scrolling. @param field - First edit. @returns Extra horizontal pixels. */
        (field) => {
          const grid = field.parentElement?.parentElement;
          return grid ? grid.scrollWidth - grid.clientWidth : Infinity;
        },
      ),
    ).toBe(0);
    await checkPanel(panel);
    await expect(panel.getByText("1 / 3")).toBeVisible();
    await fields.first().press("Shift+Tab");
    await expect(panel.getByText("Close", { exact: true })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(fields.first()).toBeFocused();
    await fields.first().fill("First");
    await fields.first().press("Tab");
    await expect(fields.last()).toBeFocused();
    await fields.last().fill("Second");
    await fields.last().press("ArrowLeft");
    await expect(fields.last()).toBeFocused();
    await fields.last().press("Enter");
    await expect(panel.getByText("2 / 3")).toBeVisible();
    await expect(fields.first()).toBeFocused();
    await page.keyboard.press("Alt+p");
    await expect(fields.first()).toHaveValue("First");
    await expect(fields.last()).toHaveValue("Second");
    await fields.last().fill("Draft");
    await page.keyboard.press("Alt+r");
    await expect(fields.last()).toHaveValue("Second");
    await page.keyboard.press("Alt+x");
    await expect(panel.getByText("2 / 3")).toBeVisible();
    await page.keyboard.press("Alt+c");
    await expect(panel).toBeHidden();
  });
}

test("Calc structural cell dialogs cycle through the chosen direction and enabled count", /** Checks insert and delete accelerators without applying changes. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
  await page.getByRole("menuitem", { name: /Insert Cells/u }).click();
  const dialog = page.getByRole("dialog", { name: "Insert Cells" });
  await checkPanel(dialog.locator("form"));
  await page.keyboard.press("Alt+w");
  const rows = dialog.getByRole("radio", { name: "Entire row" });
  await expect(rows).toBeChecked({ timeout: 1500 });
  await expect(rows).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("spinbutton", { name: "Number of rows" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(rows).toBeFocused();
  await page.keyboard.press("Alt+r");
  await expect(dialog.getByRole("radio", { name: "Shift cells right" })).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("radio", { name: "Shift cells right" })).toBeFocused();
  await page.keyboard.press("Escape");
  await page.getByRole("gridcell", { name: /^A1\b/u }).first().click({ button: "right" });
  await page.getByRole("menuitem", { name: "Delete…", exact: true }).click();
  const remove = page.getByRole("dialog", { name: "Delete Cells" });
  await checkPanel(remove.locator("form"));
  await page.keyboard.press("Alt+l");
  await expect(remove.getByRole("radio", { name: "Shift cells left" })).toBeChecked();
  await page.keyboard.press("Alt+c");
  await expect(remove.getByRole("radio", { name: /Delete entire column/u })).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(remove).toHaveCount(0);
  await expect(page.getByRole("grid")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("textbox", { name: "Name Box", exact: true })).toHaveValue("B1");
});

test("Calc structural group dialog selects columns and cycles back to them", /** Checks group travel from the worksheet menu. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("A2:B5");
  await name.press("Enter");
  for (const command of ["Data", "Group and Outline", "Group…"])
    await page.getByRole("menuitem", { name: command, exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Group", exact: true });
  await checkPanel(dialog.locator("form"));
  await page.keyboard.press("Alt+c");
  const columns = dialog.getByRole("radio", { name: "Columns" });
  await expect(columns).toBeChecked({ timeout: 1500 });
  await page.setViewportSize({ width: 360, height: 320 });
  await page.addStyleTag({ content: "html { font-size: 22px; }" });
  await columns.evaluate((field) => field.scrollIntoView({ block: "center" }));
  await expect(columns).toBeInViewport({ ratio: 1, timeout: 1800 });
  await expect(dialog.locator(".office-dialog-actions")).toBeInViewport({
    ratio: 1,
    timeout: 1800,
  });
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(columns).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(dialog.getByRole("radio", { name: "Rows" })).toBeChecked();
  await page.keyboard.press("Escape");
});

test("Calc structural merge dialog keeps actions visible on a short screen", /** Checks the modal after entering two nonempty cells. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("gridcell", { name: /^A1\b/u }).first().click();
  await page.keyboard.type("First");
  await page.keyboard.press("Enter");
  await page.keyboard.type("Second");
  await page.keyboard.press("Enter");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("A1:A2");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Merge Cells" });
  await expect(dialog).toBeVisible();
  await page.setViewportSize({ width: 320, height: 360 });
  await checkPanel(dialog.locator("form"));
  await expect(dialog.getByRole("button", { name: "OK" })).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Tab");
  for (const action of ["Keep", "Empty", "Move"]) {
    const selected = dialog.getByRole("radio", {
      name: new RegExp("^" + action + " the contents", "u"),
    });
    await expect(selected).toBeFocused();
    await expect(selected).toBeChecked();
    await expect(dialog.locator("label:has(input:checked)")).toBeInViewport({
      ratio: 1,
      timeout: 1500,
    });
    await page.keyboard.press("ArrowDown");
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

/** Opens the sheet selector through Calc navigation. @param page - Calc tab. @returns Active dialog. */
async function openSheetSelector(page: Page) {
  for (const name of ["Sheet", "Navigate", "Go to Sheet…"])
    await page.getByRole("menuitem", { name, exact: true }).click();
  return page.getByRole("dialog", { name: "Go to Sheet" });
}

test("Calc sheet navigation keeps the selected row visible and restores the sheet cursor", /** Verifies native page increments and the first keystroke after accepting. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/calc");
  const address = page.getByRole("textbox", { name: "Name Box", exact: true });
  await address.fill("E8");
  await address.press("Enter");
  for (let i = 1; i < 14; i++)
    await page.getByRole("button", { name: "Insert Sheet", exact: true }).click();
  const dialog = await openSheetSelector(page);
  const list = dialog.getByRole("listbox");
  const selected = list.getByRole("option", { selected: true });
  await expect(selected).toHaveText("Sheet14");
  await expect(selected).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.press("Tab");
  await expect(list).toBeFocused();
  for (const [key, sheet] of [
    ["Home", 1],
    ["PageDown", 9],
    ["PageDown", 14],
    ["PageUp", 6],
    ["End", 14],
    ["Home", 1],
  ] as const) {
    await page.keyboard.press(key);
    await expect(selected).toHaveText("Sheet" + sheet);
    await expect(selected).toBeInViewport({ ratio: 1 });
  }
  const height = (await list.boundingBox())?.height;
  await page.keyboard.press("Alt+t");
  await dialog.getByRole("textbox").fill("Sheet14");
  await expect(list.getByRole("option")).toHaveCount(1);
  expect((await list.boundingBox())?.height).toBe(height);
  await dialog.getByRole("textbox").fill("");
  await page.keyboard.press("Alt+s");
  await page.keyboard.press("End");
  await expect(selected).toHaveText("Sheet14");
  await page.setViewportSize({ width: 390, height: 400 });
  await expect(selected).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.press("Home");
  await expect(selected).toHaveText("Sheet1");
  await expect(selected).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Enter");
  await expect(page.getByRole("grid")).toBeFocused();
  await expect(address).toHaveValue("E8");
  await page.keyboard.press("ArrowLeft");
  await expect(address).toHaveValue("D8");
});

test("Calc sheet navigation cycles within the dialog and returns to the grid on cancel", /** Verifies mask and list mnemonics, Tab wrapping and Escape after filtering. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const dialog = await openSheetSelector(page);
  const entry = dialog.getByRole("textbox");
  await expect(entry).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Tab");
  await expect(entry).toBeFocused();
  await entry.fill("Sheet");
  await page.keyboard.press("Alt+s");
  const list = dialog.getByRole("listbox");
  await expect(list).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(list.getByRole("option", { selected: true })).toHaveText("Sheet1");
  await page.keyboard.press("Alt+t");
  await expect(entry).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("grid")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("textbox", { name: "Name Box", exact: true })).toHaveValue("A2");
});

/** Opens the multi-sheet chooser with three visible sheets. @param page - Calc tab. @returns Dialog. */
async function selectSheetsDialog(page: Page) {
  await page.goto("/calc");
  const insert = page.getByRole("button", { name: "Insert Sheet", exact: true });
  await insert.click();
  await insert.click();
  for (const name of ["Edit", "Select", "Select Sheets…"])
    await page.getByRole("menuitem", { name, exact: true }).click();
  return page.getByRole("dialog", { name: "Select Sheets" });
}

test("Calc sheet chooser cycles focus and applies a keyboard range", /** Checks the native list mnemonic and the selected tab group. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await selectSheetsDialog(page);
  await checkPanel(dialog.locator("form"));
  expect((await dialog.locator("form").boundingBox())?.width).toBeLessThanOrEqual(448);
  const list = dialog.getByRole("listbox");
  await expect(list).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Alt+s");
  await expect(list).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("Shift+ArrowDown");
  await expect(list.getByRole("option", { selected: true })).toHaveText(["Sheet1", "Sheet2"]);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("grid")).toBeFocused();
  await expect(page.getByRole("tab", { selected: true })).toHaveText(["Sheet1", "Sheet2"]);
  await expect(page.getByRole("tab", { name: "Sheet1" })).toHaveAttribute("aria-current", "page");
});

test("Calc sheet chooser keeps all visible rows inside a compact dialog", /** Checks native select-all and cancellation after resizing. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await selectSheetsDialog(page);
  await page.setViewportSize({ width: 390, height: 400 });
  await checkPanel(dialog.locator("form"));
  const list = dialog.getByRole("listbox");
  await expect(list).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.addStyleTag({ content: "html { font-size: 24px }" });
  await page.setViewportSize({ width: 320, height: 360 });
  await checkPanel(dialog.locator("form"));
  await expect(list).toBeInViewport({ ratio: 1, timeout: 1500 });
  await expect(dialog.getByRole("button", { name: "OK" })).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Control+a");
  await expect(list.getByRole("option", { selected: true })).toHaveCount(3);
  await page.keyboard.press("Control+,");
  await expect(list.getByRole("option", { selected: true })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("grid")).toBeFocused();
  await expect(page.getByRole("tab", { selected: true })).toHaveText(["Sheet3"]);
});

test("Calc sheet chooser selects multiple hidden sheets and restores them together", /** Checks native divide shortcut, action travel and sheet visibility. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const insert = page.getByRole("button", { name: "Insert Sheet", exact: true });
  await insert.click();
  await insert.click();
  const sheet = page.getByRole("menuitem", { name: "Sheet", exact: true });
  for (const name of ["Sheet1", "Sheet2"]) {
    await page.getByRole("tab", { name, exact: true }).click();
    await sheet.click();
    await page.getByRole("menuitem", { name: "Hide Sheet", exact: true }).click();
  }
  await sheet.click();
  await page.getByRole("menuitem", { name: "Show Sheet…", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Show Sheet" });
  const list = dialog.getByRole("listbox");
  await expect(list.getByRole("option", { selected: true })).toHaveText(["Sheet1"]);
  await page.keyboard.press("Control+NumpadDivide");
  await expect(list.getByRole("option", { selected: true })).toHaveText(["Sheet1", "Sheet2"], {
    timeout: 1500,
  });
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(list).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tablist", { name: "Sheets" }).getByRole("tab")).toHaveText([
    "Sheet1",
    "Sheet2",
    "Sheet3",
  ]);
  await expect(page.getByRole("grid")).toBeFocused();
});

/** Opens the existing tab color dialog from the first sheet. @param page - Calc tab. @returns Color panel. */
async function tabColorDialog(page: Page) {
  await page.getByRole("tab", { name: "Sheet1", exact: true }).click({ button: "right" });
  await page.getByRole("menuitem", { name: "Tab Color…", exact: true }).click();
  return page.getByRole("dialog", { name: "Tab Color" });
}

test("Calc tab color arrows track the grid and Space applies the selected swatch", /** Verifies vertical travel, focus-only movement and activation on the sheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const dialog = await tabColorDialog(page);
  const colors = dialog.getByRole("radio");
  await expect(dialog.getByRole("button", { name: "Default" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(colors.first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(colors.nth(12)).toBeChecked({ timeout: 1500 });
  await page.keyboard.press("Control+ArrowRight");
  await expect(colors.nth(13)).toBeFocused();
  await expect(colors.nth(12)).toBeChecked();
  await expect(colors.nth(12)).toHaveAccessibleName("Yellow");
  await expect(colors.nth(12)).toHaveAttribute("title", "Yellow");
  await expect(colors.nth(12)).toHaveAccessibleDescription("#ffff00");
  await page.keyboard.press("Space");
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("tab", { name: "Sheet1" })).toHaveCSS(
    "box-shadow",
    /rgb\(255, 255, 0\).*inset/u,
  );
  await expect(page.getByRole("grid")).toBeFocused();
});

test("Calc tab color remembers the palette but cancels a pending color", /** Checks profile selection, the short last row and reset state. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const dialog = await tabColorDialog(page);
  const colors = dialog.getByRole("radio");
  const palette = dialog.getByRole("combobox");
  const reset = dialog.getByRole("button", { name: "Default" });
  await colors.nth(2).click();
  await palette.selectOption("LibreOffice");
  await expect(reset).toHaveAttribute("aria-pressed", "true");
  await colors.nth(23).click();
  await page.keyboard.press("Escape");
  await tabColorDialog(page);
  await expect(palette).toHaveValue("LibreOffice", { timeout: 1500 });
  await expect(reset).toHaveAttribute("aria-pressed", "true");
  await colors.nth(23).click();
  await page.keyboard.press("ArrowDown");
  await expect(colors.last()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(colors.last()).toBeChecked();
  await page.keyboard.press("ArrowUp");
  await expect(colors.nth(19)).toBeChecked();
  await reset.click();
  await expect(dialog.getByRole("radio", { checked: true })).toHaveCount(0);
  await page.keyboard.press("Escape");
});

test("Calc tab color keeps keyboard travel inside a compact palette", /** Checks scrolling, page keys, boundaries and action cycling. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const dialog = await tabColorDialog(page);
  await page.setViewportSize({ width: 390, height: 400 });
  const colors = dialog.getByRole("radio");
  await colors.first().click();
  await page.keyboard.press("End");
  await expect(colors.last()).toBeFocused({ timeout: 1500 });
  await expect(colors.last()).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("PageUp");
  await expect(colors.last()).not.toBeChecked();
  await page.keyboard.press("PageDown");
  await expect(colors.last()).toBeChecked();
  await page.keyboard.press("Home");
  await expect(colors.first()).toBeChecked();
  await page.keyboard.press("ArrowLeft");
  await expect(colors.first()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("combobox")).toBeFocused();
  await page.keyboard.press("Escape");
});

/** Opens an existing sheet command from the current worksheet tab. @param page - Calc tab. @param title - Dialog name. @returns Sheet modal. */
async function sheetNameDialog(page: Page, title: string) {
  await page.goto("/calc");
  await page.getByRole("tab", { name: "Sheet1" }).click({ button: "right" });
  await page.getByRole("menuitem", { name: title + "…", exact: true }).click();
  return page.getByRole("dialog", { name: title });
}

test("Calc sheet name and position follow insertion shortcuts and count changes", /** Checks the native radio, spin and entry mnemonics and the resulting tab order. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await sheetNameDialog(page, "Insert Sheet");
  const name = dialog.getByRole("textbox", { name: "Name" });
  const count = dialog.getByRole("spinbutton");
  await expect(dialog.getByRole("radio", { name: "Before current sheet" })).toBeFocused();
  await page.keyboard.press("Alt+a");
  await expect(dialog.getByRole("radio", { name: "After current sheet" })).toBeChecked({
    timeout: 1500,
  });
  await page.keyboard.press("Control+ArrowRight");
  await expect(dialog.getByRole("radio", { name: "Before current sheet" })).toBeChecked();
  await expect(dialog.getByRole("radio", { name: "New sheet" })).toBeChecked();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("radio", { name: "After current sheet" })).toBeChecked();
  await page.keyboard.press("Alt+o");
  await expect(count).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(name).toBeDisabled();
  await page.keyboard.press("Alt+m");
  await expect(count).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(name).toHaveValue("Sheet2");
  await page.keyboard.press("Alt+f");
  await expect(dialog.getByRole("listbox")).toBeEnabled();
  await expect(count).toBeDisabled();
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  await expect(ok).toBeDisabled();
  await page.keyboard.down("Enter");
  await expect(ok).not.toHaveAttribute("data-held", "true");
  await page.keyboard.up("Enter");
  await expect(dialog.getByRole("radio", { name: "From file" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("listbox")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Browse…" })).toBeFocused();
  await page.keyboard.press("Alt+k");
  const link = dialog.getByRole("checkbox");
  await expect(link).toBeChecked();
  await link.press("Shift+Space");
  await expect(link).toBeChecked({ timeout: 1500 });
  await page.keyboard.down("Space");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Space");
  await expect(link).toBeFocused({ timeout: 1500 });
  await expect(link).toBeChecked();
  await page.keyboard.press("Alt+n");
  await page.keyboard.press("Alt+m");
  await expect(name).toBeFocused();
  await page.keyboard.type("Draft");
  await expect(name).toHaveValue("Draft", { timeout: 1500 });
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(name).toBeFocused();
  await page.keyboard.type("After");
  await expect(name).toHaveValue("After", { timeout: 1500 });
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tablist", { name: "Sheets" }).getByRole("tab")).toHaveText([
    "Sheet1",
    "After",
  ]);
  await expect(page.getByRole("grid")).toBeFocused();
});

for (const title of ["Insert Sheet", "Rename Sheet"]) {
  test(`Calc sheet name retry restores the draft in ${title}`, /** Checks that warning dismissal returns keyboard ownership to the draft. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    const dialog = await sheetNameDialog(page, title);
    const name = dialog.getByRole("textbox", { name: "Name" });
    await name.fill("bad/name");
    await name.press("Enter");
    const warning = page.getByRole("alertdialog", { name: "Invalid sheet name." });
    const ok = warning.getByRole("button", { name: "OK" });
    await expect(ok).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(name).toBeFocused({ timeout: 1500 });
    await expect(name).toHaveValue("bad/name");
    await page.keyboard.press("Enter");
    await expect(ok).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(ok).toBeFocused({ timeout: 1500 });
    await page.keyboard.press("Enter");
    await expect(name).toBeFocused();
    await page.keyboard.type("Recovered");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("tab", { name: "Recovered", exact: true })).toBeVisible();
    await expect(page.getByRole("grid")).toBeFocused();
  });
}

test("Calc sheet name controls stay usable in a compact insertion dialog", /** Verifies the editable name and file list fit at large font sizes. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await sheetNameDialog(page, "Insert Sheet");
  await page.addStyleTag({ content: "html {font-size:24px}" });
  await page.setViewportSize({ width: 320, height: 400 });
  await checkPanel(dialog);
  const name = dialog.getByRole("textbox", { name: "Name" });
  expect((await name.boundingBox())?.width).toBeGreaterThan(120);
  expect((await dialog.getByRole("listbox").boundingBox())?.width).toBeGreaterThan(120);
  await page.keyboard.press("Alt+m");
  await expect(name).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("grid")).toBeFocused();
});

/** Opens the existing Calc metric form through its format submenu. @param page - Calc tab. @param title - Native dimension title. @returns Active dimension dialog. */
async function openMetricDialog(page: Page, title: string) {
  await page.goto("/calc");
  for (const name of ["Format", title.includes("Column") ? "Columns" : "Rows", title + "…"])
    await page.getByRole("menuitem", { name, exact: true }).click();
  return page.getByRole("dialog", { name: title, exact: true });
}

for (const title of ["Column Width", "Row Height", "Optimal Column Width", "Optimal Row Height"]) {
  test(`Calc metric field follows native spin boundaries and keyboard travel for ${title}`, /** Verifies the four native size dialogs against SpinField and FormattedField. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    const dialog = await openMetricDialog(page, title);
    const input = dialog.getByRole("spinbutton");
    const reset = dialog.getByRole("checkbox", { name: "Default value" });
    await expect(input).toBeFocused();
    await input.fill("0.34");
    await page.keyboard.press("ArrowUp");
    await expect(input).toHaveAttribute("aria-valuenow", "0.4", { timeout: 1500 });
    await page.keyboard.press("Shift+ArrowDown");
    await expect(input).toHaveAttribute("aria-valuenow", "0.4");
    await page.keyboard.press("PageUp");
    await expect(input).toHaveAttribute(
      "aria-valuenow",
      String(await input.getAttribute("aria-valuemax")),
    );
    await expect(dialog.getByRole("button", { name: /^Increase /u })).toBeDisabled();
    await page.keyboard.press("PageDown");
    await expect(input).toHaveAttribute(
      "aria-valuenow",
      String(await input.getAttribute("aria-valuemin")),
    );
    await expect(dialog.getByRole("button", { name: /^Decrease /u })).toBeDisabled();
    await input.fill("0.34");
    await page.keyboard.press("Alt+d");
    await expect(reset).toBeFocused();
    await expect(reset).toBeChecked();
    await page.keyboard.down("Space");
    await page.keyboard.down("Space");
    await page.keyboard.press("Escape");
    await page.keyboard.up("Space");
    await expect(reset).toBeFocused({ timeout: 1500 });
    await expect(reset).toBeChecked();
    await page.keyboard.press("Space");
    await expect(input).toHaveAttribute("aria-valuenow", "0.34");
    await page.keyboard.press("Shift+Tab");
    await expect(input).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(input).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("grid")).toBeFocused();
  });
}

test("Calc metric arrows reclaim the entry and wheel steps only the focused value", /** Checks pointer focus, wheel increments and accepted geometry. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openMetricDialog(page, "Column Width");
  const input = dialog.getByRole("spinbutton");
  await input.fill("0.34");
  await page.keyboard.press("Tab");
  await input.hover();
  await page.mouse.wheel(0, -100);
  await dialog.getByRole("button", { name: "Increase width" }).click();
  await expect(input).toBeFocused({ timeout: 1500 });
  await expect(input).toHaveAttribute("aria-valuenow", "0.4");
  await input.hover();
  await page.mouse.wheel(0, 100);
  await expect(input).toHaveAttribute("aria-valuenow", "0.3");
  await input.fill("1in");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).first()).toHaveCSS(
    "width",
    "96px",
  );
  await expect(page.getByRole("grid")).toBeFocused();
});

test("Calc metric controls fit a compact panel with enlarged text", /** Checks the longest title, default control and actions together. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openMetricDialog(page, "Optimal Column Width");
  await page.addStyleTag({ content: "html {font-size:24px}" });
  await page.setViewportSize({ width: 320, height: 400 });
  await checkPanel(dialog.locator("form"));
  await expect(dialog.getByRole("spinbutton")).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("checkbox")).toBeInViewport({ ratio: 1, timeout: 1500 });
  await expect(dialog.getByRole("button", { name: "OK" })).toBeInViewport({ ratio: 1 });
});

test("Calc function wizard enlarged text keeps both argument and actions usable", /** Exercises a real SUM draft at compact sizes. @param fixtures - Browser context. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const { dialog, argument } = await openSumDraft(page);
  await argument.fill("23");
  await page.addStyleTag({ content: "html {font-size:22px!important}" });
  for (const [width, height] of [
    [320, 420],
    [640, 360],
    [390, 600],
  ] as const) {
    await page.setViewportSize({ width, height });
    await checkPanel(dialog);
    const body = dialog.locator(".office-dialog-content");
    expect((await body.boundingBox())?.height).toBeGreaterThan(60);
    expect(await body.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await argument.scrollIntoViewIfNeeded();
    await expect(argument).toBeInViewport({ ratio: 0.98, timeout: 1600 });
    expect((await argument.boundingBox())?.width).toBeGreaterThan(60);
    const formula = dialog.getByRole("textbox", { name: "Formula", exact: true });
    await formula.scrollIntoViewIfNeeded();
    await expect(formula).toBeInViewport({ ratio: 1, timeout: 1600 });
    await expect(dialog.getByRole("button", { name: "Cancel" })).toBeInViewport({
      ratio: 0.98,
      timeout: 1600,
    });
  }
  await expect(argument).toHaveValue("23");
  await argument.press("Alt+o");
  await expect(dialog).toBeHidden({ timeout: 1600 });
  await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toContainText("23", {
    timeout: 1800,
  });
});

test("Calc function wizard action mnemonics advance and cycle duplicate letters", /** Checks the original navigation keys from the catalog. @param fixtures - Browser context. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Function Wizard", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Function Wizard" });
  await dialog.getByRole("combobox", { name: "Category" }).selectOption("2");
  await dialog.getByRole("textbox", { name: "Search" }).fill("SUM");
  const list = dialog.getByRole("listbox", { name: "Function" });
  await list.selectOption("SUM");
  await list.press("Alt+s");
  await expect(dialog.getByRole("textbox", { name: "Search" })).toBeFocused();
  await page.keyboard.press("Alt+f");
  await expect(list).toBeFocused();
  await list.press("Alt+n");
  const argument = dialog.getByRole("textbox", { name: "Number 1", exact: true });
  await expect(argument).toBeVisible({ timeout: 1500 });
  await argument.fill("23");
  await argument.press("Alt+m");
  await expect(dialog.getByRole("textbox", { name: "Formula", exact: true })).toBeFocused();
  await page.keyboard.press("Alt+c");
  const cancel = dialog.getByRole("button", { name: "Cancel" });
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Alt+c");
  await expect(dialog.getByRole("combobox", { name: "Category" })).toBeFocused();
  await page.keyboard.press("Alt+c");
  await expect(cancel).toBeFocused();
  await expect(argument).toHaveValue("23");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden({ timeout: 1500 });
});

for (const control of ["OK", "Text", "Cancel"]) {
  test(`Calc delete contents held keys on ${control} wait for release`, /** Checks VCL pressed button cancellation and group travel. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
    await page.keyboard.type("Keep");
    await page.keyboard.press("Enter");
    const cell = grid.getByRole("gridcell", { name: "A1 Keep", exact: true });
    await cell.click();
    await page.keyboard.press("Backspace");
    const dialog = page.getByRole("dialog", { name: "Delete Contents" });
    const target = dialog.getByRole(control === "Text" ? "checkbox" : "button", {
      name: control,
      exact: true,
    });
    await target.focus();
    if (control === "Text") {
      await page.keyboard.press("Shift+ArrowDown");
      await expect(dialog.getByRole("checkbox", { name: "Numbers" })).toBeFocused({
        timeout: 1200,
      });
      await page.keyboard.press("Shift+ArrowUp");
      await expect(target).toBeFocused();
      await expect(target).toBeChecked();
      await target.press("Space");
      await expect(target).not.toBeChecked();
      await target.press("Space");
      await expect(target).toBeChecked();
    }
    await page.keyboard.down("Enter");
    await page.keyboard.down("Enter");
    await expect(dialog).toBeVisible({ timeout: 1200 });
    if (control !== "Cancel") {
      await page.keyboard.press("Escape");
      await page.keyboard.down("Enter");
      await page.keyboard.up("Enter");
      await expect(target).toBeFocused();
      await page.keyboard.down("Escape");
      await expect(dialog).toBeVisible();
      await page.keyboard.up("Escape");
    } else await page.keyboard.up("Enter");
    await expect(dialog).toBeHidden();
    await expect(grid).toBeFocused();
    await expect(cell).toBeVisible();
  });
}

test("Calc delete contents Space can be disarmed on a checkbox", /** Checks VCL checkbox cancellation, repeat and focus loss. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("grid").press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  const all = dialog.getByRole("checkbox", { name: "Delete all" });
  const text = dialog.getByRole("checkbox", { name: "Text", exact: true });
  await all.focus();
  await page.keyboard.down("Space");
  await page.keyboard.down("Space");
  await expect(all).not.toBeChecked();
  await page.keyboard.press("Escape");
  await page.keyboard.up("Space");
  await expect(all).toBeFocused({ timeout: 1500 });
  await expect(all).not.toBeChecked();
  await page.keyboard.down("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.up("Space");
  await expect(text).toBeFocused();
  await expect(text).toBeChecked();
  await expect(all).not.toBeChecked();
  await all.press("Space");
  await expect(text).toBeDisabled();
  await all.press("Space");
  await expect(text).toBeEnabled();
  await all.press("Escape");
  await expect(dialog).toBeHidden();
});

test("Calc delete contents Space with Shift leaves choices and buttons alone", /** Checks modified key presses. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("grid").press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  const all = dialog.getByRole("checkbox", { name: "Delete all" });
  await all.press("Shift+Space");
  await expect(all).not.toBeChecked({ timeout: 1500 });
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  await ok.press("Shift+Space");
  await expect(ok).toBeFocused({ timeout: 1500 });
  await ok.press("Shift+ArrowLeft");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused({ timeout: 1500 });
});

test("Calc sheet question modified group arrows move away from the destructive response", /** Confirms that Enter uses the focused answer and returns to the same worksheet. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, sheet, dialog, yes } = await populatedSheetQuestion(page);
  const no = dialog.getByRole("button", { name: "No", exact: true });
  await page.keyboard.press("Control+ArrowLeft");
  await expect(no).toBeFocused({ timeout: 1200 });
  await page.keyboard.press("Alt+ArrowDown");
  await expect(yes).toBeFocused({ timeout: 1200 });
  await page.keyboard.press("Control+Shift+ArrowUp");
  await expect(no).toBeFocused({ timeout: 1200 });
  await page.keyboard.press("Enter");
  await expect(grid).toBeFocused();
  await expect(sheet).toBeVisible();
  await expect(grid.getByRole("gridcell", { name: "A1 Keep", exact: true })).toBeVisible();
});

test("Calc delete contents modified group arrows reveal options without toggling them", /** Checks a scrolling panel, disabled items, mnemonics and the group boundary. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  await page.addStyleTag({ content: ":root{font-size:24px}" });
  await page.setViewportSize({ width: 320, height: 400 });
  await checkPanel(dialog);
  const labels = dialog.locator("fieldset label");
  await page.keyboard.press("Tab");
  for (let i = 1; i < 8; i++) {
    await page.keyboard.press(i % 2 ? "Control+ArrowDown" : "Alt+ArrowRight");
    await expect(labels.nth(i).locator("input")).toBeFocused({ timeout: 1200 });
    await expect(labels.nth(i)).toBeInViewport({ ratio: 1 });
  }
  await page.keyboard.press("Control+ArrowDown");
  await expect(dialog.getByRole("checkbox", { name: "Objects" })).toBeFocused();
  await expect(dialog.getByRole("checkbox", { checked: true })).toHaveCount(5);
  await page.keyboard.press("Alt+a");
  const all = dialog.getByRole("checkbox", { name: "Delete all" });
  await expect(all).toBeChecked();
  await page.keyboard.press("Control+ArrowDown");
  await expect(all).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Cancel", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
});

test("Calc radio travel wraps across the insertion choices and applies the selected column count", /** Checks modified arrows and keyboard acceptance through a reversible sheet edit. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1\b/ }).click();
  await page.keyboard.type("Keep");
  await page.keyboard.press("Enter");
  const first = grid.getByRole("gridcell", { name: "A1 Keep", exact: true });
  await first.click();
  await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
  await page.getByRole("menuitem", { name: /Insert Cells/u }).click();
  const dialog = page.getByRole("dialog", { name: "Insert Cells" });
  const down = dialog.getByRole("radio", { name: "Shift cells down" });
  const columns = dialog.getByRole("radio", { name: "Entire column" });
  await page.keyboard.press("Alt+d");
  await expect(down).toBeFocused();
  await page.keyboard.press("Control+ArrowUp");
  await expect(columns).toBeChecked({ timeout: 1200 });
  await expect(columns).toBeFocused();
  await page.keyboard.press("Alt+ArrowDown");
  await expect(down).toBeChecked({ timeout: 1200 });
  await page.keyboard.press("Control+Shift+ArrowLeft");
  await expect(columns).toBeChecked({ timeout: 1200 });
  await page.keyboard.press("Tab");
  const count = dialog.getByRole("spinbutton", { name: "Number of columns" });
  await expect(count).toBeFocused();
  await count.fill("2");
  await count.press("Enter");
  await expect(grid.getByRole("gridcell", { name: "C1 Keep", exact: true })).toBeVisible({
    timeout: 2000,
  });
  await expect(grid).toBeFocused();
  await page.keyboard.press("Control+z");
  await expect(first).toBeVisible();
});

test("Calc radio travel skips disabled directions during disjoint cell deletion", /** Checks wraparound between the remaining choices and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A2\b/ }).click();
  const other = grid.getByRole("gridcell", { name: /^A4\b/ });
  await other.click({ modifiers: ["ControlOrMeta"] });
  await other.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Delete…", exact: true }).click({ timeout: 2000 });
  const dialog = page.getByRole("dialog", { name: "Delete Cells" });
  const choices = dialog.getByRole("radio");
  await expect(choices.nth(0)).toBeDisabled({ timeout: 1400 });
  await expect(choices.nth(1)).toBeDisabled();
  await page.keyboard.press("Alt+c");
  await expect(choices.nth(3)).toBeFocused();
  await page.keyboard.press("Control+ArrowDown");
  await expect(choices.nth(2)).toBeChecked({ timeout: 1200 });
  await expect(choices.nth(2)).toBeFocused();
  await page.keyboard.press("Alt+ArrowUp");
  await expect(choices.nth(3)).toBeChecked({ timeout: 1200 });
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
});

test("Calc radio response waits for Enter release and Escape disarms the default", /** Confirms one reversible shift from the selected radio. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1\b/ }).click();
  await page.keyboard.type("Keep");
  await page.keyboard.press("Enter");
  const first = grid.getByRole("gridcell", { name: "A1 Keep", exact: true });
  await first.click();
  await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
  await page.getByRole("menuitem", { name: /Insert Cells/u }).click();
  const dialog = page.getByRole("dialog", { name: "Insert Cells" });
  await page.keyboard.press("Alt+r");
  const right = dialog.getByRole("radio", { name: "Shift cells right" });
  await expect(right).toBeFocused();
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  await page.keyboard.down("Enter");
  await expect(ok).toHaveAttribute("data-held", "true");
  await page.keyboard.press("Escape");
  await expect(ok).not.toHaveAttribute("data-held", "true");
  await page.keyboard.up("Enter");
  await expect(right).toBeFocused({ timeout: 1500 });
  await expect(first).toBeVisible();
  await page.keyboard.down("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.up("Enter");
  await expect(grid.getByRole("gridcell", { name: "B1 Keep", exact: true })).toBeVisible({
    timeout: 2000,
  });
  await expect(grid).toBeFocused();
  await page.keyboard.press("Control+z");
  await expect(first).toBeVisible();
});

test("Calc series keyboard skips disabled groups and retries a numeric warning", /** Fills a single column using the native series mnemonics. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("A1:A3");
  await name.press("Enter");
  for (const command of [/^Sheet$/, /^Fill Cells$/, /Fill Series/])
    await page.getByRole("menuitem", { name: command }).click({ timeout: 3000 });
  const dialog = page.getByRole("dialog", { name: "Fill Series" });
  await page.setViewportSize({ width: 320, height: 420 });
  await checkPanel(dialog);
  await expect(
    dialog.locator(".office-dialog-body").evaluate(
      /** Checks that the radio groups fit the narrow body. @param body - Scrollable fields. @returns Whether the fields fit. */
      (body) => body.scrollWidth <= body.clientWidth,
    ),
  ).resolves.toBe(true);
  const radio = /** Looks up one native choice. @param name - Label. @returns Radio input. */ (
    name: string,
  ) => dialog.getByRole("radio", { name, exact: true });
  await expect(radio("Down")).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Control+ArrowDown");
  await expect(radio("Up")).toBeChecked();
  await page.keyboard.press("Alt+d");
  await page.keyboard.press("Tab");
  await expect(radio("Linear")).toBeFocused();
  await page.keyboard.press("Alt+t");
  await page.keyboard.press("Alt+m");
  await expect(radio("Month")).toBeChecked();
  await page.keyboard.press("Alt+n");
  await expect(radio("Month")).toBeDisabled();
  await page.keyboard.press("Tab");
  const start = dialog.getByRole("textbox", { name: "Start value" });
  await expect(start).toBeFocused();
  await page.keyboard.type("3");
  await page.keyboard.press("Alt+c");
  const increment = dialog.getByRole("textbox", { name: "Increment" });
  await expect(increment).toBeFocused();
  await page.keyboard.type("bad");
  await page.keyboard.press("Enter");
  const ok = page.getByRole("alertdialog").getByRole("button", { name: "OK" });
  await expect(ok).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Alt+t");
  await expect(ok).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(increment).toBeFocused();
  await increment.fill("2");
  await page.keyboard.press("Alt+n");
  await page.keyboard.press("Enter");
  await expect(dialog).toHaveCount(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const name of ["A1 3", "A2 5", "A3 7"])
    await expect(page.getByRole("gridcell", { name, exact: true })).toBeVisible();
});

test("Calc zoom keyboard cycles factors and returns from custom to 100%", /** Verifies the spin field, focus cycle and default response. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const normal = page.getByRole("button", { name: "Zoom: 100%" });
  await normal.click();
  const dialog = page.getByRole("dialog", { name: "Zoom & View Layout" });
  await expect(dialog.getByRole("radio", { name: "100%" })).toBeFocused();
  await page.keyboard.press("Control+ArrowDown");
  const spin = dialog.getByRole("spinbutton");
  await expect(spin).toBeFocused({ timeout: 1500 });
  await spin.fill("135");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Zoom: 135%" }).click({ timeout: 2500 });
  await expect(spin).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("radio", { name: "Custom:" })).toBeFocused();
  await page.keyboard.press("Alt+ArrowUp");
  await expect(spin).toBeDisabled();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("radio", { name: "100%" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(normal).toBeVisible();
});

/** Copies a numeric cell inside the page and opens the native Calc dialog. @param page - Calc window. @param target - Optional initial destination value. @returns Paste Special modal. */
async function openCellPasteSpecial(page: Page, target?: string) {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  if (target) {
    await grid.getByRole("gridcell", { name: /^C1\b/ }).click();
    await page.keyboard.type(target);
    await page.keyboard.press("Enter");
  }
  await grid.getByRole("gridcell", { name: /^A1\b/ }).click();
  await page.keyboard.type("42");
  await page.keyboard.press("Enter");
  await grid.getByRole("gridcell", { name: "A1 42", exact: true }).click();
  await grid.evaluate(
    /** Uses a private clipboard for this page. @param element - Worksheet. @returns Nothing. */ (
      element,
    ) => {
      const clipboardData = new DataTransfer();
      element.dispatchEvent(
        new ClipboardEvent("copy", { clipboardData, bubbles: true, cancelable: true }),
      );
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          /** Preserves the private Calc type alongside the portable value. @returns Browser clipboard items. */
          read: () =>
            Promise.resolve([
              new ClipboardItem(
                Object.fromEntries(
                  clipboardData.types.map(
                    /** Wraps a custom clipboard flavor for Chrome. @param type - Native MIME type. @returns Browser format and payload. */
                    (type) => [
                      type === "text/plain" ? type : "web " + type,
                      new Blob([clipboardData.getData(type)], { type }),
                    ],
                  ),
                ),
              ),
            ]),
          /** Reads the copied value. @returns Portable text. */ readText: () =>
            Promise.resolve(clipboardData.getData("text/plain")),
        },
      });
    },
  );
  await grid.getByRole("gridcell", { name: /^C1\b/ }).click();
  await page.keyboard.press("Control+Shift+v");
  const dialog = page.getByRole("dialog", { name: "Paste Special", exact: true });
  await expect(dialog).toBeVisible({ timeout: 3000 });
  return dialog;
}

test("Calc Paste Special stages a preset and cycles enabled groups on a narrow screen", /** Checks deferred mode and paste undo. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openCellPasteSpecial(page, "8");
  const all = dialog.getByRole("checkbox", { name: "All", exact: true });
  await expect(all).toBeFocused({ timeout: 1500 });
  await page.setViewportSize({ width: 320, height: 420 });
  await checkPanel(dialog);
  const body = dialog.locator(".office-dialog-body");
  expect(
    await body.evaluate(
      /** Ensures preset labels and groups fit the scrolling panel. @param el - Dialog body. @returns Whether it fits horizontally. */
      (el) => el.scrollWidth <= el.clientWidth,
    ),
  ).toBe(true);
  await page.keyboard.press("Shift+Tab");
  const run = dialog.getByRole("checkbox", { name: "Run immediately" });
  await expect(run).toBeFocused();
  await page.keyboard.press("Space");
  await expect(run).not.toBeChecked();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Transpose All" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(all).toBeChecked();
  await expect(dialog.getByRole("checkbox", { name: "Numbers" })).toBeDisabled();
  await expect(dialog.getByRole("checkbox", { name: "Comments" })).toBeChecked();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(all).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("radio", { name: "Don't shift" })).toBeFocused();
  await page.keyboard.press("Control+ArrowUp");
  await expect(dialog.getByRole("radio", { name: "Right" })).toBeChecked();
  await page.keyboard.press("ArrowDown");
  for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
  await expect(dialog.getByRole("radio", { name: "None" })).toBeFocused();
  await page.keyboard.press("Control+ArrowDown");
  await expect(dialog.getByRole("radio", { name: "Add" })).toBeChecked();
  await page.keyboard.press("Enter");
  await expect(dialog).toHaveCount(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  const grid = page.getByRole("grid");
  await expect(grid).toBeFocused();
  const pasted = grid.getByRole("gridcell", { name: "C1 50", exact: true });
  await expect(pasted).toBeVisible();
  await page.keyboard.press("Control+z");
  await expect(grid.getByRole("gridcell", { name: "C1 8", exact: true })).toBeVisible();
});

test("Calc Paste Special wraps Tab to immediate presets and accepts Values Only", /** Checks immediate preset activation. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  const dialog = await openCellPasteSpecial(page);
  await dialog.getByRole("button", { name: "OK", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Values Only" })).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Control+ArrowRight");
  await expect(dialog.getByRole("button", { name: "Values & Formats" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Space");
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole("gridcell", { name: "C1 42", exact: true })).toBeVisible();
});

test("Calc clipboard format keeps native list travel and accepts the selected text", /** Checks modal wrap, held response, paste and undo. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await page.evaluate(
    /** Supplies a local plain text clipboard. @returns Nothing. */ () => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          /** Reads the test cell. @returns Clipboard text. */ readText: () =>
            Promise.resolve("Portable"),
        },
      });
    },
  );
  await page.keyboard.press("Control+Shift+v");
  const panel = page.getByRole("dialog", { name: "Paste Special", exact: true });
  const list = panel.getByRole("listbox", { name: "Selection" });
  await expect(list).toBeFocused();
  await page.keyboard.press("Alt+c");
  await expect(panel).toHaveCount(0);
  await expect(grid).toBeFocused();
  await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toBeVisible();
  await page.keyboard.press("Control+Shift+v");
  await expect(list).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(list.getByRole("option", { selected: true })).toHaveText("Use text import dialog");
  await page.keyboard.press("Shift+Tab");
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  await expect(ok).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Tab");
  await expect(list).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.down("Enter");
  await expect(ok).toHaveAttribute("data-held", "true");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(list).toBeFocused();
  await page.setViewportSize({ width: 320, height: 280 });
  await checkPanel(panel);
  await page.keyboard.press("Enter");
  await expect(panel).toHaveCount(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(grid).toBeFocused();
  await expect(grid.getByRole("gridcell", { name: "A1 Portable", exact: true })).toBeVisible();
  await page.keyboard.press("Control+z");
  await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toBeVisible();
});

test("Calc paste confirmation defaults to No for a larger copied range", /** Checks the size warning and keyboard rejection. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await page.keyboard.type("Source");
  await page.keyboard.press("Enter");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("A1:A3");
  await name.press("Enter");
  const transfer = await grid.evaluateHandle(
    /** Copies a local three-row range. @param el - Grid. @returns Copied data. */ (el) => {
      const clipboardData = new DataTransfer();
      el.dispatchEvent(
        new ClipboardEvent("copy", { clipboardData, bubbles: true, cancelable: true }),
      );
      return clipboardData;
    },
  );
  await name.fill("C1:C2");
  await name.press("Enter");
  await grid.evaluate(
    /** Pastes into two rows. @param el - Grid. @param clipboardData - Local payload. @returns Nothing. */ (
      el,
      clipboardData,
    ) => {
      el.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
      );
    },
    transfer,
  );
  await transfer.dispose();
  const panel = page.getByRole("alertdialog", { name: "Paste" });
  const no = panel.getByRole("button", { name: "No" });
  await expect(no).toBeFocused({ timeout: 2000 });
  await expect(no).toHaveClass(/office-dialog-primary/, { timeout: 1500 });
  await expect(panel.locator('img[alt=""]')).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.down("Alt");
  await expect(panel.locator(".office-dialog-actions u")).toHaveText(["N", "Y"], { timeout: 1500 });
  await page.keyboard.up("Alt");
  await expect(panel.locator(".office-dialog-actions u")).toHaveCount(0);
  await page.keyboard.press("ArrowRight");
  await expect(no).toHaveClass(/office-dialog-secondary/);
  await expect(panel.getByRole("button", { name: "Yes" })).toHaveClass(/office-dialog-primary/);
  await expect(panel.getByRole("button", { name: "Yes" })).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Tab");
  await expect(no).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(panel).toHaveCount(0);
  await expect(grid.getByRole("gridcell", { name: "C1", exact: true })).toBeVisible();
});

test("Calc text import preview assigns types to ranges and disjoint columns", /** Checks preview selection, type shortcuts and the resulting pasted cells. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await grid.evaluate(
    /** Supplies a page-local tabular clipboard. @param el - Grid. @returns Nothing. */ (el) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", "001\t002\t003\t004\n005\t006\t007\t008");
      el.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
      );
    },
  );
  const dialog = page.getByRole("dialog", { name: "Text Import" });
  const preview = dialog.getByRole("table", { name: "Import preview" });
  const type = dialog.getByRole("combobox", { name: "Column type" });
  const selected = preview.getByRole("button", { pressed: true });
  await expect(type).toBeDisabled({ timeout: 1500 });
  await page.keyboard.press("Alt+s");
  await expect(dialog.getByRole("radio", { name: "Separated by" })).toBeChecked();
  const other = dialog.getByRole("checkbox", { name: "Other", exact: true });
  const custom = dialog.getByRole("textbox", { name: "Other separators" });
  await custom.fill("|");
  await expect(other).toBeChecked();
  await custom.fill("");
  await expect(other).not.toBeChecked();
  await page.keyboard.press("Alt+r");
  await expect(custom).toBeFocused();
  await page.keyboard.press("Alt+r");
  const tab = dialog.getByRole("checkbox", { name: "Tab", exact: true });
  if (!(await tab.isChecked())) await page.keyboard.press("Alt+t");
  await preview.getByText("001", { exact: true }).click();
  await page.keyboard.press("Shift+ArrowRight");
  await expect(selected).toHaveCount(2);
  await page.keyboard.press("Control+2");
  await expect(type.locator("option:checked")).toHaveText("Text");
  await page.keyboard.press("Control+ArrowRight");
  await expect(selected).toHaveCount(2);
  await page.keyboard.press("Control+Space");
  await expect(selected).toHaveCount(3);
  await expect(type).toHaveValue("");
  await page.keyboard.press("Control+Space");
  await page.keyboard.press("End");
  await page.keyboard.press("Control+a");
  await expect(selected).toHaveCount(4);
  await page.keyboard.press("Control+1");
  await preview.getByText("005", { exact: true }).click();
  await preview.getByText("007", { exact: true }).click({ modifiers: ["ControlOrMeta"] });
  await expect(selected).toHaveCount(2);
  await page.keyboard.press("Alt+y");
  await expect(type).toBeFocused();
  await type.selectOption({ label: "Text" });
  await preview.getByText("002", { exact: true }).click();
  await page.keyboard.press("Control+7");
  await expect(preview.getByRole("button")).toHaveText(["Text", "Hide", "Text", "Standard"]);
  await expect(preview.getByRole("button", { name: "Column 2: Hide" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  for (const name of ["A1 001", "B1 003", "C1 4", "A2 005", "B2 007", "C2 8"])
    await expect(grid.getByRole("gridcell", { name, exact: true })).toBeVisible({ timeout: 2000 });
  await page.keyboard.press("Control+z");
  await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toBeVisible();
});

test("Calc fixed ruler keeps column formats and selection during split edits", /** Checks type inheritance, crossing, keyboard moves and the pasted data. @param fixtures - Browser fixtures. @param fixtures.page - Calc tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await grid.evaluate(
    /** Sends two local fixed-width records. @param el - Grid. @returns Nothing. */ (el) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", "120034\n560078");
      el.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
      );
    },
  );
  const dialog = page.getByRole("dialog", { name: "Text Import" });
  await dialog.getByRole("radio", { name: "Fixed width" }).click({ timeout: 3000 });
  const ruler = dialog.getByRole("button", { name: "Fixed width ruler" });
  const table = dialog.getByRole("table", { name: "Import preview" });
  const headers = table.getByRole("button");
  await ruler.press("Insert");
  await headers.nth(1).click();
  await page.keyboard.press("Control+2");
  await ruler.press("Control+Shift+ArrowRight");
  await expect(headers).toHaveText(["Standard", "Text"], { timeout: 1500 });
  await expect(headers.nth(1)).toHaveAttribute("aria-pressed", "true");
  await ruler.press("ArrowRight");
  await ruler.press("Insert");
  await expect(headers).toHaveText(["Standard", "Text", "Text"]);
  await ruler.press("Control+Home");
  await expect(ruler).toHaveAttribute("aria-description", "Column 2");
  await ruler.press("Control+Shift+ArrowRight");
  await expect(ruler).toHaveAttribute("aria-description", "Column 4");
  await expect(headers).toHaveText(["Standard", "Text", "Text"]);
  await ruler.press("Shift+Delete");
  await expect(headers).toHaveText(["Standard"]);
  await ruler.press("Home");
  await ruler.press("Insert");
  await expect(headers).toHaveText(["Standard", "Standard"]);
  await headers.nth(1).click();
  await page.keyboard.press("Control+2");
  await ruler.scrollIntoViewIfNeeded();
  const box = await ruler.boundingBox();
  if (!box) throw new Error("Fixed ruler is not visible");
  await page.mouse.move(box.x + box.width / 6, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 3, box.y + box.height / 2);
  await page.mouse.up();
  await expect(ruler).toHaveAttribute("aria-description", "Column 2");
  await expect(headers).toHaveText(["Standard", "Text"]);
  await expect(headers.nth(1)).toHaveAttribute("aria-pressed", "true");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  for (const name of ["A1 12", "B1 0034", "A2 56", "B2 0078"])
    await expect(grid.getByRole("gridcell", { name, exact: true })).toBeVisible({ timeout: 2000 });
  await page.keyboard.press("Control+z");
  await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toBeVisible();
});

test("Calc text import modal cycles past the grid once and leaves local keys intact", /** Verifies modal focus, separator navigation, cursor ownership and Enter. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await grid.evaluate(
    /** Creates a private multiline paste. @param element - Worksheet. @returns Nothing. */ (
      element,
    ) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", "12\t34\t56\n78\t90\t21");
      element.dispatchEvent(
        new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
      );
    },
  );
  const panel = page.getByRole("dialog", { name: "Text Import" });
  const ok = panel.getByRole("button", { name: "OK", exact: true });
  const cancel = panel.getByRole("button", { name: "Cancel" });
  const headers = panel.getByRole("table").getByRole("button");
  const locale = panel.getByRole("combobox", { name: "Locale", exact: true });
  await ok.focus();
  await page.keyboard.press("Tab");
  await expect(locale).toBeFocused({ timeout: 1500 });
  await page.keyboard.press("Shift+Tab");
  await expect(ok).toBeFocused();
  await page.keyboard.press("Alt+f");
  await page.keyboard.press("Control+ArrowRight");
  await expect(panel.getByRole("radio", { name: "Separated by" })).toBeChecked();
  await page.keyboard.press("Tab");
  const tab = panel.getByRole("checkbox", { name: "Tab", exact: true });
  await expect(tab).toBeFocused();
  await page.keyboard.down("Space");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Space");
  await expect(tab).toBeChecked();
  await page.keyboard.press("ArrowRight");
  await expect(panel.getByRole("checkbox", { name: "Comma", exact: true })).toBeFocused();
  await page.keyboard.press("Alt+f");
  await cancel.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(headers.first()).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  const ruler = panel.getByRole("button", { name: "Fixed width ruler" });
  await expect(ruler).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Space");
  await expect(headers).toHaveCount(2);
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await expect(headers.nth(1)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Alt+s");
  await page.keyboard.press("Alt+ArrowDown");
  await expect(panel.getByRole("radio", { name: /Detected/ })).toBeChecked();
  await cancel.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(headers.first()).toBeFocused();
  await page.keyboard.press("Control+ArrowRight");
  await expect(headers.nth(1)).toBeFocused();
  await page.keyboard.press("Space");
  await expect(headers.nth(1)).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Tab");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(headers.nth(1)).toBeFocused();
  await page.keyboard.down("Enter");
  await expect(ok).toHaveAttribute("data-held", "true");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(headers.nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(grid.getByRole("gridcell", { name: "C2 21", exact: true })).toBeVisible({
    timeout: 2000,
  });
  await expect(grid).toBeFocused();
});

test("Calc compact deletion keeps checkbox focus and actions visible with large text", /** Exercises a short window with large browser text. @param fixtures - Playwright fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.press("Backspace");
  const dialog = page.getByRole("dialog", { name: "Delete Contents" });
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
  await page.addStyleTag({ content: ":root{font-size:24px}" });
  await page.setViewportSize({ width: 320, height: 260 });
  for (const name of [
    "Delete all",
    "Text",
    "Numbers",
    "Date & time",
    "Formulas",
    "Comments",
    "Formats",
    "Objects",
  ]) {
    await page.keyboard.press("Tab");
    const field = dialog.getByRole("checkbox", { name, exact: true });
    await expect(field).toBeFocused();
    await expect(field.locator("..")).toBeInViewport({ ratio: 1, timeout: 1200 });
  }
  await expect(dialog.getByRole("button", { name: "OK" })).toBeInViewport({
    ratio: 1,
    timeout: 1200,
  });
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
});

test("Calc compact deletion question exposes the full warning with large text", /** Checks the confirmation before accepting any destructive action. @param fixtures - Playwright fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const { dialog, grid, sheet, yes } = await populatedSheetQuestion(page);
  await page.addStyleTag({ content: ":root{font-size:24px}" });
  await page.setViewportSize({ width: 320, height: 260 });
  const message = dialog.locator("p");
  await expect(yes).toBeInViewport({ ratio: 1, timeout: 1200 });
  expect(
    await message.evaluate(
      /** Measures any hidden warning text. @param node - Message. @returns Clipped vertical extent. */
      (node) => node.scrollHeight - node.clientHeight,
    ),
  ).toBeLessThanOrEqual(1);
  await expect(dialog).toHaveAccessibleDescription(
    "Are you sure you want to delete the selected sheet?",
    { timeout: 1200 },
  );
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
  await expect(sheet).toBeVisible();
});

for (const labels of [false, true]) {
  test(
    "Calc long " +
      (labels ? "label" : "database") +
      " range deletion keeps the full entry in a modal question",
    /** Exercises both STR_QUERY_DELENTRY paths. @param fixtures - Browser fixtures. @param fixtures.page - Calc worksheet. @returns Completion. */ async ({
      page,
    }) => {
      const identifier = "SalesForecast_Consolidated_NorthRegion_FinancialYear2026_Final";
      await page.goto("/calc");
      if (labels) {
        await page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
        await page.keyboard.press("F2");
        await page.keyboard.insertText(identifier);
        await page.keyboard.press("Enter");
        await expect(page.getByRole("gridcell", { name: /^A1\s/ })).toHaveText(identifier, {
          timeout: 1800,
        });
        await page.getByRole("menuitem", { name: "Sheet", exact: true }).click();
        await page.getByRole("menuitem", { name: "Named Ranges and Expressions" }).click();
        await page.getByRole("menuitem", { name: "Define Labels…", exact: true }).click();
      } else {
        await page.getByRole("menuitem", { name: "Data", exact: true }).click();
        await page.getByRole("menuitem", { name: "Define Range…", exact: true }).click();
      }
      const panel = page.getByRole("dialog", {
        name: labels ? "Define Label Range" : "Define Database Range",
      });
      const name = panel.getByRole("combobox", { name: "Name", exact: true });
      const list = panel.getByRole("listbox", { name: "Label ranges" });
      if (labels) await panel.getByRole("textbox", { name: "Range", exact: true }).fill("A1:C1");
      else await name.fill(identifier);
      await panel.getByRole("button", { name: "Add", exact: true }).click();
      if (labels) await list.selectOption("0");
      else await name.fill(identifier);
      const remove = panel.getByRole("button", { name: "Delete", exact: true });
      const entry = labels ? await list.locator("option:checked").innerText() : identifier;
      expect(entry).toContain(identifier);
      await remove.click();
      const question = page.getByRole("alertdialog", {
        name: labels ? "Delete label range" : "Delete Database Range",
      });
      await expect(question).toHaveAttribute("aria-modal", "true", { timeout: 1800 });
      await expect(panel).toHaveJSProperty("inert", true);
      await expect(question).toHaveAccessibleDescription(
        `Do you really want to delete the entry ${entry}?`,
        { timeout: 1800 },
      );
      await expect(question.getByRole("button", { name: "Yes" })).toBeFocused();
      await page.setViewportSize({ width: 320, height: 480 });
      await checkPanel(question);
      const message = question.locator("p");
      expect(
        await message.evaluate(
          /** Measures hidden inline content. @param field - Confirmation message. @returns Overflow. */
          (field) => field.scrollWidth - field.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
      await page.keyboard.press("Escape");
      await expect(remove).toBeFocused({ timeout: 1800 });
      if (labels) await expect(list).toHaveValue("0");
      else await expect(name).toHaveValue(identifier);
      await remove.click();
      await page.keyboard.press("Enter");
      await expect(labels ? list : name).toBeFocused({ timeout: 1800 });
      if (labels)
        await expect(list.getByRole("option", { name: new RegExp(identifier) })).toHaveCount(0);
      else await expect(name).toHaveValue("");
      await panel.getByRole("button", { name: "Cancel", exact: true }).click();
    },
  );
}

test("Calc invalid database definitions return to the selected input after the modal warning", /** Exercises both native error paths. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: "Define Range…", exact: true }).click();
  const editor = page.getByRole("dialog", { name: "Define Database Range" });
  const name = editor.getByRole("combobox", { name: "Name", exact: true });
  const range = editor.getByRole("textbox", { name: "Range", exact: true });
  await name.fill("C3");
  for (const [field, text, message, key] of [
    [name, "C3", "Invalid name.", "Escape"],
    [range, "???", "Invalid range", "Enter"],
  ] as const) {
    await field.fill(text);
    await editor.getByRole("button", { name: "OK", exact: true }).click();
    const warning = page.getByRole("alertdialog", { name: "Define Database Range" });
    await expect(warning).toHaveAccessibleDescription(message, { timeout: 1800 });
    await expect(editor).toHaveJSProperty("inert", true);
    await page.setViewportSize({ width: 320, height: 360 });
    await checkPanel(warning);
    await expect(warning.getByRole("button", { name: "OK" })).toBeFocused();
    await page.keyboard.press(key);
    await expect(field).toBeFocused({ timeout: 1800 });
    await expect(field).toHaveValue(text);
    await expect(field).toHaveJSProperty("selectionStart", 0);
    await expect(field).toHaveJSProperty("selectionEnd", text.length);
    await page.keyboard.insertText(field === name ? "Inventory" : "A1:B3");
  }
  await expect(name).toHaveValue("Inventory");
  await expect(range).toHaveValue("A1:B3");
  await editor.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(editor).toBeHidden();
});

for (const goal of [true, false]) {
  test(
    "Calc what-if warning keeps " +
      (goal ? "Goal Seek" : "Multiple operations") +
      " corrections visible and waits for key release",
    /** Checks real error navigation with clipped fields. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
      page,
    }) => {
      const title = goal ? "Goal Seek" : "Multiple operations";
      if (goal) await openGoalSeek(page);
      else {
        await page.goto("/calc");
        const grid = page.getByRole("grid");
        await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
        await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/u }).click({ modifiers: ["Shift"] });
        await page.getByRole("menuitem", { name: "Data", exact: true }).click();
        await page.getByRole("menuitem", { name: /^Multiple Operations/u }).click();
      }
      const panel = page.getByRole("dialog", { name: title });
      const formula = panel.getByRole("textbox", { name: /^Formula/ });
      const correction = goal ? panel.getByRole("textbox", { name: /^Target value/ }) : formula;
      if (goal) await correction.fill("bad");
      else {
        await formula.fill("bad!");
        await panel.getByRole("textbox", { name: /^Row input/ }).fill("B2");
      }
      const draft = await formula.inputValue();
      await page.setViewportSize({ width: 320, height: 280 });
      const body = panel.locator(".office-dialog-body");
      await body.evaluate(
        /** Moves to the last edit before submission. @param node - Dialog scroll port. @returns Nothing. */
        (node) => {
          node.scrollTop = node.scrollHeight;
        },
      );
      await panel.getByRole("button", { name: "OK", exact: true }).click();
      const warning = page.getByRole("alertdialog", { name: title });
      const ok = warning.getByRole("button", { name: "OK", exact: true });
      await expect(ok).toBeFocused();
      await checkPanel(warning);
      await page.keyboard.down("Enter");
      await page.keyboard.down("Enter");
      await expect(ok).toBeFocused({ timeout: 1000 });
      await page.keyboard.press("Escape");
      await page.keyboard.up("Enter");
      await expect(ok).toBeFocused({ timeout: 1000 });
      await expect(warning).toHaveAccessibleDescription(
        goal ? "Undefined name for variable cell." : "Undefined name or range.",
        { timeout: 1000 },
      );
      if (!goal) {
        await page.keyboard.press("ArrowRight");
        await expect(warning.getByRole("button", { name: "Cancel" })).toBeFocused({
          timeout: 1000,
        });
      }
      await page.keyboard.press(goal ? "Enter" : "Space");
      await expect(correction).toBeFocused({ timeout: 1500 });
      await expect(correction).toBeInViewport({ ratio: 1, timeout: 1500 });
      await expect(correction).toHaveJSProperty("selectionStart", 0);
      await expect(correction).toHaveJSProperty("selectionEnd", goal ? 3 : 4);
      await expect(formula).toHaveValue(draft);
      await page.keyboard.insertText(goal ? "100" : "C2");
      await expect(correction).toHaveValue(goal ? "100" : "C2");
      await page.keyboard.press("Escape");
      await expect(panel).toBeHidden();
    },
  );
}

test("Calc sort range warning isolates selection choices and cancels a held sort", /** Checks a partial column sort against adjacent data. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  for (const [name, value] of [
    ["A1", "3"],
    ["A2", "1"],
    ["A3", "2"],
    ["B1", "31"],
    ["B2", "11"],
    ["B3", "21"],
  ] as const) {
    await grid.getByRole("gridcell", { name, exact: true }).click();
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  const panel = page.getByRole("alertdialog", { name: "Sort Range" });
  const extend = panel.getByRole("button", { name: "Extend selection" });
  const current = panel.getByRole("button", { name: "Current selection" });
  const box = page.getByRole("textbox", { name: "Name Box", exact: true });
  /** Requests sorting only the first column. @returns Warning display. */
  async function requestSort() {
    await box.fill("A1:A3");
    await box.press("Enter");
    await page.getByRole("menubar").getByRole("menuitem", { name: "Data", exact: true }).click();
    await page.getByRole("menuitem", { name: "Sort Ascending", exact: true }).click();
    await expect(extend).toBeFocused({ timeout: 2000 });
  }
  await requestSort();
  await expect(panel).toContainText(/A1:B3.*A1:A3/u);
  await page.setViewportSize({ width: 320, height: 260 });
  await checkPanel(panel);
  for (const button of [extend, current, panel.getByRole("button", { name: "Cancel" })])
    await expect(button).toBeInViewport({ ratio: 1, timeout: 1500 });
  await page.keyboard.down("Alt");
  await expect(panel.locator(".office-dialog-actions u")).toHaveText(["E", "C"], { timeout: 1500 });
  await page.keyboard.up("Alt");
  await page.keyboard.press("ArrowRight");
  await expect(current).toBeFocused({ timeout: 1500 });
  await expect(current).toHaveClass(/office-dialog-primary/);
  await page.keyboard.down("Enter");
  await expect(current).toHaveAttribute("data-held", "true");
  await expect(extend).toHaveAttribute("data-held", "false");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(current).toBeFocused();
  await page.keyboard.press("Alt+c");
  await expect(panel).toBeHidden({ timeout: 2000 });
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(grid.getByRole("gridcell", { name: "A1 3", exact: true })).toBeVisible();
  await requestSort();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(panel).toBeHidden();
  await expect(grid.getByRole("gridcell", { name: "A1 1", exact: true })).toBeVisible();
  await expect(grid.getByRole("gridcell", { name: "B1 31", exact: true })).toBeVisible();
});

test("Calc Hyperlink keeps the query preference visible after cancellation", /** Checks the module preference against actual URL changes and committed text. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const dialog = page.getByRole("dialog", { name: "Hyperlink" });
  const remove = dialog.getByRole("checkbox", { name: "Remove query string" });
  const link = dialog.getByRole("textbox", { name: "Link", exact: true });
  await grid.press("Control+k");
  await remove.check();
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await grid.press("Control+k");
  await expect(remove).toBeChecked({ timeout: 1500 });
  await link.fill("https://example.test/path?x#mark");
  await expect(link).toHaveValue("https://example.test/path#mark");
  await page.keyboard.press("Alt+q");
  await expect(remove).not.toBeChecked();
  await page.keyboard.press("Alt+x");
  const text = dialog.getByRole("textbox", { name: "Text", exact: true });
  await expect(text).toBeFocused();
  await text.fill("Example");
  await page.keyboard.down("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Alt+o");
  await expect(dialog).toBeHidden();
  const editor = page.getByRole("textbox", { name: "Edit cell A1" });
  await expect(editor).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(grid.getByRole("gridcell", { name: "A1 Example", exact: true })).toHaveText(
    "Example",
  );
});

test("Calc Hyperlink keeps page drafts and controls accessible on short screens", /** Exercises the real page rail, response keys and scrollable settings. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 390 });
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Hyperlink" });
  const link = dialog.getByRole("textbox", { name: "Link", exact: true });
  await expect(link).toBeFocused();
  await link.fill("https://example.test/");
  const frame = dialog.getByLabel("Frame", { exact: true });
  await frame.focus();
  await expect(frame).toBeInViewport({ timeout: 1500 });
  await page.keyboard.press("Control+PageDown");
  const mail = dialog.getByRole("tab", { name: "Mail" });
  await expect(mail).toBeFocused();
  await page.keyboard.press("Alt+c");
  const recipient = dialog.getByLabel("Recipient");
  await expect(recipient).toBeFocused();
  await recipient.fill("calc@example.test");
  await page.keyboard.press("Alt+s");
  await expect(dialog.getByLabel("Subject")).toBeFocused();
  await page.keyboard.press("Control+Tab");
  const doc = dialog.getByRole("tab", { name: "Document" });
  await expect(doc).toBeFocused();
  await page.keyboard.press("Alt+e");
  await expect(dialog.getByLabel("Target", { exact: true })).toBeFocused();
  await page.keyboard.press("Control+Shift+Tab");
  await expect(recipient).toHaveValue("calc@example.test");
  await page.keyboard.press("ArrowLeft");
  const internet = dialog.getByRole("tab", { name: "Internet" });
  await expect(internet).toBeFocused();
  await expect(link).toHaveValue("https://example.test/");
  await page.keyboard.press("Shift+Tab");
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  await expect(ok).toBeFocused();
  await expect(ok).toBeInViewport();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("button", { name: "Cancel", exact: true })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Tab");
  await expect(internet).toBeFocused();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(dialog.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
  await page.keyboard.press("ArrowDown");
  await expect(mail).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(internet).toBeFocused();
  await page.keyboard.down("Escape");
  await expect(dialog).toBeVisible();
  await page.keyboard.up("Escape");
  await expect(dialog).toBeHidden();
  await expect(grid).toBeFocused();
});
