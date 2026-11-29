/** @fileoverview Verifies selected text frame Properties and native appearance across dialog tabs. */
import { fileURLToPath } from "node:url";
import { expect, test, type Page } from "@playwright/test";
import { SwDoc } from "../src/sw/source/core/doc/doc";
import { writeOdtDocument } from "../src/sw/source/filter/xml/wrtxml";
import { openBrowserMenu } from "../test-support/menu-pointer-e2e";

test("Writer edits a selected frame's native size, borders and area with one Undo", /** Uses the native context command and a pinned ODT text frame. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf76022_textboxWrap.odt",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const frame = page.locator("[data-writer-fly-frame]").first();
  await expect(frame).toBeVisible({ timeout: 20000 });
  const name = await frame.getAttribute("data-writer-fly-frame");
  const before = await frame.evaluate(
    /** Reads the original laid-out width. @param value - Native fly presentation. @returns CSS width. */
    (value) => getComputedStyle(value).width,
  );
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  await page.keyboard.press("Shift+F10");
  await page
    .getByRole("menu", { name: "Writer context menu" })
    .getByRole("menuitem", { name: /^Properties/ })
    .click();
  const dialog = page.getByRole("dialog", { name: "Frame", exact: true });
  await expect(dialog.getByRole("tab", { name: "Position and Size" })).toBeFocused();
  await dialog.getByRole("spinbutton", { name: "Width", exact: true }).press("ArrowUp");
  await dialog.getByRole("tab", { name: "Wrap", exact: true }).click();
  await expect(dialog.getByRole("radio", { name: "Wrap Off", exact: true })).toBeVisible();

  await dialog.getByRole("tab", { name: "Borders", exact: true }).click();
  await dialog.getByRole("button", { name: "All Four Borders", exact: true }).click();
  await dialog.getByRole("tab", { name: "Area", exact: true }).click();
  await dialog.getByRole("button", { name: "Color", exact: true }).click();
  await dialog
    .getByRole("group", { name: "Palette colors" })
    .getByRole("button", { name: "Red", exact: true })
    .click();
  await dialog.getByRole("tab", { name: "Transparency", exact: true }).click();
  await dialog.getByRole("radio", { name: "Transparency", exact: true }).check();
  await dialog.getByRole("spinbutton", { name: "Transparency", exact: true }).press("ArrowUp");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();

  const fill = frame.locator("[data-writer-fly-background]");
  const border = frame.locator(":scope > [data-writer-fly-decoration]");
  await expect(frame).not.toHaveCSS("width", before);
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");
  await expect(fill).toHaveCSS("opacity", "0.49");
  await expect(border).not.toHaveCSS("border-top-style", "none");
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(frame).toHaveCSS("width", before);
  await expect(fill).not.toHaveCSS("background-color", "rgb(255, 0, 0)");
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");

  await openBrowserMenu(page, "Format");
  const frameMenu = page.getByRole("menuitem", { name: "Frame and Object", exact: true });
  await frameMenu.focus();
  await frameMenu.press("ArrowRight");
  await page.getByRole("menuitem", { name: /^Frame or Object Properties/ }).click();
  await expect(dialog.getByRole("spinbutton", { name: "Width", exact: true })).toBeVisible();
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");

  await page.keyboard.press("Shift+F10");
  const context = page.getByRole("menu", { name: "Writer context menu" });
  const anchor = context.getByRole("menuitem", { name: "Anchor", exact: true });
  await anchor.focus();
  await anchor.press("ArrowRight");
  await page.getByRole("menuitemradio", { name: "As Character", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-inline-text-frame", "");
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");
  await expect(border).not.toHaveCSS("border-top-style", "none");
});

