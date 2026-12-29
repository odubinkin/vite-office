/** @fileoverview Production shaping and source offsets around an interior Writer fly. */
import { expectCommandImages } from "./shared/command-images";
import { expect, test, type Page } from "@playwright/test";
import { decodeBase64 } from "../src/comphelper/source/misc/base64";
import { SvxBreak, SvxNumType } from "../src/editeng/inc/svxenum";
import { HoriOrientation } from "../src/offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation } from "../src/offapi/com/sun/star/text/RelOrientation";
import { VertOrientation } from "../src/offapi/com/sun/star/text/VertOrientation";
import { WrapTextMode } from "../src/offapi/com/sun/star/text/WrapTextMode";
import { SfxItemSet } from "../src/svl/inc/itemset";
import { SfxInt16Item } from "../src/svl/source/items/intitem";
import { RndStdIds } from "../src/svx/inc/swframetypes";
import { Size } from "../src/tools/inc/gen";
import { Graphic } from "../src/vcl/source/gdi/graph";
import { SwFormatHoriOrient, SwFormatVertOrient } from "../src/sw/inc/fmtornt";
import { SwFormatAnchor } from "../src/sw/inc/fmtanchr";
import { SwFormatFrameSize, SwFrameSize } from "../src/sw/inc/fmtfsize";
import { SwFormatSurround } from "../src/sw/inc/fmtsrnd";
import { SwFormatField } from "../src/sw/inc/fmtfld";
import { RES_BREAK, RES_TXTATR_FIELD } from "../src/sw/inc/hintids";
import { SwFormatPageDesc } from "../src/sw/source/core/attr/fmtpdsc";
import { aFrameFormatSetRange } from "../src/sw/source/core/bastyp/init";
import { SwPaM, SwPosition } from "../src/sw/source/core/crsr/pam";
import { MakeFlySection } from "../src/sw/source/core/doc/doclay";
import { MirrorGraph, SwCropGrf, SwMirrorGrf } from "../src/sw/source/core/graphic/grfatr";
import { aNoTextNodeSetRange } from "../src/sw/source/core/docnode/ndnotxt";
import { SwDoc } from "../src/sw/source/core/doc/doc";
import {
  SwPageNumberField,
  SwPageNumSubType,
} from "../src/sw/source/core/fields/docufld.pagenumber";
import type { SwTextNode } from "../src/sw/source/core/txtnode/ndtxt";
import { SwTextField } from "../src/sw/inc/txtfld";
import { writeOdtDocument } from "../src/sw/source/filter/xml/wrtxml";
import { openBrowserMenu } from "../test-support/menu-pointer-e2e";

const content = "Wrap on both sides of the centered image ".repeat(45);
const imageBytes =
  "iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAYAAABpYH0BAAAAf0lEQVR4nO3OsQ0AIAAEod9/aR3CglxiQc+2ne8JD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0PpF1WqHQ15OWIZgAAAABJRU5ErkJggg==";

/** Creates a native centered image with text on both sides and an authored gap between two rings. @param following - Places the body text in a separate master after the anchor. @returns Original ODT archive. */
async function centeredContourOdt(following = false): Promise<Buffer> {
  const doc = new SwDoc();
  const node = doc.paragraphs[0];
  if (!node) throw new Error("Expected a native text paragraph.");
  node.SetText(following ? "Short graphic anchor." : content);
  if (following) {
    doc.GetNodes().MakeTextNode(content);
    const otherPage = doc.GetNodes().MakeTextNode("Text beginning on another page.");
    const pageBreak = new SfxInt16Item(RES_BREAK, SvxBreak.PageBefore);
    try {
      otherPage.SetAttr(pageBreak);
    } finally {
      pageBreak.Dispose();
    }
  }
  const point = new SwPosition(node);
  const selection = new SwPaM(point);
  const horizontal = new SwFormatHoriOrient(0, HoriOrientation.CENTER, RelOrientation.FRAME);
  const vertical = new SwFormatVertOrient(0, VertOrientation.NONE, RelOrientation.FRAME);
  const surround = new SwFormatSurround(WrapTextMode.PARALLEL);
  surround.SetContour(true);
  try {
    const frame = doc
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        selection,
        new Graphic(decodeBase64(imageBytes), "image/png", new Size(2160, 3000)),
      );
    frame.SetFormatAttr(horizontal);
    frame.SetFormatAttr(vertical);
    frame.SetFormatAttr(surround);
    const section = frame.GetContent().GetContentIdx()?.GetNode();
    const image = section
      ?.GetNodes()
      .at(section.GetIndex() + 1)
      .GetGrfNode();
    if (!image) throw new Error("Expected the original native image node.");
    image.SetContourAPI({
      automatic: false,
      pixel: true,
      polygons: [
        [
          [0, 0],
          [65, 0],
          [65, 13],
          [0, 13],
          [0, 0],
        ],
        [
          [0, 27],
          [32, 27],
          [32, 39],
          [0, 39],
          [0, 27],
        ],
      ],
    });
    return Buffer.from(
      await writeOdtDocument(doc, {
        title: following ? "Contour across paragraphs" : "Centered authored contour",
      }),
    );
  } finally {
    surround.Dispose();
    vertical.Dispose();
    horizontal.Dispose();
    selection.Dispose();
    point.Dispose();
    doc.Dispose();
  }
}

