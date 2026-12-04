/** @fileoverview Native ScInterpreter conversion of reference and scalar operands into 2D matrices. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { FormulaDoubleToken, FormulaStringToken, StackVar } from "../../../../formula/inc/token";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScRefCellValue } from "../../../inc/cellvalue";
import { CellType } from "../../../inc/global";
import { ScDoubleRefToken, ScMatrixToken } from "../../../inc/token";
import type { ScInterpreter } from "./interpr4";
import { ScMatrix } from "./scmatrix";

/** Creates the original 2D matrix from an already resolved local range. @param this - Active interpreter. @param range - Original range. @param token - Optional source range token. @returns Owned operand matrix. */
export function CreateMatrixFromDoubleRef(
  this: ScInterpreter,
  range: ScRange,
  token?: ScDoubleRefToken,
): ScMatrix | undefined {
  const { aStart: start, aEnd: end } = range;
  const doc = this.mrDoc;
  const tab = start.Tab();
  if (tab !== end.Tab() || this.GetError() !== FormulaError.NONE) {
    this.SetError(FormulaError.IllegalParameter);
    return;
  }
  let lastCol = end.Col();
  let lastRow = end.Row();
  if (token?.GetDoubleRef().IsTrimToData()) {
    const col = [start.Col()] as [number],
      row = [start.Row()] as [number];
    const colEnd = [lastCol] as [number],
      rowEnd = [lastRow] as [number];
    doc.ShrinkToDataArea(tab, col, row, colEnd, rowEnd);
    lastCol = colEnd[0];
    lastRow = rowEnd[0];
  }
  const columns = lastCol - start.Col() + 1;
  const rows = lastRow - start.Row() + 1;
  if (columns < 1 || rows < 1 || !ScMatrix.IsSizeAllocatable(columns, rows)) {
    this.SetError(FormulaError.MatrixSize);
    return;
  }
  const matrix = new ScMatrix(columns, rows);
  const displayed = doc.GetDocOptions().IsCalcAsShown();
  for (let col = start.Col(); col <= lastCol; col++)
    for (let row = start.Row(); row <= lastRow; row++) {
      const cell = new ScRefCellValue(doc, new ScAddress(col, row, tab));
      if (cell.hasEmptyValue()) continue;
      const c = col - start.Col(),
        r = row - start.Row();
      const formula = cell.getFormula();
      const error = formula?.GetErrCode() ?? FormulaError.NONE;
      if (error !== FormulaError.NONE) matrix.PutError(error, c, r);
      else if (formula) {
        if (formula.IsValue()) matrix.PutDouble(formula.GetValue(), c, r);
        else matrix.PutString(formula.GetString(), c, r);
      } else if (cell.getType() === CellType.CELLTYPE_VALUE) {
        const value = cell.getDouble();
        const key = displayed ? doc.GetNumberFormat(col, row, tab) : 0;
        matrix.PutDouble(
          displayed ? doc.RoundValueAsShown(value, key, this.mrContext) : value,
          c,
          r,
        );
      } else {
        const existing = cell.getSharedString();
        if (existing) matrix.PutString(existing, c, r);
        else {
          const value = unicode(this["GetCellString"](cell));
          const shared = doc.GetSharedStringPool().intern(value);
          try {
            matrix.PutString(shared, c, r);
          } finally {
            shared.dispose();
            value.dispose();
          }
        }
      }
    }
  return matrix;
}

/** Places a pending operand error into the returned scalar matrix, as the original matrix conversion does. @param this - Active interpreter. @param matrix - Target one-element matrix. @returns Whether an error was copied. */
function PutOperandError(this: ScInterpreter, matrix: ScMatrix): boolean {
  const error = this.GetError();
  if (error === FormulaError.NONE) return false;
  matrix.PutError(error, 0, 0);
  this["nGlobalError"] = FormulaError.NONE;
  return true;
}

/** Pops the source matrix or materializes the original typed reference or scalar operand. @param this - Active interpreter. @returns Matrix or absence after an invalid operand. */
export function GetMatrix(this: ScInterpreter): ScMatrix | undefined {
  const token = this["pStack"].at(-1);
  switch (token?.GetType()) {
    case StackVar.svSingleRef:
      return CreateMatrixFromDoubleRef.call(this, new ScRange(this["PopSingleRef"]()));
    case StackVar.svDoubleRef:
      return CreateMatrixFromDoubleRef.call(
        this,
        this["PopDoubleRef"](),
        token as ScDoubleRefToken,
      );
    case StackVar.svMatrix:
      this["pStack"].pop();
      return (token as ScMatrixToken).GetMatrix() ?? undefined;
    case StackVar.svExternalDoubleRef:
      return this["PopExternalDoubleRef"]();
    case StackVar.svExternalSingleRef: {
      const value = this["PopExternalSingleRef"]();
      const matrix = new ScMatrix(1, 1);
      if (!PutOperandError.call(this, matrix)) {
        if (value instanceof FormulaDoubleToken) matrix.PutDouble(value.GetDouble(), 0, 0);
        else if (value instanceof FormulaStringToken) matrix.PutString(value.GetString(), 0, 0);
      }
      return matrix;
    }
    case StackVar.svString: {
      this["pStack"].pop();
      const matrix = new ScMatrix(1, 1);
      matrix.PutString((token as FormulaStringToken).GetString(), 0, 0);
      return matrix;
    }
    case StackVar.svDouble:
    case StackVar.svMissing:
    case StackVar.svError: {
      const value = this["GetDouble"]();
      const matrix = new ScMatrix(1, 1);
      if (!PutOperandError.call(this, matrix)) matrix.PutDouble(value, 0, 0);
      return matrix;
    }
    default:
      this["PopError"]();
      this.SetError(FormulaError.IllegalArgument);
      return;
  }
}
