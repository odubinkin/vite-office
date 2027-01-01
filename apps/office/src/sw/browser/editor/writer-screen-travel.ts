/** @fileoverview Adapts SwView page offsets and SwWrtShell's reversible page cursor to painted Writer frames. */
import { SwTextCursor } from "../../source/core/text/itrtxt";
import { getWriterCaretRect } from "../presentation/writer-cursor-reveal";
import { writerLineTarget } from "./writer-geometry";
import { measureWriterCursorTextLines } from "./writer-line-measurement";
import { getWriterTextCaretPoint } from "./writer-selection";
import type { WriterCursorPosition } from "./writer-selection-types";

/** A successful page move keeps the original cursor and its document coordinates. */
interface SavedCursor {
  readonly before: WriterCursorPosition;
  readonly after: WriterCursorPosition;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly windowHeight: number;
  readonly offset: number;
  readonly generation: number;
}

/** Compares projected positions across a React paint. @param a - First endpoint. @param b - Second endpoint. @returns Whether they are the same position. */
function samePoint(a: WriterCursorPosition, b: WriterCursorPosition): boolean {
  return a.paragraphId === b.paragraphId && a.offset === b.offset;
}

/** Finds the nearest body frame in the requested direction, bypassing repeated headers. @param host - Editing surface. @param x - Client column. @param y - Client row. @param down - Prefer subsequent content in a gap. @returns Frame and constrained row. */
function contentAt(host: HTMLElement, x: number, y: number, down: boolean) {
  const pages = host.querySelectorAll<HTMLElement>("[data-writer-page]");
  let start = 0;
  while (start < pages.length - 1 && pages.item(start).getBoundingClientRect().bottom < y) start++;
  let fallback: HTMLElement | undefined;
  for (let index = start; index >= 0 && index < pages.length; index += down ? 1 : -1) {
    let best: HTMLElement | undefined;
    let distance = Infinity,
      side = Infinity;
    for (const frame of pages
      .item(index)
      .querySelectorAll<HTMLElement>("[data-writer-paragraph-id]")) {
      if (
        frame.closest(
          '[data-writer-page-story],[data-writer-fly-frame],[data-writer-repeated-headline="true"]',
        )
      )
        continue;
      const box = frame.getBoundingClientRect();
      if (!box.height) continue;
      if (down || !fallback) fallback = frame;
      if (down ? box.bottom < y : box.top > y) continue;
      const dy = Math.max(0, box.top - y, y - box.bottom),
        dx = Math.max(0, box.left - x, x - box.right);
      if (dy < distance || (dy === distance && dx < side)) {
        best = frame;
        distance = dy;
        side = dx;
      }
    }
    if (best) return best;
  }
  return fallback;
}

/** Reapplies the original X after GetNextPrevContentPos found a content ordinate.
 * SwCellFrame resolves empty space inside the hit cell against that cell's own text.
 * @param candidate - Frame supplying the vertical coordinate.
 * @param x - Original document column projected to the client.
 * @param row - Admitted screen ordinate.
 * @returns Text frame and inline hit coordinate.
 */
function tableHit(candidate: HTMLElement, x: number, row: number) {
  const fallback = { frame: candidate, x };
  let table = candidate.closest("[data-writer-table-node]");
  if (!table) return fallback;
  const bounds = candidate.getBoundingClientRect();
  if (x >= bounds.left && x < bounds.right) return fallback;
  // The ordinate may come from a nested table in the adjacent column.
  for (
    let parent = table.parentElement?.closest("[data-writer-table-node]");
    parent;
    parent = parent.parentElement?.closest("[data-writer-table-node]")
  )
    table = parent;
  let cell: HTMLElement | undefined;
  for (const box of table.querySelectorAll<HTMLElement>("[data-writer-table-box]")) {
    if (
      box.closest(
        '[data-writer-page-story],[data-writer-fly-frame],[data-writer-repeated-headline="true"]',
      )
    )
      continue;
    const rect = box.getBoundingClientRect();
    if (
      x >= rect.left &&
      x < rect.right &&
      row >= rect.top &&
      row < rect.bottom &&
      (!cell || cell.contains(box))
    )
      cell = box;
  }
  if (!cell) return fallback;
  let best: HTMLElement | undefined;
  let distance = Infinity;
  for (const text of cell.querySelectorAll<HTMLElement>("[data-writer-paragraph-id]")) {
    if (text.closest("[data-writer-table-box]") !== cell) continue;
    const rect = text.getBoundingClientRect();
    if (!rect.height) continue;
    const delta = Math.max(0, rect.top - row, row - rect.bottom);
    if (delta < distance) {
      best = text;
      distance = delta;
    }
  }
  if (!best) return fallback;
  const box = best.getBoundingClientRect();
  // SwLayoutFrame::GetContentPos snaps above and below text to the
  // first and last printable positions, respectively.
  if (
    distance &&
    best.ownerDocument.defaultView?.getComputedStyle(best).writingMode === "horizontal-tb"
  ) {
    const atEnd = row > box.bottom;
    x = atEnd !== (best.dir === "rtl") ? box.right : box.left;
  }
  return { frame: best, x };
}