/** Opens a Writer graphic with an editable outline. @param page - Writer window. @returns Completion. */
async function openCenteredContour(page: Page): Promise<void> {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "two-sided-contour.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await centeredContourOdt(),
  });
  await expect(
    page.getByRole("heading", { name: "Centered authored contour", exact: true }),
  ).toBeVisible();
}

test("Writer contour toolbar displays distinct command images for selection and point movement", /** Checks the deployed Colibre images and drawing mode. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await openCenteredContour(page);
  await page.locator("[data-writer-graphic-fly] img").first().click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "Edit Contour…", exact: true }).click();
  const tools = page.getByRole("toolbar", { name: "Contour tools" });
  const buttons = tools.getByRole("button");
  await expect(buttons).toHaveCount(14);
  await expectCommandImages(buttons);
  const images = await buttons.locator("svg image").evaluateAll(
    /** Reads the actual browser resource URLs. @param elements - Painted images. @returns Distinct source count. */
    (elements) =>
      new Set(
        elements.map(
          /** Reads a resource. @param element - SVG image. @returns Image URL. */
          (element) => element.getAttribute("href"),
        ),
      ).size,
  );
  expect(images).toBe(14);
  const rectangle = tools.getByRole("button", { name: "Rectangle" });
  await rectangle.click();
  await expect(rectangle).toHaveAttribute("aria-pressed", "true");
  const panel = page.getByRole("dialog", { name: "Contour Editor", exact: true });
  const cancel = panel.getByRole("button", { name: "Cancel", exact: true });
  for (const [width, height] of [
    [640, 360],
    [320, 600],
    [1280, 800],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(cancel).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect(tools).toBeInViewport({ ratio: 1 });
    await expect(panel.getByLabel("Contour workspace")).toBeInViewport({ ratio: 1 });
    expect(await panel.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  }
  const box = await panel.getByLabel("Contour workspace").boundingBox();
  if (!box) throw new Error("Missing contour workspace");
  await page.mouse.move(box.x + box.width / 4, box.y + box.height / 4);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.up();
  await cancel.click();
  const question = page.getByRole("dialog", { name: "Save contour changes?" });
  await expect(question).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(question.getByRole("button", { name: "No" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(question).toBeHidden();
  await expect(cancel).toBeFocused();
  await tools.getByRole("button", { name: "Workspace", exact: true }).click();
  const remove = page.getByRole("dialog", { name: "Delete the contour?" });
  await expect(remove.getByRole("button", { name: "No" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(remove).toBeHidden();
  await expect(tools.getByRole("button", { name: "Apply" })).toBeEnabled();
});

test("flows through both sides of a native contour and edits the right span at its source offset", /** Checks visible geometry and a trusted browser edit across fly-separated portions. @param fixtures - Browser fixture. @param fixtures.page - Active Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await openCenteredContour(page);
  const paragraph = page
    .getByRole("textbox")
    .filter({ hasText: "Wrap on both sides of the centered image" })
    .first();
  const rows = paragraph.locator("[data-writer-fly-line]");
  const first = rows.first().locator("[data-writer-fly-line-segment]");
  await expect(first).toHaveCount(2);
  const left = await first.first().boundingBox();
  const right = await first.last().boundingBox();
  const image = await page.locator("[data-writer-graphic-fly] img").first().boundingBox();
  if (!left || !right || !image) throw new Error("Expected the native line and graphic boxes.");
  expect(left.y).toBeCloseTo(right.y, 0);
  expect(left.x).toBeLessThan(image.x);
  expect(right.x).toBeGreaterThan(image.x);
  const counts = await rows.evaluateAll(
    /** Reads the native spans on rows between the authored contour's two rings. @param lines - Actual mounted visual rows. @returns Span counts in vertical order. */
    (lines) =>
      lines.map(
        /** Counts editable source fragments on one row. @param line - Candidate row. @returns Its span count. */
        (line) => line.querySelectorAll("[data-writer-fly-line-segment]").length,
      ),
  );
  expect(counts).toContain(1);
  expect(counts.lastIndexOf(2)).toBeGreaterThan(counts.indexOf(1));

  const before = await paragraph.textContent();
  if (!before) throw new Error("Expected the original paragraph text.");
  const prefix = (await first.first().textContent())?.length ?? 0;
  await first.last().evaluate(
    /** Places the native caret inside the first text portion following the fly. @param span - Original right-hand text span. @returns Nothing. */
    (span) => {
      const host = span.closest<HTMLElement>("[contenteditable=true]");
      const text = document.createTreeWalker(span, NodeFilter.SHOW_TEXT).nextNode();
      if (!host || !text) throw new Error("Expected the original editable source span.");
      host.focus();
      document.getSelection()?.setBaseAndExtent(text, 3, text, 3);
      document.dispatchEvent(new Event("selectionchange"));
    },
  );
  await page.keyboard.type("Z");
  const expected = before.slice(0, prefix + 3) + "Z" + before.slice(prefix + 3);
  await expect
    .poll(
      /** Reads the exact projected source text after native editing. @returns Current text. */
      () => paragraph.textContent(),
    )
    .toBe(expected);

  await page.locator("[data-writer-graphic-fly] img").first().click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "Through", exact: true }).click();
  await expect(rows).toHaveCount(0);
  await expect
    .poll(
      /** Reads the retained source range after disabling the original wrap. @returns Current text. */
      () => paragraph.textContent(),
    )
    .toBe(expected);
});

test("wraps a following paragraph on the same page and honors Wrap First Paragraph", /** Exercises page-wide fly admission and independent paragraph sources. @param fixtures - Browser fixture. @param fixtures.page - Active Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "contour-across-paragraphs.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await centeredContourOdt(true),
  });
  await expect(
    page.getByRole("heading", { name: "Contour across paragraphs", exact: true }),
  ).toBeVisible();
  const paragraph = page
    .getByRole("textbox")
    .filter({ hasText: "Wrap on both sides of the centered image" })
    .first();
  const nextPage = page.getByRole("document", { name: "Page 2", exact: true });
  const other = nextPage
    .getByRole("textbox")
    .filter({ hasText: "Text beginning on another page." });
  await expect(other).toBeVisible();
  await expect(other.locator("[data-writer-fly-line]")).toHaveCount(0);

  const rows = paragraph.locator("[data-writer-fly-line]");
  const first = rows.first().locator("[data-writer-fly-line-segment]");
  const image = page.locator("[data-writer-graphic-fly] img").first();
  await expect(first).toHaveCount(2);
  const left = await first.first().boundingBox();
  const right = await first.last().boundingBox();
  const graphic = await image.boundingBox();
  if (!left || !right || !graphic) throw new Error("Expected the visible paragraph and graphic.");
  expect(left.y).toBeCloseTo(right.y, 0);
  expect(left.x).toBeLessThan(graphic.x);
  expect(right.x).toBeGreaterThan(graphic.x);
  const before = await paragraph.textContent();

  await image.click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "Wrap First Paragraph", exact: true }).click();
  await expect(first).toHaveCount(0);
  await expect(rows).toHaveCount(0);
  const anchor = page.getByRole("textbox").filter({ hasText: "Short graphic anchor." });
  await expect(anchor).toHaveText("Short graphic anchor.");
  /** Compares the following paragraph's print top to the original graphic bottom. @returns Vertical clearance in device pixels. */
  async function clearance(): Promise<number> {
    const text = await paragraph.boundingBox();
    const fly = await image.boundingBox();
    return text && fly ? text.y - (fly.y + fly.height) : Number.NEGATIVE_INFINITY;
  }
  await expect.poll(clearance).toBeGreaterThanOrEqual(-1);
  await expect(paragraph).toHaveText(before ?? "");

  await image.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "Wrap First Paragraph", exact: true }).click();
  await expect(first).toHaveCount(2);
  await expect(paragraph).toHaveText(before ?? "");

  await image.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "Through", exact: true }).click();
  await expect(rows).toHaveCount(0);
  await expect(paragraph).toHaveText(before ?? "");
  await expect(other.locator("[data-writer-fly-line]")).toHaveCount(0);
  await expect.poll(clearance).toBeLessThan(-10);

  await image.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "Wrap First Paragraph", exact: true }).click();
  await expect.poll(clearance).toBeGreaterThanOrEqual(-1);
  await expect(anchor.locator("[data-writer-fly-line]")).toHaveCount(0);
  await expect(anchor).toHaveText("Short graphic anchor.");
});

