/** @fileoverview Calculation-table state on the original ScDocument owner. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress, type ScRange } from "../../../inc/address";
import { ScHint } from "../../../inc/brdcst";
import { CellType, InsertDeleteFlags } from "../../../inc/global";
import type { ScDocument } from "../../../inc/document";
import type { ScFormulaCell } from "../../../inc/formulacell";
import { ScBulkBroadcast } from "./bcaslot";
import { ColumnSpanSet } from "../../../inc/columnspanset";
import { ScMarkData } from "../../../inc/markdata";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { ScInterpreterTableOpParams } from "../../../inc/tabopparams";

/** Active substitutions and the last table-operation dependency cache. */
export class ScTableOpState {
  readonly list: ScInterpreterTableOpParams[] = [];
  level = 0;
  last = new ScInterpreterTableOpParams();

  /** Collects newly notified cells for the innermost operation. @param cell - Affected formula cell. @returns Nothing. */
  AddTableOpFormulaCell(cell: ScFormulaCell): void {
    const current = this.list.at(-1);
    if (!current?.bCollectNotifications) return;
    current.aNotifiedFormulaCells.push(cell);
    if (!current.bRefresh) current.aNotifiedFormulaPos.push(new ScAddress(cell.aPos));
  }

  /** Broadcasts the distinct table-operation change under the original AutoCalc guard. @param doc - Active document. @param address - Original input cell. @returns Nothing. */
  SetTableOpDirty(doc: ScDocument, address: ScAddress): void {
    const autoCalc = doc.GetAutoCalc();
    doc.SetAutoCalc(false);
    try {
      const formula = doc.GetFormulaCell(address);
      if (formula) formula.SetTableOpDirty();
      else if (doc.GetCellType(address) !== CellType.CELLTYPE_NONE)
        doc.Broadcast(new ScHint(SfxHintId.ScTableOpDirty, address));
    } finally {
      doc.SetAutoCalc(autoCalc);
    }
  }
}

/** Original ScDocument::SetDirty occupied-cell branch shared by calculation-table insertion. @param this - Live workbook. @param range - Original dirty rectangle. @returns Nothing. */
export function SetDirty(this: ScDocument, range: ScRange): void {
  const [left, top, firstTab] = range.aStart.GetVars();
  const [right, bottom, lastTab] = range.aEnd.GetVars();
  const marks = new ScMarkData(this.GetSheetLimits());
  for (let tab = firstTab; tab <= lastTab; tab++) marks.SelectTable(tab, true);
  const spans = new ColumnSpanSet();
  const calc = new AutoCalcSwitch(this, false);
  const bulk = new ScBulkBroadcast(this.GetBASM(), SfxHintId.ScDataChanged);
  try {
    this.SetDirtyFromClip(left, top, right, bottom, marks, InsertDeleteFlags.CONTENTS, spans);
    spans.executeAction(this, {
      /** Receives native column boundaries. @returns Nothing. */
      startColumn() {},
      /** Broadcasts occupied rows under the original bulk scope. @param position - First occupied cell. @param length - Number of rows. @param occupied - Span contains entries. @returns Nothing. */
      execute: (position, length, occupied) => {
        if (occupied) this.Broadcast(new ScHint(SfxHintId.ScDataChanged, position, length));
      },
    });
  } finally {
    bulk.Dispose();
    calc.Dispose();
  }
}
