/** @fileoverview Calc Function Wizard dispatch and modeless dialog ownership. */
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { ScMatrixMode } from "../../inc/formulacell";
import { ScEnterMode, ScInputMode } from "../../inc/global";
import { ScFormulaDlg, type ScFormulaDialogResult } from "../../source/ui/formdlg/formula";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Original SID_OPENDLG_FUNCTION command identity. */
export const calcFunctionDialogCommand = ".uno:FunctionDialog";

/** Owns one original Function Wizard child for the active view. */
export class CalcFormulaWorkflow {
  readonly dialogs = new SfxDialogController<ScFormulaDlg, ScFormulaDialogResult>();

  /** Borrows the active browser Calc controller and reference child admission. @param controller - Calc view. @param canOpen - Shared child window admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Checks the native edit origin and whether the current child can be toggled. @returns Whether the source command is available. */
  CanExecute(): boolean {
    return !!this.dialogs.GetSnapshot() || this.canOpen();
  }

  /** Toggles the modeless native Function Wizard for the current input position. @returns Whether the command was handled. */
  async Execute(): Promise<boolean> {
    if (this.dialogs.GetSnapshot()) return this.Close();
    const controller = this.controller;
    if (!this.CanExecute() || !controller.Commit()) return false;
    const document = controller.shell.GetDocument();
    const position = controller.Position();
    if (!controller.GetViewShell().CheckCellInput(position.Col(), position.Row())) return false;
    const formulaCell = document.GetFormulaCell(position);
    const matrix = !!formulaCell && formulaCell.GetMatrixFlag() !== ScMatrixMode.NONE;
    const native = formulaCell?.GetFormula(document.GetGrammar());
    let initial: string;
    try {
      initial = native ? text(native) : "";
      if (matrix) initial = initial.slice(1, -1);
    } finally {
      native?.dispose();
    }
    const model = new ScFormulaDlg(document, position, controller.scModule, initial, matrix);
    const response = await this.dialogs.Request(model);
    if (response.kind !== "accepted") return true;
    if (controller.shell.GetDocument() !== document || !controller.Position().equals(position))
      return false;
    const { formula, matrix: array } = response.result;
    if (formula.length <= 1) return true;
    return (
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, formula) &&
      controller.Commit(undefined, array ? ScEnterMode.MATRIX : ScEnterMode.NORMAL)
    );
  }

  /** Releases the current formula child before document destruction. @returns Whether a child was open. */
  Close(): boolean {
    const active = this.dialogs.GetSnapshot();
    return !!active && this.dialogs.Cancel(active.id);
  }
}

/** Active native formula dialog owner on the sheet shell. */
type FormulaSlotTarget = { readonly functionWizard: CalcFormulaWorkflow };

/** Binds the original menu, keyboard shortcut and input-window action to the shared child. @returns Sfx slot contract. */
export function createCalcFormulaSlot(): SfxSlotDefinition<FormulaSlotTarget> {
  const resource = getCalcCommandResource(calcFunctionDialogCommand);
  return {
    commandUrl: calcFunctionDialogCommand,
    slotId: 26152,
    label: resource.label,
    shortcuts: resource.shortcuts.map(normalizeCommandShortcut),
    getState:
      /** Reads availability from the Calc reference child. @param target - Active sheet workflow. @returns Command state. */
      (target) => ({ enabled: target.functionWizard.CanExecute() }),
    execute:
      /** Toggles the native formula child with the argument-free command. @param target - Active sheet workflow. @param request - Original dispatch request. @returns Completion. */
      (target, request) => !request.GetArgs().length && target.functionWizard.Execute(),
  };
}
