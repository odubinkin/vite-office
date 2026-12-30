/** @fileoverview Connects native RangeFinder hit testing and drag editing to a live worksheet. */
import { useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import type { ScRange } from "../../inc/address";
import type { ScRangeFindList } from "../../source/ui/app/rfindlst";
import { HitRangeFinder, RFMouseMove, RfCorner } from "../../source/ui/view/gridwin.rangefinder";
import type { ScViewData } from "../../source/ui/view/viewdata";
import {
  calcGridDrag,
  type CalcDragPan,
  measureCalcGridPointer,
  type CalcGridClientPoint,
  type CalcGridPointerGeometry,
} from "./calc-grid-pointer";

/** Active input owner and original worksheet scrolling callbacks. */
export interface ScRangeFinderBindings {
  readonly list: ScRangeFindList;
  readonly update: (index: number, range: ScRange) => void;
  readonly pan: CalcDragPan;
}

const SCROLL_INTERVAL = 10;

/** Maps the physical mouse pixel used by GetPosFromPixel into grid edge coordinates. @param grid - Worksheet. @param pointer - Client position. @returns Pointer for hit testing and captured movement. */
function rangeFinderPixel(grid: HTMLDivElement, pointer: CalcGridClientPoint): CalcGridClientPoint {
  // Calc mirrors a pixel at width - 1 - x. The shared grid geometry mirrors edges at width - x.
  return grid.dir === "rtl" ? { clientX: pointer.clientX + 1, clientY: pointer.clientY } : pointer;
}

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
      rangeFinderPixel(grid.current, pointer),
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
    if (!client || !bindings || !source || event.button !== 0) return;
    const hit = source;
    const entry = bindings.list.GetEntries()[hit.index];
    if (!entry) return;
    const captured = entry;
    const origin = bindings;
    const element = client;
    const drag = calcGridDrag(
      element,
      view,
      rangeFinderPixel(element, event),
      current.current.geometry,
      origin.pan,
    );
    let pointer: CalcGridClientPoint = { clientX: event.clientX, clientY: event.clientY };
    let timer: ReturnType<typeof setTimeout> | undefined;

    /** Applies native capture coordinates through the actual input handler. @param release - Whether to finalize the native endpoints. @returns Nothing. */
    function move(release: boolean): void {
      clearTimeout(timer);
      const state = current.current;
      if (state.bindings?.list !== origin.list) return;
      const { point, repeat } = drag.sample(rangeFinderPixel(element, pointer), state.geometry);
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
      if (!release && repeat) {
        timer = setTimeout(
          /** Continues native out-of-client drawing while the window owns the pointer. @returns Nothing. */
          () => move(false),
          SCROLL_INTERVAL,
        );
      }
    }

    event.stopPropagation();
    tracking.StartTracking(event, {
      allowRepeatedPress: true,
      onStart:
        /** Activates the reference pane without taking focus from the formula editor. @returns Nothing. */
        () => {
          if (drag.pane !== view.GetActivePart()) view.SetActivePart(drag.pane);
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
