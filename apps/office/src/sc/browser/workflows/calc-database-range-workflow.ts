/** @fileoverview Browser lifecycle for native Define and Select Database Range commands. */
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScDbNameDlg } from "../../source/ui/dbgui/dbnamdlg";
import { ScDBDocFunc } from "../../source/ui/docshell/dbdocfun";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import { GotoDBArea } from "../../source/ui/view/dbfunc";
import {
  CanRefreshDBRange,
  GetDBRangeForRefresh,
  GetRefreshCursor,
  RepeatDB,
} from "../../source/ui/view/dbfunc3.repeat-db";
import { ScRange } from "../../inc/address";
import { GetDBData } from "../../source/ui/docshell/docsh5.dbdata";
import type { CalcSubTotalsWorkflow } from "./calc-subtotals-workflow";
import type { CalcViewController } from "../controller/calc-view-controller";

const SID_DEFINE_DBNAME = 26328;
const SID_SELECT_DB = 26329;
const SID_REFRESH_DBAREA = 26644;

/** The modeless Define window and modal Select list share the existing sheet admission. */
export type CalcDatabaseRangeRequest =
  | { readonly kind: "define"; readonly model: ScDbNameDlg }
  | { readonly kind: "select"; readonly names: readonly string[] };

/** Runs the native database range commands in an active sheet session. */
export class CalcDatabaseRangeWorkflow {
  readonly dialogs = new SfxDialogController<CalcDatabaseRangeRequest, string | boolean>();

  /** Binds the source workbook and shared sheet-dialog admission. @param controller - Active view. @param canOpen - Shared sheet dialog guard. @param subtotals - Native removal confirmation owner. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
    private readonly subtotals: CalcSubTotalsWorkflow,
  ) {
    controller.SetDatabaseHistory(this);
  }

  /** Runs the source Define toggle or tests whether a window can open. @param define - Whether this is Define. @returns Command state. */
  GetState(define: boolean): { enabled: boolean } {
    return {
      enabled: (define && this.dialogs.GetSnapshot()?.request.kind === "define") || this.canOpen(),
    };
  }

  /** Opens or toggles the original modeless definition dialog. @param request - Native request. @returns Whether handled. */
  async Define(request: SfxRequest): Promise<boolean> {
    if (this.dialogs.GetSnapshot()?.request.kind === "define") return this.Close();
    if (!this.canOpen() || request.GetArgs().length || !this.controller.Commit()) return false;
    const model = new ScDbNameDlg(this.controller.viewData);
    try {
      const response = await this.dialogs.Request({ kind: "define", model });
      const shell = this.controller.shell;
      if (
        response.kind === "accepted" &&
        response.result === true &&
        shell.GetDocument() === model.document
      ) {
        new ScDBDocFunc(shell).ModifyAllDBData(model.collection, model.removed);
        this.controller.SyncSheetView();
      }
      return true;
    } finally {
      model.Dispose();
    }
  }

  /** Opens the native list or uses the typed Name argument immediately. @param request - Slot request. @returns Whether a named database range was selected. */
  async Select(request: SfxRequest): Promise<boolean> {
    if (!this.canOpen() || !this.controller.Commit()) return false;
    const document = this.controller.shell.GetDocument();
    let name = ReadCellStringArgument(request, SID_SELECT_DB, "DbName");
    if (!request.GetArgs().length) {
      const names = Array.from(
        document.GetDBCollection().getNamedDBs(),
        /** Copies an original named-list label. @param entry - Native range. @returns Display name. */ (
          entry,
        ) => entry.GetName(),
      );
      const response = await this.dialogs.Request({ kind: "select", names });
      if (
        response.kind !== "accepted" ||
        typeof response.result !== "string" ||
        document !== this.controller.shell.GetDocument()
      )
        return false;
      name = response.result;
      request.AppendItem(new SfxStringItem(SID_SELECT_DB, name));
    }
    request.Done();
    if (!name || !GotoDBArea(this.controller.GetViewShell(), name)) return false;
    this.controller.SyncSheetView();
    return true;
  }

