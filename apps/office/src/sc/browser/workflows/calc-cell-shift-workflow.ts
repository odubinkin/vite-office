/** @fileoverview Browser Sfx dispatch and original Insert Cell and Delete Cell dialog lifecycle. */
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { ScRange } from "../../inc/address";
import { InsCellCmd } from "../../inc/global";
import { ScDeleteCellDlg } from "../../source/ui/miscdlgs/delcldlg";
import { ScInsertCellDlg, type ScCellShiftAnswer } from "../../source/ui/miscdlgs/inscldlg";
import type { StructuralCellCommand } from "../../source/ui/operation/StructuralEdit";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import { ScMarkType } from "../../source/ui/view/viewdata";
import {
  CanExecuteStructuralCellCommand,
  ExecuteStructuralCellCommand,
  GetWholeSelectionCommand,
} from "../../source/ui/view/viewfunc.structural";
import type { CalcViewController } from "../controller/calc-view-controller";

const FID_INS_CELL = 26266;
const FID_DELETE_CELL = 26222;
const insertFlags: Readonly<Record<string, StructuralCellCommand>> = {
  V: InsCellCmd.INS_CELLSDOWN,
  ">": InsCellCmd.INS_CELLSRIGHT,
  R: InsCellCmd.INS_INSROWS_BEFORE,
  C: InsCellCmd.INS_INSCOLS_BEFORE,
};
const deleteFlags: Readonly<Record<string, StructuralCellCommand>> = {
  U: "CellsUp",
  L: "CellsLeft",
  R: "Rows",
  C: "Cols",
};

/** Owns the original source dialog request on one Calc view. */
export class CalcCellShiftWorkflow {
  readonly dialogs = new SfxDialogController<
    ScInsertCellDlg | ScDeleteCellDlg,
    ScCellShiftAnswer
  >();
  private closed = false;

  /** Binds the source structural slots to the active view and the sheet modal guard. @param controller - Active Calc owner. @param canOpen - Worksheet dialog admission. @returns Structural workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Reads native cell dialog or direct-shift slot availability. @param insert - Insertion branch. @param mode - Optional direct shift. @returns Availability. */
  CanExecute(insert: boolean, mode?: StructuralCellCommand): boolean {
    if (this.closed || !this.canOpen()) return false;
    const view = this.controller.GetViewShell(),
      data = view.GetViewData();
    if (mode !== undefined) return CanExecuteStructuralCellCommand(view, mode);
    const doc = data.GetDocument();
    if (!insert) return !doc.IsTabProtected(data.GetTabNumber());
    const range = new ScRange();
    if (data.GetSimpleArea(range) === ScMarkType.SC_MARK_MULTI) return false;
    const marks = data.GetMarkData();
    const tabs = marks.GetSelectCount() ? marks.GetSelectedTabs() : [data.GetTabNumber()];
    for (const tab of tabs)
      if (
        !doc.IsBlockEditable(
          tab,
          range.aStart.Col(),
          range.aStart.Row(),
          range.aEnd.Col(),
          range.aEnd.Row(),
        )
      )
        return false;
    return true;
  }

  /** Dispatches a direct shift, typed Flags request or original radio dialog. @param request - Originating Sfx request. @param insert - Whether inserting. @param mode - Optional direct shift. @returns Whether the sheet changed. */
  async Execute(
    request: SfxRequest,
    insert: boolean,
    mode?: StructuralCellCommand,
  ): Promise<boolean> {
    if (!this.CanExecute(insert, mode) || !this.controller.Commit()) return false;
    const view = this.controller.GetViewShell(),
      data = view.GetViewData();
    if (mode !== undefined) {
      const changed = ExecuteStructuralCellCommand(view, this.controller.shell, mode);
      if (changed) this.controller.SyncSheetView();
      request.Done();
      return changed;
    }

    const slot = insert ? FID_INS_CELL : FID_DELETE_CELL;
    const flags = insert ? insertFlags : deleteFlags;
    let target = request,
      command: StructuralCellCommand | undefined,
      extra = 0;
    let code: string;
    if (request.GetArgs().length) {
      code = ReadCellStringArgument(request, slot, "Flags")?.[0] ?? "";
      command = flags[code];
    } else {
      command = GetWholeSelectionCommand(data, insert);
      if (command !== undefined)
        code = command === "Rows" || command === InsCellCmd.INS_INSROWS_BEFORE ? "R" : "C";
      else {
        const doc = data.GetDocument(),
          range = new ScRange();
        const type = data.GetSimpleArea(range);
        const tracked = Boolean(doc.GetChangeTrack());
        const dialog = insert
          ? new ScInsertCellDlg(
              data.GetMarkData().IsMarked(),
              tracked,
              doc.IsLayoutRTL(data.GetTabNumber()),
            )
          : new ScDeleteCellDlg(
              tracked ||
                data.GetMarkData().IsMultiMarked() ||
                type === ScMarkType.SC_MARK_SIMPLE_FILTERED,
            );
        target = new SfxRequest(FID_INS_CELL, request.GetArgs(), request.GetCallMode());
        target.SetModifier(request.GetModifier());
        request.Ignore();
        const revision = this.controller.GetCommandStateRevision();
        const result = await this.dialogs.Request(dialog);
        if (
          result.kind !== "accepted" ||
          this.closed ||
          view !== this.controller.GetViewShell() ||
          revision !== this.controller.GetCommandStateRevision()
        )
          return false;
        code = result.result.flag;
        command = flags[code];
        extra = result.result.additional;
      }
    }
    if (command === undefined) return false;
    const changed = ExecuteStructuralCellCommand(view, this.controller.shell, command, extra);
    if (changed) this.controller.SyncSheetView();
    if (!target.IsAPI() && (!insert || changed)) {
      target.AppendItem(new SfxStringItem(slot, code));
      target.Done();
    }
    return changed;
  }

  /** Cancels any outstanding native dialog when the view closes. @returns Nothing. */
  Close(): void {
    this.closed = true;
    const current = this.dialogs.GetSnapshot();
    if (current) this.dialogs.Cancel(current.id);
  }
}

/** Structural Sfx slot target owned by the worksheet shell. */
type CellShiftTarget = { readonly cellShift: CalcCellShiftWorkflow };

/** Registers the original native dialog and immediate-shift slots. @returns Worksheet command definitions. */
export function createCalcCellShiftSlots(): SfxSlotDefinition<CellShiftTarget>[] {
  const definitions = [
    [".uno:InsertCell", FID_INS_CELL, "Insert Cells", true, undefined],
    [".uno:DeleteCell", FID_DELETE_CELL, "Delete Cells", false, undefined],
    [".uno:InsertCellsDown", 26278, "Shift Cells Down", true, InsCellCmd.INS_CELLSDOWN],
    [".uno:InsertCellsRight", 26279, "Shift Cells Right", true, InsCellCmd.INS_CELLSRIGHT],
  ] as const;
  return definitions.map(
    /** Connects a source slot and its specific route. @param definition - Native slot metadata. @returns Sfx command. */
    ([commandUrl, slotId, label, insert, mode]) => ({
      commandUrl,
      slotId,
      shortcuts:
        mode === undefined
          ? getCalcCommandResource(commandUrl).shortcuts.map(normalizeCommandShortcut)
          : [],
      label,
      /** Reads the source command state. @param target - Active shell. @returns Availability. */
      getState: (target) => ({ enabled: target.cellShift.CanExecute(insert, mode) }),
      /** Executes the original Sfx route. @param target - Active shell. @param request - Native request. @returns Command completion. */
      execute: (target, request) => target.cellShift.Execute(request, insert, mode),
    }),
  );
}
