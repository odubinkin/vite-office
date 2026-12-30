/** @fileoverview Browser rendering and hit regions for svx/source/dialog/frmsel.cxx. */
import { Fragment, useRef } from "react";
import {
  FrameBorderType as Edge,
  FrameBorderState as State,
  type FrameSelector,
} from "../../source/dialog/frmsel";
import type { SvxBorderLine } from "../../../editeng/source/items/borderline";

// InitSize and InitBorderGeometry for a 128px control with 7px Colibre markers.
// The centered 121px drawing surface starts at (3,3).
const first = 3 + 7 + 3 + 4,
  middle = 3 + 60,
  last = 2 * middle - first;
const near = 3,
  far = 3 + 121 - 7;
const outer = 4 + 5,
  inner = 4 + 2;

/** Local pixel rectangle for a cell or hit strip. */
type Cell = { x: number; y: number; width: number; height: number };
/** Colibre marker and its top left corner. */
type Marker = readonly [id: number, left: number, top: number];
/** Accessible label, marker pair and hit bounds. */
type Region = { name: string; markers: readonly [Marker, Marker]; bounds: Cell };

/** Builds both draw and input geometry from the enabled dividers. @param edges - Native borders. @returns Preview cells and line regions. */
function frameGeometry(edges: readonly Edge[]) {
  const both = edges.includes(Edge.TLBR) && edges.includes(Edge.BLTR);
  const inset = both ? inner : outer;
  const rows = edges.includes(Edge.Horizontal) ? 2 : 1;
  const cols = edges.includes(Edge.Vertical) ? 2 : 1;
  const h = rows === 2 ? inset : outer,
    v = cols === 2 ? inset : outer;
  const span = last - first;
  const cells: Cell[] = [];
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < cols; col++) {
      cells.push({
        x: first + (col * span) / cols,
        y: first + (row * span) / rows,
        width: span / cols,
        height: span / rows,
      });
    }
  /** Creates one horizontal or vertical marker pair and click strip. @param name - Edge label. @param pos - Line center. @param vertical - Axis. @returns Native region. */
  function strip(name: string, pos: number, vertical: boolean): Region {
    const half = vertical ? v : h;
    const start = pos - (pos === first ? outer : half);
    const size = pos + (pos === last ? outer : half) - start + 1;
    const length = span + 2 * outer + 1;
    return vertical
      ? {
          name,
          markers: [
            [1, pos - 3, near],
            [2, pos - 3, far],
          ],
          bounds: { x: start, y: first - outer, width: size, height: length },
        }
      : {
          name,
          markers: [
            [3, near, pos - 3],
            [4, far, pos - 3],
          ],
          bounds: { x: first - outer, y: start, width: length, height: size },
        };
  }
  const square = { x: first, y: first, width: span, height: span };
  const regions: Partial<Record<Edge, Region>> = {
    [Edge.Left]: strip("Left", first, true),
    [Edge.Right]: strip("Right", last, true),
    [Edge.Top]: strip("Top", first, false),
    [Edge.Bottom]: strip("Bottom", last, false),
    [Edge.Horizontal]: strip("Horizontal", middle, false),
    [Edge.Vertical]: strip("Vertical", middle, true),
    [Edge.TLBR]: {
      name: "Top-left to bottom-right",
      markers: [
        [5, near, near],
        [6, far, far],
      ],
      bounds: square,
    },
    [Edge.BLTR]: {
      name: "Bottom-left to top-right",
      markers: [
        [7, near, far],
        [8, far, near],
      ],
      bounds: square,
    },
  };
  /** Tests the diagonal quadrants and their shared central third. @param edge - Diagonal. @param x - Pointer column. @param y - Pointer row. @returns Whether the cell accepts the pointer. */
  function diagonalHit(edge: Edge, x: number, y: number): boolean {
    for (const cell of cells) {
      const dx = x - cell.x - v - 1,
        dy = y - cell.y - h - 1;
      const width = cell.width - 2 * v + 1,
        height = cell.height - 2 * h + 1;
      if (dx < 0 || dy < 0 || dx >= width || dy >= height) continue;
      const w = Math.floor(width / 3),
        t = Math.floor(height / 3);
      const left = Math.floor((width - w) / 2),
        top = Math.floor((height - t) / 2);
      if (!both || (dx >= left && dx < left + w && dy >= top && dy < top + t)) return true;
      return (dx < width / 2 === dy < height / 2) === (edge === Edge.TLBR);
    }
    return false;
  }
  /** Finds all intersecting native regions independently of DOM stacking. @param x - Column. @param y - Row. @returns Hit edges. */
  function hit(x: number, y: number): Edge[] {
    return edges.filter(
      /** Tests one enabled edge. @param edge - Border. @returns Hit state. */ (edge) => {
        if (edge === Edge.TLBR || edge === Edge.BLTR) return diagonalHit(edge, x, y);
        const r = regions[edge]?.bounds;
        return !!r && x >= r.x && y >= r.y && x < r.x + r.width && y < r.y + r.height;
      },
    );
  }
  return { regions, cells, hit };
}