  /** Checks the native local Refresh Range command state. @returns Whether range operations can be repeated. */
  CanRefresh(): boolean {
    return this.canOpen() && CanRefreshDBRange(this.controller.viewData);
  }

  /** Admits the native Repeat action on the current worksheet. @returns Whether a sheet dialog is available. */
  CanRepeatRefresh(): boolean {
    return this.canOpen();
  }

  /** Runs the original saved worksheet operations and any subtotal removal confirmations. @param request - Source command, omitted by Repeat. @returns Completion. */
  async Refresh(request?: SfxRequest): Promise<boolean> {
    const { controller } = this;
    if (!(request ? this.CanRefresh() : this.CanRepeatRefresh()) || !controller.Commit())
      return false;
    const view = controller.GetViewShell();
    const data = view.GetViewData();
    const doc = data.GetDocument();
    const selection = new ScRange();
    data.GetSimpleArea(selection);
    const source = request ? undefined : GetDBData(doc, selection);
    const database = source?.database ?? GetDBRangeForRefresh(data);
    source?.previous?.Dispose();
    if (!database) return false;
    const cursor = GetRefreshCursor(data);
    const original = database.GetArea();
    view.MarkRange(original, false);
    const repeat = RepeatDB(controller.shell, database, cursor);
    try {
      let next = repeat.next();
      while (!next.done) {
        controller.SyncSheetView();
        const accepted = await this.subtotals.ConfirmRemoval(view);
        if (doc !== controller.shell.GetDocument() || view !== controller.GetViewShell())
          return false;
        next = repeat.next(accepted);
      }
      view.MarkRange(next.value.selected, false);
      controller.SyncSheetView();
      request?.Done();
      return true;
    } finally {
      repeat.return({ area: original, selected: original });
    }
  }

  /** Cancels the active dialog during close or an explicit toggle. @returns Whether a window closed. */
  Close(): boolean {
    const current = this.dialogs.GetSnapshot();
    return current ? this.dialogs.Cancel(current.id) : false;
  }
}

/** Active database workflow on a sheet shell. */
type Target = { readonly databaseRanges: CalcDatabaseRangeWorkflow };

/** Supplies the native database range command definitions. @returns Slot definitions. */
export function createCalcDatabaseRangeSlots(): SfxSlotDefinition<Target>[] {
  return [
    {
      commandUrl: ".uno:DefineDBName",
      slotId: SID_DEFINE_DBNAME,
      label: "Define Database Range",
      getState:
        /** Reads the source child-window state. @param target - Active shell. @returns Slot state. */ (
          target,
        ) => target.databaseRanges.GetState(true),
      execute:
        /** Runs the definition request. @param target - Active shell. @param request - Slot request. @returns Completion. */ (
          target,
          request,
        ) => target.databaseRanges.Define(request),
    },
    {
      commandUrl: ".uno:SelectDB",
      slotId: SID_SELECT_DB,
      label: "Select Database Range",
      getState: /** Checks modal admission. @param target - Active shell. @returns Slot state. */ (
        target,
      ) => target.databaseRanges.GetState(false),
      execute:
        /** Runs the selection request. @param target - Active shell. @param request - Slot request. @returns Completion. */ (
          target,
          request,
        ) => target.databaseRanges.Select(request),
    },
    {
      commandUrl: ".uno:DataAreaRefresh",
      slotId: SID_REFRESH_DBAREA,
      label: "Refresh Range",
      /** Reads the existing database command state. @param target - Active shell. @returns Slot state. */
      getState: (target) => ({ enabled: target.databaseRanges.CanRefresh() }),
      /** Repeats the stored data operations. @param target - Active shell. @param request - Slot request. @returns Completion. */
      execute: (target, request) => target.databaseRanges.Refresh(request),
    },
  ];
}
