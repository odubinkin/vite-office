/** @fileoverview Native Undo of scenario creation and structural view restoration. */
import { ScMarkData } from "../../../inc/markdata";
import { RemoveScenarioTab } from "../../core/data/documen2.scenario";
import type { ScScenarioData } from "../dbgui/scendlg";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "../view/viewfunc";
import { ScSimpleUndo } from "./undobase";

/** Removes and recreates the original copied scenario as one history operation. */
export class ScUndoMakeScenario extends ScSimpleUndo {
  private readonly marks: ScMarkData;

  /** Retains the parameters for native repeat creation. @param source - Base sheet. @param destination - Original inserted index. @param data - Accepted scenario attributes. @param marks - Source selection. @returns Scenario undo. */
  constructor(
    private readonly source: number,
    private readonly destination: number,
    private readonly data: ScScenarioData,
    marks: ScMarkData,
  ) {
    super();
    this.marks = new ScMarkData(marks);
  }

  /** Deletes the scenario sheet as in the original undo. @param shell - Active shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    RemoveScenarioTab(shell.GetDocument(), this.destination);
  }

  /** Reapplies scenario creation from the original marks. @param shell - Active shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.MakeScenario(this.source, this.data, this.marks, false);
  }

  /** Updates per-sheet view slots and selects the original visible owner. @param view - Active view. @param redo - History direction. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    const data = view.GetViewData();
    data.UpdateScenarioTab(this.destination, redo);
    if (redo) data.GetMarkData().assign(this.marks);
    view.SetTabNo(redo ? this.destination : this.source, true);
  }

  /** Native action caption. @returns Label. */
  override GetComment(): string {
    return "Create scenario";
  }
}
