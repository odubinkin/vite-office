/** @fileoverview Verifies selected text frame Properties and native appearance across dialog tabs. */
import { checkFramePages } from "../test-support/frame-dialog-e2e";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, test, type Page } from "@playwright/test";
import { SfxItemSet } from "../src/svl/inc/itemset";
import { RndStdIds } from "../src/svx/inc/swframetypes";
import { SwFormatAnchor } from "../src/sw/inc/fmtanchr";
import { SwFormatHeader } from "../src/sw/inc/fmthdft";
import { SwFormatFrameSize, SwFrameSize } from "../src/sw/inc/fmtfsize";
import { SwFormatPageDesc } from "../src/sw/source/core/attr/fmtpdsc";
import { aFrameFormatSetRange } from "../src/sw/source/core/bastyp/init";
import { SwPosition } from "../src/sw/source/core/crsr/pam";
import { MakeFlySection } from "../src/sw/source/core/doc/doclay";
import { SwDoc } from "../src/sw/source/core/doc/doc";
import { importWriterXml } from "../src/sw/source/filter/xml/xmlimp";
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
  await checkFramePages(dialog);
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

test("Writer shows a page-bound frame on its physical page and inserts the default frame on a click", /** Exercises page ownership, the real menu and a no-drag browser gesture. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const body = doc.paragraphs[0];
  if (!body) throw new Error("Missing initial Writer paragraph.");
  const point = new SwPosition(body);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, 2);
  let bytes: Uint8Array;
  try {
    items.Put(anchor);
    const format = MakeFlySection(doc, RndStdIds.FLY_AT_PAGE, point, items);
    const start = format.GetContent().GetContentIdx()?.GetNode();
    const text =
      start &&
      doc
        .GetNodes()
        .at(start.GetIndex() + 1)
        .GetTextNode();
    if (!text) throw new Error("Missing page frame content.");
    text.SetText("Original second-page frame");
    bytes = await writeOdtDocument(doc, { title: "Physical page frames" });
  } finally {
    anchor.Dispose();
    items.Dispose();
    point.Dispose();
    doc.Dispose();
  }
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    buffer: Buffer.from(bytes),
    mimeType: "application/vnd.oasis.opendocument.text",
    name: "page-frames.odt",
  });
  const second = page.locator('[data-writer-page="2"]');
  const original = second.locator('[data-writer-fly-anchor-page="2"]');
  await expect(original).toHaveText("Original second-page frame");
  await expect(page.locator('[data-writer-page="1"] [data-writer-fly-frame]')).toHaveCount(0);
  await openBrowserMenu(page, "Insert");
  const submenu = page.getByRole("menuitem", { name: "Frame", exact: true });
  await submenu.focus();
  await submenu.press("ArrowRight");
  await page.getByRole("menuitem", { name: /^(Insert )?Frame Interactively$/ }).click();
  await second.click({ position: { x: 350, y: 270 } });
  const selected = second.locator("[data-writer-object-selected]");
  await expect(selected).toHaveAttribute("data-writer-fly-anchor-page", "2");
  const pageBounds = await second.boundingBox();
  const frameBounds = await selected.boundingBox();
  if (!pageBounds || !frameBounds) throw new Error("Missing default frame geometry.");
  expect(frameBounds.width).toBeCloseTo(999 / 15, 1);
  expect(frameBounds.x - pageBounds.x).toBeCloseTo(350 - 500 / 15, 0);
  expect(frameBounds.y - pageBounds.y).toBeCloseTo(270 - 500 / 15, 0);
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(second.locator("[data-writer-fly-frame]")).toHaveCount(1);
  await expect(original).toHaveText("Original second-page frame");
});

/** Produces a document with a parity break and a page-anchored object on the inserted physical page. @returns Original ODT archive. */
async function flyOnParityPageOdt(): Promise<Buffer> {
  const doc = new SwDoc();
  const first = doc.paragraphs[0];
  if (!first) throw new Error("Missing Writer body.");
  first.SetText("Body before the page-number restart.");
  const second = doc.GetNodes().MakeTextNode("Body after the page-number restart.");
  const style = doc.GetPageDesc();
  const restart = new SwFormatPageDesc(style.GetName(), 7);
  const header = new SwFormatHeader(true);
  const position = new SwPosition(first);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    second.SetAttr(restart);
    style.GetMaster().SetFormatAttr(header);
    const story = style
      .GetMaster()
      .GetHeader()
      .GetHeaderFormat()
      ?.GetContent()
      .GetContentIdx()
      ?.GetNode();
    const headerText =
      story &&
      doc
        .GetNodes()
        .at(story.GetIndex() + 1)
        .GetTextNode();
    if (!headerText) throw new Error("Missing connected header story.");
    headerText.SetText("Ordinary page header");
    items.Put(new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, 2), true);
    items.Put(new SwFormatFrameSize(SwFrameSize.Fixed, 2200, 1000), true);
    const fly = MakeFlySection(doc, RndStdIds.FLY_AT_PAGE, position, items);
    const section = fly.GetContent().GetContentIdx()?.GetNode();
    const text =
      section &&
      doc
        .GetNodes()
        .at(section.GetIndex() + 1)
        .GetTextNode();
    if (!text) throw new Error("Missing text frame on physical page two.");
    text.SetText("Text on the restored parity page.");
    return Buffer.from(await writeOdtDocument(doc, { title: "Restored physical page" }));
  } finally {
    items.Dispose();
    position.Dispose();
    header.Dispose();
    restart.Dispose();
    doc.Dispose();
  }
}

