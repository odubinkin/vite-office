/** @fileoverview Native ScTable and ScColumn scenario content copy and protection. */
import { ScRange } from "../../../inc/address";
import { CopyToDocContext } from "../../../inc/clipcontext";
import { HasAttrFlags, InsertDeleteFlags, UpdateRefMode } from "../../../inc/global";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import type { ScRangeList } from "../../../inc/rangelst";
import { RefUpdateContext } from "../../../inc/refupdatecontext";
import type { ScTable } from "../../../inc/table";

/** Tests only the scenario marks against the protected destination. @param scenario - Selected scenario sheet. @param target - Base sheet. @returns Native protection decision. */
export function TestCopyScenarioTo(scenario: ScTable, target: ScTable): boolean {
  if (!target.IsProtected()) return true;
  for (const { aStart, aEnd } of scenario.GetScenarioRanges()) {
    if (
      target.HasAttrib(aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row(), HasAttrFlags.Protected)
    )
      return false;
  }
  return true;
}

/** Copies or writes back native scenario marks without replacing cell attributes. @param scenario - Owner of the marked ranges. @param source - Source sheet. @param target - Destination sheet. @returns Nothing. */
export function CopyScenarioContents(scenario: ScTable, source: ScTable, target: ScTable): void {
  const count = source.GetAllocatedColumnsCount();
  const writeBack = scenario === target;
  // The native reverse copy requests the first column past the source allocation.
  const allocateThrough = writeBack ? Math.min(count, target.GetDoc().MaxCol()) : count - 1;
  if (allocateThrough >= 0) target.CreateColumnIfNotExists(allocateThrough);
  CopyScenarioRanges(scenario.GetScenarioRanges(), source, target, count - 1);
}

/** Copies contents within explicit native marks, leaving destination attributes untouched. @param ranges - Scenario marks. @param source - Source sheet. @param target - Destination sheet. @param lastColumn - Source copy bound. @returns Nothing. */
export function CopyScenarioRanges(
  ranges: ScRangeList,
  source: ScTable,
  target: ScTable,
  lastColumn = target.GetDoc().MaxCol(),
): void {
  const doc = target.GetDoc();
  for (const { aStart, aEnd } of ranges) {
    const last = Math.min(aEnd.Col(), lastColumn);
    const firstRow = aStart.Row();
    const lastRow = aEnd.Row();
    for (let col = aStart.Col(); col <= last; col++) {
      const from = source.FetchColumn(col);
      const to = target.CreateColumnIfNotExists(col);
      to.DeleteArea(firstRow, lastRow, InsertDeleteFlags.CONTENTS);
      from?.CopyToColumn(
        new CopyToDocContext(doc),
        firstRow,
        lastRow,
        InsertDeleteFlags.CONTENTS,
        false,
        to,
      );
      const reference = new RefUpdateContext(doc);
      reference.meMode = UpdateRefMode.URM_COPY;
      reference.mnTabDelta = to.GetTab() - (from?.GetTab() ?? aStart.Tab());
      reference.maRange.assign(new ScRange(col, firstRow, to.GetTab(), col, lastRow, to.GetTab()));
      to.UpdateReference(reference);
      ProcessFormula(
        to.GetCellStore(),
        /** Finishes pending compilation in the original destination column. @param row - Formula row. @param formula - Formula cell. @returns Nothing. */ (
          _row,
          formula,
        ) => formula.UpdateCompile(),
      );
    }
  }
  target.SetStreamValid(false);
}
