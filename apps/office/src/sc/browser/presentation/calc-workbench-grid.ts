/** @fileoverview Binds Calc workbook grid gestures to their native view and dispatcher. */
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import { DropTransferObj } from "../../source/ui/view/gridwin.drag-drop";
import { FinishFillTracking } from "../../source/ui/view/gridwin.autofill";
import { CommitPageBreakDrag } from "../../source/ui/view/gridwin2.page-break";
import { GetFillQuickHelp } from "../../source/ui/view/tabview4";
import { FillCrossDblClick } from "../../source/ui/view/viewfun2.fill-auto";
import type { CalcViewController } from "../controller/calc-view-controller";
import type { ScGridWindowProps } from "./ScGridWindow.types";
import { scrollCalcGridPanes } from "./use-calc-grid-tracking";

/** Binds the current view's existing grid gesture handlers. @param controller - Mounted worksheet view. @param dispatcher - Actual native frame. @returns Worksheet interaction props. */
export function calcWorkbenchGrid(
  controller: CalcViewController,
  dispatcher: SfxDispatcher,
): Pick<
  ScGridWindowProps,
  "pageBreakData" | "pageBreakDrag" | "autoFill" | "rangeFinder" | "blockDrag"
> {
  const { shell, viewData, inputHandler } = controller;
  const view = controller.GetViewShell();
  const list = inputHandler.GetRangeFindList();
  /** Advances current native scroll origins in the measured browser client. @param grid - Worksheet client. @param dx - Logical column delta. @param dy - Row delta. @param leadingX - Scroll the normal leading column band. @param leadingY - Scroll the normal leading row band. @returns Nothing. */
  function pan(grid: HTMLDivElement, dx: number, dy: number, leadingX: boolean, leadingY: boolean) {
    scrollCalcGridPanes(grid, controller, dx, dy, leadingX, leadingY);
  }
  return {
    pageBreakData: view.GetPageBreakData(),
    pageBreakDrag: {
      pan,
      commit:
        /** Applies actual native page break operations on release. @param hit - Original boundary. @param drag - Snapped destination. @returns Nothing. */
        (hit, drag) => {
          CommitPageBreakDrag(view, shell, hit, drag);
        },
    },
    blockDrag: {
      pan,
      begin:
        /** Resolves the original selected block. @param position - Native pointed cell. @returns Private drag source. */
        (position) =>
          view.GetLockedModifiers() === 0 ? view.GetFunctionSet().BeginDrag(position) : undefined,
      drop:
        /** Transfers the range and selects its actual destination. @param source - Source transfer. @param destination - Drop frame. @param move - Native move or copy action. @returns Nothing. */
        (source, destination, move) => {
          if (DropTransferObj(view, source, destination, move)) controller.SyncSheetView();
        },
    },
    autoFill: {
      pan,
      quickHelp:
        /** Gets the source fill or matrix hint. @param source - Original seed block. @returns Native hint. */
        (source) => GetFillQuickHelp(viewData, source, shell.GetAppOptions().GetUserList()),
      commit:
        /** Applies the source fill release. @param modifier - Original key modifier. @returns Nothing. */
        (modifier) => {
          FinishFillTracking(
            view,
            shell,
            modifier,
            /** Dispatches the original AutoFill slot through the mounted view. @returns Whether the native operation filled. */
            () => {
              const result = dispatcher.Execute(".uno:AutoFill");
              return result.status === "executed" && result.value === true;
            },
          );
          controller.Changed();
        },
      doubleClick:
        /** Applies the native fill-handle double-click through the workbook data. @returns Nothing. */
        () => {
          if (FillCrossDblClick(view)) controller.Changed();
        },
    },
    rangeFinder:
      list && !list.IsHidden() && list.GetDocName() === shell.GetTitle()
        ? {
            list,
            pan,
            update:
              /** Replaces a single original reference in the actual draft. @param index - Native entry index. @param range - New reference bounds. @returns Nothing. */
              (index, range) => {
                if (inputHandler.UpdateRange(index, range)) controller.Changed();
              },
          }
        : undefined,
  };
}
