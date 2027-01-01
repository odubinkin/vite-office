/** @fileoverview Checks modeless Writer panels over the live document at compact sizes. */
import { expectCommandImages } from "./shared/command-images";
import { expect, test, type Page } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

/** Opens an existing modeless Writer child through its own command. @param page - Writer window. @param title - Panel name. @returns Open panel. */
async function openPanel(page: Page, title: string) {
  await page.goto("/writer");
  if (title === "Fields") await page.keyboard.press("Control+F2");
  else if (title === "Word Count") {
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
  return page.getByRole("dialog", { name: title, exact: true });
}

for (const title of ["Word Count", "Manage Changes", "Fields"]) {
  test(`Writer keeps toolbar choices above the open ${title} panel`, /** Checks the palette in the header and the line spacing popup mounted outside the toolbar. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const panel = await openPanel(page, title);
    await expect(panel).toBeVisible();
    const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
    await toolbar.getByLabel("Font Color palette", { exact: true }).click({ timeout: 3000 });
    const red = toolbar.getByRole("button", { name: "Font Color #ff0000", exact: true });
    await red.click({ timeout: 2500 });
    await expect(red).toBeHidden();
    await expect(panel).toBeVisible();
    await toolbar
      .getByRole("button", { name: "Line Spacing", exact: true })
      .click({ timeout: 3000 });
    const spacing = page.getByRole("dialog", { name: "Line Spacing", exact: true });
    await spacing
      .getByRole("button", { name: "Spacing: 1.5", exact: true })
      .click({ timeout: 2500 });
    await expect(spacing).toBeHidden();
    await panel.getByRole("button", { name: "Close", exact: true }).last().click({ timeout: 3000 });
    await expect(panel).toBeHidden();
  });
}

for (const title of ["Word Count", "Manage Changes"]) {
  test(`Writer keeps ${title} reachable on compact screens`, /** Resizes an open panel and checks the controls at both ends. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const panel = await openPanel(page, title);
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
        const clocks = panel.getByRole("button", {
          name: /^Set current (start|end) date and time$/,
        });
        await expect(clocks).toHaveCount(2);
        await expectCommandImages(clocks);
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
    const strip = format.getByRole("tablist", { name: "Search", exact: true });
    const font = strip.getByRole("tab", { name: "Font", exact: true });
    const nested = format.getByRole("tablist", { name: "Asian and Complex" });
    await nested.getByRole("tab", { name: "Asian", exact: true }).click();
    await page.keyboard.press("ArrowRight");
    await expect(nested.getByRole("tab", { name: "Complex", exact: true })).toBeFocused();
    await expect(font).toHaveAttribute("aria-selected", "true");
    const body = format.locator(".office-dialog-body");
    const offset = await body.evaluate(
      /** Retains a known offset on short displays. @param el - Search panel. @returns Actual offset. */ (
        el,
      ) => {
        el.scrollTop = 64;
        return el.scrollTop;
      },
    );
    if (width === 640) expect(offset).toBe(64);
    await expect(font).toBeInViewport({ ratio: 1, timeout: 1000 });
    await page.keyboard.press("Control+PageDown");
    await expect(strip.getByRole("tab", { name: "Font Effects" })).toBeFocused();
    await expect(body).toHaveJSProperty("scrollTop", 0);
    await page.keyboard.press("Home");
    await expect(font).toBeFocused({ timeout: 1500 });
    await expect(body).toHaveJSProperty("scrollTop", offset);
    await expect(nested.getByRole("tab", { name: "Complex", exact: true })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    for (const tab of await strip.getByRole("tab").all()) {
      await tab.click();
      expect
        .soft(
          await body.evaluate(
            /** Reads clipped page width. @param el - Settings. @returns Overflow. */ (el) =>
              el.scrollWidth - el.clientWidth,
          ),
          await tab.innerText(),
        )
        .toBe(0);
      await expect(format.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
        ratio: 1,
      });
    }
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

test("Writer section notebook retains name and indentation at compact sizes", /** Checks the section dialog in the live editor. @param fixtures - Browser page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await openBrowserMenu(page, "Insert");
  await page.getByRole("menuitem", { name: /^Section(?:…|\.\.\.)?$/u }).click();
  const dialog = page.getByRole("dialog", { name: "Insert Section", exact: true });
  const name = dialog.getByRole("combobox", { name: "Section name" });
  /** Verifies that the active section controls fit their scroll area. @returns Completion. */
  async function checkSectionPage() {
    const current = dialog.getByRole("tabpanel");
    await expect(current).toBeInViewport({ ratio: 1 });
    expect
      .soft(
        await current.evaluate(
          /** Checks for horizontal clipping. @param element - Active page. @returns Excess width. */ (
            element,
          ) => element.scrollWidth - element.clientWidth,
        ),
        (await current.getAttribute("id")) ?? "section page",
      )
      .toBe(0);
  }
  await name.fill("MySection");
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await expect(dialog.getByRole("tablist")).toHaveAttribute(
      "aria-orientation",
      width >= 640 ? "vertical" : "horizontal",
    );
    const insert = dialog.getByRole("button", { name: "Insert", exact: true });
    await expect(insert).toBeInViewport({ ratio: 1 });
    await checkSectionPage();
    await name.press("Control+PageDown");
    await expect(dialog.getByRole("tab", { name: "Indents" })).toBeFocused({ timeout: 1500 });
    const before = dialog.getByRole("spinbutton", { name: "Before section" });
    await checkSectionPage();
    await before.press("ArrowUp");
    const amount = await before.getAttribute("aria-valuenow");
    await before.press("Control+PageDown");
    await expect(dialog.getByRole("tab", { name: "Background" })).toBeFocused();
    await checkSectionPage();
    await page.keyboard.press("ArrowUp");
    await expect(before).toHaveAttribute("aria-valuenow", amount ?? "");
    await page.keyboard.press("Home");
    await expect(name).toHaveValue("MySection");
    await expect(insert).toBeInViewport({ ratio: 1 });
  }
  await dialog.getByRole("button", { name: "Insert", exact: true }).click();
  await expect(dialog).toBeHidden();
});