/** Creates a centered editable fly with device-shaped automatic height. @returns Native ODT archive. */
async function centeredTextFrameOdt(): Promise<Buffer> {
  const doc = new SwDoc();
  const anchor = doc.paragraphs[0];
  if (!anchor) throw new Error("Missing body anchor.");
  anchor.SetText("Short frame anchor.");
  doc.GetNodes().MakeTextNode("The body wraps around the editable frame. ".repeat(40));
  const position = new SwPosition(anchor);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    items.Put(new SwFormatFrameSize(SwFrameSize.Variable, 2100, 0), true);
    items.Put(new SwFormatHoriOrient(0, HoriOrientation.CENTER, RelOrientation.FRAME), true);
    items.Put(new SwFormatVertOrient(0, VertOrientation.NONE, RelOrientation.FRAME), true);
    items.Put(new SwFormatSurround(WrapTextMode.PARALLEL), true);
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
    const section = frame.GetContent().GetContentIdx()?.GetNode();
    const inside =
      section &&
      doc
        .GetNodes()
        .at(section.GetIndex() + 1)
        .GetTextNode();
    if (!inside) throw new Error("Missing frame source text.");
    inside.SetText("Editable text in the automatically sized frame. ".repeat(6));
    return Buffer.from(await writeOdtDocument(doc, { title: "Centered editable frame" }));
  } finally {
    items.Dispose();
    position.Dispose();
    doc.Dispose();
  }
}

