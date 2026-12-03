/** @fileoverview Browser dialog lifecycle for Calc Clear Cells. */
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { ScInputMode } from "../../inc/global";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import type {
  ScDeleteContentsDlg,
  ScDeleteContentsSelection,
} from "../../source/ui/miscdlgs/delcodlg";
import {
  ExecuteDeleteContents,
  SID_DELETE,
  SID_DELETE_CONTENTS,
  TestClearContents,
} from "../../source/ui/view/cellsh1.clear";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Shares the native cell command owner with a per-view modal lifecycle. */
export class CalcDeleteContentsWorkflow {
  readonly dialogs = new SfxDialogController<ScDeleteContentsDlg, ScDeleteContentsSelection>();
  private closed = false;

  /** Borrows the active view and shared dialog guard. @param controller - Calc view. @param canOpen - Whether worksheet input is available. @returns Clear Cells workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Checks view ownership and the original block state before enabling the commands. @returns Slot state. */
  GetState(): { enabled: boolean } {
    return {
      enabled: this.CanUseCells() && TestClearContents(this.controller.GetViewShell()).IsEditable(),
    };
  }

  /** Executes a native request and accepts the modal result only for the same view and selection. @param request - Native command. @returns Whether the operation changed the worksheet. */
  async Execute(request: SfxRequest): Promise<boolean> {
    if (!this.CanUseCells()) return false;
    const view = this.controller.GetViewShell();
    const pasteMode = view.GetViewData().IsPasteMode();
    const changed = await ExecuteDeleteContents(
      view,
      request,
      /** Presents the original deletion dialog and validates its owning view on return. @param dialog - Native checkbox state. @returns Accepted choices when still current. */ async (
        dialog,
      ) => {
        const revision = this.controller.GetCommandStateRevision();
        const result = await this.dialogs.Request(dialog);
        if (
          this.closed ||
          view !== this.controller.GetViewShell() ||
          revision !== this.controller.GetCommandStateRevision() ||
          result.kind !== "accepted"
        )
          return;
        return result.result;
      },
    );
    if (changed || (pasteMode && !view.GetViewData().IsPasteMode()))
      this.controller.SyncSheetView();
    return changed;
  }

  /** Checks worksheet input ownership. @returns Whether the frame can issue a cell command. */
  private CanUseCells(): boolean {
    return !this.closed && this.canOpen() && this.controller.mode === ScInputMode.SC_INPUT_NONE;
  }

  /** Cancels a pending dialog before releasing the view. @returns Nothing. */
  Close(): void {
    this.closed = true;
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}

/** Scope shared by both cell deletion slots. */
type ClearCellsTarget = { readonly clearContents: CalcDeleteContentsWorkflow };

/** Binds the native SID_DELETE and SID_DELETE_CONTENTS slots. @returns Cell command definitions. */
export function createCalcDeleteContentsSlots(): SfxSlotDefinition<ClearCellsTarget>[] {
  return [
    { commandUrl: ".uno:Delete", slotId: SID_DELETE, label: "Clear Cells" },
    { commandUrl: ".uno:ClearContents", slotId: SID_DELETE_CONTENTS, label: "Clear Contents" },
  ].map(
    /** Binds one native command identity. @param definition - Source slot metadata. @returns Complete slot. */
    (definition) => ({
      ...definition,
      shortcuts: getCalcCommandResource(definition.commandUrl).shortcuts.map(
        normalizeCommandShortcut,
      ),
      getState:
        /** Reads native block state. @param target - Active cell shell. @returns Slot state. */ (
          target,
        ) => target.clearContents.GetState(),
      execute:
        /** Forwards typed slot arguments. @param target - Active cell shell. @param request - Native command. @returns Deletion result. */ (
          target,
          request,
        ) => target.clearContents.Execute(request),
    }),
  );
}