// Colibre svx/res/frmsel1..16 foreground paths. The native bitmap mask is transparent here.
const paths: Record<number, string> = {
  1: "m2 0v3h-1-1v1h1v1h1v1h1v1h1v-1h1v-1h1v-1h1v-1h-2v-3z",
  2: "m2 7v-3h-1-1v-1h1v-1h1v-1h1v-1h1v1h1v1h1v1h1v1h-2v3z",
  3: "m0 5h3v1 1h1v-1h1v-1h1v-1h1v-1h-1v-1h-1v-1h-1v-1h-1v2h-3z",
  4: "m7 2h-3v-1-1h-1v1h-1v1h-1v1h-1v1h1v1h1v1h1v1h1v-2h3z",
  5: "m7 7h-5v-1h1v-1h-1v-1h-1v-1h1v-1h1v-1h1v1h1v1h1v-1h1z",
  6: "m0 0h5v1h-1v1h1v1h1v1h-1v1h-1v1h-1v-1h-1v-1h-1v1h-1z",
  7: "m7 0h-5v1h1v1h-1v1h-1v1h1v1h1v1h1v-1h1v-1h1v1h1z",
  8: "m0 7h5v-1h-1v-1h1v-1h1v-1h-1v-1h-1v-1h-1v1h-1v1h-1v-1h-1z",
  9: "m3 0h1v7h-1z",
  10: "m3 0h1v7h-1z",
  11: "m3-7h1v7h-1z",
  12: "m3-7h1v7h-1z",
  13: "m2 2v1h1v-1zm1 1v1h1v-1zm1 1v1h1v-1zm1 1v1h1v-1zm1 1v1h1v-1z",
  14: "m0 0v1h1v-1zm1 1v1h1v-1zm1 1v1h1v-1zm1 1v1h1v-1zm1 1v1h1v-1z",
  15: "m7 0v1h-1v-1zm-1 1v1h-1v-1zm-1 1v1h-1v-1zm-1 1v1h-1v-1zm-1 1v1h-1v-1z",
  16: "m5 2v1h-1v-1zm-1 1v1h-1v-1zm-1 1v1h-1v-1zm-1 1v1h-1v-1zm-1 1v1h-1v-1z",
};

