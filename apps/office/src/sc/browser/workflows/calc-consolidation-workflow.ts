/** @fileoverview Browser ownership of the original Consolidate modeless child and typed execution slot. */
import { SfxCallMode } from "../../../sfx2/source/control/bindings";
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { ScConsolidateItem } from "../../source/ui/app/uiitems.consolidate";
import { ScConsolidateDlg } from "../../source/ui/dbgui/consdlg";
import type { CalcViewController } from "../controller/calc-view-controller";

import {
  ExecuteConsolidation,
  SID_CONSOLIDATE,
  SID_OPENDLG_CONSOLIDATE,
} from "../../source/ui/view/cellsh1.consolidate";

/** Binds the original reference dialog to the native source data and sheet operation. */
export class CalcConsolidationWorkflow {
  readonly dialogs = new SfxDialogController<ScConsolidateDlg, ScConsolidateItem>();

  /** Keeps the modeless request within the active Calc frame. @param controller - Active Calc controller. @param dispatcher - Frame dispatcher. @param canOpen - Shared dialog admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly dispatcher: SfxDispatcher,
    private readonly canOpen: () => boolean,
  ) {}

  /** Checks the native Consolidation command state. @returns Whether change tracking permits consolidation. */
  IsEnabled(): boolean {
    return !this.controller.shell.GetDocument().GetChangeTrack();
  }

  /** Checks shared dialog admission and preserves native child window toggling. @returns Whether the dialog slot is enabled. */
  CanOpen(): boolean {
    return this.IsEnabled() && (Boolean(this.dialogs.GetSnapshot()) || this.canOpen());
  }

  /** Opens or toggles the native reference dialog and dispatches its typed accepted item. @returns Whether the request was handled. */
  async Open(): Promise<boolean> {
    if (this.Close()) return true;
    if (!this.CanOpen() || !this.controller.Commit()) return false;
    const model = new ScConsolidateDlg(this.controller.viewData);
    const result = await this.dialogs.Request(model);
    if (result.kind === "accepted" && this.controller.shell.GetDocument() === model.document)
      this.dispatcher.ExecuteRequest(
        new SfxRequest(SID_CONSOLIDATE, [result.result], SfxCallMode.SLOT | SfxCallMode.RECORD),
      );
    return true;
  }

  /** Executes the original Sfx consolidation item and retains its settings. @param request - Native slot request. @returns Whether a typed command was accepted. */
  Execute(request: SfxRequest): boolean {
    const { controller } = this;
    if (
      !this.IsEnabled() ||
      !ExecuteConsolidation(controller.shell, controller.GetViewShell(), request)
    )
      return false;
    controller.SyncSheetView();
    return true;
  }

  /** Releases the active modeless request. @returns Whether the dialog was closed. */
  Close(): boolean {
    const active = this.dialogs.GetSnapshot();
    return active ? this.dialogs.Cancel(active.id) : false;
  }
}

/** Sheet shell owner of the source consolidation commands. */
type ConsolidateTarget = { readonly consolidation: CalcConsolidationWorkflow };

/** Registers the original open and execute slots. @returns Calc sheet slot definitions. */
export function createCalcConsolidationSlots(): readonly SfxSlotDefinition<ConsolidateTarget>[] {
  return [
    {
      commandUrl: ".uno:DataConsolidate",
      slotId: SID_OPENDLG_CONSOLIDATE,
      label: "Consolidate",
      /** Reads the original dialog command state. @param target - Calc sheet slot owner. @returns Command state. */
      getState: (target) => ({ enabled: target.consolidation.CanOpen() }),
      /** Shows or closes the modeless child window. @param target - Slot owner. @param request - Sfx request. @returns Completion. */
      execute: (target, request) => !request.GetArgs().length && target.consolidation.Open(),
    },
    {
      commandUrl: ".uno:ConsolidateExec",
      slotId: SID_CONSOLIDATE,
      label: "Consolidate",
      /** Reads the native execution state. @param target - Slot owner. @returns Command state. */
      getState: (target) => ({ enabled: target.consolidation.IsEnabled() }),
      /** Dispatches the native typed item. @param target - Slot owner. @param request - Sfx request. @returns Completion. */
      execute: (target, request) => target.consolidation.Execute(request),
    },
  ];
}
