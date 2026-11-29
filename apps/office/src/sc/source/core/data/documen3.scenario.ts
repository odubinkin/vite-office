/** @fileoverview Native document scenario ownership and CopyScenario lifecycle. */
import type { ScDocument } from "../../../inc/document";
import { HasAttrFlags, ScScenarioFlags } from "../../../inc/global";
import { ScRange } from "../../../inc/address";
import { SetFormulaDirtyContext } from "../../../inc/refupdatecontext";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScTable } from "../../../inc/table";
import { CopyScenarioContents } from "./table2.scenario";

/** Yields only scenario sheets contiguous with their base sheet. @param doc - Workbook. @param tab - Base sheet index. @returns Scenario sheet owners in workbook order. */
export function* ScenarioSheets(
  doc: ScDocument,
  tab: number,
): IterableIterator<readonly [number, ScTable]> {
  if (!doc.FetchTable(tab) || doc.IsScenario(tab)) return;
  for (let index = tab + 1; index < doc.GetTableCount(); index++) {
    const table = doc.FetchTable(index);
    if (!table?.IsScenario()) break;
    yield [index, table];
  }
}

/** Compares worksheet coordinates independently of the scenario's own sheet identity. @param table - Scenario sheet. @param area - Base or scenario range. @returns Whether any scenario mark intersects. */
export function HasScenarioRange(table: ScTable, area: ScRange): boolean {
  const { aStart, aEnd } = area;
  for (const range of table.GetScenarioRanges()) {
    if (
      range.aStart.Col() <= aEnd.Col() &&
      aStart.Col() <= range.aEnd.Col() &&
      range.aStart.Row() <= aEnd.Row() &&
      aStart.Row() <= range.aEnd.Row()
    )
      return true;
  }
  return false;
}

/** Extends a frame to merges only when the new bands have no uncovered cells. @param doc - Workbook. @param range - Current frame. @returns Nothing. */
export function ExtendScenarioFrame(doc: ScDocument, range: ScRange): void {
  const expanded = new ScRange(range);
  if (!doc.ExtendMergeRange(expanded)) return;
  const row = range.aEnd.Row();
  if (expanded.aEnd.Row() > row) {
    const test = new ScRange(expanded);
    test.aStart.SetRow(row + 1);
    if (doc.HasAttrib(test, HasAttrFlags.NotOverlapped)) expanded.aEnd.SetRow(row);
  }
  const col = range.aEnd.Col();
  if (expanded.aEnd.Col() > col) {
    const test = new ScRange(expanded);
    test.aStart.SetCol(col + 1);
    if (doc.HasAttrib(test, HasAttrFlags.NotOverlapped)) expanded.aEnd.SetCol(col);
  }
  range.assign(expanded);
}

/** Applies the native overlap/write-back ordering to the selected scenario. @param this - Workbook. @param source - Scenario index. @param destination - Base sheet index. @param newScenario - Already copied contents on creation. @returns Nothing. */
export function CopyScenario(
  this: ScDocument,
  source: number,
  destination: number,
  newScenario = false,
): void {
  const incoming = this.FetchTable(source);
  const target = this.FetchTable(destination);
  if (!incoming || !target) return;
  const selected = incoming.GetScenarioRanges();
  for (const [, previous] of ScenarioSheets(this, destination)) {
    if (!previous.IsActiveScenario()) continue;
    for (const range of selected) {
      if (!HasScenarioRange(previous, range)) continue;
      previous.SetActiveScenario(false);
      previous.SetStreamValid(false);
      if (previous.GetScenarioData().flags & ScScenarioFlags.TwoWay)
        CopyScenarioContents(previous, target, previous);
      break;
    }
  }

  incoming.SetActiveScenario(true);
  incoming.SetStreamValid(false);
  if (!newScenario) {
    const autoCalc = new AutoCalcSwitch(this, false);
    try {
      CopyScenarioContents(incoming, incoming, target);
      this.SetAllFormulasDirty(new SetFormulaDirtyContext());
    } finally {
      autoCalc.Dispose();
    }
  }
}
