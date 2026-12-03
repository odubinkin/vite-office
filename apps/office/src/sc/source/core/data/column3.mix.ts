/** @fileoverview Original arithmetic paste over stored Calc column cells. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { ScAddress } from "../../../inc/address";
import type { ScColumn } from "../../../inc/column";
import { ScCellValue, type ScRefCellValue } from "../../../inc/cellvalue";
import { ScFormulaCell } from "../../../inc/formulacell";
import { CellType, ScPasteFunc } from "../../../inc/global";
import { ParseBlock } from "../../../inc/mtvfunctions";
import { element_type_empty } from "../../../inc/mtvelements";
import { ScTokenArray } from "../../../inc/tokenarray";

const operatorCodes = {
  [ScPasteFunc.NONE]: OpCode.ocAdd,
  [ScPasteFunc.ADD]: OpCode.ocAdd,
  [ScPasteFunc.SUB]: OpCode.ocSub,
  [ScPasteFunc.MUL]: OpCode.ocMul,
  [ScPasteFunc.DIV]: OpCode.ocDiv,
};

/** Reports the native numeric result before conversion to a NoValue cell on failure. @param left - Original destination value. @param right - Pasted value. @param operation - Arithmetic command. @returns Numeric candidate. */
function DoFunction(left: number, right: number, operation: ScPasteFunc): number {
  switch (operation) {
    case ScPasteFunc.ADD:
      return left + right;
    case ScPasteFunc.SUB:
      return left + -right;
    case ScPasteFunc.MUL:
      return left * right;
    case ScPasteFunc.DIV:
      return left / right;
    default:
      return NaN;
  }
}

/** Adds the original formula code parenthesized, or a literal numeric operand. @param code - Mixed formula. @param cell - Operand. @returns Nothing. */
function AddCode(code: ScTokenArray, cell: ScRefCellValue): void {
  const formula = cell.getFormula();
  if (!formula) {
    code.AddDouble(cell.getDouble());
    return;
  }
  code.AddOpCode(OpCode.ocOpen);
  for (const token of formula.GetCode().Tokens()) code.AddToken(token);
  code.AddOpCode(OpCode.ocClose);
}

/** Computes the native result for the original and pasted cell alternatives. @param column - Destination column. @param row - Actual worksheet row. @param old - Snapshot of the original destination. @param incoming - Cell placed by the paste phase. @param operation - Arithmetic mode. @param skipEmpty - Original mix empty policy. @returns Owned mixed content. */
function MixCell(
  column: ScColumn,
  row: number,
  old: ScRefCellValue,
  incoming: ScRefCellValue,
  operation: ScPasteFunc,
  skipEmpty: boolean,
): ScCellValue {
  const originalType = old.getType();
  const pastedType = incoming.getType();
  if (originalType === CellType.CELLTYPE_NONE && skipEmpty) return new ScCellValue();
  if (originalType === CellType.CELLTYPE_STRING || originalType === CellType.CELLTYPE_EDIT)
    return new ScCellValue(old);
  if (pastedType === CellType.CELLTYPE_STRING || pastedType === CellType.CELLTYPE_EDIT)
    return new ScCellValue(originalType === CellType.CELLTYPE_NONE ? incoming : old);
  if (originalType === CellType.CELLTYPE_NONE && pastedType === CellType.CELLTYPE_NONE)
    return new ScCellValue();

  const doc = column.GetDoc();
  const address = new ScAddress(column.GetCol(), row, column.GetTab());
  const mixed = new ScCellValue();
  if (old.getFormula() || incoming.getFormula()) {
    if (old.getFormula() && pastedType === CellType.CELLTYPE_NONE) return new ScCellValue(old);
    const code = new ScTokenArray(doc);
    // The original empty-source overload places the pasted formula before the zero.
    const emptyOriginal = originalType === CellType.CELLTYPE_NONE;
    AddCode(code, emptyOriginal ? incoming : old);
    code.AddOpCode(operatorCodes[operation]);
    AddCode(code, emptyOriginal ? old : incoming);
    mixed.set(new ScFormulaCell(doc, address, code));
  } else {
    const result = DoFunction(old.getDouble(), incoming.getDouble(), operation);
    if (Number.isFinite(result)) mixed.set(result);
    else {
      const error = new ScFormulaCell(doc, address);
      error.SetErrCode(FormulaError.NoValue);
      mixed.set(error);
    }
  }
  return mixed;
}

/** Visits occupied rows without expanding empty spans. @param column - Scanned column. @param first - First row. @param last - Last row. @param rows - Accumulated rows. @returns Nothing. */
function CollectOccupiedRows(
  column: ScColumn,
  first: number,
  last: number,
  rows: Set<number>,
): void {
  const store = column.GetCellStore();
  ParseBlock(
    store.cbegin(),
    store,
    {
      /** Collects the rows from the borrowed native store block. @param node - Store block. @param offset - First local item. @param size - Row count. @returns Nothing. */
      call(node, offset, size) {
        if (node.type === element_type_empty) return;
        const start = node.position + offset;
        for (let row = start; row < start + size; ++row) rows.add(row);
      },
    },
    first,
    last,
  );
}

/** Mixes snapshot and pasted cell blocks, then transfers staged owners back to the actual column. @param column - Destination column. @param source - Original contents snapshot column. @param first - First row. @param last - Last row. @param operation - Arithmetic command. @param skipEmpty - Native mix flag. @returns Nothing. */
export function MixData(
  column: ScColumn,
  source: ScColumn,
  first: number,
  last: number,
  operation: ScPasteFunc,
  skipEmpty: boolean,
): void {
  const rows = new Set<number>();
  CollectOccupiedRows(source, first, last, rows);
  CollectOccupiedRows(column, first, last, rows);
  const staged = new Map<number, ScCellValue>();
  try {
    for (const row of rows)
      staged.set(
        row,
        MixCell(
          column,
          row,
          source.GetCellValue(row),
          column.GetCellValue(row),
          operation,
          skipEmpty,
        ),
      );
    for (const [row, cell] of staged) cell.release(column, row);
  } finally {
    for (const cell of staged.values()) cell.clear();
  }
}
