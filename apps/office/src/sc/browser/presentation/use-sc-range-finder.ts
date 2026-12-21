/** @fileoverview Connects native RangeFinder hit testing and drag editing to a live worksheet. */
import { useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import type { ScRange } from "../../inc/address";
import { SheetSplitMode } from "../../source/core/data/document.sheet-visibility";
import type { ScRangeFindList } from "../../source/ui/app/rfindlst";
import { HitRangeFinder, RFMouseMove, RfCorner } from "../../source/ui/view/gridwin.rangefinder";
import { ScSplitPos, type ScViewData } from "../../source/ui/view/viewdata";
import {
  calcGridScrollStep,
  measureCalcGridPointer,
  type CalcGridClientPoint,
  type CalcGridPointerGeometry,
} from "./calc-grid-pointer";
import type { ScPageBreakDragBindings } from "./use-sc-page-break-drag";

/** Active input owner and original worksheet scrolling callbacks. */
export interface ScRangeFinderBindings {
  readonly list: ScRangeFindList;
  readonly update: (index: number, range: ScRange) => void;
  readonly pan: ScPageBreakDragBindings["pan"];
}

const SCROLL_INTERVAL = 10;

/** Connects native reference hit, capture and live input replacement. @param grid - Worksheet client. @param view - Actual view data. @param geometry - Active browser pane mapping. @param bindings - Current formula edit's native reference list. @returns Handler and resize cursor. */
export function useScRangeFinder(
  grid: RefObject<HTMLDivElement | null>,
  view: ScViewData,
  geometry: CalcGridPointerGeometry,
  bindings: ScRangeFinderBindings | undefined,
) {
  const tracking = useWindowTracking(Boolean(bindings), bindings?.list);
  const current = useRef({ geometry, bindings });
  const [hover, setHover] = useState<{ list: ScRangeFindList; cursor: string }>();
  useLayoutEffect(
    /** Refreshes the measured client state borrowed by an owned pointer sequence. @returns Nothing. */
    () => {
      current.current = { geometry, bindings };
    },
    [geometry, bindings],
  );

  /** Borrows the native range under the current platform pointer. @param pointer - Browser client coordinate. @returns Original hit, if any. */
  function hitAt(pointer: CalcGridClientPoint) {
    if (!bindings || bindings.list.IsHidden() || !grid.current) return undefined;
    const { point, inside } = measureCalcGridPointer(
      grid.current,
      pointer,
      current.current.geometry,
      view,
      true,
    );
    return inside
      ? HitRangeFinder(bindings.list.GetEntries(), view.CurrentTabForData(), point)
      : undefined;
  }

  /** Resolves the original hand or resize pointer while hovering a reference. @param event - Current grid pointer. @returns Nothing. */
  function onPointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (event.buttons || tracking.IsTracking()) return;
    const hit = hitAt(event);
    if (!bindings || !hit) {
      setHover(undefined);
      return;
    }
    const cursor = hit.corner === RfCorner.NONE ? "grab" : "crosshair";
    if (hover?.list !== bindings.list || hover.cursor !== cursor)
      setHover({ list: bindings.list, cursor });
  }

  /** Clears hover on exit when a reference does not own the cursor. @returns Nothing. */
  function onPointerLeave(): void {
    if (!tracking.IsTracking()) setHover(undefined);
  }

  /** Gives native reference movement priority before worksheet pointer selection. @param event - Original pointer press. @returns Nothing. */
  function onPointerDownCapture(event: PointerEvent<HTMLDivElement>): void {
    const client = grid.current;
    const source = hitAt(event);
    if (!client || !bindings || !source || event.button !== 0 || event.detail > 1) return;
    const hit = source;
    const entry = bindings.list.GetEntries()[hit.index];
    if (!entry) return;
    const captured = entry;
    const origin = bindings;
    const element = client;
    const start = measureCalcGridPointer(element, event, current.current.geometry, view, true);
    const layout = view.GetPaneLayout();
    const fixedX = layout?.horizontalMode === SheetSplitMode.FIX;
    const fixedY = layout?.verticalMode === SheetSplitMode.FIX;
    let leadingX = start.xBand.leading;
    let leadingY = start.yBand.leading;
    let pane = ((!leadingX && layout?.horizontalMode ? 1 : 0) | (!leadingY ? 2 : 0)) as ScSplitPos;
    let pointer: CalcGridClientPoint = { clientX: event.clientX, clientY: event.clientY };
    let timer: ReturnType<typeof setTimeout> | undefined;

    /** Applies native capture coordinates through the actual input handler. @param release - Whether to finalize the native endpoints. @returns Nothing. */
    function move(release: boolean): void {
      clearTimeout(timer);
      const state = current.current;
      if (state.bindings?.list !== origin.list) return;
      const { point, dx, dy, xBand, yBand } = measureCalcGridPointer(
        element,
        pointer,
        state.geometry,
        view,
        true,
      );
      const right = fixedX && leadingX && !xBand.leading;
      const down = fixedY && leadingY && !yBand.leading;
      if (pane === view.GetActivePart() && (right || down)) {
        pane = (pane |
          (right ? ScSplitPos.SC_SPLIT_TOPRIGHT : 0) |
          (down ? ScSplitPos.SC_SPLIT_BOTTOMLEFT : 0)) as ScSplitPos;
        view.SetActivePart(pane);
      }
      if (right) leadingX = false;
      if (down) leadingY = false;
      const doc = view.GetDocument();
      const currentRange = captured.aRef;
      const range = RFMouseMove(
        currentRange,
        hit,
        point.column,
        point.row,
        doc.MaxCol(),
        doc.MaxRow(),
        release,
      );
      if (!range.aStart.equals(currentRange.aStart) || !range.aEnd.equals(currentRange.aEnd))
        origin.update(hit.index, range);
      if (!release && (dx || dy)) {
        origin.pan(
          element,
          calcGridScrollStep(state.geometry.xAxis, leadingX, fixedX && leadingX ? 0 : dx),
          calcGridScrollStep(state.geometry.yAxis, leadingY, fixedY && leadingY ? 0 : dy),
          leadingX,
          leadingY,
        );
        timer = setTimeout(
          /** Continues native out-of-client drawing while the window owns the pointer. @returns Nothing. */
          () => move(false),
          SCROLL_INTERVAL,
        );
      }
    }

    event.stopPropagation();
    tracking.StartTracking(event, {
      onStart:
        /** Activates the reference pane without taking focus from the formula editor. @returns Nothing. */
        () => {
          if (pane !== view.GetActivePart()) view.SetActivePart(pane);
          // Repaint the active pane even if the pointer shape did not change.
          setHover({
            list: origin.list,
            cursor: hit.corner === RfCorner.NONE ? "grab" : "crosshair",
          });
        },
      onMove:
        /** Moves the same native formula reference during window capture. @param event - Actual pointer coordinates. @returns Nothing. */
        (event) => {
          pointer = event;
          move(false);
        },
      onEnd:
        /** Finalizes the latest reference on either normal or cancelled tracking. @param _cancelled - Original cancellation flag. @param event - Optional last platform pointer. @returns Nothing. */
        (_cancelled, event) => {
          if (event) pointer = event;
          move(true);
          setHover(undefined);
        },
    });
  }

  return {
    cursor: hover?.list === bindings?.list ? hover?.cursor : undefined,
    handlers: { onPointerMove, onPointerLeave, onPointerDownCapture },
  };
}