test("wraps subsequent body text around an editable text frame and updates surround from the menu", /** Checks native text-fly geometry and surround transitions in production. @param fixtures - Browser fixture. @param fixtures.page - Active Chromium page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "centered-editable-frame.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await centeredTextFrameOdt(),
  });
  await expect(
    page.getByRole("heading", { name: "Centered editable frame", exact: true }),
  ).toBeVisible();
  const fly = page.locator("[data-writer-fly-frame]").first();
  const body = page
    .getByRole("textbox")
    .filter({ hasText: "The body wraps around the editable frame" })
    .first();
  const lines = body.locator("[data-writer-fly-line]");
  const first = lines.first().locator("[data-writer-fly-line-segment]");
  await expect(first).toHaveCount(2);
  const original = await body.textContent();
  const frame = await fly.boundingBox();
  const left = await first.first().boundingBox();
  const right = await first.last().boundingBox();
  if (!frame || !left || !right) throw new Error("Expected frame and body line positions.");
  expect(left.x + left.width).toBeLessThanOrEqual(frame.x + 1);
  expect(right.x).toBeGreaterThanOrEqual(frame.x + frame.width - 1);
  expect(left.y).toBeCloseTo(right.y, 0);
  expect(left.y).toBeLessThan(frame.y + frame.height);

  const oldLineCount = await lines.count();
  const frameText = fly.getByRole("textbox");
  await frameText.click();
  await page.keyboard.insertText(" Additional frame content ".repeat(10));
  await expect(frameText).toContainText("Additional frame content");
  await expect
    .poll(
      /** Reads the new frame height after the original text node is edited. @returns Physical frame height. */
      async () => (await fly.boundingBox())?.height ?? 0,
    )
    .toBeGreaterThan(frame.height);
  await expect
    .poll(
      /** Counts the body lines controlled by the same measured frame. @returns Native fly line count. */
      () => lines.count(),
    )
    .toBeGreaterThan(oldLineCount);

  const name = await fly.getAttribute("data-writer-fly-frame");
  await page.keyboard.press("F5");
  await page
    .getByRole("dialog", { name: "Navigator", exact: true })
    .getByRole("treeitem", { name: name ?? "", exact: true })
    .dblclick();
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  /** Applies the native selected-frame wrap command. @param side - Upstream wrap menu label. @returns Completion. */
  async function wrap(side: string): Promise<void> {
    await page.keyboard.press("Shift+F10");
    await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
    await menu.getByRole("menuitemcheckbox", { name: side, exact: true }).click();
  }
  await wrap("After");
  await expect(first).toHaveCount(1);
  const after = await first.first().boundingBox();
  if (!after) throw new Error("Expected a single line portion after the frame.");
  expect(after.x).toBeGreaterThanOrEqual(frame.x + frame.width - 1);
  await wrap("Through");
  await expect(lines).toHaveCount(0);
  await expect(fly).toHaveCSS("z-index", "1");
  await wrap("In Background");
  await expect(fly).toHaveCSS("z-index", "-1");
  await expect(lines).toHaveCount(0);
  await expect(body).toHaveText(original ?? "");
  await expect(fly.getByRole("textbox")).toContainText(
    "Editable text in the automatically sized frame.",
  );
});

