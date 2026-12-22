/** @fileoverview Projects Writer row and column capture onto scrolling master and follow frames. */
import { WriterSelectionDrag } from "./writer-selection-drag";
import { writerHorizontalOrigin, writerRevealDelta } from "../presentation/writer-cursor-reveal";
import type { SwTableMousePoint } from "../../inc/fesh";
import type { SwTabFrame, SwTableMouseCell } from "../../source/core/layout/tabfrm";
import type { SwEditWin } from "../../source/uibase/docvw/edtwin";

/** Connects each master or follow frame to its mounted page for horizontal reveal. */
type TableFrames = ReadonlyMap<HTMLTableElement, SwTabFrame>;

/** Retains the pressed cell independently of the viewport origin during enhanced selection. */
export class WriterTableSelectionDrag extends WriterSelectionDrag {
  private readonly offset: SwTableMousePoint;

  /** Records a device hit relative to its canonical cell. @param canvas - Writer scroll port. @param edit - Native edit window. @param refresh - Measures live frames. @param start - Original mouse press. @param cell - Pressed cell. @param vertical - Travel along screen Y. */
  constructor(
    canvas: HTMLElement,
    private readonly edit: SwEditWin,
    private readonly refresh: () => TableFrames,
    start: SwTableMousePoint,
    private readonly cell: SwTableMouseCell,
    private readonly vertical: boolean,
  ) {
    super(canvas, start);
    this.offset = { x: start.x - cell.rect.left, y: start.y - cell.rect.top };
  }

  /** Gets signed overrun on the captured axis, in pixels. @returns Zero while inside. */
  protected outside(): number {
    const rect = this.canvas.getBoundingClientRect();
    const start = this.vertical
      ? rect.top + this.canvas.clientTop
      : rect.left + this.canvas.clientLeft;
    const size = this.vertical ? this.canvas.clientHeight : this.canvas.clientWidth;
    const value = this.vertical ? this.pointer.y : this.pointer.x;
    return size ? value - Math.max(start, Math.min(start + size, value)) : 0;
  }

  /** Reveals the first selected box as SwCursorShell::SelTableRowOrCol does for the table cursor point. @param frames - Measured table elements. @returns Nothing. */
  revealSelection(frames: TableFrames): void {
    if (!(this.vertical ? this.canvas.clientHeight : this.canvas.clientWidth)) return;
    const first = this.edit.GetView().GetWrtShell().GetTableSel()[0];
    if (!first) return;
    for (const [element, frame] of frames) {
      const box = frame.mouseGeometry?.cells.find(
        /** Excludes follow headers from the cursor projection. @param candidate - Measured cell. @returns Whether it owns the table cursor. */
        (candidate) => candidate.box === first && !candidate.repeatedHeadline,
      );
      if (!box) continue;
      if (this.vertical) {
        const { top, bottom, left, right } = box.rect;
        const origin = this.canvas.getBoundingClientRect().top + this.canvas.clientTop;
        const delta = writerRevealDelta(
          top - origin,
          bottom - top,
          this.canvas.clientHeight,
          right - left,
          this.canvas.clientWidth,
        );
        if (delta) this.canvas.scrollTop += delta;
      } else this.canvas.scrollLeft = this.columnOrigin(element, box);
      return;
    }
  }

  /** Uses the destination page and its own print margin. @param element - Mounted master or follow. @param cell - Projected column. @returns Desired canvas offset. */
  private columnOrigin(element: HTMLTableElement, cell: SwTableMouseCell): number {
    const { left, right } = cell.rect;
    return writerHorizontalOrigin(
      this.canvas,
      { left, width: right - left, height: cell.rect.bottom - cell.rect.top },
      this.canvas.scrollLeft,
      element,
    );
  }

