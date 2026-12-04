/** @fileoverview Browser dialog ownership for the original Duplicate Records command. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import {
  ScDuplicateRecordsDlg,
  type DuplicatesResponse,
} from "../../source/ui/miscdlgs/duplicaterecordsdlg";
import {
  FID_HANDLEDUPLICATERECORDS,
  ReadDuplicateRecordsRequest,
} from "../../source/ui/view/tabvwsh3.duplicates";
import {
  GetRangeWithSheet,
  HandleDuplicateRecords,
} from "../../source/ui/view/tabvwsh4.duplicates";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Original comparison modal or the warning when there are no records. */
interface DuplicateRecordsRequest {
  readonly model?: ScDuplicateRecordsDlg;
}

/** Owns the source Duplicate Records request within the active sheet workflow. */
export class CalcDuplicateRecordsWorkflow {
  readonly dialogs = new SfxDialogController<
    DuplicateRecordsRequest,
    DuplicatesResponse | undefined
  >();

  /** Connects the original command and the shared modal guard. @param controller - Active Calc view. @param canOpen - Shared worksheet modal admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    readonly canOpen: () => boolean,
  ) {}

  /** Applies the native argument route or presents the original Duplicate Records dialog. @param request - Native slot request. @returns Whether the original command completed. */
  async Execute(request: SfxRequest): Promise<boolean> {
    const { controller } = this;
    if (!this.canOpen() || !controller.Commit()) return false;
    const view = controller.GetViewShell();
    const { shell } = controller;
    const doc = shell.GetDocument();
    const args = request.GetArgs().length ? ReadDuplicateRecordsRequest(request) : undefined;
    const range = GetRangeWithSheet(view, args?.range);
    if (!range) {
      if (!args) await this.dialogs.Request({});
      request.Done();
      return true;
    }
    let response: DuplicatesResponse | undefined;
    if (args) {
      const { bDuplicateRows } = args.options;
      const count = bDuplicateRows
        ? range.aEnd.Col() - range.aStart.Col() + 1
        : range.aEnd.Row() - range.aStart.Row() + 1;
      response = {
        ...args.options,
        vEntries: Array.from(
          { length: count },
          /** Selects all native fields on a typed request. @param _field - Source entry. @param i - Field position. @returns Original index. */
          (_field, i) => i,
        ),
      };
    } else {
      controller.SyncSheetView();
      const model = new ScDuplicateRecordsDlg(doc, range, shell.GetAppOptions());
      try {
        const result = await this.dialogs.Request({ model });
        if (result.kind === "accepted") response = result.result;
      } finally {
        model.Dispose();
      }
    }
    if (response && shell.GetDocument() === doc && controller.GetViewShell() === view) {
      HandleDuplicateRecords(shell, view, range, response);
      controller.SyncSheetView();
    }
    request.Done();
    return true;
  }

  /** Cancels the current source dialog on session Close. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}

/** Native sheet workflow target of the Duplicate Records slot. */
type DuplicateRecordsTarget = { readonly duplicateRecords: CalcDuplicateRecordsWorkflow };

/** Registers the original data command and arguments. @returns Sfx slot definition. */
export function createCalcDuplicateRecordsSlot(): SfxSlotDefinition<DuplicateRecordsTarget> {
  return {
    commandUrl: ".uno:HandleDuplicateRecords",
    slotId: FID_HANDLEDUPLICATERECORDS,
    label: "Duplicates",
    /** Uses native modal admission. @param target - Active worksheet owner. @returns Slot state. */
    getState: (target) => ({ enabled: target.duplicateRecords.canOpen() }),
    /** Opens or dispatches the original duplicate action. @param target - Slot owner. @param request - Typed request. @returns Command completion. */
    execute: (target, request) => target.duplicateRecords.Execute(request),
  };
}
