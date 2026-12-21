/** @fileoverview Browser outline window for actual Calc rows or columns. */
import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import level1 from "../../../icon-themes/colibre_svg/sc/res/ou01.svg";
import level2 from "../../../icon-themes/colibre_svg/sc/res/ou02.svg";
import level3 from "../../../icon-themes/colibre_svg/sc/res/ou03.svg";
import level4 from "../../../icon-themes/colibre_svg/sc/res/ou04.svg";
import level5 from "../../../icon-themes/colibre_svg/sc/res/ou05.svg";
import level6 from "../../../icon-themes/colibre_svg/sc/res/ou06.svg";
import level7 from "../../../icon-themes/colibre_svg/sc/res/ou07.svg";
import level8 from "../../../icon-themes/colibre_svg/sc/res/ou08.svg";
import plus from "../../../icon-themes/colibre_svg/sc/res/ou09.svg";
import minus from "../../../icon-themes/colibre_svg/sc/res/ou010.svg";
import pressed from "../../../icon-themes/colibre_svg/sc/res/ou012.svg";
import type { ScTable } from "../../inc/table";
import type { ScOutlineArray } from "../../source/core/data/olinetab";
import type { ScOutlineControl } from "../../source/ui/docshell/olinefun";
import {
  CalcGridAxis,
  SC_OL_BITMAPSIZE,
  SC_OL_POSOFFSET,
  type CalcPaintBand,
} from "./calc-grid-axis";

/** One axis of the browser outline window. */
interface ScOutlineWindowProps {
  readonly grid: RefObject<HTMLDivElement | null>;
  readonly columns: boolean;
  readonly table: ScTable;
  readonly tree: ScOutlineArray;
  readonly axis: CalcGridAxis;
  readonly extent: number;
  readonly crossInset: number;
  readonly header: number;
  readonly formatEntry: (index: number) => string;
  readonly activate: (control: ScOutlineControl) => void;
}

const levelImages = [level1, level2, level3, level4, level5, level6, level7, level8];
const buttonStyle =
  "group/outline pointer-events-auto absolute bg-slate-100 p-0 focus-visible:z-10 focus-visible:outline-1 focus-visible:-outline-offset-2 focus-visible:outline-blue-600";

/** Draws the native outline bitmap with its pressed frame during tracking. @param src - Colibre image. @returns Decorative outline layers. */
function outlineImage(src: string | undefined): ReactNode {
  return (
    <>
      <img alt="" draggable={false} className="pointer-events-none size-full" src={src} />
      <img
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 hidden size-full group-active/outline:group-hover/outline:block"
        src={pressed}
      />
    </>
  );
}

/** Enumerates visible buttons in native level and entry order within one pane. @param root - Outline strip. @param pane - Split window. @returns Rendered controls. */
function paneButtons(root: HTMLElement, pane: string): HTMLButtonElement[] {
  return Array.from(root.querySelectorAll<HTMLButtonElement>(`button[data-pane="${pane}"]`));
}

/** Moves cyclically among rendered controls without scrolling the grid. @param buttons - Eligible controls. @param current - Origin. @param step - Logical direction. @returns Nothing. */
function rotate(buttons: HTMLButtonElement[], current: HTMLButtonElement, step: number): void {
  buttons[(buttons.indexOf(current) + buttons.length + step) % buttons.length]?.focus({
    preventScroll: true,
  });
}