  /** Restores the start in the current frame before projecting the destination. @param point - Mouse or adjacent content point. @returns Whether capture can continue. */
  protected extend(point = this.pointer): boolean {
    const frames = this.refresh();
    const shell = this.edit.GetView().GetWrtShell();
    const previous = shell.GetTableCrs()?.GetSelectedBoxes()[0];
    if (!this.project(point, frames)) return false;
    // On reentry the timer may have moved the anchor offscreen. Only follow
    // a new cursor box, otherwise the viewport snaps back to the original row.
    if (previous !== shell.GetTableCrs()?.GetSelectedBoxes()[0]) this.revealSelection(frames);
    return true;
  }

  /** Reprojects the stored press after scrolling. @param point - Current target. @param frames - Live table chain. @returns Whether the selection was accepted. */
  private project(point: SwTableMousePoint, frames: TableFrames): boolean {
    for (const frame of frames.values()) {
      const cell = frame.mouseGeometry?.cells.find(
        /** Excludes copies painted in follow headers. @param candidate - Mounted cell. @returns Original source hit. */
        (candidate) => candidate.box === this.cell.box && !candidate.repeatedHeadline,
      );
      if (!cell) continue;
      return this.edit.MouseMove(point, {
        x: cell.rect.left + this.offset.x,
        y: cell.rect.top + this.offset.y,
      });
    }
    return false;
  }

  /** Projects the pointer onto the next real box and follows its frame as SwCursorShell::UpdateCursor does. @param distance - Signed overrun on the captured axis. @returns Pixels per twip if another timer tick can move the view. */
  protected scroll(distance: number): number | undefined {
    if (!this.edit.HasTableCapture()) return;
    const frames = this.refresh();
    const table = this.cell.box.GetSttNd()?.FindTableNode()?.GetTable();
    if (!table) return;
    const direction = Math.sign(distance);
    const near = this.vertical ? "top" : "left";
    const far = this.vertical ? "bottom" : "right";
    const coordinate = this.vertical ? this.pointer.y : this.pointer.x;
    const size = this.vertical ? this.canvas.clientHeight : this.canvas.clientWidth;
    const start = coordinate - distance - (direction > 0 ? size : 0);
    let best: number | undefined;
    let target = coordinate;
    let delta = 0;
    let scale = 1 / 15;
    for (const [element, frame] of frames) {
      if (frame.GetTable() !== table || !frame.mouseGeometry) continue;
      const geometry = frame.mouseGeometry;
      const edge = this.vertical ? (geometry.selectionOnRight ? "right" : "left") : "top";
      for (const candidate of geometry.cells) {
        if (candidate.repeatedHeadline) continue;
        const rect = candidate.rect;
        // Project onto the same physical table edge as SelTableRowCol.
        if (rect[edge] !== geometry.rect[edge]) continue;
        const end = direction > 0 ? rect[far] : rect[near];
        const gap = (end - coordinate) * direction;
        // Beyond the last frame, clamp to the last real cell even when the
        // pointer has already travelled past its trailing edge.
        if (best !== undefined && (best >= 0 ? gap < 0 || gap >= best : gap < 0 && gap <= best))
          continue;
        const step = this.vertical
          ? writerRevealDelta(
              rect.top - start,
              rect.bottom - rect.top,
              size,
              rect.right - rect.left,
              this.canvas.clientWidth,
            )
          : this.columnOrigin(element, candidate) - this.canvas.scrollLeft;
        // TimerHandler falls through to Up/Down when the same box cannot
        // scroll any farther. Avoid bouncing back to the head of a tall row.
        if (step * direction < 0.5) continue;
        best = gap;
        target = end - direction * Math.min(1, (rect[far] - rect[near]) / 2);
        delta = step;
        scale = geometry.pixelsPerTwip ?? scale;
      }
    }
    const point = this.vertical ? { ...this.pointer, y: target } : { ...this.pointer, x: target };
    if (!this.project(point, frames) || !delta) return;
    const axis = this.vertical ? "scrollTop" : "scrollLeft";
    const origin = this.canvas[axis];
    this.canvas[axis] += delta;
    return this.canvas[axis] === origin ? undefined : scale;
  }
}