/** Resolves the nearest measured line and reuses arrow navigation for the visual column. @param frame - Body or table paragraph. @param x - Client column. @param y - Target row. @returns Writer position in the hit paragraph. */
function screenTarget(frame: HTMLElement, x: number, y: number) {
  const box = frame.getBoundingClientRect();
  const row = Math.min(box.bottom, Math.max(box.top, y));
  const mode =
    frame.ownerDocument.defaultView?.getComputedStyle(frame).writingMode || "horizontal-tb";
  const vertical = mode !== "horizontal-tb";
  const reverse = mode.endsWith("-rl");
  const lines = measureWriterCursorTextLines(frame);
  const origin = Number(frame.dataset.writerFragmentStart ?? 0);
  let low = 0,
    high = lines.length;
  const range = frame.ownerDocument.createRange();
  while (low + 1 < high) {
    const mid = (low + high) >> 1;
    const caret = getWriterTextCaretPoint(frame, (lines[mid]?.start ?? origin) - origin);
    range.setStart(caret.node, caret.offset);
    range.collapse(true);
    const rects = range.getClientRects();
    const rect = rects[rects.length - 1];
    if (rect && (vertical ? (reverse ? rect.right < x : rect.left > x) : rect.top > row))
      high = mid;
    else low = mid;
  }
  return writerLineTarget(frame, lines[low], vertical ? row : x);
}

/** Retains only the active sequence of screen moves. */
export class WriterScreenTravel {
  private readonly stack: SavedCursor[] = [];
  /** Discards a sequence after any unrelated input. */
  reset(): void {
    this.stack.length = 0;
  }
  /** Moves one screen, reversing a previous step when its saved point is still in the return viewport. @param host - Mounted body. @param point - Active selection focus. @param down - Direction. @param generation - Current document generation. @param constrain - Apply Writer selection limits to new and restored hits. @returns New point, null for a consumed scroll, or undefined without device geometry. */
  move(
    host: HTMLElement,
    point: WriterCursorPosition,
    down: boolean,
    generation: number,
    constrain?: (hit: WriterCursorPosition) => WriterCursorPosition | undefined,
  ): WriterCursorPosition | null | undefined {
    const canvas = host.closest<HTMLElement>('[data-layout-mode="paged"]');
    const caret = getWriterCaretRect(host, !SwTextCursor.IsRightMargin());
    if (!canvas?.clientHeight || !caret) return;
    const clip = canvas.getBoundingClientRect();
    const top = clip.top + canvas.clientTop,
      left = clip.left + canvas.clientLeft;
    const height = canvas.clientHeight,
      bottom = top + height,
      width = canvas.clientWidth,
      right = left + width;
    // SwView::OuterResizePixel invalidates the whole page cursor stack on resize.
    // Entering a table can show a contextual toolbar and shorten the canvas
    // during the move itself. Keep the return position across that transition.
    const windowHeight = canvas.ownerDocument.defaultView?.innerHeight ?? height;
    let saved = this.stack.at(-1);
    if (
      saved &&
      (saved.width !== width ||
        saved.windowHeight !== windowHeight ||
        saved.generation !== generation ||
        !samePoint(point, saved.after))
    ) {
      this.reset();
      saved = undefined;
    }
    // SwView halves its 30 percent scroll allowance in integer twips.
    const margin = Math.floor(height * 15 * 0.15) / 15;
    const step = height - margin;
    if (down) {
      // SwView::GetPageScrollDownOffset compares against the document, excluding
      // the canvas border. A step beyond it leaves no positive scroll distance.
      const documentHeight = host.getBoundingClientRect().height;
      if (height > documentHeight || canvas.scrollTop + step > documentHeight) return null;
    }
    const offset = down
      ? step - (caret.bottom > bottom - margin ? margin : 0)
      : -step + (caret.top < top + margin ? margin : 0);
    if (!down && !canvas.scrollTop) return null;
    if (saved && Math.sign(saved.offset) !== Math.sign(offset)) {
      const oldY = saved.y - canvas.scrollTop + saved.offset,
        oldX = saved.x - canvas.scrollLeft;
      if (oldY >= 0 && oldY <= height && oldX >= 0 && oldX <= width) {
        this.stack.pop();
        return constrain ? (constrain(saved.before) ?? null) : saved.before;
      }
      this.reset();
    }
    const visible =
      caret.top < bottom && caret.bottom > top && caret.left < right && caret.right >= left;
    const x = caret.left + caret.width / 2,
      center = caret.top + caret.height / 2;
    const y = (visible ? center : top + height / 2) + offset;
    const frame = contentAt(host, x, y, down);
    const bounds = frame?.getBoundingClientRect();
    const row = bounds ? Math.min(bounds.bottom, Math.max(bounds.top, y)) : y;
    const hit = frame && tableHit(frame, x, row);
    const target = hit && screenTarget(hit.frame, hit.x, row);
    const end = target && (constrain ? constrain(target) : target);
    if (
      !end ||
      samePoint(point, end) ||
      row < top + offset ||
      row > bottom + offset ||
      x < left ||
      x > right
    ) {
      this.reset();
      canvas.scrollTop += down ? step : -step;
      return null;
    }
    this.stack.push({
      before: point,
      after: end,
      x: x - left + canvas.scrollLeft,
      y: center - top + canvas.scrollTop,
      width,
      windowHeight,
      offset,
      generation,
    });
    return end;
  }
}