/** Presents native keyboard selection, pointer hits and line states. @param props - Selector, line painter and draft notifications. @returns Frame control. */
export function FrameSelectorView({
  selector,
  formatLine,
  onChange,
}: {
  selector: FrameSelector;
  formatLine: (line: SvxBorderLine | undefined) => string;
  onChange: (edited: boolean) => void;
}): React.JSX.Element {
  const edges = selector.GetEnabledBorders();
  const { regions, cells, hit } = frameGeometry(edges);
  const pointerFocus = useRef(false);
  /** Gives the frame silent focus and applies the native press. @param group - Frame. @param clicked - Hit edges. @param extend - Modifier selection. @returns Nothing. */
  function press(group: HTMLElement, clicked: Edge[], extend: boolean) {
    pointerFocus.current = true;
    try {
      group.focus();
    } finally {
      pointerFocus.current = false;
    }
    selector.MouseButtonDown(clicked, extend);
    onChange(true);
  }
  return (
    <div
      className="group/frame relative rounded bg-slate-50 outline-offset-2 focus:outline-indigo-600 has-[[aria-pressed=true]]:focus:outline-none"
      style={{ width: 128, height: 128 }}
      role="group"
      aria-label="User-defined borders"
      tabIndex={0}
      onMouseDown={
        /** Resolves the pointer in local frame coordinates. @param event - Mouse press. @returns Nothing. */ (
          event,
        ) => {
          if (event.button !== 0) return;
          event.preventDefault();
          const box = event.currentTarget.getBoundingClientRect();
          press(
            event.currentTarget,
            hit(Math.floor(event.clientX - box.left), Math.floor(event.clientY - box.top)),
            event.shiftKey || event.ctrlKey || event.metaKey,
          );
        }
      }
      onFocus={
        /** Auto-selects only on keyboard entry. @param event - Focus transfer. @returns Nothing. */ (
          event,
        ) => {
          if (event.target === event.currentTarget && !pointerFocus.current) {
            selector.GetFocus();
            onChange(false);
          }
        }
      }
      onKeyDown={
        /** Navigates without editing until Space. @param event - Key press. @returns Nothing. */ (
          event,
        ) => {
          if (
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey &&
            !event.metaKey &&
            selector.KeyInput(event.key)
          ) {
            event.preventDefault();
            event.stopPropagation();
            onChange(event.key === " ");
          }
        }
      }
    >
      {edges.map(
        /** Paints one selectable native border and its two markers. @param edge - Border. @returns Line and markers. */ (
          edge,
        ) => {
          const region = regions[edge];
          if (!region) return null;
          const { x, y, width, height } = region.bounds;
          const state = selector.GetFrameBorderState(edge),
            selected = selector.IsBorderSelected(edge);
          const stroke =
            state === State.DontCare
              ? "3px solid #94a3b8"
              : state === State.Hide
                ? "1px dotted #cbd5e1"
                : formatLine(selector.GetFrameBorderStyle(edge));
          const lineClass = selected
            ? "absolute group-focus/frame:outline-dashed group-focus/frame:outline-1 group-focus/frame:outline-offset-4 group-focus/frame:outline-indigo-600"
            : "absolute";
          const diagonal = edge === Edge.TLBR || edge === Edge.BLTR;
          const vertical = edge === Edge.Left || edge === Edge.Right || edge === Edge.Vertical;
          const pos =
            edge === Edge.Left || edge === Edge.Top
              ? first
              : edge === Edge.Bottom || edge === Edge.Right
                ? last
                : middle;
          return (
            <Fragment key={edge}>
              <button
                type="button"
                tabIndex={-1}
                aria-label={region.name + " border"}
                aria-pressed={selected}
                aria-description={
                  state === State.Show ? "Visible" : state === State.Hide ? "Hidden" : "Unchanged"
                }
                data-writer-border-state={state}
                data-writer-border-edge={edge}
                className="absolute"
                style={{
                  left: x,
                  top: y,
                  width,
                  height,
                  pointerEvents: diagonal ? "none" : undefined,
                }}
                onClick={
                  /** Provides non-pointer activation without repeating mouse presses. @param event - Accessible click. @returns Nothing. */ (
                    event,
                  ) => {
                    const group = event.currentTarget.parentElement;
                    if (group && event.detail === 0)
                      press(group, [edge], event.shiftKey || event.ctrlKey || event.metaKey);
                  }
                }
              >
                {diagonal ? (
                  cells.map(
                    /** Draws a separate diagonal in each native cell. @param cell - Preview rectangle. @returns Diagonal stroke. */ (
                      cell,
                    ) => {
                      const down = edge === Edge.TLBR;
                      return (
                        <span
                          key={cell.x + "-" + cell.y}
                          aria-hidden="true"
                          className={lineClass + " origin-left"}
                          style={{
                            left: cell.x - x,
                            top: cell.y - y + (down ? 0 : cell.height),
                            width: Math.hypot(cell.width, cell.height),
                            transform:
                              "rotate(" +
                              Math.atan2(down ? cell.height : -cell.height, cell.width) +
                              "rad)",
                            borderTop: stroke,
                          }}
                        />
                      );
                    },
                  )
                ) : (
                  <span
                    aria-hidden="true"
                    className={lineClass}
                    style={
                      vertical
                        ? {
                            left: pos - x,
                            top: first - y,
                            height: last - first,
                            borderLeft: stroke,
                          }
                        : { top: pos - y, left: first - x, width: last - first, borderTop: stroke }
                    }
                  />
                )}
              </button>
              {region.markers.map(
                /** Uses the selected arrow or its neutral tick. @param marker - Image index and position. @returns Colibre indicator. */ ([
                  id,
                  left,
                  top,
                ]) => {
                  const icon = selected ? id : id + 8;
                  return (
                    <svg
                      key={id}
                      aria-hidden="true"
                      data-frame-arrow={selected ? id : undefined}
                      width="7"
                      height="7"
                      className="pointer-events-none absolute"
                      style={{ left, top }}
                    >
                      <path
                        fill="currentColor"
                        className={selected ? "text-indigo-600" : "text-slate-400"}
                        d={paths[icon]}
                        transform={icon === 11 || icon === 12 ? "rotate(90)" : undefined}
                      />
                    </svg>
                  );
                },
              )}
            </Fragment>
          );
        },
      )}
    </div>
  );
}
