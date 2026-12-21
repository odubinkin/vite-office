/** @fileoverview Browser pointer capture and keyboard access for the Calc formula bar splitter. */
import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import {
  FORMULA_BAR_MAX_LINES,
  FORMULA_BAR_MIN_LINES,
} from "../../source/ui/view/viewdata.formula-bar";
import type { CalcInputWindow } from "../controller/calc-input-window";

/** Vertical extent of one extra line in the browser input view. */
export const FORMULA_BAR_LINE_HEIGHT = 20;

// ScInputWindow::MouseMove uses the toolbox height, independently of the editor font.
const toolboxHeight = 22;
const threshold = Math.trunc(toolboxHeight * 0.7);

/** Provides ScInputWindow's bottom resize edge. @param props - Active view height and its owner. @returns Focusable splitter. */
export function ScInputBarResize({
  lines,
  inputWindow,
}: {
  readonly lines: number;
  readonly inputWindow: CalcInputWindow;
}): React.JSX.Element {
  const drag = useRef<{ id: number; y: number; maxY: number } | null>(null);

  /** Reserves the native toolbox allowance beneath the resized input. @param target - Splitter. @returns Remaining pixels before the worksheet limit. */
  function available(target: HTMLElement): number {
    const grid = target.closest('[aria-label="Calc workspace"]')?.querySelector('[role="grid"]');
    return grid?.clientHeight
      ? inputWindow.GetGridHeight(grid.clientHeight) - toolboxHeight
      : Infinity;
  }

  /** Starts a pointer resize, reserving at least one worksheet row. @param event - Native pointer. @returns Nothing. */
  function start(event: PointerEvent<HTMLDivElement>): void {
    if (event.button !== 0 || drag.current) return;
    const target = event.currentTarget;
    const y = target.getBoundingClientRect().bottom;
    drag.current = { id: event.pointerId, y, maxY: y + available(target) };
    event.preventDefault();
    target.setPointerCapture(event.pointerId);
  }

  /** Requests whole-line changes while the pointer remains captured. @param event - Native pointer. @returns Nothing. */
  function move(event: PointerEvent<HTMLDivElement>): void {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    // Native VCL warps the pointer to the new edge. Keep that origin virtually
    // so a single event never skips rows and reversing a drag has the same threshold.
    const delta = event.clientY - start.y;
    if (Math.abs(delta) <= threshold) return;
    if (delta > 0 && event.currentTarget.getBoundingClientRect().bottom + delta >= start.maxY) {
      start.y = event.clientY;
      return;
    }
    start.y = event.clientY;
    inputWindow.SetLines(lines + Math.sign(delta));
  }

  /** Clears the resize after capture ends. @param event - Native pointer. @returns Nothing. */
  function stop(event: PointerEvent<HTMLDivElement>): void {
    if (event.pointerId === drag.current?.id) drag.current = null;
  }

  /** Moves the horizontal splitter up or down by one line. @param event - Focused splitter key. @returns Nothing. */
  function key(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    if (event.key === "ArrowDown" && available(event.currentTarget) <= threshold + 1) return;
    inputWindow.SetLines(lines + (event.key === "ArrowUp" ? -1 : 1));
  }

  return (
    <div
      role="separator"
      aria-label="Resize formula bar"
      aria-orientation="horizontal"
      aria-valuemin={FORMULA_BAR_MIN_LINES}
      aria-valuemax={FORMULA_BAR_MAX_LINES}
      aria-valuenow={lines}
      tabIndex={0}
      className="absolute inset-x-0 bottom-0 z-10 h-1 cursor-ns-resize touch-none focus-visible:bg-indigo-400"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      onKeyDown={key}
    />
  );
}
