/** @fileoverview Checks SwView::CalcPt left clipping at device scale. */
import { expect, it } from "vitest";
import { writerHorizontalOrigin } from "./writer-cursor-reveal";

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
