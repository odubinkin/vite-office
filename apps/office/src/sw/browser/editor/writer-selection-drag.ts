/** @fileoverview Shares SwEditWin LeaveArea, EnterArea and JustifyAreaTimer between selection modes. */
import { getWriterCaretRect, writerRevealDelta } from "../presentation/writer-cursor-reveal";
import type { SwTableMousePoint } from "../../inc/fesh";

/** Keeps one physical pointer and one timer per gesture. */
export abstract class WriterSelectionDrag {
  private timer: number | undefined;
  private calls = 0;

  /** Starts a captured gesture. @param canvas - Writer viewport. @param pointer - Initial client position. */
  constructor(
    protected readonly canvas: HTMLElement,
    protected pointer: SwTableMousePoint,
  ) {}

  /** Measures overrun in device pixels. @returns Zero inside. */
  protected abstract outside(): number;
  /** Applies an in-window hit. @param point - Pointer. @returns Whether the selection was updated. */
  protected abstract extend(point: SwTableMousePoint): boolean;
  /** Advances a stationary drag. @param distance - Signed overrun. @param delay - Current interval. @returns Device scale while scrolling can continue. */
  protected abstract scroll(distance: number, delay: number): number | undefined;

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
    this.extend(this.pointer);
  }

  /** Schedules one native selection tick. @param delay - Delay in milliseconds. @returns Nothing. */
  private schedule(delay: number): void {
    this.timer = this.canvas.ownerDocument.defaultView?.setTimeout(
      /** Advances the viewport while the physical pointer remains stationary. @returns Nothing. */
      () => {
        this.timer = undefined;
        const distance = this.outside();
        if (!distance || !this.canvas.isConnected) return;
        const scale = this.scroll(distance, this.calls ? delay : 800);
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

/** Extends a character, word or sentence selection across the paged canvas. */
export class WriterTextSelectionDrag extends WriterSelectionDrag {
  /** Captures the original selection unit. @param canvas - Writer viewport. @param host - Editing root. @param pointer - Initial hit. @param hit - Extends the current range. */
  constructor(
    canvas: HTMLElement,
    private readonly host: HTMLElement,
    pointer: SwTableMousePoint,
    private readonly hit: (point: SwTableMousePoint) => boolean,
  ) {
    super(canvas, pointer);
  }

  /** Gets the visible text area. @returns Clip origin. */
  private origin() {
    const rect = this.canvas.getBoundingClientRect();
    return { x: rect.left + this.canvas.clientLeft, y: rect.top + this.canvas.clientTop };
  }

  /** Measures the largest overrun in either axis. @returns Device pixels. */
  protected outside(): number {
    const { x, y } = this.origin();
    return Math.max(
      0,
      x - this.pointer.x,
      this.pointer.x - x - this.canvas.clientWidth,
      y - this.pointer.y,
      this.pointer.y - y - this.canvas.clientHeight,
    );
  }

  /** Extends to a visible point. @param point - Client position. @returns Whether text was hit. */
  protected extend(point: SwTableMousePoint) {
    return this.hit(point);
  }

  /** Projects one twentieth of a screen past the edge as SwEditWin::TimerHandler does. @param distance - Mouse overrun. @param delay - Current interval. @returns Scale for the next timer tick. */
  protected scroll(distance: number, delay: number) {
    const { canvas } = this;
    const { x, y } = this.origin();
    const height = canvas.clientHeight;
    const width = canvas.clientWidth;
    const old = canvas.scrollTop;
    const left = canvas.scrollLeft;
    const dx = this.pointer.x - Math.max(x, Math.min(x + width, this.pointer.x));
    if (dx) canvas.scrollLeft += dx + Math.sign(dx) * width * 0.3;
    const down = this.pointer.y > y + height;
    const direction = down ? 1 : -1;
    const step = height / 20;
    const target = (down ? y + height : y) + direction * step;
    // Native caret hit testing in the browser is limited to the visible clip.
    // Expose the projected line before measuring its actual cursor rectangle.
    canvas.scrollTop = old + direction * step * 2;
    const clientY = Math.max(y + 1, Math.min(y + height - 1, target - (canvas.scrollTop - old)));
    const clientX = Math.max(
      x + 1,
      Math.min(x + width - 1, this.pointer.x - (canvas.scrollLeft - left)),
    );
    const caret = this.extend({ x: clientX, y: clientY })
      ? getWriterCaretRect(this.host)
      : undefined;
    if (caret) {
      const overrun = down
        ? caret.bottom - y - height + canvas.scrollTop - old
        : y - caret.top + old - canvas.scrollTop;
      if (overrun > 0) {
        // SwView::CalcPt uses the caret overrun again as the margin during selection.
        const margin =
          delay < 100 ? height * 0.6 : delay < 400 ? Math.min(height * 0.3, overrun) : overrun;
        canvas.scrollTop =
          old + direction * (overrun + Math.min(margin, Math.max(0, height - caret.height)));
      }
      canvas.scrollLeft =
        left + writerRevealDelta(caret.left - x + canvas.scrollLeft - left, caret.width, width);
    }
    if ((canvas.scrollTop === old && canvas.scrollLeft === left) || !distance) return;
    const page = this.host.querySelector<HTMLElement>("[data-writer-page]");
    const pageWidth = page && parseFloat(page.style.width);
    return page && pageWidth ? page.getBoundingClientRect().width / (pageWidth * 15) : 1 / 15;
  }
}