test("Writer restores a parity page's header while a fly is anchored to it", /** Checks the original page story and fly in the browser through deletion and Undo. @param fixtures - Browser fixtures. @param fixtures.page - Chrome tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "restored-parity-page.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await flyOnParityPageOdt(),
  });
  await expect(
    page.getByRole("heading", { name: "Restored physical page", exact: true }),
  ).toBeVisible();
  const second = page.getByRole("document", { name: "Page 2", exact: true });
  const third = page.getByRole("document", { name: "Page 3", exact: true });
  const header = second.locator('[data-writer-page-story="header"]');
  const frame = second.locator('[data-writer-fly-anchor-page="2"]');
  await expect(header).toHaveText("Ordinary page header");
  await expect(frame).toHaveText("Text on the restored parity page.");
  await expect(third.getByRole("textbox")).toHaveText("Body after the page-number restart.");
  const name = await frame.getAttribute("data-writer-fly-frame");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  await page.keyboard.press("Delete");
  await expect(frame).toHaveCount(0);
  await expect(header).toHaveCount(0);
  await expect(third.getByRole("textbox")).toHaveText("Body after the page-number restart.");
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(frame).toHaveText("Text on the restored parity page.");
  await expect(header).toHaveText("Ordinary page header");
});

test("Writer paints the seven page-bound frames from the upstream tdf156077 fixture", /** Ports the upstream physical page and anchored fly counts through the ODT browser path. @param fixtures - Browser fixtures. @param fixtures.page - Chrome tab. @returns Completion. */ async ({
  page,
}) => {
  const fixture = readFileSync(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/layout/data/s4_min2.fodt",
      import.meta.url,
    ),
    "utf8",
  );
  const flat = fixture
    .replace(/<office:meta>[\s\S]*?<\/office:meta>/u, "")
    .replace('office:mimetype="application/vnd.oasis.opendocument.text"', "");
  const styles = flat
    .replace(/<office:body>[\s\S]*?<\/office:body>/u, "")
    .replace(/(<\/?office:document)(?=[\s>])/gu, "$1-styles");
  const content = flat
    .replace(
      /<office:(font-face-decls|styles|automatic-styles|master-styles)>[\s\S]*?<\/office:\1>/gu,
      "",
    )
    .replace(/(<\/?office:document)(?=[\s>])/gu, "$1-content");
  const { document } = importWriterXml(styles, content, { title: "tdf156077" });
  let bytes: Buffer;
  try {
    bytes = Buffer.from(await writeOdtDocument(document, { title: "tdf156077" }));
  } finally {
    document.Dispose();
  }
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "tdf156077.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: bytes,
  });
  await expect(page.getByRole("heading", { name: "tdf156077", exact: true })).toBeVisible();
  await expect(page.locator("[data-writer-page]")).toHaveCount(3);
  for (const [physical, frames] of [
    [1, 3],
    [2, 1],
    [3, 3],
  ] as const) {
    const owner = page.getByRole("document", { name: `Page ${physical}`, exact: true });
    await expect(owner.locator(`[data-writer-fly-anchor-page="${physical}"]`)).toHaveCount(frames);
  }
});

