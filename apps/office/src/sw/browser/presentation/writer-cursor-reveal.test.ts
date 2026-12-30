/** @fileoverview Checks SwView::CalcPt left clipping at device scale. */
import { expect, it } from "vitest";
import {
  getWriterCaretRect,
  writerHorizontalOrigin,
  writerRevealArea,
  writerRevealDelta,
} from "./writer-cursor-reveal";

it("limits leftward travel to the zoomed print margin and allows protruding text", /** Checks a 150 percent page after a provisional scroll for pointer hit testing. @returns Nothing. */ () => {
  const canvas = document.createElement("div");
  const page = document.createElement("section");
  const node = document.createTextNode("target");
  page.dataset.writerPage = "2";
  page.style.width = "800px";
  page.style.paddingLeft = "80px";
  page.append(node);
  canvas.append(page);
  Object.defineProperty(canvas, "clientWidth", { value: 400 });
  canvas.scrollLeft = 100;
  canvas.getBoundingClientRect = () => new DOMRect(10, 0, 400, 400);
  page.getBoundingClientRect = () => new DOMRect(-50, 0, 1200, 1600);
  // Printed area begins at 160 in canvas coordinates. The 370 twip gap is 37 pixels.
  expect(writerHorizontalOrigin(canvas, new DOMRect(70, 0, 1, 20), 260, node)).toBe(123);
  // Left of the printed area, keep just the 30 twip clearance.
  expect(writerHorizontalOrigin(canvas, new DOMRect(10, 0, 1, 20), 260, node)).toBe(97);
  // Away from the margin, keep 30 percent of the visible width.
  expect(writerHorizontalOrigin(canvas, new DOMRect(210, 0, 1, 20), 360, node)).toBe(180);
  // Do not move a visible caret even when the hit test temporarily changed the viewport.
  expect(writerHorizontalOrigin(canvas, new DOMRect(210, 0, 1, 20), 260, node)).toBe(260);
});

it.each([
  ["vertical-rl", "ltr", "start", 40],
  ["sideways-lr", "ltr", "start", 100],
  ["sideways-lr", "rtl", "start", 40],
  ["vertical-rl", "ltr", "end", 110],
  ["vertical-rl", "ltr", "center", 75],
] as const)(
  "positions the empty %s %s caret at %s along the scaled inline axis",
  /** Checks an empty cell with a 5px indent at 200% zoom. @param mode - Writing mode. @param direction - Text direction. @param alignment - Paragraph alignment. @param top - Expected caret ordinate. @returns Nothing. */ (
    mode,
    direction,
    alignment,
    top,
  ) => {
    const paragraph = document.createElement("p");
    paragraph.dataset.writerParagraphId = "empty";
    paragraph.style.writingMode = mode;
    paragraph.style.direction = direction;
    paragraph.style.textAlign = alignment;
    paragraph.style.textIndent = "5px";
    Object.defineProperty(paragraph, "offsetHeight", { value: 40 });
    paragraph.getBoundingClientRect = () => new DOMRect(10, 30, 24, 80);
    document.body.append(paragraph);
    const selection = document.getSelection();
    try {
      selection?.collapse(paragraph, 0);
      expect(getWriterCaretRect(paragraph)).toMatchObject({ left: 10, top, width: 24, height: 0 });
    } finally {
      selection?.removeAllRanges();
      paragraph.remove();
    }
  },
);

it("uses both frame dimensions when calculating SwView scroll margins", /** Checks clipped, visible and oversized axes at the native 30 percent boundary. @returns Nothing. */ () => {
  expect(writerRevealDelta(380, 40, 400, 210, 300)).toBe(140);
  expect(writerRevealDelta(380, 40, 400, 211, 300)).toBe(200);
  expect(writerRevealDelta(-10, 40, 400, 450, 300)).toBe(-190);
  expect(writerRevealDelta(20, 40, 400, 450, 300)).toBe(0);
  expect(writerRevealDelta(-90, 500, 400, 40, 300)).toBe(-90);
  expect(writerRevealDelta(60, 500, 400, 40, 300)).toBe(60);
  const canvas = document.createElement("div");
  Object.defineProperties(canvas, { clientWidth: { value: 400 }, clientHeight: { value: 300 } });
  expect(writerHorizontalOrigin(canvas, new DOMRect(380, 0, 40, 450))).toBe(200);
});

it("uses the larger space around Find and Replace and prefers the top on a tie", /** Checks SwView::Scroll for a covered caret and a clipped destination. @returns Nothing. */ () => {
  const clip = new DOMRect(20, 100, 800, 600);
  const caret = new DOMRect(500, 350, 0, 20);
  expect(writerRevealArea(clip, caret, new DOMRect(400, 200, 500, 200))).toMatchObject({
    top: 400,
    height: 300,
  });
  expect(writerRevealArea(clip, caret, new DOMRect(400, 300, 500, 200))).toMatchObject({
    top: 100,
    height: 200,
  });
  const beside = new DOMRect(100, 350, 0, 20);
  const dialog = new DOMRect(400, 300, 500, 350);
  expect(writerRevealArea(clip, beside, dialog)).toBe(clip);
  expect(writerRevealArea(clip, new DOMRect(100, 900, 0, 20), dialog)).toMatchObject({
    top: 100,
    height: 200,
  });
  expect(writerRevealArea(clip, caret, new DOMRect(400, 50, 500, 800))).toBe(clip);
  expect(writerRevealArea(clip, caret, new DOMRect(820, 200, 500, 200))).toBe(clip);
});
