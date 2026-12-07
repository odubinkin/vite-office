/** @fileoverview Production shaping and source offsets around an interior Writer fly. */
import { expect, test } from "@playwright/test";
import { decodeBase64 } from "../src/comphelper/source/misc/base64";
import { HoriOrientation } from "../src/offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation } from "../src/offapi/com/sun/star/text/RelOrientation";
import { VertOrientation } from "../src/offapi/com/sun/star/text/VertOrientation";
import { WrapTextMode } from "../src/offapi/com/sun/star/text/WrapTextMode";
import { Size } from "../src/tools/inc/gen";
import { Graphic } from "../src/vcl/source/gdi/graph";
import { SwFormatHoriOrient, SwFormatVertOrient } from "../src/sw/inc/fmtornt";
import { SwFormatSurround } from "../src/sw/inc/fmtsrnd";
import { SwPaM, SwPosition } from "../src/sw/source/core/crsr/pam";
import { SwDoc } from "../src/sw/source/core/doc/doc";
import { writeOdtDocument } from "../src/sw/source/filter/xml/wrtxml";

const content = "Wrap on both sides of the centered image ".repeat(45);
const imageBytes =
  "iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAYAAABpYH0BAAAAf0lEQVR4nO3OsQ0AIAAEod9/aR3CglxiQc+2ne8JD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0PpF1WqHQ15OWIZgAAAABJRU5ErkJggg==";

/** Creates a native centered image with text on both sides and an authored gap between two rings. @returns Original ODT archive. */
async function centeredContourOdt(): Promise<Buffer> {
  const doc = new SwDoc();
  const node = doc.paragraphs[0];
  if (!node) throw new Error("Expected a native text paragraph.");
  node.SetText(content);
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
    return Buffer.from(await writeOdtDocument(doc, { title: "Centered authored contour" }));
  } finally {
    surround.Dispose();
    vertical.Dispose();
    horizontal.Dispose();
    selection.Dispose();
    point.Dispose();
    doc.Dispose();
  }
}

test("flows through both sides of a native contour and edits the right span at its source offset", /** Checks visible geometry and a trusted browser edit across fly-separated portions. @param fixtures - Browser fixture. @param fixtures.page - Active Chromium page. @returns Completion. */ async ({
  page,
}) => {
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
