/** @fileoverview Original Calc calculation-table child window and typed Sfx requests. */
import { SfxCallMode } from "../../../sfx2/source/control/bindings";
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { ScRange } from "../../inc/address";
import type { ScTabOpItem } from "../../source/ui/app/uiitems.table-op";
import { ScTabOpDlg } from "../../source/ui/miscdlgs/tabopdlg";
import { GetTabOpItem, SID_OPENDLG_TABOP, SID_TABOP } from "../../source/ui/view/cellsh1.table-op";
import { TabOp } from "../../source/ui/view/viewfun2.table-op";
import { ScMarkType } from "../../source/ui/view/viewdata";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns the original modeless Data child for the active sheet. */
export class CalcTableOpWorkflow {
  readonly dialogs = new SfxDialogController<ScTabOpDlg, ScTabOpItem>();

  /** Connects the source dialog and original dispatcher. @param controller - Calc view. @param dispatcher - Native dispatcher. @param canOpen - Shared dialog admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly dispatcher: SfxDispatcher,
    private readonly canOpen: () => boolean,
  ) {}

  /** Reads the native block state for Multiple Operations. @returns Whether the dialog can open or toggle. */
  CanOpen(): boolean {
    if (this.dialogs.GetSnapshot()) return true;
    if (!this.canOpen()) return false;
    const view = this.controller.viewData;
    const doc = view.GetDocument();
    const range = new ScRange();
    const type = view.GetSimpleArea(range);
    return (
      !doc.GetChangeTrack() &&
      (type === ScMarkType.SC_MARK_SIMPLE || type === ScMarkType.SC_MARK_SIMPLE_FILTERED) &&
      !range.aStart.equals(range.aEnd) &&
      !view.SelectionForbidsCellFill() &&
      doc.IsSelectionEditable(view.GetMarkData())
    );
  }

  /** Toggles the source child and dispatches the accepted arguments. @returns Whether handled. */
  async Open(): Promise<boolean> {
    if (this.Close()) return true;
    if (!this.CanOpen() || !this.controller.Commit()) return false;
    const model = new ScTabOpDlg(this.controller.viewData);
    const result = await this.dialogs.Request(model);
    if (result.kind === "accepted" && this.controller.shell.GetDocument() === model.document)
      this.dispatcher.ExecuteRequest(
        new SfxRequest(SID_TABOP, [result.result], SfxCallMode.SLOT | SfxCallMode.RECORD),
      );
    return true;
  }

  /** Runs the original typed request on the actual shell and view. @param request - Source Sfx arguments. @returns Whether handled. */
  Execute(request: SfxRequest): boolean {
    const item = GetTabOpItem(request);
    if (!item) return false;
    if (TabOp(this.controller.GetViewShell(), this.controller.shell, item.GetData()))
      this.controller.SyncSheetView();
    request.Done();
    return true;
  }

  /** Cancels the existing source dialog. @returns Whether cancelled. */
  Close(): boolean {
    const active = this.dialogs.GetSnapshot();
    return active ? this.dialogs.Cancel(active.id) : false;
  }
}

/** Sheet shell context required by the native calculation-table slots. */
type TableOpTarget = { readonly whatIf: { readonly tableOperation: CalcTableOpWorkflow } };

/** Registers both upstream TableOperation slots. @returns Native slot definitions. */
export function createCalcTableOpSlots(): readonly SfxSlotDefinition<TableOpTarget>[] {
  return [
    {
      commandUrl: ".uno:TableOperationDialog",
      slotId: SID_OPENDLG_TABOP,
      label: "Multiple Operations",
      /** Reads original block-dependent enablement. @param target - Sheet slot target. @returns Command state. */
      getState: (target) => ({ enabled: target.whatIf.tableOperation.CanOpen() }),
      /** Opens the source dialog. @param target - Sheet slot target. @param request - Sfx request. @returns Whether handled. */
      execute: (target, request) =>
        !request.GetArgs().length && target.whatIf.tableOperation.Open(),
    },
    {
      commandUrl: ".uno:TableOperation",
      slotId: SID_TABOP,
      label: "Multiple Operations",
      /** Routes the original typed payload to the sheet view. @param target - Sheet slot target. @param request - Sfx request. @returns Whether handled. */
      execute: (target, request) => target.whatIf.tableOperation.Execute(request),
    },
  ];
}
