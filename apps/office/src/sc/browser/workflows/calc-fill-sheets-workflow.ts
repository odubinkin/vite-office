/** @fileoverview Native Fill Sheets dispatch and shared Insert Contents modal. */
import type { SfxRequest } from "../../../sfx2/source/control/request";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScPasteFunc } from "../../inc/global";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import { FlagsFromString, FlagsToString } from "../../source/ui/view/cellsh1.paste-special";
import { FillViewTabs, GetFillTabEditableTester } from "../../source/ui/view/viewfun2.fill-tab";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

/** Native FID_FILL_TAB from Calc's edit menu slots. */
export const FID_FILL_TAB = 26228;

/** Checks the native selected-sheet requirement and shared modal state. @param target - Active worksheet shell. @returns Whether the command can open. */
function CanFillSheets(target: CalcSheetWorkflows): boolean {
  return !target.HasSheetDialog() && target.controller.viewData.GetMarkData().GetSelectCount() >= 2;
}

/** Executes the original Fill Sheets request. @param target - Current worksheet shell. @param request - Original Sfx request. @returns Whether the workbook changed. */
async function ExecuteFillSheets(
  target: CalcSheetWorkflows,
  request: SfxRequest,
): Promise<boolean> {
  const { controller, clipboard } = target;
  if (!CanFillSheets(target) || !controller.Commit()) return false;
  const view = controller.GetViewShell();
  const revision = controller.GetCommandStateRevision();
  const options =
    request.GetArgs().length && GetFillTabEditableTester(view).IsEditable()
      ? {
          flags: FlagsFromString(ReadCellStringArgument(request, FID_FILL_TAB, "Flags") ?? "A"),
          operation: ScPasteFunc.NONE,
          skipEmpty: false,
          asLink: false,
        }
      : await clipboard.RequestInsertContents();
  if (
    !options?.flags ||
    revision !== controller.GetCommandStateRevision() ||
    view !== controller.GetViewShell()
  )
    return false;
  const changed = FillViewTabs(view, controller.shell, options);
  if (changed) controller.SyncSheetView();
  if (!request.IsAPI()) {
    request.AppendItem(new SfxStringItem(FID_FILL_TAB, FlagsToString(options.flags)));
    request.Done();
  }
  return changed;
}

/** Registers Calc's original Sheet > Fill Cells > Fill Sheets command. @returns Sfx slot. */
export function createCalcFillSheetsSlot(): SfxSlotDefinition<CalcSheetWorkflows> {
  return {
    commandUrl: ".uno:FillTable",
    slotId: FID_FILL_TAB,
    label: "Fill Sheets",
    /** Supplies state from the current native selected-sheet group. @param target - Worksheet. @returns Availability. */
    getState: (target) => ({ enabled: CanFillSheets(target) }),
    execute: ExecuteFillSheets,
  };
}
