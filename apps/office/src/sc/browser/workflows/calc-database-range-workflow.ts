/** @fileoverview Browser lifecycle for native Define and Select Database Range commands. */
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScDbNameDlg } from "../../source/ui/dbgui/dbnamdlg";
import { ScDBDocFunc } from "../../source/ui/docshell/dbdocfun";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import { GotoDBArea } from "../../source/ui/view/dbfunc";
import type { CalcViewController } from "../controller/calc-view-controller";

const SID_DEFINE_DBNAME = 26328;
const SID_SELECT_DB = 26329;

/** The modeless Define window and modal Select list share the existing sheet admission. */
export type CalcDatabaseRangeRequest =
  | { readonly kind: "define"; readonly model: ScDbNameDlg }
  | { readonly kind: "select"; readonly names: readonly string[] };

/** Runs the native database range commands in an active sheet session. */
export class CalcDatabaseRangeWorkflow {
  readonly dialogs = new SfxDialogController<CalcDatabaseRangeRequest, string | boolean>();

  /** Binds the source workbook and shared sheet-dialog admission. @param controller - Active view. @param canOpen - Shared sheet dialog guard. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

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

  /** Cancels the active dialog during close or an explicit toggle. @returns Whether a window closed. */
  Close(): boolean {
    const current = this.dialogs.GetSnapshot();
    return current ? this.dialogs.Cancel(current.id) : false;
  }
}

/** Active database workflow on a sheet shell. */
type Target = { readonly databaseRanges: CalcDatabaseRangeWorkflow };

/** Supplies the two native database range command definitions. @returns Slot definitions. */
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
  ];
}
