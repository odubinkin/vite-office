/** @fileoverview Browser projection of the native Calc fill handle and its tracked reference. */
import { useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import { KEY_MOD1, KEY_SHIFT, KEY_MOD2 } from "../../../vcl/keycodes";
import { ScRange } from "../../inc/address";
import { SetFillModeCopy } from "../../inc/global";
import { SheetSplitMode } from "../../source/core/data/document.sheet-visibility";
import { IsEditableMatrix, ResetFillTracking } from "../../source/ui/view/gridwin.autofill";
import { PreviousFillCell, UpdateFillTarget } from "../../source/ui/view/select.autofill";
import { ScFillMode, ScMarkType, ScSplitPos, type ScViewData } from "../../source/ui/view/viewdata";
import type { CalcPaintBand } from "./calc-grid-axis";
import {
  calcGridScrollStep,
  calcSelectionDelay,
  measureCalcGridPointer,
  type CalcGridClientPoint,
  type CalcGridPointerGeometry,
} from "./calc-grid-pointer";

const HIT_EXPANSION = 4;

/** Connects the native AutoFill release and double-click paths to an actual worksheet. */
export interface ScAutoFillBindings {
  readonly commit: (modifier: number) => void;
  readonly doubleClick: () => void;
  readonly quickHelp: (source: ScRange) => string;
  readonly pan: (
    grid: HTMLDivElement,
    dx: number,
    dy: number,
    leadingX: boolean,
    leadingY: boolean,
  ) => void;
}

/** Carries the source reference outline and optional deletion area while moving. */
interface FillPreview {
  readonly range: ScRange;
  readonly remove: ScRange | undefined;
  readonly tip: string;
  readonly pointer: CalcGridClientPoint;
}

/** Keeps the native fill hint on screen and away from the pointer, following VCL ImplSetHelpWindowPos.
 * @param tip - Mounted popover.
 * @param client - Grid window.
 * @param inline - Logical horizontal offset of the reference corner.
 * @param block - Vertical offset of the reference corner.
 * @param pointer - Current drag point.
 * @returns Nothing.
 */
function positionFillHint(
  tip: HTMLElement,
  client: HTMLElement,
  inline: number,
  block: number,
  pointer: CalcGridClientPoint,
): void {
  const viewport = client.ownerDocument.documentElement;
  const bounds = client.getBoundingClientRect();
  const width = tip.offsetWidth,
    height = tip.offsetHeight;
  const maxX = viewport.clientWidth - width,
    maxY = viewport.clientHeight - height;
  const edge = client.dir === "rtl" ? bounds.right - inline : bounds.left + inline;
  let left = Math.max(0, Math.min(edge + 8, maxX));
  let top = Math.max(0, Math.min(bounds.top + block + 4, maxY));
  const { clientX: x, clientY: y } = pointer;
  if (x >= left && x < left + width && y >= top && y < top + height) {
    const above = x > width + 2 && y > height + 2;
    left = above ? x - width - 2 : Math.max(0, Math.min(x + 2, maxX));
    top = above ? y - height - 2 : Math.max(0, Math.min(y + 2, maxY));
  }
  tip.style.left = left + "px";
  tip.style.top = top + "px";
}

/** Maps browser modifiers to the original VCL key bits. @param event - Pointer event. @returns Native key modifier mask. */
function mouseModifier(
  event: Pick<globalThis.PointerEvent, "ctrlKey" | "metaKey" | "shiftKey" | "altKey">,
): number {
  return (
    (event.ctrlKey || event.metaKey ? KEY_MOD1 : 0) |
    (event.shiftKey ? KEY_SHIFT : 0) |
    (event.altKey ? KEY_MOD2 : 0)
  );
}

/** Projects one native pane's highlight into the visible browser viewport. @param props - Preview, pane and worksheet device geometry. @returns Read-only feedback. */
function FillPreviewPane({
  preview,
  geometry,
  x,
  y,
}: {
  readonly preview: FillPreview;
  readonly geometry: CalcGridPointerGeometry;
  readonly x: CalcPaintBand;
  readonly y: CalcPaintBand;
}) {
  const { xAxis, yAxis, headerWidth, headerHeight } = geometry;
  const endX = x.clipEnd ?? (x.leading ? xAxis.bands.at(-1)?.clipStart : undefined);
  const endY = y.clipEnd ?? (y.leading ? yAxis.bands.at(-1)?.clipStart : undefined);
  /** Projects the source reference through the current pane. @param range - Native reference. @returns Overlay geometry. */
  function rectangle(range: ScRange) {
    const left = xAxis.Position(x, range.aStart.Col());
    const top = yAxis.Position(y, range.aStart.Row());
    return {
      insetInlineStart: left - x.clipStart,
      top: top - y.clipStart,
      width: xAxis.Position(x, range.aEnd.Col() + 1) - left,
      height: yAxis.Position(y, range.aEnd.Row() + 1) - top,
    };
  }
  return (
    <div
      className="pointer-events-none absolute z-[9] overflow-hidden"
      style={{
        insetInlineStart: headerWidth + x.clipStart,
        top: headerHeight + y.clipStart,
        ...(endX === undefined ? { insetInlineEnd: 0 } : { width: endX - x.clipStart }),
        ...(endY === undefined ? { bottom: 0 } : { height: endY - y.clipStart }),
      }}
    >
      <div
        data-calc-fill-preview=""
        className="absolute border-2 border-rose-600"
        style={rectangle(preview.range)}
      />
      {preview.remove && (
        <div
          data-calc-fill-shrink=""
          className="absolute bg-rose-500/20"
          style={rectangle(preview.remove)}
        />
      )}
    </div>
  );
}

/** Paints and tracks the native fill marker for the current editable view. @param props - Native view, actual sheet grid and operation bindings. @returns Handle and transient worksheet feedback. */
export function ScAutoFillOverlay({
  grid,
  view,
  geometry,
  bindings,
  enabled,
}: {
  readonly grid: RefObject<HTMLDivElement | null>;
  readonly view: ScViewData;
  readonly geometry: CalcGridPointerGeometry;
  readonly bindings: ScAutoFillBindings | undefined;
  readonly enabled: boolean;
}) {
  const table = view.GetDocument().FetchTable(view.GetTabNumber());
  const tracking = useWindowTracking(enabled && Boolean(bindings), table ?? view);
  const current = useRef(geometry);
  const [preview, setPreview] = useState<FillPreview>();
  useLayoutEffect(
    /** Keeps the viewport projection current during an owned window gesture. @returns Nothing. */
    () => {
      current.current = geometry;
    },
    [geometry],
  );
  const range = new ScRange();
  const type = view.GetSimpleArea(range);
  if (
    !enabled ||
    !bindings ||
    !table ||
    (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED) ||
    range.aEnd.Tab() !== view.GetTabNumber()
  )
    return null;

  const actions = bindings;
  const sheet = table;
  const column = range.aEnd.Col();
  const row = range.aEnd.Row();
  const tab = view.GetTabNumber();
  const mergedCol: [number] = [column];
  const mergedRow: [number] = [row];
  view.GetDocument().ExtendMerge(column, row, mergedCol, mergedRow, tab);
  const { xAxis, yAxis, headerWidth, headerHeight } = geometry;
  const layout = view.GetPaneLayout();
  const fixedX = layout?.horizontalMode === SheetSplitMode.FIX;
  const fixedY = layout?.verticalMode === SheetSplitMode.FIX;
  const size = Math.trunc(6 + (2 * view.GetZoomPercent()) / 100);

  /** Admits the original plain or matrix handle and captures its source. @param event - Fill marker press. @param pane - Native panel identity. @param leadingColumn - Whether started in the leading horizontal band. @param leadingRow - Whether started in the leading vertical band. @returns Nothing. */
  function start(
    event: PointerEvent<HTMLDivElement>,
    pane: ScSplitPos,
    leadingColumn: boolean,
    leadingRow: boolean,
  ): void {
    const client = grid.current;
    if (!client || type !== ScMarkType.SC_MARK_SIMPLE || event.button !== 0) return;
    event.stopPropagation();
    if (event.detail === 2) {
      event.preventDefault();
      return;
    }
    const gridWindow = client;
    let repeat: ReturnType<typeof setTimeout> | undefined;
    let leadingX = leadingColumn;
    let leadingY = leadingRow;
    let activePane = pane;
    let lastPoint: CalcGridClientPoint | undefined;
    let modifier = mouseModifier(event);

    /** Maps the captured pointer into the source selection engine. @param pointer - Current browser pointer. @param scrolling - Whether repeating is allowed. @returns Nothing. */
    function update(pointer: CalcGridClientPoint, scrolling: boolean) {
      clearTimeout(repeat);
      const inner = current.current;
      const { point, dx, dy, xBand, yBand } = measureCalcGridPointer(
        gridWindow,
        pointer,
        inner,
        view,
        "fill",
      );
      const promoteX = fixedX && leadingX && !xBand.leading;
      const promoteY = fixedY && leadingY && !yBand.leading;
      if (activePane === view.GetActivePart() && (promoteX || promoteY)) {
        activePane = (activePane |
          (promoteX ? ScSplitPos.SC_SPLIT_TOPRIGHT : 0) |
          (promoteY ? ScSplitPos.SC_SPLIT_BOTTOMLEFT : 0)) as ScSplitPos;
        view.SetActivePart(activePane);
      }
      if (promoteX) leadingX = false;
      if (promoteY) leadingY = false;
      SetFillModeCopy(Boolean(modifier & KEY_MOD1));
      const col =
        dx <= 0 && point.x <= Math.trunc(point.width / 2)
          ? PreviousFillCell(sheet, point.column, true)
          : point.column;
      const row =
        dy <= 0 && point.y <= Math.trunc(point.height / 2)
          ? PreviousFillCell(sheet, point.row, false)
          : point.row;
      const next = UpdateFillTarget(view, range, col, row);
      if (next)
        setPreview({
          range: next,
          remove: view.GetDelMark(),
          tip: actions.quickHelp(range),
          pointer,
        });
      if (scrolling && (dx || dy)) {
        actions.pan(
          gridWindow,
          calcGridScrollStep(inner.xAxis, leadingX, fixedX && leadingX ? 0 : dx),
          calcGridScrollStep(inner.yAxis, leadingY, fixedY && leadingY ? 0 : dy),
          leadingX,
          leadingY,
        );
        repeat = setTimeout(
          /** Continues scrolling while the captured device is beyond the worksheet. @returns Nothing. */
          () => update(pointer, true),
          calcSelectionDelay(gridWindow, pointer, inner),
        );
      }
    }

    tracking.StartTracking(event, {
      onStart:
        /** Starts the actual fill mode and retains original selection ownership. @returns Nothing. */
        () => {
          gridWindow.focus();
          view.SetActivePart(pane);
          if (IsEditableMatrix(view, range)) view.SetDragMode(range, ScFillMode.MATRIX);
          else view.SetFillMode(range);
          view.GetMarkData().MarkToSimple();
          view.SetRefEnd(column, row, tab);
        },
      onMove:
        /** Continues native selection tracking for the captured device. @param pointer - Browser release coordinates. @returns Nothing. */
        (pointer) => {
          lastPoint = { clientX: pointer.clientX, clientY: pointer.clientY };
          modifier = mouseModifier(pointer);
          update(lastPoint, true);
        },
      onModifierChange:
        /** VCL ImplHandleSalKeyMod replays the last motion with the new modifier state. @param key - Key transition. @returns Nothing. */
        (key) => {
          modifier = mouseModifier(key);
          if (lastPoint) update(lastPoint, true);
        },
      onEnd:
        /** Applies the final state and releases native reference tracking. @param cancelled - Whether the gesture was discarded. @param pointer - Current release event. @returns Nothing. */
        (cancelled, pointer) => {
          clearTimeout(repeat);
          // Return ends tracking with the last position. Escape discards it.
          if (!cancelled && (pointer || lastPoint)) {
            if (pointer) {
              modifier = mouseModifier(pointer);
              if (
                lastPoint ||
                pointer.clientX !== event.clientX ||
                pointer.clientY !== event.clientY
              )
                update(pointer, false);
            }
            SetFillModeCopy(Boolean(modifier & KEY_MOD1));
            actions.commit(modifier);
          } else ResetFillTracking(view);
          setPreview(undefined);
        },
    });
  }

  return xAxis.bands.flatMap(
    /** Projects all pane copies of the single native handle. @param x - Current column band. @param colPart - Pane column. @returns Sheet overlays. */
    (x, colPart) =>
      yAxis.bands.map(
        /** Paints the handle where its original cell meets this pane. @param y - Current row band. @param rowPart - Pane row. @returns Handle and preview. */
        (y, rowPart) => {
          const visible = x.cells.includes(column) && y.cells.includes(row);
          const pane = ((!x.leading && xAxis.bands.length > 1 ? 1 : 0) |
            (!y.leading ? 2 : 0)) as ScSplitPos;
          const leading = size / 2 + HIT_EXPANSION;
          return (
            <div key={`${colPart}:${rowPart}`}>
              {preview && <FillPreviewPane {...{ preview, geometry, x, y }} />}
              {preview?.tip &&
                pane === view.GetActivePart() &&
                grid.current &&
                createPortal(
                  <div
                    role="tooltip"
                    className="pointer-events-none fixed z-[51] max-w-[100vw] break-words rounded-sm border border-slate-300 bg-white px-2 py-0.5 shadow-sm whitespace-pre-wrap"
                    ref={
                      /** Places the native endpoint hint within the browser screen, outside the clipped grid. @param tip - Measured popover. @returns Nothing. */ (
                        tip,
                      ) => {
                        const client = grid.current;
                        if (!tip || !client) return;
                        positionFillHint(
                          tip,
                          client,
                          headerWidth +
                            xAxis.Position(
                              x,
                              view.GetRefEndX() + Number(view.GetRefEndX() >= column),
                            ),
                          headerHeight +
                            yAxis.Position(y, view.GetRefEndY() + Number(view.GetRefEndY() >= row)),
                          preview.pointer,
                        );
                      }
                    }
                  >
                    {preview.tip}
                  </div>,
                  grid.current.ownerDocument.body,
                )}
              {visible && (
                <div
                  aria-hidden="true"
                  data-calc-auto-fill-handle=""
                  className={`absolute z-[11] flex cursor-crosshair items-center justify-center ${type === ScMarkType.SC_MARK_SIMPLE_FILTERED ? "pointer-events-none" : ""}`}
                  style={{
                    insetInlineStart: headerWidth + xAxis.Position(x, mergedCol[0] + 1) - leading,
                    top: headerHeight + yAxis.Position(y, mergedRow[0] + 1) - leading,
                    width: leading * 2,
                    height: leading * 2,
                  }}
                  onPointerDown={
                    /** Gives the fill marker priority over ordinary cell and page selection. @param event - Platform pointer press. @returns Nothing. */
                    (event) => start(event, pane, x.leading, y.leading)
                  }
                  onDoubleClick={
                    /** Handles a browser double click without extending the drag. @param event - Fill marker double click. @returns Nothing. */
                    (event) => {
                      if (event.button !== 0 || type !== ScMarkType.SC_MARK_SIMPLE) return;
                      event.stopPropagation();
                      actions.doubleClick();
                    }
                  }
                >
                  <div
                    className={`pointer-events-none border border-white ${pane === view.GetActivePart() ? "bg-indigo-700" : "bg-sky-500"}`}
                    style={{ width: size, height: size }}
                  />
                </div>
              )}
            </div>
          );
        },
      ),
  );
}