test("Writer keeps the pinned page-bound frame in place after body relayout", /** Ports testStableAtPageAnchoredFlyPosition using its original ODT. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/layout/data/stable-at-page-anchored-fly-position.odt",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const physicalPage = page.locator('[data-writer-page="4"]');
  const frame = physicalPage.locator('[data-writer-fly-frame="Rahmen123"]');
  await expect(frame).toHaveAttribute("data-writer-fly-anchor-page", "4");

  /** Measures the frame against its physical page. @returns Page-relative rectangle. */
  async function pageRelativeBounds(): Promise<number[]> {
    const bounds = await frame.boundingBox();
    const pageBounds = await physicalPage.boundingBox();
    if (!bounds || !pageBounds) throw new Error("Missing anchored frame.");
    return [bounds.x - pageBounds.x, bounds.y - pageBounds.y, bounds.width, bounds.height];
  }

  const before = await pageRelativeBounds();
  const body = page.locator("[data-writer-page] > [data-active] [data-writer-paragraph-id]");
  await body.first().focus();
  await page.keyboard.press("Control+End");
  await page.keyboard.insertText("foo");
  await expect(body.last()).toContainText("foo");
  await expect.poll(pageRelativeBounds).toEqual(before);
});

test("Writer selects the Page anchor and page-specific geometry in the Frame dialog", /** Exercises the real insert dialog, selected properties and pinned popup placement. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await openInsertFrame(page);
  const dialog = page.getByRole("dialog", { name: "Frame", exact: true });
  await dialog.getByRole("radio", { name: "To page", exact: true }).check();
  const horizontal = dialog.getByRole("combobox", { name: "Horizontal relative to", exact: true });
  const vertical = dialog.getByRole("combobox", { name: "Vertical relative to", exact: true });
  await expect(horizontal.locator("option")).toHaveText([
    "Left of page text area",
    "Right of page text area",
    "Entire page",
    "Page text area",
  ]);
  await expect(vertical.locator("option")).toHaveText(["Entire page", "Page text area"]);
  await horizontal.selectOption({ label: "Page text area" });
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  const frame = page.locator("[data-writer-fly-frame]");
  await expect(frame).toHaveAttribute("data-writer-fly-anchor-page", "1");
  const name = await frame.getAttribute("data-writer-fly-frame");

  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  await page.keyboard.press("Shift+F10");
  const context = page.getByRole("menu", { name: "Writer context menu" });
  const anchor = context.getByRole("menuitem", { name: "Anchor", exact: true });
  await anchor.focus();
  await anchor.press("ArrowRight");
  await expect(
    page.getByRole("menuitemradio", { name: "To Paragraph", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("menuitemradio", { name: "To Page", exact: true })).toHaveCount(0);
  await page.keyboard.press("ArrowLeft");
  await context.getByRole("menuitem", { name: /^Properties/ }).click();
  await expect(dialog.getByRole("radio", { name: "To page", exact: true })).toBeChecked();
  await expect(horizontal.locator("option:checked")).toHaveText("Page text area");
  await dialog.getByRole("radio", { name: "To paragraph", exact: true }).check();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(frame).not.toHaveAttribute("data-writer-fly-anchor-page", "1");
  await expect(frame).toHaveAttribute("data-writer-fly-anchor", /\d+/);
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-fly-anchor-page", "1");
});

test("Writer Options aligns frame text, controls print visibility and renames the frame", /** Exercises the actual Options tab and browser print media. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const paragraph = doc.paragraphs[0];
  if (!paragraph) throw new Error("Missing fixture body.");
  const point = new SwPosition(paragraph);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  let bytes: Uint8Array;
  try {
    items.Put(new SwFormatFrameSize(SwFrameSize.Fixed, 2700, 2400), true);
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
    const start = frame.GetContent().GetContentIdx()?.GetNode();
    const text =
      start &&
      doc
        .GetNodes()
        .at(start.GetIndex() + 1)
        .GetTextNode();
    if (!text) throw new Error("Missing fixture frame text.");
    text.SetText("Align this text");
    bytes = await writeOdtDocument(doc, { title: "Frame Options" });
  } finally {
    items.Dispose();
    point.Dispose();
    doc.Dispose();
  }
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    buffer: Buffer.from(bytes),
    mimeType: "application/vnd.oasis.opendocument.text",
    name: "frame-options.odt",
  });
  const frame = page.locator("[data-writer-fly-frame]");
  await expect(frame).toHaveText("Align this text");
  const name = await frame.getAttribute("data-writer-fly-frame");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });

  const dialog = page.getByRole("dialog", { name: "Frame", exact: true });
  /** Opens the original selected frame's Options page. @returns Completion. */
  async function openOptions(): Promise<void> {
    await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
    await expect(frame).toHaveAttribute("data-writer-object-selected", "");
    await page.keyboard.press("Shift+F10");
    await page
      .getByRole("menu", { name: "Writer context menu" })
      .getByRole("menuitem", { name: /^Properties/ })
      .click({ timeout: 10_000 });
    await dialog.getByRole("tab", { name: "Options", exact: true }).click();
  }

  /** Resolves the actual top gap between the text and the painted frame. @returns Offset in pixels. */
  async function contentTop(): Promise<number> {
    const box = await frame.boundingBox();
    const content = await frame.getByText("Align this text", { exact: true }).boundingBox();
    if (!box || !content) throw new Error("Missing frame geometry.");
    return content.y - box.y;
  }

  await openOptions();
  await expect(dialog.getByRole("textbox", { name: "Name", exact: true })).toHaveValue(name ?? "");
  const top = await contentTop();
  await dialog
    .getByRole("combobox", { name: "Vertical alignment", exact: true })
    .selectOption({ label: "Bottom" });
  await dialog.getByRole("checkbox", { name: "Print", exact: true }).uncheck();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect.poll(contentTop).toBeGreaterThan(top + 80);
  await expect(frame).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(frame).toBeHidden();
  await page.emulateMedia({ media: "screen" });

  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect.poll(contentTop).toBeCloseTo(top, 0);
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect.poll(contentTop).toBeGreaterThan(top + 80);

  await openOptions();
  await dialog.getByRole("textbox", { name: "Name", exact: true }).fill("Canceled name");
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-fly-frame", name ?? "");
  await openOptions();
  await dialog.getByRole("textbox", { name: "Name", exact: true }).fill("Edited frame");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-fly-frame", "Edited frame");
});

