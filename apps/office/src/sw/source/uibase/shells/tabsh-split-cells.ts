/** @fileoverview Native FN_TABLE_SPLIT_CELLS dispatch from tabsh.cxx. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt32Item } from "../../../../svl/source/items/intitem";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { FN_PARAM_1, FN_PARAM_2 } from "../../../inc/cmdid";
import { GetSplitCellGeometry, SplitTab } from "../../core/frmedt/fetab-split";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Applies the native table command disable flag. @param shell - Actual table shell owner. @returns Whether available. */
export function CanSplitCells(shell: SwWrtShell): boolean {
  return (
    shell.IsCursorInTable() !== undefined &&
    !shell.GetViewOptions().IsReadonly() &&
    !shell.HasReadonlySel()
  );
}

/** Executes the native Amount, Horizontal and Proportional arguments or obtains them from the dialog. @param shell - Actual table shell owner. @param dialogs - Modal controller. @param request - Actual Sfx invocation. @returns Whether the table changed. */
export function ExecuteSplitCells(
  shell: SwWrtShell,
  dialogs: WriterDialogController | undefined,
  request: SfxRequest,
): boolean | Promise<boolean> {
  const args = request.GetArgs();
  const split = args.find(
    /** Finds native Amount. @param item - Dispatch item. @returns Whether matching. */ (item) =>
      item.Which() === request.GetSlot(),
  );
  if (!(split instanceof SfxInt32Item)) {
    request.Ignore();
    return ExecuteSplitCellsDialog(shell, dialogs);
  }
  const count = split.GetValue();
  if (count <= 1) {
    request.Ignore();
    return false;
  }
  const horizontal = args.find(
    /** Finds native Horizontal. @param item - Dispatch item. @returns Whether matching. */ (
      item,
    ) => item.Which() === FN_PARAM_1,
  );
  const proportional = args.find(
    /** Finds native Proportional. @param item - Dispatch item. @returns Whether matching. */ (
      item,
    ) => item.Which() === FN_PARAM_2,
  );
  const changed = SplitCells(
    shell,
    dialogs,
    count,
    horizontal instanceof SfxBoolItem && !horizontal.GetValue(),
    proportional instanceof SfxBoolItem && proportional.GetValue(),
  );
  request.Done();
  return changed;
}

/** Completes the shared asynchronous dialog on the same active table. @param shell - Actual table shell owner. @param dialogs - Modal controller. @returns Whether the table changed. */
async function ExecuteSplitCellsDialog(
  shell: SwWrtShell,
  dialogs: WriterDialogController | undefined,
): Promise<boolean> {
  if (!dialogs || !CanSplitCells(shell)) return false;
  const document = shell.GetDoc(),
    table = shell.IsCursorInTable();
  const preferences = document.GetTableConfig();
  const result = await dialogs.RequestSplitCells({
    ...GetSplitCellGeometry(shell),
    defaultVertical: preferences.IsSplitVerticalByDefault(),
  });
  if (!result || shell.GetDoc() !== document || shell.IsCursorInTable() !== table) return false;
  const vertical = !result.horizontal;
  preferences.SetSplitVerticalByDefault(vertical);
  return SplitCells(shell, dialogs, result.count, vertical, result.proportional);
}

/** Applies native layout admission, issuing the source information error if necessary. @param shell - Actual table shell owner. @param dialogs - Modal controller. @param count - Total cells. @param vertical - Native column axis. @param sameHeight - Proportional mode. @returns Whether admitted. */
function SplitCells(
  shell: SwWrtShell,
  dialogs: WriterDialogController | undefined,
  count: number,
  vertical: boolean,
  sameHeight: boolean,
): boolean {
  if (!CanSplitCells(shell) || count <= 1) return false;
  const additional = (count - 1) & 0xffff;
  return SplitTab(
    shell,
    vertical,
    additional,
    sameHeight,
    /** Publishes the original Writer information error. @returns Nothing. */ () => {
      void dialogs?.ShowSplitCellsError();
    },
  );
}
