/** @fileoverview Native Define Label Range modeless child workflow. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { CompileColRowNameFormula } from "../../source/core/data/documen4";
import { ScColRowNameRangesDlg } from "../../source/ui/miscdlgs/crnrdlg";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Opens and commits the original cloned label range lists. */
export class CalcLabelRangeWorkflow {
  readonly dialogs = new SfxDialogController<ScColRowNameRangesDlg, boolean>();

  /** Associates the request with the active Calc view. @param controller - Real view. @param canOpen - Shared modal guard. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Checks native modeless toggle and modal admission. @returns Whether enabled. */
  CanExecute(): boolean {
    return Boolean(this.dialogs.GetSnapshot()) || this.canOpen();
  }

  /** Runs the original modeless command or toggles its child window closed. @returns Whether handled. */
  async Execute(): Promise<boolean> {
    if (this.dialogs.GetSnapshot()) return this.Close();
    if (!this.controller.Commit()) return false;
    const model = new ScColRowNameRangesDlg(this.controller.viewData);
    const response = await this.dialogs.Request(model);
    const shell = this.controller.shell;
    if (response.kind === "accepted" && response.result && shell.GetDocument() === model.document) {
      model.document.GetColNameRanges().assign(model.columns);
      model.document.GetRowNameRanges().assign(model.rows);
      CompileColRowNameFormula(model.document);
      shell.SetDocumentModified();
      this.controller.SyncSheetView();
    }
    return true;
  }

  /** Closes only the active label range dialog. @returns Whether it was open. */
  Close(): boolean {
    const shown = this.dialogs.GetSnapshot();
    return shown ? this.dialogs.Cancel(shown.id) : false;
  }
}

/** Active label range owner on the sheet shell. */
type LabelRangeTarget = { readonly labelRanges: CalcLabelRangeWorkflow };

/** Supplies the native Define Label Range slot. @returns Slot definition. */
export function createCalcLabelRangeSlot(): SfxSlotDefinition<LabelRangeTarget> {
  return {
    commandUrl: ".uno:DefineLabelRange",
    slotId: 26629,
    label: "Define Label Range",
    getState:
      /** Reads the original reference child state. @param target - Active sheet shell. @returns Slot state. */ (
        target,
      ) => ({
        enabled: target.labelRanges.CanExecute(),
      }),
    execute:
      /** Opens on the original argument-free request. @param target - Active sheet shell. @param request - Native slot request. @returns Completion. */ (
        target,
        request,
      ) => !request.GetArgs().length && target.labelRanges.Execute(),
  };
}
