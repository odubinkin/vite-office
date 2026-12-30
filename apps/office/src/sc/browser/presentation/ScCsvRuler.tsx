/** @fileoverview Native web ruler for the Calc fixed-width import preview. */
import { insertSplit, removeSplit, moveSplit, type CsvColumn } from "./csv-splits";
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/** One fixed-width split drag, with the initial state for toggling or cancellation. */
interface SplitDrag {
  readonly original: readonly CsvColumn[];
  live: readonly CsvColumn[];
  current: number;
  readonly start: number;
  moved: boolean;
}

/** Native visual-column ruler for the fixed-width preview. @param props - Visual width, split positions and their update port. @returns Ruler. */
export function ScCsvRuler({
  width,
  columns,
  onChange,
}: {
  readonly width: number;
  readonly columns: readonly CsvColumn[];
  readonly onChange: (columns: readonly CsvColumn[]) => void;
}): React.JSX.Element {
  const [position, setPosition] = useState(1);
  const drag = useRef<SplitDrag | null>(null);
  const end = Math.max(1, width - 1);
  const current = Math.min(position, end);

  const caret = useRef<HTMLSpanElement>(null);
  useLayoutEffect(
    /** Keep the ruler cursor visible without moving the worksheet or dialog. @returns Nothing. */
    () => {
      const marker = caret.current;
      const pane = marker?.parentElement?.parentElement;
      if (!marker || !pane || marker.parentElement !== document.activeElement) return;
      const bounds = marker.getBoundingClientRect();
      const view = pane.getBoundingClientRect();
      if (bounds.left < view.left) pane.scrollLeft += bounds.left - view.left;
      else if (bounds.right > view.right) pane.scrollLeft += bounds.right - view.right;
    },
    [current],
  );

  const splits = columns.slice(1).map(
    /** Reads a movable boundary. @param column - Preview field. @returns Visual offset. */
    (column) => column.start,
  );

  /** Toggles only the current boundary. @returns Nothing. */
  function toggle() {
    onChange(
      splits.includes(current) ? removeSplit(columns, current) : insertSplit(columns, current),
    );
  }

  /** Converts a pointer's X coordinate to the visual column on the ruler. @param event - Actual ruler pointer. @returns Split position. */
  function pointerPosition(event: PointerEvent<HTMLButtonElement>): number {
    const rulerBounds = event.currentTarget.getBoundingClientRect();
    const offset = event.clientX - rulerBounds.left;
    return Math.max(1, Math.min(end, Math.round((offset * width) / rulerBounds.width)));
  }

  /** Routes the source ruler's keyboard movement and split commands. @param event - Ruler key event. @returns Nothing. */
  function keyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    const { key, shiftKey, ctrlKey, metaKey, altKey } = event;
    const primary = ctrlKey || metaKey;
    const step =
      key === "ArrowLeft" || key === "Home" ? -1 : key === "ArrowRight" || key === "End" ? 1 : 0;
    const edge = key === "Home" || key === "End";
    if (
      !step &&
      !["Insert", "Delete", " ", "ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(key)
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    if (altKey || event.nativeEvent.isComposing) return;
    if (step) {
      const limit = step < 0 ? 1 : end;
      if (primary && shiftKey) {
        if (!splits.includes(current)) return;
        const occupied = new Set(splits);
        const delta = edge ? -step : step;
        let next = edge ? limit : current + delta;
        while (occupied.has(next) && next !== current) next += delta;
        if (next >= 1 && next <= end && next !== current) {
          onChange(moveSplit(columns, current, next));
          setPosition(next);
        }
      } else if (primary) {
        const ordered = step < 0 ? [...splits].reverse() : splits;
        const next = edge
          ? ordered.at(-1)
          : ordered.find(
              /** Finds the next boundary in the travel direction. @param split - Candidate offset. @returns Whether it is ahead. */
              (split) => (split - current) * step > 0,
            );
        if (next !== undefined) setPosition(next);
      } else if (!shiftKey) setPosition(edge ? limit : Math.max(1, Math.min(end, current + step)));
    } else if (!primary && shiftKey && key === "Delete") onChange(columns.slice(0, 1));
    else if (!primary && !shiftKey) {
      if (key === "Insert") onChange(insertSplit(columns, current));
      else if (key === "Delete") onChange(removeSplit(columns, current));
      else if (key === " ") toggle();
      else {
        const body = event.currentTarget.parentElement;
        if (!body) return;
        const row = body.querySelector("tbody tr")?.getBoundingClientRect().height ?? 0;
        const distance = key.startsWith("Page") ? Math.max(row, body.clientHeight - row) : row;
        body.scrollTop += key.endsWith("Up") ? -distance : distance;
      }
    }
  }

  return (
    <button
      type="button"
      aria-label="Fixed width ruler"
      aria-description={`Column ${current}`}
      aria-pressed={splits.includes(current)}
      disabled={width < 2}
      className="sticky top-0 z-10 block h-6 border-b border-slate-400 bg-slate-100 text-left font-mono focus-visible:outline-sky-600"
      style={{
        width: `${width}ch`,
        backgroundImage:
          "repeating-linear-gradient(90deg, transparent 0 calc(1ch - 1px), #94a3b8 calc(1ch - 1px) 1ch)",
      }}
      onKeyDown={keyDown}
      onClick={
        /** Activates the "Fixed width ruler" control. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          if (event.detail === 0) toggle();
        }
      }
      onPointerDown={
        /** Starts pointer interaction on the "Fixed width ruler" control. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          if (event.button !== 0 || !event.isPrimary) return;
          const start = pointerPosition(event);
          const live = insertSplit(columns, start);
          drag.current = { original: columns, live, start, current: start, moved: false };
          event.currentTarget.setPointerCapture(event.pointerId);
          setPosition(start);
          onChange(live);
        }
      }
      onPointerMove={
        /** Keeps a preexisting split when dragging across it. @param event - Pointer move. @returns Nothing. */
        (event) => {
          const tracking = drag.current;
          if (!tracking) return;
          const next = pointerPosition(event);
          if (next === tracking.current) return;
          const pinned =
            tracking.current !== tracking.start &&
            tracking.original.some(
              /** Checks for an existing boundary at the previous location. @param column - Original column. @returns Whether it was already present. */
              (column) => column.start === tracking.current,
            );
          tracking.live = pinned
            ? insertSplit(tracking.live, next)
            : moveSplit(tracking.live, tracking.current, next);
          tracking.current = next;
          tracking.moved = true;
          setPosition(next);
          onChange(tracking.live);
        }
      }
      onPointerUp={
        /** A click without travel toggles an existing split. @returns Nothing. */
        () => {
          const tracking = drag.current;
          if (tracking && !tracking.moved && tracking.live === tracking.original)
            onChange(removeSplit(tracking.original, tracking.start));
          drag.current = null;
        }
      }
      onPointerCancel={
        /** Restores the original marker position after a cancelled ruler drag. @returns Nothing. */ () => {
          if (drag.current) onChange(drag.current.original);
          drag.current = null;
        }
      }
    >
      {splits.map(
        /** Renders one span for the source entry. @param split - Source entry. @returns Rendered element. */ (
          split,
        ) => (
          <span
            key={split}
            aria-hidden="true"
            className="absolute inset-y-0 w-0.5 bg-sky-700"
            style={{ left: `${split}ch` }}
          />
        ),
      )}
      <span
        aria-hidden="true"
        ref={caret}
        className="absolute bottom-0 h-2 w-1 bg-slate-700"
        style={{ left: `${current}ch` }}
      />
    </button>
  );
}
