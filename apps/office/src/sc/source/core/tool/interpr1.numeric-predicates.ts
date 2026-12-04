/** @fileoverview Native ISNUMBER and ISODD on typed worksheet operands and explicit arrays. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaDoubleToken, StackVar } from "../../../../formula/inc/token";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { ScAddress } from "../../../inc/address";
import { ScRefCellValue } from "../../../inc/cellvalue";
import { ScMatrixToken } from "../../../inc/token";
import { IsMatrixParameter } from "./interpr1.jump-matrix";
import type { ScInterpreter } from "./interpr4";
import { GetMatrix } from "./interpr5.matrix";
import { ScMatrix } from "./scmatrix";

/** Tests native integer parity after truncating the absolute operand. @param value - Numeric operand. @returns Whether the original operand is odd. */
function IsOdd(value: number): boolean {
  return approxFloor(Math.abs(value)) % 2 >= 0.5;
}

/** Pushes the original logical predicate or the represented type error. @param this - Interpreter. @param value - Numeric operand if admitted. @param odd - Whether to evaluate parity. @returns Nothing. */
function PushPredicate(this: ScInterpreter, value: number | undefined, odd: boolean): void {
  if (odd && value === undefined) this.SetError(FormulaError.IllegalParameter);
  if (!odd) this["nGlobalError"] = FormulaError.NONE;
  this["nRetFmtType"] = SvNumFormatType.LOGICAL;
  this["PushDouble"](Number(value !== undefined && (!odd || IsOdd(value))));
}

/** Runs the original prediction on one typed matrix entry. @param matrix - Operand matrix. @param column - Current column. @param row - Current row. @param odd - Whether to evaluate parity. @param result - Predicate output. @returns Nothing. */
function PutMatrixPredicate(
  matrix: ScMatrix,
  column: number,
  row: number,
  odd: boolean,
  result: ScMatrix,
): void {
  const value = matrix.Get(column, row);
  try {
    const error = value.GetError();
    if (odd && (error !== FormulaError.NONE || !matrix.IsValue(column, row)))
      result.PutError(error || FormulaError.IllegalParameter, column, row);
    else
      result.PutBoolean(
        error === FormulaError.NONE && matrix.IsValue(column, row) && (!odd || IsOdd(value.fVal)),
        column,
        row,
      );
  } finally {
    value.dispose();
  }
}

/** Reads a checked original numeric cell without coercing text or a blank. @param this - Formula interpreter. @param address - Resolved source address. @param odd - Whether to propagate an operand error. @returns Numeric value when present. */
function ReadNumericCell(
  this: ScInterpreter,
  address: ScAddress,
  odd: boolean,
): number | undefined {
  if (this.GetError() !== FormulaError.NONE) return;
  const cell = new ScRefCellValue(this.mrDoc, address);
  const error = cell.getFormula()?.GetErrCode() ?? FormulaError.NONE;
  if (error !== FormulaError.NONE) {
    if (odd) this.SetError(error);
  } else if (cell.hasNumeric() && !cell.hasEmptyValue()) return this["GetCellValue"](address, cell);
  return undefined;
}

/** Tests the original numeric/parity opcode without altering the source worksheet values. @param this - Interpreter. @param operation - Worksheet opcode. @returns Whether handled. */
export function InterpretNumericPredicate(this: ScInterpreter, operation: OpCode): boolean {
  const odd = operation === OpCode.ocIsOdd;
  if (!odd && operation !== OpCode.ocIsValue) return false;
  const stack = this["pStack"];
  const token = stack.at(-1);
  const position = this["matrixPosition"];
  const raw = token?.GetType();
  let value: number | undefined;
  if (
    (IsMatrixParameter.call(this) && !position) ||
    raw === StackVar.svMatrix ||
    raw === StackVar.svExternalDoubleRef
  ) {
    const matrix = GetMatrix.call(this);
    if (matrix && position) {
      if (matrix.ValidColRow(position.column, position.row)) {
        const cell = matrix.Get(position.column, position.row);
        try {
          if (cell.GetError() !== FormulaError.NONE && odd) this.SetError(cell.GetError());
          else if (
            cell.GetError() === FormulaError.NONE &&
            matrix.IsValue(position.column, position.row)
          )
            value = cell.fVal;
        } finally {
          cell.dispose();
        }
      } else if (odd) this.SetError(FormulaError.NoValue);
    } else if (matrix) {
      const size = { column: 0, row: 0 };
      matrix.GetDimensions(size);
      const result = new ScMatrix(size.column, size.row);
      for (let column = 0; column < size.column; column++)
        for (let row = 0; row < size.row; row++)
          PutMatrixPredicate(matrix, column, row, odd, result);
      this["nRetFmtType"] = SvNumFormatType.LOGICAL;
      this["PushWithoutError"](new ScMatrixToken(result));
      return true;
    }
  } else if (raw === StackVar.svSingleRef)
    value = ReadNumericCell.call(this, this["PopSingleRef"](), odd);
  else if (raw === StackVar.svDoubleRef) {
    const range = this["PopDoubleRef"]();
    const address = new ScAddress();
    if (this["DoubleRefToPosSingleRef"](range, address))
      value = ReadNumericCell.call(this, address, odd);
  } else if (raw === StackVar.svExternalSingleRef) {
    const external = this["PopExternalSingleRef"]();
    if (external instanceof FormulaDoubleToken) value = external.GetDouble();
  } else if (raw === StackVar.svError) this["PopError"]();
  else {
    stack.pop();
    if (token instanceof FormulaDoubleToken) value = token.GetDouble();
  }
  PushPredicate.call(this, value, odd);
  return true;
}