/** Writes two page-owned ODT objects and a separate paragraph per physical page. @returns Openable Writer archive. */
async function pageOwnedFliesOdt(): Promise<Buffer> {
  const doc = new SwDoc();
  const leading = doc.paragraphs[0];
  if (!leading) throw new Error("Missing initial paragraph.");
  leading.SetText("Unobstructed first physical page.");
  const second = doc.GetNodes().MakeTextNode("Text beside a page-owned text frame. ".repeat(28));
  const third = doc.GetNodes().MakeTextNode("Text beside a page-owned graphic. ".repeat(28));
  const pageBreak = new SfxInt16Item(RES_BREAK, SvxBreak.PageBefore);
  const position = new SwPosition(leading);
  const selection = new SwPaM(position);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    second.SetAttr(pageBreak);
    third.SetAttr(pageBreak);
    items.Put(new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, 2), true);
    items.Put(new SwFormatFrameSize(SwFrameSize.Fixed, 2240, 1440), true);
    items.Put(
      new SwFormatHoriOrient(0, HoriOrientation.CENTER, RelOrientation.PAGE_PRINT_AREA),
      true,
    );
    items.Put(new SwFormatVertOrient(0, VertOrientation.TOP, RelOrientation.PAGE_PRINT_AREA), true);
    items.Put(new SwFormatSurround(WrapTextMode.PARALLEL), true);
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PAGE, position, items);
    const section = frame.GetContent().GetContentIdx()?.GetNode();
    const text =
      section &&
      doc
        .GetNodes()
        .at(section.GetIndex() + 1)
        .GetTextNode();
    if (!text) throw new Error("Missing page-bound text frame.");
    text.SetText("Editable text anchored on physical page two");
    for (const physicalPage of [3, 4]) {
      items.Put(new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, physicalPage), true);
      doc
        .GetDocumentContentOperationsManager()
        .InsertGraphic(
          selection,
          new Graphic(decodeBase64(imageBytes), "image/png", new Size(2240, 1440)),
          items,
        );
    }
    return Buffer.from(await writeOdtDocument(doc, { title: "Page-owned text and graphic" }));
  } finally {
    items.Dispose();
    pageBreak.Dispose();
    selection.Dispose();
    position.Dispose();
    doc.Dispose();
  }
}

