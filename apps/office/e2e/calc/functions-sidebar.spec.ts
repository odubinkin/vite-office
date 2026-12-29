/** @fileoverview Verifies the Calc Functions deck's native command image and control order. */
import { expect, test } from "@playwright/test";

test("Calc Functions places the fx action before Category and restores the last used list", /** Checks the real Colibre image, device geometry, tooltip and insertion. @param fixtures - Browser fixture. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Functions", exact: true }).click();
  const panel = page.getByRole("complementary", { name: "Calc Functions sidebar" });
  const insert = panel.getByRole("button", { name: "Insert Function into calculation sheet" });
  const fx = insert.locator("svg image");
  const wizard = page
    .getByRole("button", { name: "Function Wizard", exact: true })
    .locator("svg image");
  await expect(fx).toHaveCount(1, { timeout: 2000 });
  const href = await wizard.getAttribute("href");
  expect(href).toBeTruthy();
  expect(await fx.getAttribute("href")).toBe(href);
  await expect(insert.locator("svg")).toHaveCSS("width", "16px");
  const search = panel.getByRole("textbox", { name: "Search all functions" });
  const similar = panel.getByRole("checkbox", { name: "Similar" });
  const category = panel.getByRole("combobox", { name: "Category" });
  await expect(search).toHaveAttribute("placeholder", "Search all functions");
  const a = await search.boundingBox(),
    b = await similar.boundingBox(),
    c = await insert.boundingBox(),
    d = await category.boundingBox();
  if (!a || !b || !c || !d) throw Error("Missing function controls");
  expect(a.x + a.width).toBeLessThanOrEqual(b.x);
  expect(a.y + a.height).toBeLessThanOrEqual(c.y);
  expect(c.x + c.width).toBeLessThanOrEqual(d.x);
  expect(Math.abs(c.y + c.height / 2 - d.y - d.height / 2)).toBeLessThan(2);
  await insert.hover();
  await expect(page.getByRole("tooltip")).toHaveText("Insert Function into calculation sheet", {
    timeout: 1000,
  });
  await search.fill("SQRT");
  await expect(category).toHaveValue("2");
  await category.selectOption("0");
  await expect(search).toHaveValue("");
  await insert.click();
  await expect(page.getByRole("textbox", { name: "Edit cell A1" })).toHaveValue("=SUM(Number)");
});

test("Calc Functions tree pages by visible rows and inserts the keyboard selection", /** Drives VCL tree navigation and verifies the worksheet draft. @param fixtures - Browser fixture. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Functions", exact: true }).click();
  const panel = page.getByRole("complementary", { name: "Calc Functions sidebar" });
  const category = panel.getByRole("combobox", { name: "Category" });
  await category.selectOption({ label: "All" });
  const tree = panel.getByRole("tree", { name: "Function list" });
  const rows = tree.getByRole("treeitem");
  for (const group of await tree.locator(":scope > li").all()) {
    await group.getByRole("button").click();
  }
  await tree.focus();
  await page.keyboard.press("Home");
  const step = await tree.evaluate(
    /** Reads the count of complete lines minus the VCL scrollbar overlap. @param list - List viewport. @returns Page increment. */ (
      list,
    ) => Math.floor(list.clientHeight / (list.querySelector("li > div")?.clientHeight || 1)) - 2,
  );
  expect(step).toBeGreaterThan(1);
  await tree.focus();
  await page.keyboard.press("PageDown");
  await expect(rows.nth(step)).toHaveAttribute("aria-selected", "true", { timeout: 1500 });
  await page.keyboard.press("PageDown");
  await expect(rows.nth(step * 2)).toHaveAttribute("aria-selected", "true");
  await expect(rows.nth(step * 2).locator(":scope > div")).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("PageUp");
  await expect(rows.nth(step)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(rows.last()).toHaveAttribute("aria-selected", "true");
  await expect(rows.last()).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("Home");
  await expect(rows.first()).toHaveAttribute("aria-selected", "true");
  await expect(rows.first().locator(":scope > div")).toBeInViewport({ ratio: 1 });
  await category.selectOption({ label: "Mathematical" });
  await category.selectOption({ label: "All" });
  await tree.focus();
  await page.keyboard.press("End");
  await expect(rows.last()).toHaveAttribute("aria-selected", "true");
  await expect(rows.last()).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("ArrowLeft");
  const lastGroup = tree.locator(":scope > li").last();
  await expect(lastGroup).toHaveAttribute("aria-selected", "true");
  await expect(lastGroup.locator(":scope > div")).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("-");
  await expect(lastGroup).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("+");
  await expect(lastGroup).toHaveAttribute("aria-expanded", "true");
  const search = panel.getByRole("textbox", { name: "Search all functions" });
  await search.fill("SQRT");
  await search.press("Enter");
  await expect(search).toBeFocused();
  await expect(rows.first()).toHaveAttribute("aria-expanded", "false");
  await tree.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await expect(tree.getByRole("treeitem", { name: "SQRT", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.keyboard.press("Enter");
  await expect(page.getByRole("textbox", { name: "Edit cell A1" })).toHaveValue(/^=SQRT\(/);
});

test("Calc Functions search retains text navigation and inserts a flat result with Enter", /** Uses the focused search entry through template insertion. @param fixtures - Browser fixture. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Functions", exact: true }).click();
  const panel = page.getByRole("complementary", { name: "Calc Functions sidebar" });
  await panel.getByRole("combobox", { name: "Category" }).selectOption({ label: "Mathematical" });
  const search = panel.getByRole("textbox", { name: "Search all functions" });
  await search.fill("SUM");
  await search.press("ArrowDown");
  const selected = panel.getByRole("treeitem", { selected: true });
  await expect(selected).toHaveAccessibleName("SUMSQ", { timeout: 2000 });
  await search.press("Home");
  await expect(search).toBeFocused();
  await expect(selected).toHaveAccessibleName("SUMSQ");
  await search.press("ArrowUp");
  await expect(selected).toHaveAccessibleName("SUM");
  await search.press("Enter");
  const draft = page.getByRole("textbox", { name: "Edit cell A1" });
  await expect(draft).toHaveValue("=SUM(Number)");
  await expect(draft).toBeFocused();
});

test("Calc keeps the first row clickable beside the sidebar on short screens", /** Checks the dock with its rail and an expanded deck. @param fixtures - Playwright fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 360 });
  await page.goto("/calc");
  const first = page.getByRole("gridcell", { name: "A1", exact: true });
  const functions = page.getByRole("button", { name: "Functions", exact: true });
  await first.click();
  await functions.click();
  const panel = page.getByRole("complementary", { name: "Calc Functions sidebar" });
  await expect(panel.getByRole("textbox", { name: "Search all functions" })).toBeInViewport();
  await first.click();
  await expect(page.getByRole("grid")).toBeFocused();
  await functions.click();
  await expect(first).toBeInViewport();
});
