/** @fileoverview Checks modeless Writer panels over the live document at compact sizes. */
import { expect, test } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

for (const title of ["Word Count", "Manage Changes"]) {
  test(`Writer keeps ${title} reachable on compact screens`, /** Resizes an open panel and checks the controls at both ends. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    if (title === "Word Count") {
      await page
        .getByRole("status", { name: "Writer status bar" })
        .getByRole("button", { name: /characters/ })
        .click();
    } else {
      await openBrowserMenu(page, "Edit");
      await hoverBrowserMenuItem(
        page,
        page
          .getByRole("menu", { name: "Edit menu" })
          .getByRole("menuitem", { name: "Track Changes", exact: true }),
      );
      await page.getByRole("menuitemcheckbox", { name: /^Manage/ }).click({ timeout: 3000 });
    }
    const panel = page.getByRole("dialog", { name: title });
    await expect(panel).toHaveCSS("background-color", "rgb(255, 255, 255)");
    const close = panel.getByRole("button", { name: "Close", exact: true }).last();
    const content = panel.locator(".writer-dialog-content");
    let filterOffset = 0;
    for (const [width, height] of [
      [640, 360],
      [320, 600],
    ] as const) {
      await page.setViewportSize({ width, height });
      await expect(close).toBeInViewport({ ratio: 1, timeout: 1500 });
      await expect(panel).toBeInViewport({ ratio: 1 });
      expect(await content.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      const end =
        title === "Word Count"
          ? content.locator("tfoot td").last()
          : content.getByRole("button").last();
      await end.scrollIntoViewIfNeeded();
      await expect(end).toBeInViewport({ ratio: 1, timeout: 1500 });
      await expect(close).toBeInViewport({ ratio: 1 });
      if (title === "Manage Changes") {
        const listTab = panel.getByRole("tab", { name: "List" });
        const filterTab = panel.getByRole("tab", { name: "Filter" });
        await expect(listTab).toBeInViewport({ ratio: 1, timeout: 1000 });
        await listTab.press("Control+PageDown");
        await expect(filterTab).toBeFocused({ timeout: 1500 });
        await expect(content).toHaveJSProperty("scrollTop", filterOffset);
        await panel.getByRole("checkbox", { name: "Date", exact: true }).check();
        await panel.getByRole("combobox", { name: "Date Condition" }).selectOption("between");
        for (const field of ["Start Date", "Start Time", "End Date", "End Time", "Action type"]) {
          const control = panel.getByLabel(field, { exact: true });
          await control.scrollIntoViewIfNeeded();
          await expect(control).toBeInViewport({ ratio: 1, timeout: 1500 });
        }
        expect(await content.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
        await expect(close).toBeInViewport({ ratio: 1 });
        const condition = panel.getByRole("combobox", { name: "Date Condition" });
        await condition.focus();
        await content.evaluate(
          /** Moves into the filter panel. @param el - Scroll region. @returns Scroll offset. */ (
            el,
          ) => (el.scrollTop = 50),
        );
        filterOffset = 50;
        await expect(content).toHaveJSProperty("scrollTop", filterOffset);
        await page.keyboard.press("Control+PageUp");
        await expect(listTab).toBeFocused();
        await listTab.press("End");
        await expect(filterTab).toBeFocused();
        await expect(content).toHaveJSProperty("scrollTop", filterOffset);
        await expect(condition).toHaveValue("between");
        await filterTab.press("Home");
        await expect(listTab).toBeFocused();
      }
    }
    await close.click();
    await expect(panel).toBeHidden();
    if (title === "Manage Changes")
      await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused();
  });
}

const sizes = [
  [640, 360],
  [320, 600],
  [1280, 800],
] as const;

test("Writer compact search keeps the query and actions reachable", /** Checks search controls over the toolbar and a replacement in the document. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text", exact: true });
  await editor.fill("cat scatter cat");
  await page.keyboard.press("Control+h");
  const dialog = page.getByRole("dialog", { name: "Find and Replace", exact: true });
  const close = dialog.getByRole("button", { name: "Close", exact: true });
  await dialog.getByText("Other options", { exact: true }).click();
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await expect(close).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect(dialog).toHaveCSS("background-color", "rgb(255, 255, 255)");
    const query = dialog.getByLabel("Find", { exact: true });
    await query.click({ timeout: 2500 });
    await query.fill("cat");
    await dialog.getByLabel("Replace with", { exact: true }).fill("dog");
    await dialog.getByRole("checkbox", { name: "Whole words only" }).check();
    await query.focus();
    await dialog.getByRole("button", { name: "Attributes…" }).click();
    const attributes = page.getByRole("dialog", { name: "Attributes", exact: true });
    await expect(attributes.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
      ratio: 1,
      timeout: 1500,
    });
    await attributes.getByRole("button", { name: "Cancel" }).click();
    await expect(query).toBeFocused();
    await dialog.getByRole("button", { name: "Format…", exact: true }).click();
    const format = page.getByRole("dialog", { name: "Search", exact: true });
    await expect(format.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
      ratio: 1,
      timeout: 1500,
    });
    await format.getByRole("button", { name: "Cancel" }).click();
    await expect(query).toBeFocused();
    expect(
      await dialog.locator(".office-dialog-body").evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBe(0);
    await expect(close).toBeInViewport({ ratio: 1 });
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  }
  await dialog.getByRole("button", { name: "Replace All", exact: true }).click();
  await expect(editor).toHaveText("dog scatter dog");
  await close.click();
  await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused();
});

test("Writer compact field pages keep the current actions visible", /** Checks each field page, insertion and focus on return. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text", exact: true });
  await editor.fill("Today ");
  await page.keyboard.press("End");
  await page.keyboard.press("Control+F2");
  const dialog = page.getByRole("dialog", { name: "Fields", exact: true });
  await expect(dialog).toBeVisible({ timeout: 3000 });
  const insert = dialog.getByRole("button", { name: "Insert", exact: true });
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await expect(dialog).toHaveCSS("background-color", "rgb(255, 255, 255)");
    for (const name of ["Functions", "Cross-references", "DocInformation", "Document"]) {
      await dialog.getByRole("tab", { name, exact: true }).click({ timeout: 2500 });
      await expect(insert).toBeInViewport({ ratio: 1, timeout: 1500 });
      const type = dialog.getByRole("listbox", { name: "Type", exact: true });
      expect((await type.boundingBox())?.width).toBeGreaterThan(110);
      if (name === "Functions") {
        if (width === 640) {
          await type.selectOption({ label: "Input list" });
          await dialog.getByRole("textbox", { name: "Item", exact: true }).fill("First");
          await dialog.getByRole("button", { name: "Add", exact: true }).click();
        }
        const item = dialog.getByRole("textbox", { name: "Item", exact: true });
        await item.press("Control+PageDown");
        await expect(dialog.getByRole("tab", { name: "DocInformation" })).toBeFocused({
          timeout: 1500,
        });
        await page.keyboard.press("Control+PageUp");
        await expect(dialog.getByRole("tab", { name: "Functions" })).toBeFocused();
        await expect(dialog.getByRole("listbox", { name: "Items on list" })).toHaveText("First");
      }
      const body = dialog
        .getByRole("tabpanel", { name, exact: true })
        .locator(".writer-dialog-content");
      expect(await body.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      await expect(insert).toBeInViewport({ ratio: 1 });
      expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    }
  }
  await insert.click();
  await dialog.getByRole("button", { name: "Close", exact: true }).last().click();
  await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused();
  await expect(editor).toContainText(/Today\s+\S/);
});
