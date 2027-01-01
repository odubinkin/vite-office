/** @fileoverview Active-cell validation input help and selection popup in the browser grid. */
import { useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ScAddress } from "../../inc/address";
import { ScViewData } from "../../source/ui/inc/viewdata";
import { TestHintWindow } from "../../source/ui/view/tabview3";
import { paneClip } from "./calc-grid-axis";
import { searchValidationList } from "./validation-list-search";
import { ExecDataSelect } from "../../source/ui/view/gridwin";

/** Provides an empty popup for standalone grid views. @returns No snapshot. */
function emptyPopup(): undefined {
  return undefined;
}

/** Provides an idle subscription for standalone grids. @returns Cleanup. */
function noPopupSubscription(): () => void {
  return /** Releases no subscription. @returns Nothing. */ () => {};
}

/** Visible validation-cell bounds within the browser grid. */
interface CellBounds {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** Places a validation message using the native right, bottom, left and top priorities. @param cell - Active cell. @param frame - Measured grid. @param hint - Measured hint. @returns Position in the grid overlay. */
function hintPosition(cell: CellBounds, frame: HTMLElement, hint: HTMLElement) {
  const gap = 20;
  const { x, y, width, height } = cell;
  const right = x + width + gap;
  const bottom = y + height + gap;
  const left = x - gap - hint.offsetWidth;
  const top = y - gap - hint.offsetHeight;
  const maxX = frame.clientWidth - hint.offsetWidth;
  const maxY = frame.clientHeight - hint.offsetHeight;
  const sides = [
    { fits: right <= maxX, x: right, y: Math.max(0, Math.min(y, maxY)), fitsAcross: maxY >= 0 },
    { fits: bottom <= maxY, x: Math.max(0, Math.min(x, maxX)), y: bottom, fitsAcross: maxX >= 0 },
    { fits: left >= 0, x: left, y: Math.max(0, Math.min(y, maxY)), fitsAcross: maxY >= 0 },
    { fits: top >= 0, x: Math.max(0, Math.min(x, maxX)), y: top, fitsAcross: maxX >= 0 },
  ];
  return (
    sides.find(
      /** Fits inside the visible grid. @param side - Candidate. @returns Whether it fits. */ (
        side,
      ) => side.fits && side.fitsAcross,
    ) ??
    sides.find(
      /** Fits along the candidate's movement axis. @param side - Candidate. @returns Whether it fits along that axis. */ (
        side,
      ) => side.fits,
    ) ?? { x: x + width, y }
  );
}

/** Fits the native twelve-row ShowFilterMenu request into the grid overlay. @param cell - Anchor in sheet coordinates. @param box - Rendered selection list. @returns Nothing. */
function positionList(cell: CellBounds, box: HTMLUListElement): void {
  const frame = box.parentElement;
  const row = box.firstElementChild;
  if (!frame || !(row instanceof HTMLElement)) return;
  const { x, y, width, height } = cell;
  const limit = Math.min(12, box.childElementCount) * row.offsetHeight + 4;
  const below = frame.clientHeight - y - height;
  const above = y;
  const available = Math.max(above, below);
  const left = x;
  const right = frame.clientWidth - x - width;
  box.style.maxHeight = Math.min(limit, frame.clientHeight) + "px";
  box.style.minWidth = Math.min(frame.clientWidth, Math.min(300, width) + 4) + "px";
  const size = box.getBoundingClientRect();
  // FloatingWindow::ImplCalcPos prefers below, above, then either side.
  let top = y + height;
  let start = Math.min(x - 2, x + width + 2 - size.width);
  if (size.height > below) {
    if (size.height <= above) top = y - size.height;
    else if (size.width <= right || size.width <= left) {
      start = size.width <= right ? x + width : x - size.width;
      top = y;
    } else if (available >= row.offsetHeight + 4) {
      box.style.maxHeight = available + "px";
      if (above > below) top = 0;
    }
  }
  box.style.insetInlineStart = Math.max(0, Math.min(start, frame.clientWidth - size.width)) + "px";
  box.style.top = Math.max(0, Math.min(top, frame.clientHeight - box.offsetHeight)) + "px";
}

/** Reveals a clipped list entry without scrolling the sheet.
 * @param box - List viewport with one pixel of padding on each edge.
 * @param index - Native entry position.
 * @param step - Align the old cursor at the top or move a signed page in pixels.
 * @returns Nothing.
 */
function revealChoice(box: HTMLUListElement, index: number, step?: "start" | number): void {
  const row = box.children[index];
  if (!(row instanceof HTMLElement)) return;
  const top = row.offsetTop - 1;
  const bottom = top + row.offsetHeight;
  const height = box.clientHeight - 2;
  if (top >= box.scrollTop && bottom <= box.scrollTop + height) return;
  if (typeof step === "number") box.scrollTop += step;
  else box.scrollTop = step === "start" || top < box.scrollTop ? top : bottom - height;
}

/** Paints help and opens the native data selection list for the visible active cell. @param props - Active view and cell bounds. @returns Validation controls. */
export function ScValidationOverlay({
  data,
  cell,
  cellId,
  lastColumn,
  firstRowBounds,
  paneBounds,
  rtl,
}: {
  readonly data: ScViewData;
  readonly cell: CellBounds;
  readonly cellId: string;
  readonly lastColumn: number;
  readonly firstRowBounds: CellBounds;
  readonly paneBounds: Readonly<{ start: number; end: number; top: number; bottom: number }>;
  readonly rtl: boolean;
}): React.JSX.Element | null {
  const validation = TestHintWindow(data);
  const owner = data.GetViewShell()?.dataSelect;
  const snapshot = useSyncExternalStore(
    owner?.Subscribe ?? noPopupSubscription,
    owner?.GetSnapshot ?? emptyPopup,
  );
  const pos = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
  const popup = snapshot?.pos.equals(pos) ? snapshot : undefined;
  const [travel, setTravel] = useState<{
    popup: typeof popup;
    index: number;
    cursorOnly?: boolean;
    search?: ReturnType<typeof searchValidationList>;
  }>();
  const current = travel?.popup === popup ? travel : undefined;
  const cursor = current?.index ?? Math.max(0, popup?.selected ?? -1);
  const selected = current?.cursorOnly ? -1 : (current?.index ?? popup?.selected);
  const list = useRef<HTMLUListElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const id = `${cellId}-data-select`;
  useLayoutEffect(
    /** Repositions the measured hint and focuses a newly opened list. @returns Nothing. */ () => {
      const element = hint.current;
      if (element?.parentElement) {
        const position = hintPosition(cell, element.parentElement, element);
        element.style.insetInlineStart = `${position.x}px`;
        element.style.top = `${position.y}px`;
      }
      if (popup && list.current) {
        positionList(cell, list.current);
        list.current.focus({ preventScroll: true });
      }
    },
    [cell, popup, rtl],
  );
  useLayoutEffect(
    /** Scrolls only the list so revealing an option never shifts its sheet anchor. @returns Nothing. */ () => {
      if (list.current) revealChoice(list.current, cursor);
    },
    [popup, cursor, cell],
  );
  if (!validation && !popup) return null;

  /** Opens the native filter list popup at this cell. @returns Nothing. */
  function open(): void {
    if (popup) close();
    else owner?.Open(data, pos);
  }

  /** Commits a choice or dismisses the popup and returns focus to the grid. @param index - Optional selected option. @returns Nothing. */
  function close(index?: number): void {
    const target = popup?.choices[index ?? -1];
    if (target) ExecDataSelect(data, pos, target.input);
    list.current?.ownerDocument
      .getElementById(cellId)
      ?.closest<HTMLElement>('[role="grid"]')
      ?.focus({ preventScroll: true });
    owner?.Close();
  }

  /** Gives the popup native list traversal and selection. @param event - Platform keyboard event. @returns Nothing. */
  function handleKey(event: KeyboardEvent<HTMLUListElement>): void {
    if (!popup || event.nativeEvent.isComposing) return;
    // SvImpLBox ignores Alt. ScFilterListBox still traps Tab in the popup.
    if (event.altKey && event.key !== "Tab") return;
    switch (event.key) {
      case "Tab":
        break;
      case "Escape":
        if (event.ctrlKey || event.shiftKey || event.metaKey) return;
        close();
        break;
      case "Enter":
        close(cursor);
        break;
      case "ArrowLeft":
      case "ArrowRight": {
        // SvImpLBox uses logical Right to expand children (none in this list).
        // Logical Left first backs up the horizontal scrollbar by one line.
        if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
          const box = event.currentTarget;
          box.scrollLeft = rtl ? Math.min(0, box.scrollLeft + 8) : Math.max(0, box.scrollLeft - 8);
        }
        break;
      }
      case "ArrowDown":
      case "ArrowUp": {
        // SvImpLBox makes the old cursor visible first, even at the list ends.
        revealChoice(event.currentTarget, cursor, "start");
        const index = Math.max(
          0,
          Math.min(cursor + (event.key === "ArrowDown" ? 1 : -1), popup.choices.length - 1),
        );
        const cursorOnly = event.ctrlKey || event.metaKey;
        if (index !== cursor || !cursorOnly) setTravel({ popup, index, cursorOnly });
        break;
      }
      case "PageDown":
      case "PageUp": {
        if (event.ctrlKey || event.metaKey) break;
        const box = event.currentTarget;
        const row = box.children[cursor];
        if (!(row instanceof HTMLElement) || !row.offsetHeight) break;
        // SvImpLBox retains two visible rows between pages.
        const page = Math.max(1, Math.floor((box.clientHeight - 2) / row.offsetHeight) - 2);
        const delta = event.key === "PageDown" ? page : -page;
        const index = Math.max(0, Math.min(cursor + delta, popup.choices.length - 1));
        if (index !== cursor) {
          revealChoice(box, index, delta * row.offsetHeight);
          setTravel({ popup, index });
        }
        break;
      }
      case "Home":
      case "End": {
        const index = event.key === "Home" ? 0 : popup.choices.length - 1;
        if (index !== cursor) setTravel({ popup, index });
        break;
      }
      default: {
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.key.length !== 1 ||
          event.key < " " ||
          event.key === "\x7f"
        )
          return;
        if (event.key === " " && !event.shiftKey && selected !== cursor) {
          setTravel({ popup, index: cursor });
          break;
        }
        const search = searchValidationList(
          popup.choices,
          cursor,
          event.key,
          event.timeStamp,
          current?.search,
        );
        setTravel({
          popup,
          index: search?.index ?? cursor,
          cursorOnly: !search && selected !== cursor,
          search,
        });
        break;
      }
    }
    event.preventDefault();
    event.stopPropagation();
  }

  // GetListValButtonRect uses the first row and the column after the entire merge.
  const doc = data.GetDocument();
  const end: [number] = [lastColumn];
  let next = lastColumn + 1;
  while (next <= doc.MaxCol() && doc.ColHidden(next, pos.Tab(), undefined, end)) next = end[0] + 1;
  const outside = next <= doc.MaxCol();
  const available = outside
    ? ScViewData.ToPixel(doc.GetColWidth(next, pos.Tab()), data.GetZoomedPixelsPerTwip())
    : firstRowBounds.width;
  // Clip the actual button at pane edges without relocating it onto a different row or column.
  const width = Math.min(20, available);
  const height = Math.min(20, firstRowBounds.height);
  const edge = firstRowBounds.x + firstRowBounds.width - (outside ? 0 : width);
  const top = firstRowBounds.y + firstRowBounds.height - height;
  const visible =
    edge < paneBounds.end &&
    edge + width > paneBounds.start &&
    top < paneBounds.bottom &&
    top + height > paneBounds.top;
  return (
    <>
      {validation?.hint && (
        <div
          ref={hint}
          role="note"
          aria-label="Validation input help"
          className="pointer-events-none absolute z-20 max-w-[min(18rem,90%)] whitespace-pre-wrap break-words rounded border border-amber-300 bg-[#ffffc0] px-2 py-1 shadow"
        >
          {validation.hint.title && <div className="font-semibold">{validation.hint.title}</div>}
          {validation.hint.message}
        </div>
      )}
      {visible && validation?.rule.HasSelectionList() && (
        <button
          type="button"
          aria-label="Selection list"
          aria-haspopup="listbox"
          aria-expanded={!!popup}
          aria-controls={popup ? id : undefined}
          className="absolute z-20 grid place-items-center overflow-hidden rounded-sm"
          style={{
            insetInlineStart: edge,
            top,
            clipPath: paneClip(
              Math.max(0, paneBounds.top - top),
              Math.max(0, edge + width - paneBounds.end),
              Math.max(0, top + height - paneBounds.bottom),
              Math.max(0, paneBounds.start - edge),
              rtl,
            ),
            width,
            height,
            backgroundColor: "ButtonFace",
            color: "ButtonText",
            boxShadow: "inset 0 0 0 1px ButtonText",
          }}
          onPointerDown={
            /** Keeps the grid selection intact. @param event - Pointer press. @returns Nothing. */ (
              event,
            ) => event.stopPropagation()
          }
          onMouseDown={
            /** Launches on press like ScGridWindow. @param event - Mouse press. @returns Nothing. */ (
              event,
            ) => {
              event.stopPropagation();
              if (event.button !== 0) return;
              event.preventDefault();
              open();
            }
          }
          onKeyDown={
            /** Leaves activation to the button. @param event - Keyboard input. @returns Nothing. */ (
              event,
            ) => event.stopPropagation()
          }
          onClick={
            /** Accepts keyboard and assistive activation once. @param event - Button click. @returns Nothing. */ (
              event,
            ) => {
              event.stopPropagation();
              if (event.detail === 0) open();
            }
          }
        >
          {/* ScDDComboBoxButton::ImpDrawArrow uses a rectangular shaft above the triangle. */}
          <svg
            aria-hidden="true"
            width={Math.max(0, Math.min(width, height) - 4)}
            height={Math.max(0, Math.min(width, height) - 4)}
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path d="M4 0H12V8H16L8 16L0 8H4Z" />
          </svg>
        </button>
      )}
      {popup && (
        <ul
          ref={list}
          id={id}
          role="listbox"
          aria-label="Selection list values"
          aria-activedescendant={`${id}-${cursor}`}
          tabIndex={0}
          dir={rtl ? "rtl" : "ltr"}
          className="absolute z-30 w-max max-w-full overflow-auto overscroll-contain rounded border border-slate-300 bg-white py-px shadow-lg outline-none"
          onKeyDown={handleKey}
          onBlur={
            /** Closes the list when navigation returns outside. @returns Nothing. */ () =>
              owner?.Close()
          }
        >
          {popup.choices.map(
            /** Renders choices in native list order, including duplicate entries. @param entry - Choice. @param index - Native position. @returns List row. */
            (entry, index) => (
              <li
                id={`${id}-${index}`}
                key={index}
                role="option"
                aria-label={entry.input || "Empty"}
                aria-selected={index === selected}
                onPointerMove={
                  /** Hover changes the tentative row without committing the cell. @param event - Pointer motion. @returns Nothing. */
                  (event) => {
                    if (event.pointerType === "mouse" && selected !== index)
                      setTravel({ popup, index });
                  }
                }
                className={`min-h-5 cursor-default whitespace-pre px-2 ${index === selected ? "bg-indigo-100" : index === cursor ? "outline outline-1 -outline-offset-1 outline-indigo-600" : ""}`}
                onMouseDown={
                  /** Keeps focus in the list until the pointer commits. @param event - Pointer press. @returns Nothing. */ (
                    event,
                  ) => event.preventDefault()
                }
                onClick={/** Applies the clicked choice. @returns Nothing. */ () => close(index)}
              >
                {entry.input}
              </li>
            ),
          )}
        </ul>
      )}
    </>
  );
}
