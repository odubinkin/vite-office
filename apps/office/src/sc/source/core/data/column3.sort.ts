/** @fileoverview Cell, text attribute, note and format storage for the native row reorder. */
import { double_element_callbacks } from "../../../../external/mdds/include/mdds/multi_type_vector/standard_element_blocks";
import { ScAddress } from "../../../inc/address";
import { StartListeningContext, EndListeningContext } from "../../../inc/listenercontext";
import {
  CellStoreType,
  CellTextAttrStoreType,
  CellNoteStoreType,
  celltextattr_element_callbacks,
  cellnote_element_callbacks,
  edittext_element_callbacks,
  formula_element_callbacks,
  string_element_callbacks,
} from "../../../inc/mtvelements";
import { CellAttributeHolder } from "../../../inc/patattr";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import type { ScColumn } from "./column";
import type { ReorderParam } from "./sortparam";
import { CellType } from "../../../inc/global";
import { ScRefCellValue } from "./cellvalue";

/** Stages the native sorted stores before replacing the same interval in the live column. @param column - Actual worksheet column. @param order - Effective row permutation. @returns Nothing. */
export function ReorderByRow(column: ScColumn, order: ReorderParam): void {
  const first = order.maSortRange.aStart.Row();
  const last = order.maSortRange.aEnd.Row();
  const doc = column.GetDoc();
  const live = column.GetCellStore();
  const end = new EndListeningContext(doc);
  const top: [number] = [first];
  const bottom: [number] = [last];
  column.EndListeningFormulaCells(end, first, last, top, bottom);
  SharedFormulaUtil.splitFormulaCellGroup(live.position(first));
  if (doc.ValidRow(last + 1)) SharedFormulaUtil.splitFormulaCellGroup(live.position(last + 1));
  end.purgeEmptyBroadcasters();

  const size = last - first + 1;
  const cells = new CellStoreType(size);
  const metadata = new CellTextAttrStoreType(size);
  const notes = new CellNoteStoreType(size);
  const formats: CellAttributeHolder[] = [];
  try {
    for (const [offset, source] of order.maOrderIndices.entries()) {
      const original = new ScAddress(column.GetCol(), source, column.GetTab());
      const cell = new ScRefCellValue(doc, original);
      switch (cell.getType()) {
        case CellType.CELLTYPE_VALUE:
          cells.set(offset, cell.getDouble(), double_element_callbacks);
          break;
        case CellType.CELLTYPE_STRING: {
          const string = cell.getSharedString();
          if (string) cells.set(offset, string, string_element_callbacks);
          break;
        }
        case CellType.CELLTYPE_EDIT: {
          const edit = cell.getEditText();
          if (edit) cells.set(offset, edit.Clone(), edittext_element_callbacks);
          break;
        }
        case CellType.CELLTYPE_FORMULA: {
          const position = new ScAddress(original.Col(), first + offset, original.Tab());
          const formula = cell.getFormula()?.Clone(position);
          if (formula) {
            formula.GetCode().AdjustReferenceOnMovedOriginIfOtherSheet(original, position);
            cells.set(offset, formula, formula_element_callbacks);
          }
          break;
        }
        default:
          break;
      }
      const attr = column.GetCellTextAttr(source);
      if (attr) metadata.set(offset, attr, celltextattr_element_callbacks);
      if (order.mbCellFormats) formats.push(new CellAttributeHolder(column.GetPattern(source)));
    }
    const liveNotes = column["maCellNotes"];
    for (const [offset, source] of order.maOrderIndices.entries()) {
      const note = column.GetCellNote(source);
      if (note) {
        liveNotes.release_range(source, source);
        notes.set(offset, note, cellnote_element_callbacks);
      }
    }
    cells.transfer(0, size - 1, live, first);
    metadata.transfer(0, size - 1, column["maCellTextAttrs"], first);
    notes.transfer(0, size - 1, liveNotes, first);
    for (const [offset, format] of formats.entries()) column.SetPattern(first + offset, format);
  } finally {
    for (const format of formats) format.Dispose();
    cells.dispose();
    metadata.dispose();
    notes.dispose();
  }

  column.RegroupFormulaCells();
  column.StartListeningFormulaCells(new StartListeningContext(doc), end, top[0], bottom[0]);
}
