/** @fileoverview Browser request bridge for the two native Calc Validity commands. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { ScAddress } from "../../inc/address";
import { ScMarkData } from "../../inc/markdata";
import { ScEditableTester } from "../../source/ui/docshell/editable";
import { GetCellValidation } from "../../source/core/data/documen3";
import { ScValidationDlg, type ScValidationDraft } from "../../source/ui/dbgui/validate";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Binds the original validation and cursor-validation slots. @returns Both source dialog commands. */
export function createValidationSlots(): SfxSlotDefinition<{
  readonly validation: CalcValidationWorkflow;
}>[] {
  const commands = [
    { commandUrl: ".uno:Validation", slotId: 26625, label: "Validity", current: false },
    {
      commandUrl: ".uno:CurrentValidation",
      slotId: 26622,
      label: "Data Validation",
      current: true,
    },
  ];
  return commands.map(
    /** Binds one resource to the active cell shell. @param command - Original slot information. @returns Native slot. */
    ({ commandUrl, slotId, label, current }) => ({
      commandUrl,
      slotId,
      label,
      /** Queries the cursor rule for Current Validation and editability for both slots. @param target - Active sheet owner. @returns Command state. */
      getState: (target) => ({ enabled: target.validation.CanOpen(current) }),
      /** Opens the asynchronous dialog with the native request. @param target - Active sheet owner. @param request - Original Sfx request. @returns Whether it applied. */
      execute: (target, request) => target.validation.Execute(request, current),
    }),
  );
}

/** Owns one validation dialog and applies its result to the original view. */
export class CalcValidationWorkflow {
  readonly dialogs = new SfxDialogController<ScValidationDlg, ScValidationDraft>();

  /** Binds the active Calc view and shared dialog availability. @param controller - Calc view. @param canOpen - Sheet-level availability. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Reads native selection editability and current-rule admission. @param current - Whether the slot requires an existing cursor rule. @returns Whether it can open. */
  CanOpen(current: boolean): boolean {
    if (!this.canOpen()) return false;
    const data = this.controller.viewData;
    const doc = data.GetDocument();
    const col = data.GetCurX();
    const row = data.GetCurY();
    const marks = data.GetMarkData();
    const tester =
      marks.IsMarked() || marks.IsMultiMarked()
        ? ScEditableTester.CreateAndTestSelection(doc, marks)
        : ScEditableTester.CreateAndTestSelectedBlock(doc, col, row, col, row, marks);
    return (
      tester.IsEditable() &&
      (!current || !!GetCellValidation(doc, new ScAddress(col, row, data.CurrentTabForData())))
    );
  }

  /** Handles the original no-argument dialog request and its accepted attributes. @param request - Source request. @param current - Whether a cursor rule is required. @returns Whether the rule was applied. */
  async Execute(request: SfxRequest, current: boolean): Promise<boolean> {
    if (request.GetArgs().length || !this.CanOpen(current) || !this.controller.Commit())
      return false;
    const data = this.controller.viewData;
    const model = new ScValidationDlg(data);
    const marks = new ScMarkData(data.GetMarkData());
    const view = this.controller.GetViewShell();
    const copy = new SfxRequest(request.GetSlot(), request.GetArgs(), request.GetCallMode());
    request.Ignore();
    const completion = await this.dialogs.Request(model);
    const currentMarks = data.GetMarkData();
    if (
      completion.kind !== "accepted" ||
      this.controller.GetViewShell() !== view ||
      !new ScAddress(
        this.controller.viewData.GetCurX(),
        this.controller.viewData.GetCurY(),
        this.controller.viewData.CurrentTabForData(),
      ).equals(model.position) ||
      !currentMarks.GetMarkedRanges().equals(marks.GetMarkedRanges()) ||
      currentMarks.GetSelectCount() !== marks.GetSelectCount() ||
      [...currentMarks.GetSelectedTabs()].some(
        /** Detects a sheet added while the dialog was open. @param tab - Selected sheet. @returns Whether it differs. */
        (tab) => !marks.GetTableSelect(tab),
      )
    )
      return false;
    const rule = model.CreateValidation(completion.result);
    try {
      if (!view.SetValidation(rule)) return false;
      copy.Done();
      this.controller.SyncSheetView();
      return true;
    } finally {
      rule.Dispose();
    }
  }

  /** Closes a pending validation dialog with no rule changes. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}
