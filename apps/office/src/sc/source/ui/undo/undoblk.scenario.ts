/** @fileoverview Native ScUndoUseScenario content and active sheet restoration. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags, ScScenarioFlags } from "../../../inc/global";
import { ScRangeList } from "../../../inc/rangelst";
import { SetFormulaDirtyContext } from "../../../inc/refupdatecontext";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScTable } from "../../../inc/table";
import { ScenarioSheets } from "../../core/data/documen3.scenario";
import { CopyScenarioRanges, TestCopyScenarioTo } from "../../core/data/table2.scenario";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "../view/viewfunc";
import { ScSimpleUndo } from "./undobase";

/** Captures the marked base cells and potential two-way write-back before switching. */
export class ScUndoUseScenario extends ScSimpleUndo {
  private readonly snapshot = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  private readonly affected = new Map<number, ScRangeList>();
  private readonly scenarioState = new Map<
    number,
    {
      readonly active: boolean;
      readonly data: ReturnType<ScTable["GetScenarioData"]>;
    }
  >();
  private readonly bounds: ScRange;

  /** Captures original scenario descriptors and cells within possible write areas. @param doc - Live workbook. @param base - Original base sheet. @param source - Selected scenario sheet. @param sourceRanges - Selected scenario marks. @returns Undo action. */
  constructor(
    doc: ScDocument,
    private readonly base: number,
    private readonly source: number,
    sourceRanges: ScRangeList,
  ) {
    super();
    const marks = new ScRangeList();
    for (const item of sourceRanges) {
      const range = new ScRange(item);
      range.aStart.SetTab(base);
      range.aEnd.SetTab(base);
      marks.push_back(range);
    }
    this.bounds = marks.empty() ? new ScRange(0, 0, base) : marks.Combine();
    this.affected.set(base, marks);
    let end = base;
    for (const [tab, sheet] of ScenarioSheets(doc, base)) {
      const data = sheet.GetScenarioData();
      this.scenarioState.set(tab, { active: sheet.IsActiveScenario(), data });
      if (data.flags & ScScenarioFlags.TwoWay) this.affected.set(tab, sheet.GetScenarioRanges());
      end = tab;
    }
    this.snapshot.InitUndo(doc, base, end, false, false);
    try {
      for (const list of this.affected.values())
        for (const range of list)
          doc.CopyToDocument(range, InsertDeleteFlags.CONTENTS, false, this.snapshot, null, false);
    } catch (error) {
      this.snapshot.Dispose();
      throw error;
    }
  }

  /** Restores the captured contents and active metadata. @param shell - Live document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const autoCalc = new AutoCalcSwitch(doc, false);
    try {
      for (const [tab, marks] of this.affected) {
        const before = this.snapshot.FetchTable(tab);
        const live = doc.FetchTable(tab);
        if (before && live) CopyScenarioRanges(marks, before, live);
      }
      for (const [tab, state] of this.scenarioState) {
        const table = doc.FetchTable(tab);
        if (!table) continue;
        const { comment, color, flags } = state.data;
        table.SetScenarioData(comment, color, flags);
        table.SetActiveScenario(state.active);
        table.SetStreamValid(false);
      }
      doc.SetAllFormulasDirty(new SetFormulaDirtyContext());
    } finally {
      autoCalc.Dispose();
    }
  }

  /** Reapplies the original scenario with live two-way write-back. @param shell - Live document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const source = doc.FetchTable(this.source);
    const base = doc.FetchTable(this.base);
    if (source && base && TestCopyScenarioTo(source, base))
      doc.CopyScenario(this.source, this.base);
  }

  /** Returns to the original base and highlights the scenario bounding area. @param view - Active view. @returns Nothing. */
  RestoreView(view: ScViewFunc): void {
    view.SetTabNo(this.base);
    view.DoneBlockMode();
    view.InitOwnBlockMode(this.bounds);
  }

  /** Returns the native history label. @returns Caption. */
  override GetComment(): string {
    return "Use scenario";
  }

  /** Releases the original cell capture. @returns Nothing. */
  override Dispose(): void {
    this.snapshot.Dispose();
    super.Dispose();
  }
}