test("admits an ODT text frame and graphic only against the text on their own physical page", /** Exercises page registration, ODT round-trip and live surround in production. @param fixtures - Browser fixtures. @param fixtures.page - Active Chrome page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "page-owned-objects.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await pageOwnedFliesOdt(),
  });
  await expect(
    page.getByRole("heading", { name: "Page-owned text and graphic", exact: true }),
  ).toBeVisible();
  const first = page.getByRole("document", { name: "Page 1", exact: true });
  await expect(
    first.locator("[data-writer-fly-line], [data-writer-fly-frame], [data-writer-graphic-fly]"),
  ).toHaveCount(0);
  const second = page.getByRole("document", { name: "Page 2", exact: true });
  const third = page.getByRole("document", { name: "Page 3", exact: true });
  const fourth = page.getByRole("document", { name: "Page 4", exact: true });
  await expect(
    fourth.locator('[data-writer-graphic-fly][data-writer-fly-anchor-page="4"] img'),
  ).toHaveCount(1);
  await expect(fourth.getByRole("textbox")).toHaveCount(0);
  const frame = second.locator('[data-writer-fly-frame][data-writer-fly-anchor-page="2"]');
  const image = third.locator('[data-writer-graphic-fly][data-writer-fly-anchor-page="3"] img');
  const frameBody = second
    .getByRole("textbox")
    .filter({ hasText: "Text beside a page-owned text frame." });
  const graphicBody = third
    .getByRole("textbox")
    .filter({ hasText: "Text beside a page-owned graphic." });
  for (const [object, body] of [
    [frame, frameBody],
    [image, graphicBody],
  ] as const) {
    const spans = body
      .locator("[data-writer-fly-line]")
      .first()
      .locator("[data-writer-fly-line-segment]");
    await expect(spans).toHaveCount(2);
    const fly = await object.boundingBox();
    const left = await spans.first().boundingBox();
    const right = await spans.last().boundingBox();
    if (!fly || !left || !right) throw new Error("Missing page-local line geometry.");
    expect(left.y).toBeCloseTo(right.y, 0);
    expect(left.x + left.width).toBeLessThanOrEqual(fly.x + 1);
    expect(right.x).toBeGreaterThanOrEqual(fly.x + fly.width - 1);
    expect(left.y).toBeLessThan(fly.y + fly.height);
  }
  await image.click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  await menu.getByRole("menuitem", { name: "Wrap", exact: true }).press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "Through", exact: true }).click();
  await expect(graphicBody.locator("[data-writer-fly-line]")).toHaveCount(0);
  await expect(frameBody.locator("[data-writer-fly-line]").first()).toBeVisible();
});

/** Appends the original page-number field to the fixture's source paragraph. @param node - Native text owner. @returns Nothing. */
function appendPageNumber(node: SwTextNode): void {
  const field = new SwPageNumberField(
    node.GetDoc().getIDocumentFieldsAccess().GetPageNumberFieldType(),
    SwPageNumSubType.Random,
    SvxNumType.SVX_NUM_ARABIC,
    0,
    "",
  );
  if (!node.InsertHint(new SwTextField(new SwFormatField(field, RES_TXTATR_FIELD), node.Len())))
    throw new Error("Missing test page-number field.");
}

/** Makes physically odd and even pages with the opposite visible folio parity. @returns Original ODT with native mirror attributes. */
async function mirroredFlyOdt(): Promise<Buffer> {
  const doc = new SwDoc();
  const first = doc.paragraphs[0];
  if (!first) throw new Error("Missing test body.");
  first.SetText("Physical page one. Folio ");
  const second = doc.GetNodes().MakeTextNode("Physical page two. Folio ");
  const folio = new SwFormatPageDesc(doc.GetPageDesc().GetName(), 2);
  const pageBreak = new SfxInt16Item(RES_BREAK, SvxBreak.PageBefore);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    first.SetAttr(folio);
    second.SetAttr(pageBreak);
    items.Put(new SwFormatFrameSize(SwFrameSize.Fixed, 600, 600), true);
    items.Put(
      new SwFormatHoriOrient(300, HoriOrientation.NONE, RelOrientation.PAGE_LEFT, true),
      true,
    );
    items.Put(new SwFormatSurround(WrapTextMode.THROUGH), true);
    for (const [physicalPage, node] of [
      [1, first],
      [2, second],
    ] as const) {
      appendPageNumber(node);
      const position = new SwPosition(node);
      const selection = new SwPaM(position);
      const textAnchor = new SwFormatAnchor(RndStdIds.FLY_AT_PARA);
      try {
        items.Put(new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, physicalPage), true);
        items.Put(
          new SwFormatVertOrient(2400, VertOrientation.NONE, RelOrientation.PAGE_FRAME),
          true,
        );
        const fly = MakeFlySection(doc, RndStdIds.FLY_AT_PAGE, position, items);
        const start = fly.GetContent().GetContentIdx()?.GetNode();
        const text =
          start &&
          doc
            .GetNodes()
            .at(start.GetIndex() + 1)
            .GetTextNode();
        if (!text) throw new Error("Missing editable mirror frame.");
        text.SetText("Fly");
        textAnchor.SetAnchor(position);
        items.Put(textAnchor);
        items.Put(new SwFormatVertOrient(0, VertOrientation.TOP, RelOrientation.FRAME), true);
        doc
          .GetDocumentContentOperationsManager()
          .InsertGraphic(
            selection,
            new Graphic(decodeBase64(imageBytes), "image/png", new Size(600, 600)),
            items,
          );
      } finally {
        textAnchor.Dispose();
        selection.Dispose();
        position.Dispose();
      }
    }
    return Buffer.from(await writeOdtDocument(doc, { title: "Physical mirror placement" }));
  } finally {
    items.Dispose();
    pageBreak.Dispose();
    folio.Dispose();
    doc.Dispose();
  }
}

