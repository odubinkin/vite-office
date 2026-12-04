/** @fileoverview Browser lifetime for the original Calc Data Form modal. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { ScDataFormDlg } from "../../source/ui/miscdlgs/datafdlg";
import { CreateDataForm, SID_DATA_FORM } from "../../source/ui/view/cellsh2.dataform";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Owns one native Data Form modal per Calc sheet workflow. */
export class CalcDataFormWorkflow {
  readonly dialogs = new SfxDialogController<ScDataFormDlg, void>();

  /** Connects the modal to the current frame and its dialog admission. @param controller - Active Calc controller. @param canOpen - Shared modal guard. @returns Data Form workflow. */
  constructor(
    private readonly controller: CalcViewController,
    readonly canOpen: () => boolean,
  ) {}

  /** Opens the modal through the source slot and completes the request on Close. @param request - Original Sfx request. @returns Whether the form was opened. */
  async Execute(request: SfxRequest): Promise<boolean> {
    if (request.GetArgs().length || !this.canOpen() || !this.controller.Commit()) return false;
    const { shell, viewData } = this.controller;
    const model = CreateDataForm(shell, viewData);
    if (!model) return false;
    await this.dialogs.Request(model);
    request.Done();
    return true;
  }

  /** Applies a record operation to the still-active document. @param model - Source draft. @param command - Original record operation. @returns Whether worksheet data changed. */
  Apply(model: ScDataFormDlg, command: "New" | "Delete"): boolean {
    if (
      this.dialogs.GetSnapshot()?.request !== model ||
      this.controller.shell.GetDocument() !== model.document ||
      !model[command]()
    )
      return false;
    this.controller.SyncSheetView();
    return true;
  }

  /** Closes the active original modal. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}

/** Sheet shell owner for the original Form slot. */
type DataFormTarget = { readonly dataForm: CalcDataFormWorkflow };

/** Exposes the native Calc Data Form command. @returns Source slot definition. */
export function createCalcDataFormSlot(): SfxSlotDefinition<DataFormTarget> {
  return {
    commandUrl: ".uno:DataForm",
    slotId: SID_DATA_FORM,
    label: "Form",
    /** Uses the existing Calc modal admission. @param target - Active sheet workflow. @returns Available state. */
    getState: (target) => ({ enabled: target.dataForm.canOpen() }),
    /** Runs the original Data Form request. @param target - Active sheet workflow. @param request - Native command. @returns Dispatch completion. */
    execute: (target, request) => target.dataForm.Execute(request),
  };
}
