/** @fileoverview Verifies Writer text autoscroll against device geometry and native timer intervals. */
import { expect, it, vi } from "vitest";
import { WriterTextSelectionDrag } from "./writer-selection-drag";

it("uses the projected caret overrun, fast margin and reset on direction reversal", /** Checks TimerHandler and CalcPt for a physical pointer at 150 percent zoom. @returns Nothing. */ () => {
  const canvas = document.createElement("div");
  const host = document.createElement("article");
  const page = document.createElement("p");
  page.dataset.writerPage = "1";
  page.style.width = "600px";
  page.textContent = "text";
  page.getBoundingClientRect = () => new DOMRect(0, 0, 900, 1000);
  host.append(page);
  canvas.append(host);
  document.body.append(canvas);
  Object.defineProperties(canvas, { clientHeight: { value: 400 }, clientWidth: { value: 500 } });
  document.getSelection()?.collapse(page, 0);
  const range = document.createRange();
  let y = 0;
  range.getBoundingClientRect = () => new DOMRect(20, y - 10, 1, 20);
  const create = vi.spyOn(document, "createRange").mockReturnValue(range);
  const drag = new WriterTextSelectionDrag(
    canvas,
    host,
    { x: 20, y: 100 },
    /** Measures the projected caret. @param point - Hit position. @returns Successful projection. */
    (point) => {
      y = point.y;
      return true;
    },
  );
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  try {
    drag.move({ x: 20, y: 475 });
    vi.advanceTimersByTime(4000);
    expect(y).toBe(380);
    expect(canvas.scrollTop).toBe(300);
    // 75 device pixels are 750 twips. The sixth tick has a 50 ms delay.
    vi.advanceTimersByTime(49);
    expect(canvas.scrollTop).toBe(300);
    vi.advanceTimersByTime(1);
    expect(canvas.scrollTop).toBe(570);
    drag.move({ x: 20, y: -75 });
    vi.advanceTimersByTime(50);
    expect(y).toBe(20);
    expect(canvas.scrollTop).toBe(510);
    drag.move({ x: 20, y: 200 });
    vi.advanceTimersByTime(1600);
    expect(canvas.scrollTop).toBe(510);
    expect(y).toBe(200);
  } finally {
    drag.stop();
    vi.useRealTimers();
    create.mockRestore();
    canvas.remove();
  }
});
