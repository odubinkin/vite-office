/** @fileoverview Checks SwView::CalcPt left clipping at device scale. */
import { expect, it } from "vitest";
import { getWriterCaretRect, writerHorizontalOrigin } from "./writer-cursor-reveal";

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
