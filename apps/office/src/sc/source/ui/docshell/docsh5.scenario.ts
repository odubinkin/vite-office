/** @fileoverview Source ScDocShell::UseScenario admission and history. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { Color } from "../../../../tools/inc/color";
import { ScProtectionAttr } from "../../../inc/attrib";
import { ScScenarioFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScPatternAttr } from "../../../inc/patattr";
import { CopyScenarioTab } from "../../core/data/documen2.scenario";
import type { ScScenarioData } from "../dbgui/scendlg";
import { ScUndoMakeScenario, ScUndoScenarioFlags } from "../undo/undotab.scenario";
import { CreateScenarioPattern } from "../view/viewfun2.scenario";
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

/** Copies a new scenario after its contiguous group and makes it active without replacing base values. @param this - Active shell. @param tab - Base sheet. @param data - Scenario options. @param sourceMarks - Original selection. @param record - Whether to add history. @returns Inserted index or undefined. */
export function MakeScenario(
  this: ScDocShell,
  tab: number,
  data: ScScenarioData,
  sourceMarks: ScMarkData,
  record = true,
): number | undefined {
  const doc = this.GetDocument();
  const base = doc.FetchTable(tab);
  if (!base || base.IsScenario() || doc.IsDocProtected()) return;
  const marks = new ScMarkData(sourceMarks);
  marks.MarkToMulti();
  if (!marks.IsMultiMarked()) return;
  let target = tab + 1;
  while (doc.IsScenario(target)) target++;
  const sourceName = text(base.GetName());
  let suffix = 2;
  let temporary = unicode(`${sourceName}_${suffix}`);
  try {
    while (!doc.ValidNewTabName(temporary)) {
      temporary.dispose();
      temporary = unicode(`${sourceName}_${++suffix}`);
      if (suffix > doc.GetTableCount() + 2) return;
    }
    const copyAll = !!(data.flags & ScScenarioFlags.CopyAll);
    if (!CopyScenarioTab(doc, tab, target, temporary, copyAll ? null : marks)) return;
    const requested = unicode(data.name);
    try {
      doc.RenameTab(target, requested);
    } finally {
      requested.dispose();
    }
    doc.SetScenario(target, true);
    doc.SetScenarioData(target, data.comment, new Color(data.color), data.flags);
    marks.SelectOneTable(target);
    marks.SetAreaTab(target);
    const protection = new ScPatternAttr(doc.getCellAttributeHelper());
    const pattern = CreateScenarioPattern(doc);
    protection.ItemSetPut(new ScProtectionAttr(true));
    try {
      doc.ApplyPatternAreaTab(0, 0, doc.MaxCol(), doc.MaxRow(), target, protection);
      doc.ApplySelectionPattern(pattern, marks);
    } finally {
      protection.Dispose();
      pattern.Dispose();
    }
    if (!copyAll) doc.SetVisible(target, false);
    doc.CopyScenario(target, tab, true);
    if (record) {
      this.GetUndoManager().AddUndoAction(new ScUndoMakeScenario(tab, target, data, sourceMarks));
      this.SetDocumentModified();
    }
    return target;
  } finally {
    temporary.dispose();
  }
}

/** Records and applies a scenario's metadata and original requested name. @param this - Document shell. @param tab - Scenario index. @param data - Staged properties. @returns Whether the scenario still exists. */
export function ModifyScenario(this: ScDocShell, tab: number, data: ScScenarioData): boolean {
  const table = this.GetDocument().FetchTable(tab);
  if (!table?.IsScenario()) return false;
  const previous = { ...table.GetScenarioData(), name: text(table.GetName()) };
  const action = new ScUndoScenarioFlags(tab, previous, data);
  action.RedoWithContext(this);
  this.GetUndoManager().AddUndoAction(action);
  this.SetDocumentModified();
  return true;
}