test("mirrors text frames and floating graphics by physical page after a folio restart", /** Checks horizontal object positions independently of visible folio numbering. @param fixtures - Browser fixtures. @param fixtures.page - Active Chrome page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "physical-mirror-placement.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await mirroredFlyOdt(),
  });
  await expect(
    page.getByRole("heading", { name: "Physical mirror placement", exact: true }),
  ).toBeVisible();
  for (const physicalPage of [1, 2]) {
    const owner = page.getByRole("document", { name: `Page ${physicalPage}`, exact: true });
    const frame = owner.locator(
      `[data-writer-fly-frame][data-writer-fly-anchor-page="${physicalPage}"]`,
    );
    const graphic = owner.locator("[data-writer-graphic-fly] img");
    await expect(owner.locator("[data-writer-field-expansion]")).toHaveText(
      String(physicalPage + 1),
    );
    await expect(frame).toBeVisible();
    await expect(graphic).toBeVisible();
    const bounds = await owner.boundingBox();
    if (!bounds) throw new Error("Missing physical page geometry.");
    for (const object of [frame, graphic]) {
      const rect = await object.boundingBox();
      if (!rect) throw new Error("Missing mirrored object geometry.");
      const gap =
        physicalPage === 1 ? rect.x - bounds.x : bounds.x + bounds.width - rect.x - rect.width;
      expect(gap).toBeCloseTo(300 / 15, 0);
    }
  }
});

/** Creates page-dependent inline images in the body and a following table. @returns Original ODT archive. */
async function inlineMirrorOdt(): Promise<Buffer> {
  const doc = new SwDoc();
  const first = doc.paragraphs[0];
  if (!first) throw new Error("Missing fixture body.");
  first.SetText("First image in the body ");
  const second = doc.GetNodes().MakeTextNode("Move this inline image ");
  const table = doc.GetNodes().MakeTableNode("Inline mirror table", { width: 4200 }, second);
  table.AddColumnWidth(4200);
  const cell = doc.GetNodes().AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
  if (!cell) throw new Error("Missing fixture cell.");
  cell.SetText("Image in the table cell ");
  const folio = new SwFormatPageDesc(doc.GetPageDesc().GetName(), 2);
  const pageBreak = new SfxInt16Item(RES_BREAK, SvxBreak.PageBefore);
  const frameItems = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  const graphicItems = new SfxItemSet(doc.GetAttrPool(), aNoTextNodeSetRange);
  /** Inserts a source image at its native inline text marker. @param node - Actual body or table text owner. @param name - Image name. @returns Nothing. */
  function insertInline(node: SwTextNode, name: string): void {
    const point = new SwPosition(node, node.Len());
    const selection = new SwPaM(point);
    try {
      const frame = doc
        .GetDocumentContentOperationsManager()
        .InsertGraphic(
          selection,
          new Graphic(decodeBase64(imageBytes), "image/png", new Size(1000, 600)),
          frameItems,
          graphicItems,
        );
      frame.SetFormatName(name);
    } finally {
      selection.Dispose();
      point.Dispose();
    }
  }
  try {
    first.SetAttr(folio);
    second.SetAttr(pageBreak);
    appendPageNumber(first);
    appendPageNumber(second);
    frameItems.Put(new SwFormatAnchor(RndStdIds.FLY_AS_CHAR), true);
    frameItems.Put(new SwFormatFrameSize(SwFrameSize.Fixed, 1000, 600), true);
    graphicItems.Put(new SwMirrorGrf(MirrorGraph.Dont, true), true);
    insertInline(first, "First inline image");
    insertInline(cell, "Table inline image");
    graphicItems.Put(new SwCropGrf(120, 40, 0, 0), true);
    insertInline(second, "Moving inline image");
    return Buffer.from(await writeOdtDocument(doc, { title: "Physical inline mirror" }));
  } finally {
    graphicItems.Dispose();
    frameItems.Dispose();
    pageBreak.Dispose();
    folio.Dispose();
    doc.Dispose();
  }
}

test("mirrors inline images in paragraphs and table cells after changing their physical page", /** Exercises inline mirroring on the real browser layout and its native Undo path. @param fixtures - Browser fixtures. @param fixtures.page - Active Chrome page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "physical-inline-mirror.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await inlineMirrorOdt(),
  });
  await expect(
    page.getByRole("heading", { name: "Physical inline mirror", exact: true }),
  ).toBeVisible();
  const first = page.getByRole("document", { name: "Page 1", exact: true });
  const second = page.getByRole("document", { name: "Page 2", exact: true });
  const paragraph = second.getByRole("textbox").filter({ hasText: "Move this inline image" });
  const moving = page.locator(
    '[data-writer-inline-graphic="Moving inline image"] [data-writer-cropped-graphic]',
  );
  const tableImage = page
    .getByRole("table", { name: "Inline mirror table" })
    .getByRole("img", { name: "Table inline image" });
  const mirrored = "matrix(-1, 0, 0, 1, 0, 0)";
  await expect(first.locator("[data-writer-field-expansion]")).toHaveText("2");
  await expect(paragraph.locator("[data-writer-field-expansion]")).toHaveText("3");
  await expect(first.getByRole("img", { name: "First inline image" })).toHaveCSS(
    "transform",
    "none",
  );
  await expect(second.locator('[data-writer-inline-graphic="Moving inline image"]')).toHaveCount(1);
  await expect(moving).toHaveCSS("transform", mirrored);
  await expect(tableImage).toHaveCSS("transform", mirrored);

  await paragraph.click();
  await openBrowserMenu(page, "Format");
  await page.getByRole("menuitem", { name: /^Paragraph/ }).click();
  const dialog = page.getByRole("dialog", { name: "Paragraph", exact: true });
  await dialog.getByRole("tab", { name: "Text Flow", exact: true }).click();
  await dialog.getByRole("checkbox", { name: "Insert", exact: true }).uncheck();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(first.locator('[data-writer-inline-graphic="Moving inline image"]')).toHaveCount(1);
  await expect(first.getByRole("img", { name: "Table inline image" })).toHaveCount(1);
  await expect(moving).toHaveCSS("transform", "none");
  await expect(tableImage).toHaveCSS("transform", "none");

  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(second.locator('[data-writer-inline-graphic="Moving inline image"]')).toHaveCount(1);
  await expect(moving).toHaveCSS("transform", mirrored);
  await expect(tableImage).toHaveCSS("transform", mirrored);

  await paragraph.click();
  await page.keyboard.press("Home");
  await page.getByRole("button", { name: "Page Break", exact: true }).click();
  const third = page.getByRole("document", { name: "Page 3", exact: true });
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await expect(third.getByRole("img", { name: "Moving inline image" })).toHaveCount(1);
  await expect(third.getByRole("img", { name: "Table inline image" })).toHaveCount(1);
  await expect(moving).toHaveCSS("transform", "none");
  await expect(tableImage).toHaveCSS("transform", "none");

  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(second.getByRole("img", { name: "Moving inline image" })).toHaveCount(1);
  await expect(second.getByRole("img", { name: "Table inline image" })).toHaveCount(1);
  await expect(third).toHaveCount(0);
  await expect(moving).toHaveCSS("transform", mirrored);
  await expect(tableImage).toHaveCSS("transform", mirrored);

  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(third.getByRole("img", { name: "Moving inline image" })).toHaveCount(1);
  await expect(third.getByRole("img", { name: "Table inline image" })).toHaveCount(1);
  await expect(moving).toHaveCSS("transform", "none");
  await expect(tableImage).toHaveCSS("transform", "none");
});
