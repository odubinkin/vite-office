/** @fileoverview Connects native Calc page-break tracking to measured browser pane coordinates. */
import { useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import { SheetSplitMode } from "../../source/core/data/document.sheet-visibility";
import { ScSplitPos } from "../../source/ui/inc/viewdata";
import type { ScPageBreakData } from "../../source/ui/docshell/pagedata";
import type { ScViewData } from "../../source/ui/view/viewdata";
import {
  HitPageBreak,
  PagebreakMove,
  ScPageBreakDragMode,
  type ScPageBreakDrag,
  type ScPageBreakHit,
} from "../../source/ui/view/gridwin2.page-break";
import {
  calcGridScrollStep,
  measureCalcGridPointer,
  type CalcGridClientPoint,
  type CalcGridPointerGeometry,
} from "./calc-grid-pointer";

/** Supplies the real view's existing pane scrolling and release bindings. */
export interface ScPageBreakDragBindings {
  readonly commit: (hit: ScPageBreakHit, drag: ScPageBreakDrag) => void;
  readonly pan: (
    grid: HTMLDivElement,
    dx: number,
    dy: number,
    leadingX: boolean,
    leadingY: boolean,
  ) => void;
}

const mode = ScPageBreakDragMode;
const SCROLL_INTERVAL = 10;

/** Projects native cursor kinds to browser resize cursors. @param hit - Original hovered edge or break. @returns CSS cursor when a page boundary owns the pointer. */
function cursorFor(hit: ScPageBreakDragMode): string | undefined {
  switch (hit) {
    case mode.Left:
    case mode.Right:
    case mode.ColumnBreak:
      return "ew-resize";
    case mode.Top:
    case mode.Bottom:
    case mode.RowBreak:
      return "ns-resize";
    case mode.TopLeft:
    case mode.BottomRight:
      return "nwse-resize";
    case mode.TopRight:
    case mode.BottomLeft:
      return "nesw-resize";
    default:
      return undefined;
  }
}

/** Connects source hit detection, page dragging, capture cancellation and scrolling. @param grid - Active worksheet grid. @param view - Native view owner. @param data - Preview data when Page Break Preview is active. @param geometry - Current browser pane mapping. @param bindings - View scroll and release actions. @param enabled - Current input gesture admission. @returns Browser handlers, current cursor and drag rectangle. */
export function useScPageBreakDrag(
  grid: RefObject<HTMLDivElement | null>,
  view: ScViewData,
  data: ScPageBreakData | undefined,
  geometry: CalcGridPointerGeometry,
  bindings: ScPageBreakDragBindings | undefined,
  enabled: boolean,
) {
  const active = Boolean(enabled && data && bindings);
  const tracking = useWindowTracking(
    active,
    view.GetDocument().FetchTable(view.GetTabNumber()) ?? view,
  );
  const currentGeometry = useRef(geometry);
  const isTracking = useRef(false);
  const [hover, setHover] = useState(mode.None);
  const [drag, setDrag] = useState<ScPageBreakDrag>();
  useLayoutEffect(
    /** Updates the borrowed pane geometry after a native viewport change. @returns Nothing. */
    () => {
      currentGeometry.current = geometry;
    },
    [geometry],
  );

  /** Reads the active preview hit only over the actual scroll client. @param pointer - Current browser pointer. @returns Original boundary admission. */
  function hitAt(pointer: CalcGridClientPoint): ScPageBreakHit | undefined {
    const client = grid.current;
    if (!active || !client || !data) return undefined;
    const { inside, point } = measureCalcGridPointer(
      client,
      pointer,
      currentGeometry.current,
      view,
    );
    return inside ? HitPageBreak(data, point) : undefined;
  }

  /** Updates the native page boundary pointer without changing selection. @param event - Hovering browser pointer. @returns Nothing. */
  function onPointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (!isTracking.current && !event.buttons)
      setHover(
        event.target instanceof HTMLElement &&
          event.target.closest(
            "button,input,textarea,[contenteditable],[data-calc-auto-fill-handle]",
          )
          ? mode.None
          : (hitAt(event)?.mode ?? mode.None),
      );
  }

  /** Clears the page-specific hover pointer when leaving the worksheet. @returns Nothing. */
  function onPointerLeave(): void {
    if (!isTracking.current) setHover(mode.None);
  }

  /** Admits an original page boundary before ordinary cell pointer tracking. @param event - Current grid button press. @returns Nothing. */
  function onPointerDownCapture(event: PointerEvent<HTMLDivElement>): void {
    const client = grid.current;
    if (
      event.button !== 0 ||
      event.detail > 1 ||
      !client ||
      !bindings ||
      (event.target instanceof HTMLElement &&
        event.target.closest(
          "button,input,textarea,[contenteditable],[data-calc-auto-fill-handle]",
        ))
    )
      return;
    const source = hitAt(event);
    if (!source) return;
    const hit = source;
    const clientGrid = client;
    const actions = bindings;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const layout = view.GetPaneLayout();
    const horizontalFixed = layout?.horizontalMode === SheetSplitMode.FIX;
    const verticalFixed = layout?.verticalMode === SheetSplitMode.FIX;
    const { xBand: sourceX, yBand: sourceY } = measureCalcGridPointer(
      clientGrid,
      event,
      currentGeometry.current,
      view,
    );
    let leadingX = sourceX.leading;
    let leadingY = sourceY.leading;

    /** Advances the matching fixed pane once tracking crosses its forward edge. @param trailingX - Pointer has reached the moving horizontal pane. @param trailingY - Pointer has reached the moving vertical pane. @returns Nothing. */
    function promote(trailingX: boolean, trailingY: boolean) {
      const active = view.GetActivePart();
      const right = horizontalFixed && leadingX && trailingX;
      const bottom = verticalFixed && leadingY && trailingY;
      const startingPart = (!leadingX && layout?.horizontalMode ? 1 : 0) | (!leadingY ? 2 : 0);
      if (startingPart === active && (right || bottom))
        view.SetActivePart(
          (active |
            (right ? ScSplitPos.SC_SPLIT_TOPRIGHT : 0) |
            (bottom ? ScSplitPos.SC_SPLIT_BOTTOMLEFT : 0)) as ScSplitPos,
        );
      if (right) leadingX = false;
      if (bottom) leadingY = false;
    }

    /** Updates the snap and viewport until the original pointer returns or releases. @param pointer - Tracked browser pointer. @returns Nothing. */
    function move(pointer: CalcGridClientPoint): void {
      clearTimeout(timer);
      const geometry = currentGeometry.current;
      const { point, dx, dy, xBand, yBand } = measureCalcGridPointer(
        clientGrid,
        pointer,
        geometry,
        view,
        true,
      );
      promote(!xBand.leading, !yBand.leading);
      const next = PagebreakMove(hit, point);
      setDrag(
        /** Repaints only when the source boundary or visibility has changed. @param previous - Previous overlay. @returns Current overlay. */
        (previous) =>
          previous?.column === next.column &&
          previous.row === next.row &&
          previous.hidden === next.hidden
            ? previous
            : next,
      );
      if (dx || dy) {
        actions.pan(
          clientGrid,
          calcGridScrollStep(geometry.xAxis, leadingX, horizontalFixed && leadingX ? 0 : dx),
          calcGridScrollStep(geometry.yAxis, leadingY, verticalFixed && leadingY ? 0 : dy),
          leadingX,
          leadingY,
        );
        timer = setTimeout(
          /** Repeats the original out-of-client scroll at the source timer interval. @returns Nothing. */
          () => move(pointer),
          SCROLL_INTERVAL,
        );
      }
    }

    event.stopPropagation();
    tracking.StartTracking(event, {
      onStart:
        /** Retains the original source hit before the cell grid can process the click. @returns Nothing. */
        () => {
          isTracking.current = true;
          setHover(hit.mode);
          move(event);
        },
      onMove: move,
      onEnd:
        /** Releases the native drag and commits the actual final position only when accepted. @param cancelled - Whether the window cancelled the drag. @param pointer - Actual final pointer position. @returns Nothing. */
        (cancelled, pointer) => {
          clearTimeout(timer);
          isTracking.current = false;
          setDrag(undefined);
          setHover(mode.None);
          if (cancelled || !pointer) return;
          const { point } = measureCalcGridPointer(
            clientGrid,
            pointer,
            currentGeometry.current,
            view,
            true,
          );
          actions.commit(hit, PagebreakMove(hit, point));
        },
    });
  }

  return {
    drag: active ? drag : undefined,
    cursor: active ? cursorFor(hover) : undefined,
    handlers: { onPointerMove, onPointerLeave, onPointerDownCapture },
  };
}
