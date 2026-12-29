/** @fileoverview Writer standard-bar Insert Table grid and More Options popover. */
import { standardCommandIcons } from "../../../framework/browser/presentation/office-command-icons";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { openToolbarDropdown } from "../../../svx/browser/tbxctrls/use-toolbox-popup";
import { createPortal } from "react-dom";
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";

const InsertTableIcon = standardCommandIcons[".uno:InsertTable"];

const COLUMNS = 10;
const ROWS = 15;
const CELL = 15;

/** Places the dimension label a cell away from the selection as in TableWidget::Paint. @param count - Selected cells. @param extent - Label size. @param start - Visible lower bound. @param end - Visible upper bound. @returns Offset within the grid. */
function tipOffset(count: number, extent: number, start: number, end: number): number {
  const edge = count * CELL;
  const preferred = edge > extent + CELL ? edge - CELL - extent : edge + CELL;
  return Math.max(start, Math.min(preferred, end - extent));
}

/** Presents the pinned 10 × 15 table picker. @param props - Grid callbacks. @returns Quick control. */
export function WriterTableInsertControl({
  quickHelp = "Insert Table",
  onInsert,
  onMoreOptions,
}: Readonly<{
  quickHelp?: string;
  onInsert: (columns: number, rows: number) => void;
  onMoreOptions: () => void;
}>): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<readonly [number, number]>([0, 0]);
  const [open, setOpen] = useState(false);
  /** Starts a fresh preview or dismisses the existing grid. @returns Nothing. */
  function toggle(): void {
    setHover([0, 0]);
    setOpen(!open);
  }
  /** Closes before dispatching the size under the pointer or keyboard cursor. @param columns - Selected width. @param rows - Selected height. @returns Nothing. */
  function commit(columns: number, rows: number): void {
    setOpen(false);
    if (columns && rows) onInsert(columns, rows);
    else ref.current?.querySelector("button")?.focus({ preventScroll: true });
  }
  const [position, setPosition] = useState({ left: 0, top: 0, maxHeight: 0 });
  useLayoutEffect(
    /** Keeps the portaled grid anchored to its toolbar button. @returns Cleanup. */ () => {
      if (!open) return;
      /** Positions the grid within the viewport. @returns Nothing. */
      function updatePosition(): void {
        const anchor = (ref.current as HTMLDivElement).getBoundingClientRect();
        setPosition({
          left: Math.max(
            8,
            Math.min(anchor.left, window.innerWidth - 8 - (popupRef.current?.offsetWidth ?? 0)),
          ),
          top: anchor.bottom,
          maxHeight: Math.max(80, window.innerHeight - anchor.bottom - 8),
        });
      }
      updatePosition();
      gridRef.current?.focus({ preventScroll: true });
      window.addEventListener("resize", updatePosition);
      document.addEventListener("scroll", updatePosition, true);
      return /** Stops tracking the anchor. @returns Nothing. */ () => {
        window.removeEventListener("resize", updatePosition);
        document.removeEventListener("scroll", updatePosition, true);
      };
    },
    [open],
  );
  useLayoutEffect(
    /** Keeps the live dimensions inside the visible grid while scrolling or resizing. @returns Nothing. */
    () => {
      const grid = gridRef.current,
        popup = popupRef.current,
        tip = tipRef.current;
      if (!open || !grid || !popup || !tip || !hover[0]) return;
      const top = Math.max(0, popup.scrollTop - grid.offsetTop);
      const bottom = Math.min(
        grid.clientHeight,
        popup.scrollTop + popup.clientHeight - grid.offsetTop,
      );
      tip.style.left = tipOffset(hover[0], tip.offsetWidth, 0, grid.clientWidth) + "px";
      tip.style.top = tipOffset(hover[1], tip.offsetHeight, top, bottom) + "px";
    },
    [hover, open, position],
  );
  useEffect(
    /** Installs dismissal listeners. @returns Cleanup. */ () => {
      if (!open) return;
      /** Closes the grid on outside focus or pointer press. @param event - Dismissal event. @returns Nothing. */
      function dismiss(event: PointerEvent | FocusEvent): void {
        if (
          !ref.current?.contains(event.target as Node) &&
          !popupRef.current?.contains(event.target as Node)
        )
          setOpen(false);
      }
      /** Closes the grid with Escape. @param event - Key event. @returns Nothing. */
      function onKeyDown(event: KeyboardEvent): void {
        if (event.key === "Escape" && popupRef.current) {
          setOpen(false);
          ref.current?.querySelector("button")?.focus({ preventScroll: true });
        }
      }
      document.addEventListener("pointerdown", dismiss);
      document.addEventListener("focusin", dismiss);
      document.addEventListener("keydown", onKeyDown);
      return /** Removes dismissal listeners. @returns Nothing. */ () => {
        document.removeEventListener("pointerdown", dismiss);
        document.removeEventListener("focusin", dismiss);
        document.removeEventListener("keydown", onKeyDown);
      };
    },
    [open],
  );
  return (
    <div className="relative" ref={ref}>
      <button
        aria-expanded={open}
        onKeyDown={openToolbarDropdown}
        aria-label="Insert Table"
        data-office-tooltip={quickHelp}
        className="flex h-7 shrink-0 cursor-pointer items-center gap-1 px-1.5 rounded-md hover:bg-indigo-50"
        type="button"
        onMouseDown={
          /** Opens on press so one drag can select and insert the table. @param event - Button press. @returns Nothing. */ (
            event,
          ) => {
            if (event.button !== 0) return;
            event.preventDefault();
            if (open) event.currentTarget.focus({ preventScroll: true });
            toggle();
          }
        }
        onClick={
          /** Keyboard and assistive activation have no mouse press. @param event - Button activation. @returns Nothing. */ (
            event,
          ) => {
            if (event.detail === 0) toggle();
          }
        }
      >
        <InsertTableIcon aria-hidden size={16} />
        <ToolboxDropdownArrow />
      </button>
      {open &&
        createPortal(
          <div
            className="fixed z-[100] w-max overflow-auto rounded border border-slate-300 bg-white p-3 shadow-xl"
            ref={popupRef}
            style={position}
          >
            <div
              className="relative grid grid-cols-10 w-[151px] border-r border-b border-slate-300 select-none"
              aria-label="Table size"
              ref={gridRef}
              role="group"
              tabIndex={0}
              onKeyDown={
                /** Moves the size preview and confirms it from the keyboard. @param event - Grid key event. @returns Nothing. */
                (event) => {
                  if (
                    event.shiftKey ||
                    event.altKey ||
                    event.metaKey ||
                    event.nativeEvent.isComposing
                  )
                    return;
                  if (event.key === "Enter") {
                    event.preventDefault();
                    event.stopPropagation();
                    commit(...hover);
                    return;
                  }
                  if (event.ctrlKey) return;
                  const step = {
                    ArrowRight: [1, 0],
                    ArrowLeft: [-1, 0],
                    ArrowDown: [0, 1],
                    ArrowUp: [0, -1],
                  }[event.key];
                  if (!step) return;
                  event.preventDefault();
                  event.stopPropagation();
                  const columns = hover[0] + (step[0] as number);
                  const rows = hover[1] + (step[1] as number);
                  if (columns > COLUMNS || rows > ROWS) {
                    setOpen(false);
                    onMoreOptions();
                  } else if (
                    (event.key === "ArrowLeft" && columns < 1) ||
                    (event.key === "ArrowUp" && rows < 1)
                  ) {
                    setOpen(false);
                    ref.current?.querySelector("button")?.focus({ preventScroll: true });
                  } else {
                    const column = Math.max(1, columns);
                    const row = Math.max(1, rows);
                    setHover([column, row]);
                    const cell = gridRef.current?.children[(row - 1) * COLUMNS + column - 1];
                    cell?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
                  }
                }
              }
            >
              {Array.from(
                { length: COLUMNS * ROWS },
                /** Renders one grid cell. @param _unused - Array value. @param index - Cell index. @returns Button. */ (
                  _,
                  index,
                ) => {
                  const columns = (index % COLUMNS) + 1;
                  const rows = Math.floor(index / COLUMNS) + 1;
                  return (
                    <button
                      aria-label={`${columns} columns, ${rows} rows`}
                      className={`size-[15px] border-t border-l ${columns <= hover[0] && rows <= hover[1] ? "border-indigo-600 bg-indigo-200" : "border-slate-300 bg-white"}`}
                      key={index}
                      tabIndex={-1}
                      onMouseDown={
                        /** Keeps keyboard focus on the preview during a drag. @param event - Mouse press. @returns Nothing. */ (
                          event,
                        ) => event.preventDefault()
                      }
                      onMouseUp={
                        /** The release cell may differ from the pressed cell. @param event - Mouse release. @returns Nothing. */ (
                          event,
                        ) => {
                          if (event.button === 0) commit(columns, rows);
                        }
                      }
                      onClick={
                        /** Honors programmatic activation without a second pointer dispatch. @param event - Cell activation. @returns Nothing. */ (
                          event,
                        ) => {
                          if (event.detail === 0) commit(columns, rows);
                        }
                      }
                      onFocus={
                        /** Updates the selection preview. @returns Nothing. */ () =>
                          setHover([columns, rows])
                      }
                      onMouseMove={
                        /** Updates the selection preview. @returns Nothing. */ () =>
                          setHover([columns, rows])
                      }
                      type="button"
                    />
                  );
                },
              )}
              <span
                ref={tipRef}
                aria-live="polite"
                aria-atomic="true"
                dir="ltr"
                className="pointer-events-none absolute max-w-full whitespace-nowrap rounded border border-slate-400 bg-white px-1 py-0.5 text-xs font-semibold text-slate-900 shadow-sm empty:hidden"
              >
                {hover[0] > 0 ? `${hover[0]} × ${hover[1]}` : null}
              </span>
            </div>
            <button
              className="mt-3 w-full border-t border-slate-200 pt-2 text-left text-sm hover:text-indigo-700"
              onClick={
                /** Opens full table options. @returns Nothing. */ () => {
                  setOpen(false);
                  onMoreOptions();
                }
              }
              type="button"
            >
              More Options
            </button>
          </div>,
          document.body,
        )}
    </div>
  );
}
