/** @fileoverview Original ScColumn shared formula handling for structural reference shifts. */
import { delayed_delete_vector } from "../../../../external/mdds/include/mdds/multi_type_vector/delayed_delete_vector";
import type { base_element_block } from "../../../../external/mdds/include/mdds/multi_type_vector/types";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress } from "../../../inc/address";
import { ScCompiler } from "../../../inc/compiler";
import type { ScDocument } from "../../../inc/document";
import { EndListeningContext } from "../../../inc/listenercontext";
import { ProcessFormula } from "../../../inc/mtvcellfunc";
import {
  celltextattr_block,
  celltextattr_element_callbacks,
  element_type_formula,
  formula_block,
  formula_element_callbacks,
} from "../../../inc/mtvelements";
import type { RefUpdateContext } from "../../../inc/refupdatecontext";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { AutoCalcSwitch } from "../tool/scopetools";
import { ScBulkBroadcast } from "./bcaslot";
import type { ScColumn } from "./column";
import { ScFormulaCell, ScMatrixMode } from "./formulacell";
import { RelNameRef } from "./formulacell.shift";

/** Native FormulaGroupEntry represented with borrowed formula block storage and its initial offset. */
interface FormulaGroupEntry {
  readonly top: ScFormulaCell;
  readonly row: number;
  readonly length: number;
  readonly data: base_element_block;
  readonly offset: number;
}

/** Captures the original grouped and standalone entries in storage order. @param column - Actual column. @returns Native group entries. */
function GetFormulaGroupEntries(column: ScColumn): FormulaGroupEntry[] {
  const entries: FormulaGroupEntry[] = [];
  const cells = column.GetCellStore();
  for (const cursor = cells.begin(), end = cells.end(); !cursor.equals(end); cursor.increment()) {
    const block = cursor.get();
    if (block.type !== element_type_formula) continue;
    const data = block.data as base_element_block;
    for (let offset = 0; offset < block.size;) {
      const top = formula_block.at(data, offset) as ScFormulaCell;
      const length = top.IsShared() ? top.GetSharedLength() : 1;
      entries.push({ top, row: block.position + offset, length, data, offset });
      offset += length;
    }
  }
  return entries;
}

/** Stores the original shared formula code in the undo document using the original batch adoption path for undo columns. @param undo - Actual undo document. @param first - Original group top. @param length - Original group size. @param oldCode - Prior formula code. @returns Nothing. */
function fillUndoDoc(
  undo: ScDocument,
  first: ScAddress,
  length: number,
  oldCode: ScTokenArray,
): void {
  if (length === 1) {
    undo.SetFormulaCell(first, new ScFormulaCell(undo, first, oldCode.Clone()));
    return;
  }
  const table = undo.FetchTable(first.Tab());
  if (!table || !undo.ValidCol(first.Col())) return;
  const column = table.CreateColumnIfNotExists(first.Col());
  const row = first.Row(),
    last = row + length - 1;
  if (!undo.ValidRow(row) || !undo.ValidRow(last)) return;
  const top = new ScFormulaCell(undo, first, oldCode.Clone());
  const group = top.CreateCellGroup(length, false);
  if (!group) return;
  const members: (ScFormulaCell | null)[] = [top];
  for (let current = row + 1; current <= last; ++current) {
    members.push(new ScFormulaCell(undo, new ScAddress(first.Col(), current, first.Tab()), group));
  }
  const cells = column.GetCellStore();
  const position = cells.position(row);
  SharedFormulaUtil.splitFormulaCellGroup(position);
  if (undo.ValidRow(last + 1)) SharedFormulaUtil.splitFormulaCellGroup(cells.position(last + 1));
  const defaults = celltextattr_block.create_block(length);
  try {
    column
      .GetCellAttrStore()
      .set(
        row,
        celltextattr_block.begin(defaults),
        celltextattr_block.end(defaults),
        celltextattr_element_callbacks,
      );
  } finally {
    celltextattr_block.delete_block(defaults);
  }
  const formulas = new delayed_delete_vector<ScFormulaCell | null>(null, members);
  cells.set(position.first, row, formulas.begin(), formulas.end(), formula_element_callbacks);
  column.JoinNewFormulaCell(cells.position(row), top);
  column.JoinNewFormulaCell(cells.position(last), members[length - 1] as ScFormulaCell);
}

