/** @fileoverview Browser pointer capture and keyboard access for the Calc formula bar splitter. */
import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import {
  FORMULA_BAR_MAX_LINES,
  FORMULA_BAR_MIN_LINES,
} from "../../source/ui/view/viewdata.formula-bar";
import type { CalcInputWindow } from "../controller/calc-input-window";

/** Vertical extent of one extra line in the browser input view. */
export const FORMULA_BAR_LINE_HEIGHT = 20;

/** Provides ScInputWindow's bottom resize edge. @param props - Active view height and its owner. @returns Focusable splitter. */
export function ScInputBarResize({
  lines,
  inputWindow,
}: {
  readonly lines: number;
  readonly inputWindow: CalcInputWindow;
}): React.JSX.Element {
  const drag = useRef<{ id: number; y: number; lines: number; maximum: number } | null>(null);

  /** Starts a pointer resize, reserving at least one worksheet row. @param event - Native pointer. @returns Nothing. */
  function start(event: PointerEvent<HTMLDivElement>): void {
    if (event.button !== 0 || drag.current) return;
    const target = event.currentTarget;
    const grid = target.closest('[aria-label="Calc workspace"]')?.querySelector('[role="grid"]');
    const available = grid?.getBoundingClientRect().height ?? 0;
    const maximum = available
      ? lines +
        Math.floor(Math.max(0, available - FORMULA_BAR_LINE_HEIGHT) / FORMULA_BAR_LINE_HEIGHT)
      : FORMULA_BAR_MAX_LINES;
    drag.current = { id: event.pointerId, y: event.clientY, lines, maximum };
    event.preventDefault();
    target.setPointerCapture(event.pointerId);
  }

  /** Requests whole-line changes while the pointer remains captured. @param event - Native pointer. @returns Nothing. */
  function move(event: PointerEvent<HTMLDivElement>): void {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    const delta = (event.clientY - start.y) / FORMULA_BAR_LINE_HEIGHT;
    const offset = Math.sign(delta) * Math.floor(Math.abs(delta) + 0.3);
    inputWindow.SetLines(Math.min(start.lines + offset, start.maximum));
  }

  /** Clears the resize after capture ends. @param event - Native pointer. @returns Nothing. */
  function stop(event: PointerEvent<HTMLDivElement>): void {
    if (event.pointerId === drag.current?.id) drag.current = null;
  }

  /** Moves the horizontal splitter up or down by one line. @param event - Focused splitter key. @returns Nothing. */
  function key(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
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
