/** @fileoverview Source ScDocShell::UseScenario admission and history. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScenarioSheets } from "../../core/data/documen3.scenario";
import { TestCopyScenarioTo } from "../../core/data/table2.scenario";
import { ScUndoUseScenario } from "../undo/undoblk.scenario";
import type { ScDocShell } from "./docsh";

/** Selects a scenario by its case-sensitive sheet name inside the original base group. @param this - Active document shell. @param tab - Base sheet. @param name - Original scenario name. @returns Whether selected. */
export function UseScenario(this: ScDocShell, tab: number, name: string): boolean {
  const doc = this.GetDocument();
  const base = doc.FetchTable(tab);
  if (!base || base.IsScenario()) return false;
  for (const [index, scenario] of ScenarioSheets(doc, tab)) {
    if (text(scenario.GetName()) !== name) continue;
    if (!TestCopyScenarioTo(scenario, base)) {
      this.ErrorMessage("Protected cells can not be modified.");
      return false;
    }
    const undo = new ScUndoUseScenario(doc, tab, index, scenario.GetScenarioRanges());
    try {
      doc.CopyScenario(index, tab);
    } catch (error) {
      try {
        undo.UndoWithContext(this);
      } finally {
        undo.Dispose();
      }
      throw error;
    }
    this.GetUndoManager().AddUndoAction(undo);
    this.SetDocumentModified();
    return true;
  }
  this.ErrorMessage("Scenario not found");
  return false;
}
