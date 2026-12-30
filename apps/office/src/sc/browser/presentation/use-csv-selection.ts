/** @fileoverview ScCsvGrid pointer selection, keyboard cursor and column type shortcuts. */
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";

/** Keeps the preview cursor independent of the selected columns. @param width - Visible column count. @param types - Native format order. @param assign - Changes selected column types. @returns Table bindings and selection. */
export function useCsvSelection(
  width: number,
  types: readonly (readonly [number, string])[],
  assign: (type: number) => void,
) {
  const [cursor, setCursor] = useState(1);
  const [selection, setSelection] = useState<ReadonlySet<number>>(() => new Set<number>());
  const anchor = useRef<number | undefined>(undefined);
  const drag = useRef<{ column: number; select: boolean } | undefined>(undefined);
  const current = Math.min(cursor, width);
  const selected = new Set<number>();
  for (const col of selection) if (col <= width) selected.add(col);

  /** Clears the cursor and selections when switching preview layouts. @returns Nothing. */
  function reset() {
    setCursor(1);
    setSelection(new Set());
    anchor.current = undefined;
    drag.current = undefined;
  }

  /** Moves the cursor and applies the selection modifiers from ScCsvGrid. @param table - Preview. @param column - Destination. @param extend - Extend from the last selected column. @param additive - Preserve other selections. @param toggle - Toggle instead of moving only. @param tracking - State to paint when dragging. @returns Nothing. */
  function move(
    table: HTMLTableElement,
    column: number,
    extend: boolean,
    additive: boolean,
    toggle: boolean,
    tracking?: boolean,
  ) {
    setCursor(column);
    table.querySelectorAll("button")[column - 1]?.focus();
    if (additive && !extend && !toggle) return;
    const next = additive ? new Set(selected) : new Set<number>();
    const start = extend && anchor.current && anchor.current <= width ? anchor.current : column;
    if (additive && !extend && !(tracking ?? !selected.has(column))) next.delete(column);
    else {
      for (let i = Math.min(start, column); i <= Math.max(start, column); i++) next.add(i);
      anchor.current = start;
    }
    setSelection(next);
  }

  /** Maps a grid event to its column, including body cells. @param event - Grid mouse input. @returns One-based column. */
  function hit(event: MouseEvent<HTMLTableElement>) {
    const cell = event.target instanceof Element ? event.target.closest("td,th") : null;
    return cell instanceof HTMLTableCellElement ? cell.cellIndex + 1 : 0;
  }

  /** Starts a selection or handles a non-pointer click on a header. @param event - Preview input. @returns Nothing. */
  function select(event: MouseEvent<HTMLTableElement>) {
    const col = hit(event);
    if (!col || event.button !== 0) return;
    event.preventDefault();
    const additive = event.ctrlKey || event.metaKey;
    drag.current = { column: col, select: !additive || event.shiftKey || !selected.has(col) };
    move(event.currentTarget, col, event.shiftKey, additive, true);
  }

  /** Handles column travel without leaking keys to the worksheet. @param event - Focused preview key. @returns Nothing. */
  function onKeyDown(event: KeyboardEvent<HTMLTableElement>) {
    if (event.altKey || event.nativeEvent.isComposing) return;
    const { key, shiftKey, currentTarget: table } = event;
    const mod = event.ctrlKey || event.metaKey;
    if (
      key === "ArrowLeft" ||
      key === "ArrowRight" ||
      key === " " ||
      (!mod && (key === "Home" || key === "End"))
    ) {
      let col = current;
      if (key === "ArrowLeft") col = Math.max(1, current - 1);
      if (key === "ArrowRight") col = Math.min(width, current + 1);
      if (key === "Home") col = 1;
      if (key === "End") col = width;
      move(table, col, shiftKey, mod, key === " ");
    } else if (mod && !shiftKey && key.toLowerCase() === "a") {
      anchor.current = 1;
      const all = new Set<number>();
      for (let i = 1; i <= width; i++) all.add(i);
      setSelection(all);
    } else if (mod && !shiftKey && /^[1-9]$/.test(key)) {
      const type = types[Number(key) - 1];
      if (!type) return;
      assign(type[0]);
    } else if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(key)) {
      const body = table.parentElement;
      if (!body) return;
      const step = key.startsWith("Page") ? body.clientHeight : (table.rows[1]?.offsetHeight ?? 0);
      if (key === "Home") body.scrollTop = 0;
      else if (key === "End") body.scrollTop = body.scrollHeight;
      else body.scrollTop += key.endsWith("Up") ? -step : step;
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }
  return {
    current,
    selected,
    replaceSelection: setSelection,
    reset,
    handlers: {
      onKeyDown,
      onMouseDown: select,
      /** Includes keyboard and assistive clicks without repeating pointer presses. @param event - Click. @returns Nothing. */
      onClick(event: MouseEvent<HTMLTableElement>) {
        if (event.detail === 0) select(event);
      },
      /** Applies native tracking while the primary button remains down. @param event - Pointer movement. @returns Nothing. */
      onMouseMove(event: MouseEvent<HTMLTableElement>) {
        if (!(event.buttons & 1)) drag.current = undefined;
        const col = hit(event);
        if (!drag.current || !col || drag.current.column === col) return;
        drag.current.column = col;
        move(
          event.currentTarget,
          col,
          event.shiftKey,
          event.ctrlKey || event.metaKey,
          true,
          drag.current.select,
        );
      },
      /** Ends tracking. @returns Nothing. */
      onMouseUp() {
        drag.current = undefined;
      },
    },
  };
}
