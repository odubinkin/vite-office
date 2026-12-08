/** @fileoverview Verifies browser text flow around a rotated Writer image. */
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

const raster =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=";

/** Creates a native paragraph-anchored image with text on its right. @returns ODT fixture buffer. */
async function createRightWrapOdt(): Promise<Buffer> {
  const doc = new SwDoc();
  const text = doc.paragraphs[0];
  if (!text) throw new Error("Expected a native starting paragraph.");
  text.SetText("Before image wrapping ".repeat(23));
  const point = new SwPosition(text);
  const selection = new SwPaM(point);
  const horizontal = new SwFormatHoriOrient(0, HoriOrientation.NONE, RelOrientation.FRAME);
  const vertical = new SwFormatVertOrient(0, VertOrientation.NONE, RelOrientation.FRAME);
  const surround = new SwFormatSurround(WrapTextMode.RIGHT);
  try {
    const frame = doc
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        selection,
        new Graphic(decodeBase64(raster), "image/png", new Size(1440, 600)),
      );
    frame.SetFormatAttr(horizontal);
    frame.SetFormatAttr(vertical);
    frame.SetFormatAttr(surround);
    return Buffer.from(await writeOdtDocument(doc, { title: "Wrapped graphic" }));
  } finally {
    surround.Dispose();
    vertical.Dispose();
    horizontal.Dispose();
    selection.Dispose();
    point.Dispose();
    doc.Dispose();
  }
}

test("rotating a wrapped graphic updates the shaped line while retaining the authored raster width", /** Exercises actual browser line positioning before and after a native graphic slot. @param fixtures - Browser fixtures. @param fixtures.page - Chromium editor. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "wrapped-graphic.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: await createRightWrapOdt(),
  });
  const fly = page.locator("[data-writer-graphic-fly]");
  const photo = fly.locator("img");
  const paragraph = page.getByRole("textbox").filter({ hasText: "Before image wrapping" }).first();
  const exclusion = fly.locator('[data-writer-graphic-wrap="left"]');
  await expect(exclusion).toHaveCSS("width", "96px");
  /** Measures the first line's glyph start in viewport coordinates. @returns Horizontal device position. */
  async function firstGlyph(): Promise<number> {
    return paragraph.evaluate(
      /** Reads actual browser line geometry. @param element - Mounted paragraph. @returns First glyph X. */
      (element) => {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        const text = walker.nextNode();
        if (!text) throw new Error("Expected shaped text.");
        const range = document.createRange();
        range.setStart(text, 0);
        range.setEnd(text, 1);
        return range.getBoundingClientRect().left;
      },
    );
  }
  const before = await firstGlyph();
  await photo.click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  const rotate = menu.getByRole("menuitem", { name: "Rotate or Flip" });
  await rotate.focus();
  await rotate.press("ArrowRight");
  await menu.getByRole("menuitem", { name: "Rotate 90° Left" }).click();
  await expect(exclusion).toHaveCSS("width", "68px");
  await expect(photo).toHaveCSS("width", "96px");
  expect(await firstGlyph()).toBeCloseTo(before - 28, 0);

  /** Measures the device position of the paragraph block. @returns Top in CSS pixels. */
  async function paragraphTop(): Promise<number> {
    return paragraph.evaluate(
      /** Reads the actual paragraph position. @param element - Mounted paragraph. @returns Top. */
      (element) => element.getBoundingClientRect().top,
    );
  }
  const beforeY = await paragraphTop();
  await photo.click({ button: "right" });
  const wrap = menu.getByRole("menuitem", { name: "Wrap", exact: true });
  await wrap.focus();
  await wrap.press("ArrowRight");
  await menu.getByRole("menuitemcheckbox", { name: "None", exact: true }).click();
  await expect(fly).toHaveCSS("height", "68px");
  await expect(exclusion).toHaveCount(0);
  expect(await paragraphTop()).toBeCloseTo(beforeY + 68, 0);
});
