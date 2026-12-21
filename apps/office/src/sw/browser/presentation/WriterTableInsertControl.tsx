/** @fileoverview Writer standard-bar Insert Table grid and More Options popover. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { openToolbarDropdown } from "../../../svx/browser/tbxctrls/use-toolbox-popup";
import { createPortal } from "react-dom";
import { Table2 } from "lucide-react";

const COLUMNS = 10;
const ROWS = 15;

/** Presents the pinned 10 × 15 table picker. @param props - Grid callbacks. @returns Quick control. */
export function WriterTableInsertControl({
  onInsert,
  onMoreOptions,
}: Readonly<{
  onInsert: (columns: number, rows: number) => void;
  onMoreOptions: () => void;
}>): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<readonly [number, number]>([0, 0]);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0, maxHeight: 0 });
  useLayoutEffect(
    /** Keeps the portaled grid anchored to its toolbar button. @returns Cleanup. */ () => {
      if (!open) return;
      /** Positions the grid within the viewport. @returns Nothing. */
      function updatePosition(): void {
        const anchor = (ref.current as HTMLDivElement).getBoundingClientRect();
        setPosition({
          left: Math.max(8, Math.min(anchor.left, window.innerWidth - 212)),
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
  useEffect(
    /** Installs dismissal listeners. @returns Cleanup. */ () => {
      /** Closes the grid when a pointer press starts outside it. @param event - Pointer event. @returns Nothing. */
      function dismiss(event: PointerEvent): void {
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
      document.addEventListener("keydown", onKeyDown);
      return /** Removes dismissal listeners. @returns Nothing. */ () => {
        document.removeEventListener("pointerdown", dismiss);
        document.removeEventListener("keydown", onKeyDown);
      };
    },
    [],
  );
  return (
    <div className="relative" ref={ref}>
      <button
        aria-expanded={open}
        onKeyDown={openToolbarDropdown}
        aria-label="Insert Table"
        data-office-tooltip="Insert Table"
        className="grid size-7 cursor-pointer list-none place-items-center rounded-md hover:bg-indigo-50"
        type="button"
        onClick={
          /** Starts a fresh table preview on every open. @returns Nothing. */ () => {
            setHover([0, 0]);
            setOpen(!open);
          }
        }
      >
        <Table2 aria-hidden={true} size={16} />
      </button>
      {open &&
        createPortal(
          <div
            className="fixed z-[100] w-max overflow-auto rounded border border-slate-300 bg-white p-3 shadow-xl"
            ref={popupRef}
            style={position}
          >
            <p className="mb-2 text-xs font-semibold" aria-live="polite">
              {hover[0] > 0 ? `${hover[0]} × ${hover[1]}` : "Insert Table"}
            </p>
            <div
              className="grid grid-cols-10 gap-0.5"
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
                    setOpen(false);
                    if (hover[0] && hover[1]) onInsert(hover[0], hover[1]);
                    else ref.current?.querySelector("button")?.focus({ preventScroll: true });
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
                    setHover([Math.max(1, columns), Math.max(1, rows)]);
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
                      className={`size-4 border ${columns <= hover[0] && rows <= hover[1] ? "border-indigo-600 bg-indigo-200" : "border-slate-300 bg-white"}`}
                      key={index}
                      tabIndex={-1}
                      onClick={
                        /** Inserts the selected size. @returns Nothing. */ () => {
                          setOpen(false);
                          onInsert(columns, rows);
                        }
                      }
                      onFocus={
                        /** Updates the selection preview. @returns Nothing. */ () =>
                          setHover([columns, rows])
                      }
                      onMouseEnter={
                        /** Updates the selection preview. @returns Nothing. */ () =>
                          setHover([columns, rows])
                      }
                      type="button"
                    />
                  );
                },
              )}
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
