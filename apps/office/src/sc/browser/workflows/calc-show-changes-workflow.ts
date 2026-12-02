/** @fileoverview Routes the native modeless Show Changes child window to the active workbook. */
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { ScChangeViewSettings } from "../../source/core/tool/chgviset";
import { ScHighlightChgDlg } from "../../source/ui/miscdlgs/highred";
import type { CalcViewController } from "../controller/calc-view-controller";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

/** Owns the installed child window and applies its accepted native view criteria. */
export class CalcShowChangesWorkflow {
  readonly dialogs = new SfxDialogController<ScHighlightChgDlg, ScChangeViewSettings>();

  /** Attaches the original view and its admission guard. @param controller - Active worksheet. @param canOpen - Dialog admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Evaluates the original Show Changes slot's state. @returns Whether available. */
  CanExecute(): boolean {
    return (
      !!this.controller.viewData.GetDocument().GetChangeTrack() && (this.IsOpen() || this.canOpen())
    );
  }

  /** Reports whether this child window currently holds reference input. @returns Whether open. */
  IsOpen(): boolean {
    return this.dialogs.GetSnapshot() !== undefined;
  }

  /** Closes the active child and releases grid reference input. @returns Whether cancelled. */
  Close(): boolean {
    const dialog = this.dialogs.GetSnapshot();
    return dialog ? this.dialogs.Cancel(dialog.id) : false;
  }

  /** Opens or closes the source child window and publishes display state on OK. @returns Whether handled. */
  async Execute(): Promise<boolean> {
    if (this.Close()) return true;
    if (!this.CanExecute() || !this.controller.Commit()) return false;
    const view = this.controller.viewData;
    const doc = view.GetDocument();
    const track = doc.GetChangeTrack();
    if (!track) return false;
    const response = await this.dialogs.Request(
      new ScHighlightChgDlg(doc, track, view.GetTabNumber()),
    );
    if (
      response.kind !== "accepted" ||
      this.controller.viewData.GetDocument() !== doc ||
      doc.GetChangeTrack() !== track
    )
      return false;
    doc.SetChangeViewSettings(response.result);
    this.controller.SyncSheetView();
    return true;
  }
}

/** Binds source FID_CHG_SHOW to the reference child window. @returns Native slot. */
export function createCalcShowChangesSlot(): SfxSlotDefinition<CalcSheetWorkflows> {
  return {
    commandUrl: ".uno:ShowChanges",
    slotId: 26239,
    label: "Show",
    /** Reads the document's original admission. @param target - Active worksheet workflow. @returns Sfx state. */
    getState: ({ showChanges }) => ({ enabled: showChanges.CanExecute() }),
    /** Toggles the original child through the active view. @param target - Active worksheet workflow. @returns Completion. */
    execute: ({ showChanges }) => showChanges.Execute(),
  };
}
