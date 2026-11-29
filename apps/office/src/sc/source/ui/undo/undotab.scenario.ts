/** @fileoverview Native Undo of scenario creation and structural view restoration. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { Color } from "../../../../tools/inc/color";
import { ScMarkData } from "../../../inc/markdata";
import { DeleteTabWithReferences } from "../../core/data/documen2.scenario";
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
    DeleteTabWithReferences(shell.GetDocument(), this.destination);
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

/** Restores the original before and after properties independently of scenario contents. */
export class ScUndoScenarioFlags extends ScSimpleUndo {
  /** Stores the native properties and name for both history directions. @param tab - Scenario tab. @param previous - Original properties. @param next - Requested properties. @returns Undo action. */
  constructor(
    private readonly tab: number,
    private readonly previous: ScScenarioData,
    private readonly next: ScScenarioData,
  ) {
    super();
  }

  /** Restores the previous scenario properties. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.Apply(shell, this.previous);
  }

  /** Reapplies the requested scenario properties. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.Apply(shell, this.next);
  }

  /** Applies the native name attempt and separately sets the flags and comment. @param shell - Document shell. @param data - Scenario properties. @returns Nothing. */
  private Apply(shell: ScDocShell, data: ScScenarioData): void {
    const doc = shell.GetDocument();
    const name = unicode(data.name);
    try {
      doc.RenameTab(this.tab, name);
    } finally {
      name.dispose();
    }
    doc.SetScenarioData(this.tab, data.comment, new Color(data.color), data.flags);
  }

  /** Returns the action caption. @returns Native label. */
  override GetComment(): string {
    return "Edit scenario";
  }
}