test("Writer applies a named frame style from the Styles deck", /** Exercises the native frame style list, visible layout and Undo. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await openInsertFrame(page);
  await page
    .getByRole("dialog", { name: "Frame", exact: true })
    .getByRole("button", { name: "OK", exact: true })
    .click();
  const frame = page.locator("[data-writer-fly-frame]");
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  const rail = page.getByRole("toolbar", { name: "Sidebar deck selection" });
  await rail.getByRole("button", { name: "Styles", exact: true }).click();
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const styles = sidebar.getByRole("listbox", { name: "Frame Styles" });
  await expect(styles.getByRole("option", { name: "Frame", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  /** Reads the painted frame width for the currently applied style. @returns Width in pixels. */
  async function frameWidth(): Promise<number> {
    return (await frame.boundingBox())?.width ?? 0;
  }
  const before = await frameWidth();
  await styles.getByRole("option", { name: "Marginalia", exact: true }).dblclick();
  await expect(styles.getByRole("option", { name: "Marginalia", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect.poll(frameWidth).toBeGreaterThan(before + 30);
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(styles.getByRole("option", { name: "Frame", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect.poll(frameWidth).toBeCloseTo(before, 0);
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(styles.getByRole("option", { name: "Marginalia", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("Writer edits a named frame style and resets formatting on its existing frame", /** Exercises the original Frame style tab exchange and live fly inheritance in Chromium. @param fixtures - Chromium fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await openInsertFrame(page);
  await page
    .getByRole("dialog", { name: "Frame", exact: true })
    .getByRole("button", { name: "OK", exact: true })
    .click();
  const frame = page.locator("[data-writer-fly-frame]");
  const fill = frame.locator("[data-writer-fly-background]");
  await expect(frame).toBeVisible();
  await page.keyboard.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "Frame Styles", exact: true }).click();
  const row = sidebar.getByRole("option", { name: "Frame", exact: true });
  await row.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Edit Style..." }).click();
  const style = page.getByRole("dialog", { name: "Frame Style: Frame", exact: true });
  await expect(style.getByRole("tab", { name: "General", exact: true })).toBeFocused();
  await expect(style.getByRole("textbox", { name: "Name", exact: true })).toHaveValue("Frame");
  await style.getByRole("tab", { name: "Position and Size", exact: true }).click();
  await style.getByRole("checkbox", { name: "Follow text flow", exact: true }).check();
  await style.getByRole("tab", { name: "Area", exact: true }).click();
  await style.getByRole("button", { name: "Color", exact: true }).click();
  await style
    .getByRole("group", { name: "Palette colors" })
    .getByRole("button", { name: "Red", exact: true })
    .click();
  await style.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");
  await style.getByRole("button", { name: "Reset to Parent", exact: true }).click();
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");
  await style.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(style).toHaveCount(0);
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");
  await row.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Edit Style..." }).click();
  await style.getByRole("tab", { name: "Area", exact: true }).click();
  await style.getByRole("button", { name: "Reset to Parent", exact: true }).click();
  await style.getByRole("button", { name: "OK", exact: true }).click();
  await expect(style).toHaveCount(0);
  await expect(fill).toHaveCount(0);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(fill).toHaveCSS("background-color", "rgb(255, 0, 0)");
});
