/** @fileoverview Projects Writer row and column capture onto scrolling master and follow frames. */
import { writerRevealDelta } from "../presentation/writer-cursor-reveal";
import type { SwTableMousePoint } from "../../inc/fesh";
import type { SwTabFrame, SwTableMouseCell } from "../../source/core/layout/tabfrm";
import type { SwEditWin } from "../../source/uibase/docvw/edtwin";

/** Retains the pressed cell independently of the viewport origin during enhanced selection. */
export class WriterTableSelectionDrag {
  private timer: number | undefined;
  private calls = 0;
  private pointer: SwTableMousePoint;
  private readonly offset: SwTableMousePoint;

  /** Records a device hit relative to its canonical cell. @param canvas - Writer scroll port. @param edit - Native edit window. @param refresh - Measures live frames. @param start - Original mouse press. @param cell - Pressed cell. @param vertical - Travel along screen Y. */
  constructor(
    private readonly canvas: HTMLElement,
    private readonly edit: SwEditWin,
    private readonly refresh: () => Iterable<SwTabFrame>,
    start: SwTableMousePoint,
    private readonly cell: SwTableMouseCell,
    private readonly vertical: boolean,
  ) {
    this.pointer = start;
    this.offset = { x: start.x - cell.rect.left, y: start.y - cell.rect.top };
  }

  /** Implements EnterArea and releases the timer on capture loss. @returns Nothing. */
  stop(): void {
    this.canvas.ownerDocument.defaultView?.clearTimeout(this.timer);
    this.timer = undefined;
    this.calls = 0;
  }

  /** Tracks a physical pointer, delaying motion outside the window until TimerHandler. @param point - Client position. @returns Nothing. */
  move(point: SwTableMousePoint): void {
    this.pointer = point;
    if (this.outside() !== 0) {
      // LeaveArea resets acceleration without restarting an active timer.
      this.calls = 0;
      if (this.timer === undefined) this.schedule(800);
      return;
    }
    this.stop();
    this.extend();
  }

  /** Gets signed overrun on the captured axis, in pixels. @returns Zero while inside. */
  private outside(): number {
    const rect = this.canvas.getBoundingClientRect();
    const start = this.vertical
      ? rect.top + this.canvas.clientTop
      : rect.left + this.canvas.clientLeft;
    const size = this.vertical ? this.canvas.clientHeight : this.canvas.clientWidth;
    const value = this.vertical ? this.pointer.y : this.pointer.x;
    return size ? value - Math.max(start, Math.min(start + size, value)) : 0;
  }

  /** Restores the start in the current frame before projecting the destination. @param point - Mouse or adjacent content point. @param frames - Freshly measured table frames. @returns Whether capture can continue. */
  private extend(point = this.pointer, frames = this.refresh()): boolean {
    for (const frame of frames) {
      const cell = frame.mouseGeometry?.cells.find(
        /** Excludes copies painted in follow headers. @param candidate - Mounted cell. @returns Original source hit. */
        (candidate) => candidate.box === this.cell.box && !candidate.repeatedHeadline,
      );
      if (!cell) continue;
      this.edit.MouseMove(point, {
        x: cell.rect.left + this.offset.x,
        y: cell.rect.top + this.offset.y,
      });
      return true;
    }
    return false;
  }

  /** Projects the pointer onto the next real box and follows its frame as SwCursorShell::UpdateCursor does. @param distance - Signed overrun on the captured axis. @returns Pixels per twip if another timer tick can move the view. */
  private scroll(distance: number): number | undefined {
    const frames = Array.from(this.refresh());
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
    for (const frame of frames) {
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
        const step = writerRevealDelta(rect[near] - start, rect[far] - rect[near], size);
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
    if (!this.extend(point, frames) || !delta) return;
    const axis = this.vertical ? "scrollTop" : "scrollLeft";
    const origin = this.canvas[axis];
    this.canvas[axis] += delta;
    return this.canvas[axis] === origin ? undefined : scale;
  }

  /** Schedules one native selection tick. @param delay - Delay in milliseconds. @returns Nothing. */
  private schedule(delay: number): void {
    this.timer = this.canvas.ownerDocument.defaultView?.setTimeout(
      /** Advances the viewport while the physical pointer remains stationary. @returns Nothing. */
      () => {
        this.timer = undefined;
        const distance = this.outside();
        if (!distance || !this.edit.HasTableCapture() || !this.canvas.isConnected) return;
        const scale = this.scroll(distance);
        if (!scale) return;
        // SwEditWin::JustifyAreaTimer accelerates after five calls using the logical overrun.
        const min = /Win/.test(this.canvas.ownerDocument.defaultView?.navigator.platform ?? "")
          ? 20
          : 40;
        this.schedule(++this.calls < 5 ? 800 : Math.max(min, 800 - Math.abs(distance) / scale));
      },
      delay,
    );
  }
}
