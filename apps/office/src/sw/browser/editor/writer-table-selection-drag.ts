/** @fileoverview Projects Writer row and column capture onto scrolling master and follow frames. */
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

  /** Schedules one native selection tick. @param delay - Delay in milliseconds. @returns Nothing. */
  private schedule(delay: number): void {
    this.timer = this.canvas.ownerDocument.defaultView?.setTimeout(
      /** Advances the viewport while the physical pointer remains stationary. @returns Nothing. */
      () => {
        this.timer = undefined;
        const distance = this.outside();
        if (!distance || !this.edit.HasTableCapture() || !this.canvas.isConnected) return;
        const axis = this.vertical ? "scrollTop" : "scrollLeft";
        const frames = Array.from(this.refresh());
        const table = this.cell.box.GetSttNd()?.FindTableNode()?.GetTable();
        const direction = Math.sign(distance);
        const near = this.vertical ? "top" : "left";
        const far = this.vertical ? "bottom" : "right";
        const coordinate = this.vertical ? this.pointer.y : this.pointer.x;
        let advance = Infinity;
        let scale = 1 / 15;
        // GetNextPrevContentPos skips repeated headings and gaps between
        // page frames. Seek the first real cell reaching the pointer.
        for (const frame of frames) {
          if (frame.GetTable() !== table || !frame.mouseGeometry) continue;
          const geometry = frame.mouseGeometry;
          scale = geometry.pixelsPerTwip ?? scale;
          for (const candidate of geometry.cells) {
            if (candidate.repeatedHeadline) continue;
            const rect = candidate.rect;
            const edge = direction > 0 ? rect[far] : rect[near];
            const delta = (edge - coordinate) * direction;
            if (delta >= 0) advance = Math.min(advance, delta);
          }
        }
        if (!Number.isFinite(advance)) {
          this.extend(this.pointer, frames);
          return;
        }
        const target = coordinate + direction * Math.max(0, advance - 1);
        const point = this.vertical
          ? { ...this.pointer, y: target }
          : { ...this.pointer, x: target };
        if (!this.extend(point, frames)) return;
        const origin = this.canvas[axis];
        this.canvas[axis] += direction * Math.ceil(Math.abs(distance) + advance);
        if (this.canvas[axis] === origin) return;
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
