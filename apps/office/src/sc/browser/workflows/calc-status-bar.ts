/** @fileoverview Native status bar slots consumed by the active browser Calc frame. */
import { SfxInterface } from "../../../sfx2/source/control/objface";
import { createSfxShell, type SfxShell } from "../../../sfx2/source/control/shell";
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { createSelectionModeSlots } from "../../sdi/selection-mode";
import { calcPageStyleCommand } from "../../sdi/tabvwsh";
import { GetFunction, RowColSelCount, StatusDocPos } from "../../source/ui/view/tabvwsha.status";
import type { CalcViewController } from "../controller/calc-view-controller";
import { NAVIGATOR_COMMAND } from "./calc-sidebar";

/** Original SID_PSZ_FUNCTION used by the status metric menu. */
export const SID_PSZ_FUNCTION = 10423;
const SID_TOGGLESTATUSBAR = 5920;

/** Native status bar slots over the live worksheet and the frame's visibility. @param controller - Active document/view owner. @param dispatcher - Actual Sfx dispatcher. @returns Shell. */
export function createCalcStatusBarShell(
  controller: CalcViewController,
  dispatcher: SfxDispatcher,
): SfxShell {
  let visible = true;
  return createSfxShell(
    controller,
    new SfxInterface<CalcViewController>([
      ...createSelectionModeSlots(
        /** Refreshes SID_STATUS_SELMODE after applying a lock. @returns Nothing. */
        () => dispatcher.Invalidate(".uno:StatusSelectionMode"),
      ),
      {
        commandUrl: ".uno:ModifiedStatus",
        slotId: 5584,
        label: "Document modified",
        getState:
          /** Reads the real document save generation state. @param target - Active view. @returns Slot state. */
          (target) => ({ enabled: true, checked: target.shell.IsModified() }),
      },
      {
        commandUrl: ".uno:StatusDocPos",
        slotId: 26114,
        label: "Sheet position",
        getState:
          /** Reads the native active sheet status. @param target - Active view. @returns Slot state. */
          (target) => ({ enabled: true, value: StatusDocPos(target.viewData) }),
        execute:
          /** Opens the existing Navigator command. @returns Dispatch result. */
          () => dispatcher.Execute(NAVIGATOR_COMMAND),
      },
      {
        commandUrl: ".uno:RowColSelCount",
        slotId: 26138,
        label: "Selected rows and columns",
        getState:
          /** Reads the original selection count string. @param target - Active view. @returns Slot state. */
          (target) => ({ enabled: true, value: RowColSelCount(target.viewData) }),
      },
      {
        commandUrl: ".uno:StatusPageStyle",
        slotId: 26115,
        label: "Page style",
        getState:
          /** Reads the page style from the active sheet. @param target - Active view. @returns Slot state. */
          (target) => ({
            enabled: dispatcher.QueryState(calcPageStyleCommand.id).enabled,
            value: target.shell.GetDocument().GetPageStyle(target.viewData.CurrentTabForData()),
          }),
        execute:
          /** Opens the native page style workflow. @returns Dispatch result. */
          () => dispatcher.Execute(calcPageStyleCommand.id),
      },
      {
        commandUrl: ".uno:StateTableCell",
        slotId: 10225,
        label: "Selection summary",
        getState:
          /** Formats the active native status functions supplied to the Size controller. @param target - Active view. @returns Slot state. */
          (target) => ({
            enabled: true,
            value: GetFunction(target.viewData, target.scModule.GetAppOptions().GetStatusFunc()),
          }),
      },
      {
        commandUrl: ".uno:StatusBarFunc",
        slotId: SID_PSZ_FUNCTION,
        label: "Status bar functions",
        getState:
          /** Reads the original UInt32 application preference. @param target - Active view. @returns Slot state. */
          (target) => ({ enabled: true, value: target.scModule.GetAppOptions().GetStatusFunc() }),
        execute:
          /** Accepts the original UInt32 argument and invalidates the metric state. @param target - Active view. @param request - Sfx request. @returns Whether updated. */
          (target, request) => {
            const item = request.GetArgs()[0];
            if (!(item instanceof SfxUInt32Item) || item.Which() !== request.GetSlot())
              return false;
            target.scModule.GetAppOptions().SetStatusFunc(item.GetValue());
            dispatcher.Invalidate(".uno:StateTableCell");
            dispatcher.Invalidate(".uno:StatusBarFunc");
            request.Done();
            return true;
          },
      },
      {
        commandUrl: ".uno:StatusBarVisible",
        slotId: SID_TOGGLESTATUSBAR,
        label: "Status Bar",
        getState:
          /** Returns the current frame visibility. @returns Slot state. */
          () => ({ enabled: true, checked: visible }),
        execute:
          /** Applies the explicit visibility argument. The source no-argument branch reapplies the existing value. @param _target - Active view. @param request - Sfx request. @returns Whether handled. */
          (_target, request) => {
            const item = request.GetArgs().find(
              /** Finds the actual slot argument. @param entry - Native item. @returns Slot match. */
              (entry) => entry.Which() === request.GetSlot(),
            );
            if (item instanceof SfxBoolItem) visible = item.GetValue();
            else request.AppendItem(new SfxBoolItem(SID_TOGGLESTATUSBAR, visible));
            dispatcher.Invalidate(".uno:StatusBarVisible");
            request.Done();
            return true;
          },
      },
    ]),
  );
}
