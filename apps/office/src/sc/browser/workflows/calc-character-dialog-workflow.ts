/** @fileoverview Browser request bridge for the native Calc Character and Font Effects slots. */
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import { SID_CHAR_DLG, SID_CHAR_DLG_EFFECT } from "../../../svx/inc/svxids";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { ScCharDlg } from "../../source/ui/miscdlgs/textdlgs";
import { GetEditAttribs } from "../../source/ui/view/editsh";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { GetEditSelection } from "../controller/calc-cell-input";
import type { CalcViewController } from "../controller/calc-view-controller";
import type { CalcCellFormatWorkflow } from "./calc-cell-format-workflow";

const commands = [
  [".uno:FontDialog", SID_CHAR_DLG, false],
  [".uno:FontEffectsDialog", SID_CHAR_DLG_EFFECT, true],
] as const;

/** Registers the original edit and worksheet Character entry points. @returns Native slot definitions. */
export function createCharacterDialogSlots(): SfxSlotDefinition<{
  readonly cellFormat: CalcCellFormatWorkflow;
}>[] {
  return commands.map(
    /** Binds one original command to its active shell. @param entry - Native command, slot and effects page flag. @returns Slot. */
    ([commandUrl, slotId, effects]) => ({
      commandUrl,
      slotId,
      shortcuts: getCalcCommandResource(commandUrl).shortcuts.map(normalizeCommandShortcut),
      label: getCalcCommandResource(commandUrl).label,
      /** Selects the edit shell or the worksheet Format Cells effects entry. @param target - Active Calc workflow. @returns Source command state. */
      getState: (target) => ({
        enabled: target.cellFormat.characterDialog.IsEditing()
          ? target.cellFormat.characterDialog.CanOpen()
          : effects && target.cellFormat.CanOpen(),
      }),
      /** Opens the appropriate original dialog. @param target - Active Calc workflow. @param request - Original slot request. @returns Completion. */
      execute: (target, request) =>
        target.cellFormat.characterDialog.IsEditing()
          ? target.cellFormat.characterDialog.Execute(effects)
          : effects && target.cellFormat.Execute(request, "fonteffects"),
    }),
  );
}

/** Holds native ScCharDlg input while the browser owns modal interaction. */
export class CalcCharacterDialogWorkflow {
  readonly dialogs = new SfxDialogController<ScCharDlg, true>();

  /** Borrows the active view and shared modal admission. @param controller - Active controller. @param canOpen - Shared modal admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Reports whether the original cell edit shell is active. @returns Live edit mode. */
  IsEditing(): boolean {
    return this.controller.inputHandler.IsInputMode();
  }

  /** Checks whether the active cell edit can open the native modal. @returns Available command. */
  CanOpen(): boolean {
    return (
      this.IsEditing() &&
      this.canOpen() &&
      !this.controller.inputHandler.validityAlerts.GetSnapshot()
    );
  }

  /** Applies only the accepted native attribute delta to the initiating live selection. @param effects - Open Font Effects first. @returns Whether formatting was applied. */
  async Execute(effects: boolean): Promise<boolean> {
    const view = GetEditSelection.call(this.controller);
    if (!view || !this.CanOpen()) return false;
    const generation = view.input.GetEditGeneration();
    const model = new ScCharDlg(GetEditAttribs(view), view.draft.slice(...view.selection), effects);
    try {
      const answer = await this.dialogs.Request(model);
      const current = GetEditSelection.call(this.controller);
      if (
        answer.kind !== "accepted" ||
        !model.output.Count() ||
        !current ||
        current.input !== view.input ||
        current.doc !== view.doc ||
        !current.position.equals(view.position) ||
        current.draft !== view.draft ||
        current.input.GetEditGeneration() !== generation
      )
        return false;
      view.input
        .EnsureEditEngine(view.doc, view.position, view.draft)
        .SetAttribs(...view.selection, model.output);
      view.input.SetModified();
      this.controller.SetInputSelection(...view.selection);
      this.controller.SyncSheetView();
      return true;
    } finally {
      model.Dispose();
    }
  }

  /** Cancels a pending Character modal when the Calc frame closes. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}
