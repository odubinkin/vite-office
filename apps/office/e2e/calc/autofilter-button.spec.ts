/** @fileoverview Verifies the live AutoFilter grid button against ScDPFieldButton geometry and query state. */
import { expect, test } from "@playwright/test";
import { expectCommandImages } from "../shared/command-images";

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
  const show = popup.getByRole("button", { name: "Show only the current item" });
  const hide = popup.getByRole("button", { name: "Hide only the current item" });
  await expect(show.or(hide).locator("svg image")).toHaveCount(2, { timeout: 2000 });
  await expectCommandImages(show.or(hide));
  expect(await show.locator("image").getAttribute("href")).not.toEqual(
    await hide.locator("image").getAttribute("href"),
  );
  for (const action of [show, hide]) {
    await action.hover();
    await expect(page.getByRole("tooltip")).toHaveText(
      (await action.getAttribute("aria-label")) + ".",
      { timeout: 2500 },
    );
  }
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
  const toggle = popup.getByRole("button", { name: /^Collapse 2024$/ });
  const image = toggle.locator("img");
  await expect(image).toBeVisible({ timeout: 2000 });
  await expect(image).toHaveCSS("width", "11px");
  await image.evaluate(
    /** Checks the loaded tree symbol. @param img - Expander image. @returns Decoding completion. */ (
      img: HTMLImageElement,
    ) => img.decode(),
  );
  const minus = await image.getAttribute("src");
  await toggle.click();
  await expect(month).toBeHidden();
  const expand = popup.getByRole("button", { name: "Expand 2024" });
  await expect(expand.locator("img")).not.toHaveAttribute("src", minus ?? "");
  await expand.click();
  await expect(year).toBeChecked();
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

test("AutoFilter keeps expanded conditions and actions reachable in short windows", /** Checks a growing filter at the viewport edges. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const header = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await header.click();
  for (const value of ["Quantity", "2", "5"]) {
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  await header.click();
  await page.getByRole("button", { name: "AutoFilter", exact: true }).click();
  const trigger = grid.getByRole("button", { name: "AutoFilter A1" });
  await page.setViewportSize({ width: 640, height: 360 });
  await trigger.click();
  const popup = page.getByRole("dialog", { name: "AutoFilter A1" });
  await expect(popup).toBeInViewport({ ratio: 1, timeout: 2000 });
  await expect(popup).toHaveCSS("background-color", "rgb(255, 255, 255)");
  const search = popup.getByRole("searchbox");
  await expect(search).toBeFocused();
  await expect(search).toBeInViewport({ ratio: 1, timeout: 1800 });
  const conditions = popup.getByRole("button", { name: "Filter by Condition" });
  await conditions.click();
  const ok = popup.getByRole("button", { name: "OK", exact: true });
  for (const [width, height] of [
    [320, 600],
    [1280, 800],
    [480, 320],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(popup).toBeInViewport({ ratio: 1, timeout: 1800 });
    await expect(ok).toBeInViewport({ ratio: 1, timeout: 1800 });
    expect(await popup.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  }
  await search.focus();
  await page.keyboard.press("Tab");
  const all = popup.getByRole("checkbox", { name: "All", exact: true });
  await expect(all).toBeFocused();
  await expect(all).toBeInViewport({ ratio: 1, timeout: 1800 });
  await page.keyboard.press("Escape");
  await expect(popup).toBeHidden();
});

test("Calc toolbar checks follow the visible rows of an AutoFilter selection", /** Formats the two visible ends of a filtered range and checks history. @param fixtures - Browser fixtures. @param fixtures.page - Calc workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  /** Resolves one cell by address. @param row - One-based row. @returns Column A cell. */
  const cell = (row: number) =>
    grid.getByRole("gridcell", { name: new RegExp("^A" + row + "(?:\\s|$)") });
  for (const [row, value] of ["Quantity", "2", "5", "3"].entries()) {
    await cell(row + 1).click();
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  await cell(1).click();
  await page.getByRole("button", { name: "AutoFilter", exact: true }).click();
  await grid.getByRole("button", { name: "AutoFilter A1" }).click();
  const popup = page.getByRole("dialog", { name: "AutoFilter A1" });
  await popup.getByRole("checkbox", { name: "5", exact: true }).click();
  await popup.getByRole("button", { name: "OK", exact: true }).click();
  await expect(cell(3)).not.toBeVisible();
  await cell(2).click();
  await cell(4).click({ modifiers: ["Shift"] });
  const bold = page.getByRole("button", { name: "Bold", exact: true });
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "true", { timeout: 2000 });
  for (const row of [2, 4])
    await expect(cell(row)).toHaveCSS("font-weight", "700", { timeout: 2000 });
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(bold).toHaveAttribute("aria-pressed", "false", { timeout: 2000 });
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(bold).toHaveAttribute("aria-pressed", "true", { timeout: 2000 });
});