/** Updates shared tokens once, then applies original position and listening effects to each group member. @param entry - Native group entry. @param context - Native update operation. @param undo - Optional actual undo document. @returns Whether the group changed or moved. */
function updateSharedGroup(
  entry: FormulaGroupEntry,
  context: RefUpdateContext,
  undo: ScDocument | null,
): boolean {
  const { top, data, offset, length } = entry;
  const { mrDoc: doc, mnColDelta: dx, mnRowDelta: dy, mnTabDelta: dz } = context;
  const code = top.GetCode();
  const oldCode = code.CloneValue();
  const oldPosition = new ScAddress(top.aPos);
  const result = code.AdjustReferenceOnShift(context, oldPosition);
  const shifted = top.UpdatePosOnShift(context);
  if (shifted)
    for (let index = 1; index < length; ++index) {
      const member = formula_block.at(data, offset + index) as ScFormulaCell;
      if (!member.aPos.Move(dx, dy, dz, new ScAddress(), doc))
        throw new Error("Can't move formula cell");
    }
  const valueChanged =
    result.mbValueChanged ||
    ((shifted || result.mbReferenceModified) && code.IsRecalcModeOnRefMove());

  if (result.mbNameModified)
    new ScCompiler(
      doc,
      top.aPos,
      code,
      doc.GetGrammar(),
      true,
      top.GetMatrixFlag() !== ScMatrixMode.NONE,
    ).CompileTokenArray();

  const updated = result.mbReferenceModified || result.mbNameModified || shifted;
  if (updated) {
    const end = new EndListeningContext(doc, oldCode);
    end.setPositionDelta(new ScAddress(-dx, -dy, -dz));
    for (let index = 0; index < length; ++index) {
      const cell = formula_block.at(data, offset + index) as ScFormulaCell;
      cell.EndListeningTo(end);
      cell.SetNeedsListening(true);
    }
    if (undo) fillUndoDoc(undo, oldPosition, length, oldCode);
  }
  if (valueChanged)
    for (let index = 0; index < length; ++index)
      (formula_block.at(data, offset + index) as ScFormulaCell).SetNeedsDirty(true);
  return updated;
}

/** Splits shared groups on physical and relative reference boundaries before mutating formula owners. @param this - Actual column. @param context - Native structural update. @param undo - Optional reference snapshot. @returns Whether formula state changed. */
export function UpdateReferenceOnShift(
  this: ScColumn,
  context: RefUpdateContext,
  undo: ScDocument | null,
): boolean {
  const range = context.maRange,
    doc = this.GetDoc(),
    col = this.GetCol(),
    tab = this.GetTab();
  const bounds: number[] = [];
  if (
    range.aStart.Tab() <= tab &&
    tab <= range.aEnd.Tab() &&
    range.aStart.Col() <= col &&
    col <= range.aEnd.Col()
  ) {
    const first = range.aStart.Row();
    if (context.mnRowDelta < 0 && doc.ValidRow(first + context.mnRowDelta))
      bounds.push(first + context.mnRowDelta);
    if (doc.ValidRow(first)) {
      bounds.push(first);
      const after = range.aEnd.Row() + 1;
      if (doc.ValidRow(after)) bounds.push(after);
    }
  }
  const expand = context.mnRowDelta > 0 && doc.IsExpandRefs();
  for (const { top, length } of GetFormulaGroupEntries(this)) {
    if (!top.IsShared()) continue;
    top.GetCode().CheckRelativeReferenceBounds(context, top.aPos, length, bounds);
    if (expand) top.GetCode().CheckExpandReferenceBounds(context, top.aPos, length, bounds);
  }
  const split = SharedFormulaUtil.splitFormulaCellGroups(doc, this.GetCellStore(), bounds);
  let updated = false;
  for (const entry of GetFormulaGroupEntries(this)) {
    const changed = entry.top.IsShared()
      ? updateSharedGroup(entry, context, undo)
      : entry.top.UpdateReferenceOnShift(context, undo, new ScAddress(col, entry.row, tab));
    updated ||= changed;
  }
  if (split || updated) context.maRegroupCols.set(tab, col);
  return updated;
}

/** Applies structural invalidation once the caller has reestablished listeners. @param this - Actual column. @returns Nothing. */
export function SetDirtyIfPostponed(this: ScColumn): void {
  const doc = this.GetDoc();
  const calc = new AutoCalcSwitch(doc, false);
  const bulk = new ScBulkBroadcast(doc.GetBASM(), SfxHintId.ScDataChanged);
  try {
    ProcessFormula(
      this.GetCellStore(),
      /** Marks actual postponed or relative-name formulas dirty. @param row - Store row. @param cell - Actual formula. @returns Nothing. */
      (row, cell) => {
        void row;
        if (cell.IsPostponedDirty() || cell.HasRelNameReference() !== RelNameRef.NONE)
          cell.SetDirty();
      },
    );
  } finally {
    bulk.Dispose();
    calc.Dispose();
  }
}