/** Projects native outline buttons and brackets in the same panes as the grid. @param props - Active outline axis and pane geometry. @returns Outline window. */
export function ScOutlineWindow({
  grid,
  columns,
  table,
  tree,
  axis,
  extent,
  crossInset,
  header,
  formatEntry,
  activate,
}: ScOutlineWindowProps): React.JSX.Element {
  const rtl = table.IsLayoutRTL();
  const inline = rtl ? "right" : "left";
  const inlineEnd = rtl ? "left" : "right";
  const label = columns ? "Column outline" : "Row outline";
  const depth = tree.GetDepth();
  const levels = Array.from(
    { length: depth + 1 },
    /** Enumerates native level ordinals. @param _ - Slot. @param i - Ordinal. @returns Ordinal. */ (
      _,
      i,
    ) => i,
  );
  const hidden = columns ? table.ColHidden.bind(table) : table.RowHidden.bind(table);

  /** Transposes native level and entry coordinates for the two axes. @param across - Position across levels. @param along - Position along the sheet. @param thickness - Size across levels. @param length - Size along the sheet. @returns Rectangle. */
  function position(
    across: number,
    along: number,
    thickness = SC_OL_BITMAPSIZE,
    length = thickness,
  ): CSSProperties {
    return columns
      ? { top: across, [inline]: along, height: thickness, width: length }
      : { [inline]: across, top: along, width: thickness, height: length };
  }

  /** Checks whether the entire row group is excluded by filters. @param first - Group start. @param last - Group end. @returns Whether all rows are filtered. */
  function allFiltered(first: number, last: number): boolean {
    if (columns) return false;
    const stop: [number] = [first];
    return table.getFilterData().rowFiltered(first, undefined, stop) && last <= stop[0];
  }

  const strip = useRef<HTMLDivElement>(null);
  const focused = useRef<HTMLButtonElement | null>(null);
  useLayoutEffect(
    /** Restores a visible focus entry when a level change or scrolling removes the focused group. @returns Nothing. */ () => {
      const old = focused.current;
      if (!old || old.isConnected || !strip.current || document.activeElement !== document.body)
        return;
      focused.current = null;
      const buttons = paneButtons(strip.current, old.dataset.pane ?? "0");
      const level = Number(old.dataset.level);
      const same = buttons.filter(
        /** Narrows to the original level. @param item - Visible control. @returns Whether an entry on that level. */ (
          item,
        ) => Number(item.dataset.level) === level,
      );
      const next =
        same.find(
          /** Seeks the next visible entry. @param item - Candidate. @returns Whether after the removed button. */ (
            item,
          ) => Number(item.dataset.entry) > Number(old.dataset.entry),
        ) ??
        same[0] ??
        buttons.find(
          /** Seeks the next visible level. @param item - Candidate. @returns Whether after the original level. */ (
            item,
          ) => Number(item.dataset.level) > level,
        ) ??
        buttons[0];
      next?.focus({ preventScroll: true });
    },
  );

  /** Routes native level shortcuts and movement within this outline window. @param event - Key on an outline button. @returns Nothing. */
  function keys(event: KeyboardEvent<HTMLElement>): void {
    const button = event.target as HTMLButtonElement;
    const level = Number(button.dataset.level);
    if (!Number.isInteger(level)) return;
    const entry = button.dataset.entry === undefined ? undefined : Number(button.dataset.entry);
    const control = event.ctrlKey || event.metaKey;
    if (event.altKey) return;
    if (control && !event.shiftKey && event.key === "F6") {
      grid.current?.focus({ preventScroll: true });
    } else if (control && !event.shiftKey && /^[1-9]$/.test(event.key)) {
      const requested = Number(event.key) - 1;
      if (requested <= depth) {
        activate({ columns, level: requested });
      }
    } else if (control) return;
    else if (event.key === "Tab") {
      rotate(
        paneButtons(event.currentTarget, button.dataset.pane ?? "0"),
        button,
        event.shiftKey ? -1 : 1,
      );
    } else if (event.shiftKey && event.key !== "+") return;
    else if (event.key === "Enter" || event.key === " ") {
      button.click();
    } else if (event.key === "+" || event.key === "-") {
      if (
        entry !== undefined &&
        (button.getAttribute("aria-expanded") === "false") === (event.key === "+")
      )
        activate({ columns, level, entry });
    } else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      const buttons = paneButtons(event.currentTarget, button.dataset.pane ?? "0");
      const along = columns === (event.key === "ArrowLeft" || event.key === "ArrowRight");
      const negative = event.key === (rtl ? "ArrowRight" : "ArrowLeft") || event.key === "ArrowUp";
      const step = negative ? -1 : 1;
      if (along || entry === undefined) {
        const siblings = buttons.filter(
          /** Moves within the level or among level headers. @param item - Button. @returns Whether eligible. */
          (item) =>
            along ? Number(item.dataset.level) === level : item.dataset.entry === undefined,
        );
        rotate(siblings, button, step);
      } else {
        const group = tree.GetEntries(level)[entry];
        const adjacent = level + step;
        if (group && adjacent >= 0 && adjacent < depth) {
          // Choose the actual first child or parent before testing its visibility.
          const index = tree
            .GetEntries(adjacent)
            .findIndex(
              /** Tests the native range relationship. @param candidate - Adjacent group. @returns Whether related. */ (
                candidate,
              ) =>
                negative
                  ? candidate.start <= group.start && group.start <= candidate.end
                  : group.start <= candidate.start && candidate.end <= group.end,
            );
          buttons
            .find(
              /** Only a mounted entry can take focus. @param item - Visible button. @returns Whether the requested entry. */ (
                item,
              ) => Number(item.dataset.level) === adjacent && Number(item.dataset.entry) === index,
            )
            ?.focus({ preventScroll: true });
        }
      }
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  /** Projects groups in one clipped sheet pane and outline level. @param pane - Split window index. @param band - Sheet pane. @param endClip - Opposite clip boundary. @param level - Group depth. @returns Group controls and brackets. */
  function entries(
    pane: number,
    band: CalcPaintBand,
    endClip: number | undefined,
    level: number,
  ): ReactNode {
    const groups = tree.GetEntries(level);
    const hiddenStart: [number] = [band.first];
    const first =
      band.first > 0 && hidden(band.first - 1, hiddenStart) ? hiddenStart[0] : band.first;
    const across = SC_OL_POSOFFSET + level * SC_OL_BITMAPSIZE;
    const children: ReactNode[] = [];
    for (let entry = 0; entry < groups.length; entry++) {
      const group = groups[entry];
      if (
        !group?.visible ||
        group.end < first ||
        group.start > band.last + 1 ||
        allFiltered(group.start, group.end)
      )
        continue;
      let start = axis.Position(band, group.start) - band.clipStart;
      const end = axis.Position(band, group.end + 1) - band.clipStart;
      const isHidden = hidden(group.start);
      let image = Math.min(
        start + (isHidden ? -6 : 1),
        Math.trunc((start + end - SC_OL_BITMAPSIZE) / 2),
      );
      const firstVisible =
        start === 0 &&
        (group.start === 0 || (hidden(group.start - 1, hiddenStart) && hiddenStart[0] === 0));
      if (isHidden && firstVisible) image = start;
      const previous = groups[entry - 1];
      if (!isHidden && previous?.end === group.start - 1 && hidden(previous.end, hiddenStart)) {
        start += hiddenStart[0] === 0 ? SC_OL_BITMAPSIZE : SC_OL_BITMAPSIZE / 2;
        image = start;
      }
      const size = endClip === undefined ? axis.movingSize : endClip - band.clipStart;
      const canClick =
        group.start >= first &&
        image + SC_OL_BITMAPSIZE > 0 &&
        (size === undefined || image < size);
      const onActivate = /** Toggles this actual outline entry. @returns Nothing. */ () =>
        activate({ columns, level, entry });
      if (!group.hidden && end > 0 && group.start <= band.last) {
        // ItemHit covers the entire level. The painted bracket is only two pixels wide.
        const from = Math.max(0, start);
        const length = Math.max(0, end - from + 1);
        const inset = group.start >= first ? 1 : 0;
        children.push(
          <span
            key={`line-${entry}`}
            aria-hidden="true"
            onMouseDown={
              /** Collapse on the second press, as in ScOutlineWindow::MouseButtonDown. @param event - Bracket press. @returns Nothing. */ (
                event,
              ) => {
                if (event.detail !== 2) return;
                const root = strip.current;
                if (root?.contains(document.activeElement))
                  root
                    .querySelector<HTMLButtonElement>(
                      `button[data-pane="${pane}"][data-level="${level}"][data-entry="${entry}"]`,
                    )
                    ?.focus({ preventScroll: true });
                onActivate();
              }
            }
            className="pointer-events-auto absolute"
            style={position(across, from, SC_OL_BITMAPSIZE, length)}
          >
            <span
              className="pointer-events-none absolute bg-slate-500"
              style={position(0, inset, 2, Math.max(0, length - 2 - inset))}
            />
            {group.end <= band.last && (
              <span
                className="pointer-events-none absolute bg-slate-500"
                style={position(0, Math.max(0, length - 4), 5, 2)}
              />
            )}
          </span>,
        );
      }
      if (canClick) {
        const name = `${columns ? "columns" : "rows"} ${formatEntry(group.start)}–${formatEntry(group.end)}`;
        children.push(
          <button
            key={`group-${entry}`}
            type="button"
            className={buttonStyle}
            aria-expanded={!group.hidden}
            aria-label={`${group.hidden ? "Expand" : "Collapse"} ${name}`}
            data-level={level}
            data-entry={entry}
            data-pane={pane}
            onClick={onActivate}
            style={position(across, image)}
          >
            {outlineImage(group.hidden ? plus : minus)}
          </button>,
        );
      }
    }
    return children;
  }

  return (
    <div
      role="group"
      data-calc-outline=""
      aria-label={label}
      className={`pointer-events-none absolute z-20 bg-slate-100 ${columns ? "end-0 top-0 border-b" : "bottom-0 start-0 border-e"} border-slate-300`}
      style={
        columns ? { [inline]: crossInset, height: extent } : { top: crossInset, width: extent }
      }
      ref={strip}
      onFocus={
        /** Remembers the native entry across changes to the visible range. @param event - Focused control. @returns Nothing. */ (
          event,
        ) => {
          if (event.target instanceof HTMLButtonElement) focused.current = event.target;
        }
      }
      onBlur={
        /** Stop tracking after focus leaves the outline normally. @param event - Departing control. @returns Nothing. */ (
          event,
        ) => {
          if (event.relatedTarget) focused.current = null;
        }
      }
      onMouseDown={
        /** Pointer tracking changes focus only inside an already focused outline. @param event - Initial press. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (event.currentTarget.contains(document.activeElement))
            (event.target as Element).closest("button")?.focus({ preventScroll: true });
        }
      }
      onKeyDown={keys}
    >
      {levels.map(
        /** Paints the native visible controls in level order. @param level - Zero-based level. @returns Button and pane entries. */
        (level) => (
          <div key={level}>
            {header > 0 && (
              <button
                type="button"
                data-level={level}
                data-pane={0}
                aria-label={`${label} level ${level + 1}`}
                className={buttonStyle}
                style={position(
                  SC_OL_POSOFFSET + level * SC_OL_BITMAPSIZE,
                  Math.floor((header - SC_OL_BITMAPSIZE) / 2),
                )}
                onClick={
                  /** Shows all details through the chosen level. @returns Nothing. */ () =>
                    activate({ columns, level })
                }
              >
                {outlineImage(levelImages[level])}
              </button>
            )}
            {axis.bands.map(
              /** Clips controls to one fixed or scrolling pane. @param pane - Split window index. @param band - Sheet pane. @param index - Pane order. @returns Pane outline controls. */
              (band, index) => {
                const end = band.clipEnd ?? axis.bands[index + 1]?.clipStart;
                const offset = header + band.clipStart;
                const limit = end === undefined ? undefined : end - band.clipStart;
                return (
                  <div
                    key={index}
                    className="absolute overflow-hidden"
                    style={
                      columns
                        ? {
                            [inline]: offset,
                            width: limit,
                            [inlineEnd]: limit === undefined ? 0 : undefined,
                            top: 0,
                            bottom: 0,
                          }
                        : {
                            top: offset,
                            height: limit,
                            bottom: limit === undefined ? 0 : undefined,
                            left: 0,
                            right: 0,
                          }
                    }
                  >
                    {entries(index, band, end, level)}
                  </div>
                );
              },
            )}
          </div>
        ),
      )}
    </div>
  );
}
