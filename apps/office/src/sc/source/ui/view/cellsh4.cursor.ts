/** @fileoverview Consumed ExecutePage and ExecuteCursor boundary cases from cellsh4.cxx. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../../svl/source/items/intitem";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { KEY_SHIFT } from "../../../../vcl/keycodes";
import type { ScModule } from "../app/scmod";
import type { ScTabViewShell } from "./tabvwsh4";
import { GetBlockEnd, GetAreaMoveEndPosition, MoveCursorEnd } from "./tabview.cursor";
import { GetPageMoveEndPosition, MoveCursorScreen, type ScFollowMode } from "./tabview.page";
import type { ScGridWindowSize } from "./viewdata.page";

/** Input and view operations used by the native cell shell. */
export interface CalcCursorCommandTarget {
  readonly scModule: ScModule;
  Commit(): boolean;
  IsRefInputMode(): boolean;
  NavigateReference(
    dx: number,
    dy: number,
    extend: boolean | "endpoint",
    area: boolean,
    mode: ScFollowMode,
  ): void;
  MarkMatrixFormula(): boolean;
  TraverseCursor(horizontal: boolean, reverse: boolean, api: boolean): boolean;
  GetViewShell(): ScTabViewShell;
  IsScrollLocked(): boolean;
  ScrollByCells(dx: number, dy: number): void;
  GetCursorPaneSize(): ScGridWindowSize;
  GetCursorScreenHeight(): number;
  NavigateScreen(column: number, row: number): boolean;
  Navigate(
    columns: number,
    rows: number,
    extend?: boolean | "endpoint",
    applyLock?: boolean,
    mode?: ScFollowMode,
  ): boolean;
}

/** Direction and operation shared by a cursor command and its selected variant. */
export type CalcCursorMotion = Readonly<{
  dx: number;
  dy: number;
  kind?: "area" | "page" | "relative";
}>;

/** Executes a source cursor command, respecting explicit typed arguments and locked selection. @param target - Input and view owner. @param motion - Native command direction. @param selected - Selected slot variant. @param request - Current Sfx request. @returns Whether the cursor operation was accepted. */
export function ExecuteCursorBoundary(
  target: CalcCursorCommandTarget,
  motion: CalcCursorMotion,
  selected: boolean,
  request: SfxRequest,
): boolean {
  const args = request.GetArgs();
  const selection = args.find(
    /** Finds FN_PARAM_2. @param item - Native argument. @returns Match. */ (item) =>
      item.Which() === 21161,
  );
  const repeat = args.find(
    /** Finds FN_PARAM_1. @param item - Native argument. @returns Match. */ (item) =>
      item.Which() === 21160,
  );
  const lock = !selected && args.length === 0;
  const reference = target.IsRefInputMode();
  if (!reference && !target.Commit()) return false;
  const view = target.GetViewShell();
  const data = view.GetViewData();
  const extend =
    selected ||
    (selection instanceof SfxBoolItem && selection.GetValue()) ||
    (lock && !!(view.GetLockedModifiers() & KEY_SHIFT));
  const count = repeat instanceof SfxInt16Item ? repeat.GetValue() : 1;
  const rtl = data.GetDocument().IsLayoutRTL(data.CurrentTabForData());
  /** Routes resolved motion to the active reference or worksheet. @param dx - Column delta. @param dy - Row delta. @param mode - Viewport policy. @returns Whether handled. */
  function move(dx: number, dy: number, mode: ScFollowMode): boolean {
    const selectionMode = extend && !motion.kind ? "endpoint" : extend;
    if (!reference) return target.Navigate(dx, dy, selectionMode, lock, mode);
    // MoveCursorArea still calls MoveCursorRel at a sheet edge. A plain
    // move replaces the reference while ExpandBlock ignores zero travel.
    target.NavigateReference(dx, dy, selectionMode, false, mode);
    return true;
  }
  // ExecuteCursor checks the indicator before moving either the cursor or a formula reference.
  const scroll = target.IsScrollLocked() && !extend;
  let accepted: boolean;
  if (scroll && (motion.kind === "page" || motion.kind === "relative")) {
    // ExecuteCursor measures both page directions forward from the cursor.
    // Only relative horizontal commands mirror the RTL sheet.
    const page = motion.kind === "page";
    const [width, height] = page
      ? GetPageMoveEndPosition(
          view,
          Math.abs(motion.dx) * count,
          Math.abs(motion.dy) * count,
          target.GetCursorPaneSize(),
        )
      : [count, count];
    target.ScrollByCells(motion.dx * width * (!page && rtl ? -1 : 1), motion.dy * height);
    accepted = true;
  } else if (motion.kind === "page") {
    // The ordinary upstream horizontal page slots use sheet order. The selected slots mirror RTL.
    const horizontal = motion.dx * count * (extend && rtl ? -1 : 1);
    const [dx, dy] = GetPageMoveEndPosition(
      view,
      horizontal,
      motion.dy * count,
      target.GetCursorPaneSize(),
    );
    accepted = move(dx, dy, "fix");
  } else if (motion.kind === "area") {
    const [dx, dy] = GetAreaMoveEndPosition.call(
      view,
      motion.dx * count * (rtl ? -1 : 1),
      motion.dy * count,
      target.scModule.GetInputOptions().GetLegacyCellSelection(),
    );
    const doc = data.GetDocument();
    const [col, row] = data.IsRefMode()
      ? [data.GetRefEndX(), data.GetRefEndY()]
      : GetBlockEnd.call(view);
    const edge =
      (motion.dx && col + dx === doc.MaxCol()) || (motion.dy && row + dy === doc.MaxRow());
    accepted = move(dx, dy, edge ? "line" : "jump");
  } else if (motion.kind === "relative") {
    accepted = move(motion.dx * count * (rtl ? -1 : 1), motion.dy * count, "line");
  } else {
    accepted = move(
      ...MoveCursorEnd.call(view, motion.dx, motion.dy),
      motion.dx < 0 ? "line" : motion.dy ? "jump-end" : "jump",
    );
    request.AppendItem(new SfxBoolItem(21161, extend));
  }
  if (motion.kind) {
    request.AppendItem(new SfxInt16Item(21160, count));
    if (!extend) request.AppendItem(new SfxBoolItem(21161, false));
  }
  request.Done();
  return accepted;
}

/** Executes the native first/last visible row slot through the active worksheet. @param target - Input and view owner. @param bottom - Move to the visible end. @param request - Source request. @returns Whether accepted. */
export function ExecuteCursorScreen(
  target: CalcCursorCommandTarget,
  bottom: boolean,
  request: SfxRequest,
): boolean {
  // ExecuteMove excludes screen commands from ExecuteInputDirect.
  const view = target.GetViewShell().GetViewData();
  const accepted = target.NavigateScreen(
    ...MoveCursorScreen(view, bottom, target.GetCursorScreenHeight()),
  );
  request.Done();
  return accepted;
}

/** Executes the original Enter or Tab command family. @param target - Input and view owner. @param horizontal - Tab rather than Enter. @param reverse - Shift direction. @param request - Source request. @returns Accepted. */
export function ExecuteCursorTraversal(
  target: CalcCursorCommandTarget,
  horizontal: boolean,
  reverse: boolean,
  request: SfxRequest,
): boolean {
  const accepted = target.TraverseCursor(horizontal, reverse, request.IsAPI());
  request.Done();
  return accepted;
}