test("Writer inserts and selects a frame from Insert > Frame", /** Exercises the native menu, dialog cancellation, defaults, and layout history. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const dialog = page.getByRole("dialog", { name: "Frame", exact: true });
  const frame = page.locator("[data-writer-fly-frame]");

  await openInsertFrame(page);
  await expect(dialog.getByRole("tab", { name: "Position and Size" })).toBeFocused();
  await expect(dialog.getByRole("radio", { name: "To character", exact: true })).toBeChecked();
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(frame).toHaveCount(0);

  await openInsertFrame(page);
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(frame).toBeVisible();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(frame).toHaveCount(0);
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
});

/** Opens the original Frame submenu and its dialog command. @param page - Actual Writer browser. @returns Completion. */
async function openInsertFrame(page: Page): Promise<void> {
  await openBrowserMenu(page, "Insert");
  const submenu = page.getByRole("menuitem", { name: "Frame", exact: true });
  await submenu.focus();
  await submenu.press("ArrowRight");
  await page.getByRole("menuitem", { name: /^Frame…$/ }).click();
}

test("Writer converts a whole selected table to a native floating frame", /** Exercises selection, native Frame dialog constraints, and one Undo/Redo. @param fixtures - Browser fixtures. @param fixtures.page - Actual Chromium page. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.GetNodes().MakeTableNode("Floating source", { width: 3600, align: "left" });
  table.AddColumnWidth(3600);
  const cell = doc.GetNodes().AppendTableRow(table, 1, {}).GetTabBoxes()[0]?.GetParagraphs()[0];
  if (!cell) throw new Error("Missing original cell.");
  cell.SetText("Original table content");
  const bytes = await writeOdtDocument(doc, { title: "Floating source" });
  doc.Dispose();

  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    buffer: Buffer.from(bytes),
    mimeType: "application/vnd.oasis.opendocument.text",
    name: "floating-source.odt",
  });
  const original = page.getByRole("table", { name: "Floating source" });
  await original.getByText("Original table content", { exact: true }).click();
  await openBrowserMenu(page, "Table");
  const select = page.getByRole("menuitem", { name: "Select", exact: true });
  await select.focus();
  await select.press("ArrowRight");
  await page.getByRole("menuitem", { name: "Select Table", exact: true }).click();
  await expect(original.locator('[data-writer-editor-selected="true"]')).toHaveCount(1);
  await openInsertFrame(page);
  const dialog = page.getByRole("dialog", { name: "Frame", exact: true });
  const split = dialog.getByRole("checkbox", { name: "Allow frame to split across pages" });
  await expect(dialog.getByRole("radio", { name: "To paragraph", exact: true })).toBeChecked();
  await expect(split).toBeEnabled();
  await expect(split).not.toBeChecked();
  await dialog.getByRole("radio", { name: "To character", exact: true }).check();
  await expect(split).toBeDisabled();
  await dialog.getByRole("radio", { name: "To paragraph", exact: true }).check();
  await split.check();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  const frame = page.locator("[data-writer-fly-frame]");
  await expect(frame.getByRole("table", { name: "Floating source" })).toContainText(
    "Original table content",
  );
  await expect(frame.locator(":scope > [data-writer-fly-decoration]")).toHaveCSS(
    "border-left-style",
    "none",
  );
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(frame).toHaveCount(0);
  await expect(original).toContainText("Original table content");
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(frame.getByRole("table", { name: "Floating source" })).toContainText(
    "Original table content",
  );
});

test("Writer draws a text frame by dragging in the original interactive Insert menu mode", /** Exercises native preview, cancellation, reverse drag and history from Chromium. @param fixtures - Browser fixtures. @param fixtures.page - Actual Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const host = page.locator("[data-writer-editing-host]");
  const firstParagraph = page.locator("[data-writer-page='1'] [data-writer-paragraph-id]").first();
  await expect(firstParagraph).toBeVisible();
  const anchorId = await firstParagraph.getAttribute("data-writer-paragraph-id");
  if (!anchorId) throw Error("Missing original anchor identity.");
  const anchor = page.locator('[data-writer-paragraph-id="' + anchorId + '"]');
  const bounds = await anchor.boundingBox();
  if (!bounds) throw Error("Missing original anchor bounds.");
  const frame = host.locator("[data-writer-fly-frame]");
  const preview = page.locator("[data-writer-frame-preview]");

  /** Opens the generated native Insert Frame submenu. @param modifier - Optional primary activation modifier. @returns Completion. */
  async function activate(modifier?: "Meta"): Promise<void> {
    await openBrowserMenu(page, "Insert");
    const submenu = page.getByRole("menuitem", { name: "Frame", exact: true });
    await submenu.focus();
    await submenu.press("ArrowRight");
    await page
      .getByRole("menuitem", { name: /^(Insert )?Frame Interactively$/ })
      .click(modifier ? { modifiers: [modifier] } : {});
    if (!modifier) await expect(host).toHaveAttribute("data-writer-insert-frame", "");
  }

  const x = bounds.x + 32;
  const y = bounds.y + 22;
  await activate();
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 80, y + 60, { steps: 4 });
  await expect(preview).toHaveCSS("width", "80px");
  await expect(frame).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(preview).toHaveCount(0);
  await page.mouse.up();
  await expect(host).not.toHaveAttribute("data-writer-insert-frame", "");
  await expect(frame).toHaveCount(0);

  await anchor.click();
  await page.keyboard.insertText("before framed after");
  await page.keyboard.press("Home");
  for (let count = 0; count < 7; count++) await page.keyboard.press("ArrowRight");
  for (let count = 0; count < 6; count++) await page.keyboard.press("Shift+ArrowRight");
  await expect
    .poll(
      /** Reads the live browser selection before opening the menu. @returns Selected text. */ () =>
        page.evaluate(
          /** Reads the native selection in Chromium. @returns Selected text. */ () =>
            getSelection()?.toString(),
        ),
    )
    .toBe("framed");

  await activate();
  await page.mouse.move(x + 80, y + 60);
  await page.mouse.down();
  await page.mouse.move(x, y, { steps: 4 });
  await expect(preview).toHaveCSS("height", "60px");
  await page.mouse.up();
  await expect(preview).toHaveCount(0);
  await expect(host).not.toHaveAttribute("data-writer-insert-frame", "");
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  await expect(frame).toHaveCSS("width", "80px");
  await expect(frame).toHaveCSS("min-height", "60px");
  await expect(frame).toHaveText("framed");
  await expect(anchor).toHaveText("before  after");
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(frame).toHaveCount(0);
  await expect(anchor).toHaveText("before framed after");
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  await expect(frame).toHaveText("framed");

  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await anchor.click();
  await activate();
  await page.keyboard.down("Alt");
  await page.mouse.move(x + 80, y + 80);
  await page.mouse.down();
  await page.keyboard.up("Alt");
  await page.keyboard.down("Shift");
  await page.mouse.move(x + 120, y + 100, { steps: 4 });
  await expect(preview).toHaveCSS("width", "80px");
  await expect(preview).toHaveCSS("height", "80px");
  expect((await preview.boundingBox())?.x).toBeCloseTo(x + 40, 0);
  expect((await preview.boundingBox())?.y).toBeCloseTo(y + 40, 0);
  await page.keyboard.up("Shift");
  await page.mouse.up();
  await expect(frame).toHaveCSS("width", "80px");
  await expect(frame).toHaveCSS("min-height", "80px");
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();

  await activate("Meta");
  await expect(host).not.toHaveAttribute("data-writer-insert-frame", "");
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  const defaultBounds = await frame.boundingBox();
  expect(defaultBounds?.width).toBeCloseTo(302.4, 1);
  expect(defaultBounds?.height).toBeCloseTo(151.2, 1);
});