test("Writer keeps the active page visible when resizing Fields and Paragraph", /** Checks both tab strip directions without moving the document or focus. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text", exact: true });
  await editor.fill("Draft");
  await page.keyboard.press("Control+F2");
  const fields = page.getByRole("dialog", { name: "Fields", exact: true });
  const info = fields.getByRole("tab", { name: "DocInformation" });
  await info.click();
  const type = fields.getByRole("listbox", { name: "Type", exact: true });
  await type.focus();
  await page.setViewportSize({ width: 320, height: 600 });
  await expect.soft(info).toBeInViewport({ ratio: 1, timeout: 1800 });
  await expect(type).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(fields).toBeHidden();
  await page.setViewportSize({ width: 1280, height: 800 });
  await openBrowserMenu(page, "Format");
  await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
  const paragraph = page.getByRole("dialog", { name: "Paragraph", exact: true });
  const tabs = paragraph.getByRole("tablist", { name: "Paragraph settings" });
  const last = tabs.getByRole("tab").last();
  await last.click();
  const cancel = paragraph.getByRole("button", { name: "Cancel", exact: true });
  await cancel.focus();
  await page.setViewportSize({ width: 900, height: 330 });
  await expect(last).toBeInViewport({ ratio: 1, timeout: 1800 });
  await expect(cancel).toBeFocused();
  await expect(tabs).toHaveAttribute("aria-orientation", "vertical");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const position = await canvas.evaluate(
    /** Reads the document offset. @param element - Canvas. @returns Scroll position. */ (
      element,
    ) => element.scrollTop,
  );
  await last.press("ArrowDown");
  await expect(tabs.getByRole("tab").first()).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(last).toBeFocused();
  await expect(last).toBeInViewport({ ratio: 1 });
  await expect(canvas).toHaveJSProperty("scrollTop", position);
  await page.setViewportSize({ width: 320, height: 600 });
  await expect(last).toBeInViewport({ ratio: 1 });
  await expect(tabs).toHaveAttribute("aria-orientation", "horizontal");
  await cancel.click();
  await expect(editor).toHaveText("Draft");
});