test("AutoFilter arrows traverse condition and color actions and return to the grid", /** Checks nested focus, keyboard acceptance and filtered range travel. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const header = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await header.click();
  for (const value of ["Quantity", "2", "5", "3"]) {
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  await header.click();
  await page.getByRole("button", { name: "AutoFilter", exact: true }).click();
  await header.click();
  await page.keyboard.press("Alt+ArrowDown");
  const popup = page.getByRole("dialog", { name: "AutoFilter A1" });
  const conditions = popup.getByRole("button", { name: "Filter by Condition" });
  const colors = popup.getByRole("button", { name: "Filter by Color" });
  await expect(popup.getByRole("searchbox")).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("Shift+Tab");
  await expect(conditions).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("ArrowRight");
  await expect(popup.getByRole("button", { name: "Empty", exact: true })).toBeFocused({
    timeout: 1800,
  });
  await page.keyboard.press("ArrowDown");
  await expect(popup.getByRole("button", { name: "Not Empty", exact: true })).toBeFocused({
    timeout: 1800,
  });
  await page.keyboard.press("Escape");
  await expect(conditions).toBeFocused();
  await expect(conditions).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("ArrowUp");
  await expect(colors).toBeFocused({ timeout: 1800 });
  await page.keyboard.press("ArrowRight");
  const fill = popup.getByRole("group", { name: "Background color" }).getByRole("button").first();
  const font = popup.getByRole("group", { name: "Font color" }).getByRole("button").first();
  await expect(fill).toBeFocused({ timeout: 1800 });
  await page.keyboard.press("ArrowDown");
  await expect(font).toBeFocused({ timeout: 1800 });
  await page.keyboard.press("ArrowUp");
  await expect(fill).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(colors).toBeFocused();
  await expect(colors).toHaveAttribute("aria-expanded", "false");
  await popup.getByRole("checkbox", { name: "5", exact: true }).click();
  await popup.getByRole("button", { name: "OK", exact: true }).click();
  await expect(grid).toBeFocused();
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await grid.getByRole("gridcell", { name: /^A2(?:\s|$)/ }).click();
  for (const [key, expected] of [
    ["ArrowDown", "A4"],
    ["ArrowUp", "A2"],
    ["Shift+ArrowDown", "A2:A4"],
    ["Shift+ArrowUp", "A2"],
    ["Control+ArrowDown", "A4"],
    ["Control+Shift+ArrowUp", "A1:A4"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(name, key).toHaveValue(expected, { timeout: 1800 });
  }
  await header.click();
  await page.keyboard.press("Alt+ArrowDown");
  await expect(popup.getByRole("searchbox")).toBeFocused({ timeout: 2000 });
  await conditions.press("ArrowRight");
  await page.keyboard.press("End");
  await expect(popup.getByRole("button", { name: /Standard Filter/ })).toBeFocused({
    timeout: 1800,
  });
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(popup).toBeHidden({ timeout: 2000 });
  await expect(grid).toBeFocused();
  await expect(grid.getByRole("gridcell", { name: /^A3(?:\s|$)/ })).toBeVisible({ timeout: 1800 });
});

test("AutoFilter starts on a whole year and toggles partially selected months", /** Checks current-item actions and date ancestors. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const header = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await header.click();
  for (const value of ["Date", "2024-01-10", "2024-01-20", "2024-02-10", "2025-01-01"]) {
    await page.keyboard.type(value);
    await page.keyboard.press("Enter");
  }
  await header.click();
  await page.getByRole("button", { name: "AutoFilter", exact: true }).click();
  await grid.getByRole("button", { name: "AutoFilter A1" }).click();
  const popup = page.getByRole("dialog", { name: "AutoFilter A1" });
  const year = popup.getByRole("checkbox", { name: "2024", exact: true });
  const next = popup.getByRole("checkbox", { name: "2025", exact: true });
  await popup.getByRole("button", { name: "Hide only the current item" }).click();
  await expect(year).not.toBeChecked();
  await expect(next).toBeChecked();
  await popup.getByRole("button", { name: "Show only the current item" }).click();
  await expect(year).toBeChecked();
  await expect(next).not.toBeChecked();
  const search = popup.getByRole("searchbox");
  await search.fill("2024-01");
  await expect(next).toBeHidden();
  const month = popup
    .getByRole("group", { name: "2024", exact: true })
    .getByRole("group")
    .first()
    .getByRole("checkbox")
    .first();
  const day = popup.getByRole("checkbox", { name: "10", exact: true });
  await expect(day).toBeHidden({ timeout: 2000 });
  await month.press("ArrowRight");
  await popup.getByRole("checkbox", { name: "20", exact: true }).click();
  await expect(day).toBeChecked();
  await expect(month).toBeChecked();
  await expect(year).toBeChecked();
  await expect(popup.getByRole("checkbox", { name: "All", exact: true })).toHaveJSProperty(
    "indeterminate",
    true,
  );
  await month.press("Space");
  await expect(day).not.toBeChecked();
  await expect(year).not.toBeChecked();
  await expect(popup.getByRole("button", { name: "OK", exact: true })).toBeDisabled();
  await search.clear();
  await expect(next).toBeChecked();
  await expect(popup.getByRole("button", { name: "Expand 2025" })).toBeVisible();
  await expect(day).toBeVisible();
  await expect(day).toBeChecked();
  await year.press("ArrowLeft");
  await search.fill("2024-01");
  await expect(next).toBeHidden();
  await expect(month).toBeHidden();
  await year.press("ArrowRight");
  await expect(day).toBeVisible();
});
