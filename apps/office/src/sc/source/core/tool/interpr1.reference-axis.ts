/** @fileoverview Original Calc reference coordinate vectors and dimension reducers. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import type { ScRange } from "../../../inc/address";
import { ScMatrixMode } from "../../../inc/formulacell";
import {
  ScDoubleRefToken,
  ScExternalDoubleRefToken,
  ScExternalSingleRefToken,
  ScMatrixToken,
  ScSingleRefToken,
} from "../../../inc/token";
import type { ScInterpreter } from "./interpr4";
import { ScMatrix } from "./scmatrix";

/** Pops the original local or external reference, without reading its cell values. @param this - Calc interpreter. @param token - Original range token. @returns Resolved range. */
function ReferenceRange(
  this: ScInterpreter,
  token: ScDoubleRefToken | ScExternalDoubleRefToken,
): ScRange {
  if (token instanceof ScDoubleRefToken) return this["PopDoubleRef"]();
  this["pStack"].pop();
  return token.GetDoubleRef().toAbs(this.mrDoc, this.aPos);
}

/** Evaluates native ROW or COLUMN, including a vector for a multi-cell reference on that axis. @param this - Interpreter. @param count - Original arity. @param rows - Select the row axis. @returns Nothing. */
function ScRowColumn(this: ScInterpreter, count: number, rows: boolean): void {
  const start = rows ? this.aPos.Row() : this.aPos.Col();
  let first = start,
    length = 1,
    matrix = false;
  if (count === 1) {
    const reference = this["pStack"].at(-1);
    if (reference instanceof ScSingleRefToken) {
      const address = this["PopSingleRef"]();
      first = rows ? address.Row() : address.Col();
    } else if (reference instanceof ScExternalSingleRefToken) {
      this["pStack"].pop();
      const address = reference.GetSingleRef().toAbs(this.mrDoc, this.aPos);
      first = rows ? address.Row() : address.Col();
    } else if (
      reference instanceof ScDoubleRefToken ||
      reference instanceof ScExternalDoubleRefToken
    ) {
      const range = ReferenceRange.call(this, reference);
      first = rows ? range.aStart.Row() : range.aStart.Col();
      length = (rows ? range.aEnd.Row() : range.aEnd.Col()) - first + 1;
      matrix = length > 1;
    } else {
      this["PopError"]();
      this.SetError(FormulaError.IllegalParameter);
    }
  } else if (count !== 0) this.SetError(FormulaError.IllegalParameter);
  else if (
    this["bMatrixFormula"] ||
    this.pMyFormulaCell?.GetMatrixFlag() === ScMatrixMode.Formula
  ) {
    const size = this.pMyFormulaCell?.GetMatColsRows();
    length = size?.[rows ? 1 : 0] || 1;
    matrix = !size?.[rows ? 1 : 0] || size[0] !== 1 || size[1] !== 1;
  }
  if (matrix && this.GetError() === FormulaError.NONE) {
    const result = new ScMatrix(rows ? 1 : length, rows ? length : 1);
    for (let index = 0; index < length; index++)
      result.PutDouble(first + index + 1, rows ? 0 : index, rows ? index : 0);
    this["PushWithoutError"](new ScMatrixToken(result));
  } else this["PushDouble"](first + 1);
}

/** Sums actual reference or matrix dimensions over the source worksheet arguments. @param this - Interpreter. @param count - Original arity. @param rows - Select the row axis. @returns Nothing. */
function ScRowsColumns(this: ScInterpreter, count: number, rows: boolean): void {
  let result = 0;
  while (count-- > 0) {
    const token = this["pStack"].at(-1);
    if (token instanceof ScDoubleRefToken || token instanceof ScExternalDoubleRefToken) {
      const { aStart, aEnd } = ReferenceRange.call(this, token);
      const axis = rows ? aEnd.Row() - aStart.Row() + 1 : aEnd.Col() - aStart.Col() + 1;
      result += (aEnd.Tab() - aStart.Tab() + 1) * axis;
    } else if (token instanceof ScMatrixToken) {
      this["pStack"].pop();
      const matrix = token.GetMatrix();
      const size = { column: 0, row: 0 };
      matrix?.GetDimensions(size);
      result += rows ? size.row : size.column;
    } else if (token instanceof ScSingleRefToken || token instanceof ScExternalSingleRefToken) {
      this["PopError"]();
      result++;
    } else {
      this["PopError"]();
      this.SetError(FormulaError.IllegalParameter);
    }
  }
  this["PushDouble"](result);
}

/** Dispatches the original reference-coordinate and dimension functions. @param this - Calc interpreter. @param opcode - Original function opcode. @param count - Native arity. @returns Whether handled. */
export function InterpretReferenceAxis(
  this: ScInterpreter,
  opcode: OpCode,
  count: number,
): boolean {
  if (opcode === OpCode.ocRow || opcode === OpCode.ocColumn)
    ScRowColumn.call(this, count, opcode === OpCode.ocRow);
  else if (opcode === OpCode.ocRows || opcode === OpCode.ocColumns)
    ScRowsColumns.call(this, count, opcode === OpCode.ocRows);
  else return false;
  return true;
}
