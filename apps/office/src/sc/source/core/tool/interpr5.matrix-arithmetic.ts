/** @fileoverview Native binary arithmetic over local arrays and replicated scalar/vector operands. */
import { FormulaError, GetDoubleErrorValue } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { approxAdd, approxSub } from "../../../../sal/inc/rtl/math";
import { div, power } from "../../../inc/math";
import { ScMatrixToken } from "../../../inc/token";
import { ScMatValType } from "../../../inc/types";
import { IsMatrixParameter } from "./interpr1.jump-matrix";
import type { ScInterpreter } from "./interpr4";
import { GetMatrix } from "./interpr5.matrix";
import { ScMatrix } from "./scmatrix";

/** Runs the corresponding original scalar calculation on numeric array elements. @param operation - Worksheet operator. @param left - Left numeric value. @param right - Right numeric value. @returns Numeric result or encoded error. */
function MatrixCalculation(operation: OpCode, left: number, right: number): number {
  switch (operation) {
    case OpCode.ocAdd:
      return approxAdd(left, right);
    case OpCode.ocSub:
      return approxSub(left, right);
    case OpCode.ocMul:
      return left * right;
    case OpCode.ocDiv:
      return div(left, right);
    case OpCode.ocPow:
      return power(left, right);
    default:
      return NaN;
  }
}

/** Selects the native intersection extent, with scalar and singleton-axis replication. @param first - Left operand extent. @param second - Right operand extent. @returns Original shared or replicated extent. */
function GetMinExtent(first: number, second: number): number {
  return first === 1 ? second : second === 1 ? first : Math.min(first, second);
}

/** Pushes the original arithmetic result matrix and per-element errors. @param this - Formula interpreter. @param operation - Original binary operator. @returns Whether the matrix calculation handled the operator. */
export function CalculateMatrixArithmetic(this: ScInterpreter, operation: OpCode): boolean {
  if (
    this["matrixPosition"] ||
    (operation !== OpCode.ocAdd &&
      operation !== OpCode.ocSub &&
      operation !== OpCode.ocMul &&
      operation !== OpCode.ocDiv &&
      operation !== OpCode.ocPow)
  )
    return false;
  const rightMatrix = IsMatrixParameter.call(this, 1);
  const leftMatrix = IsMatrixParameter.call(this, 2);
  if (!rightMatrix && !leftMatrix) return false;
  const right = rightMatrix ? GetMatrix.call(this) : this["GetDouble"]();
  const rightError = this.GetError();
  this["nGlobalError"] = FormulaError.NONE;
  const left = leftMatrix ? GetMatrix.call(this) : this["GetDouble"]();
  const leftError = this.GetError();
  this["nGlobalError"] = FormulaError.NONE;
  const leftSize = { column: 1, row: 1 },
    rightSize = { column: 1, row: 1 };
  if (left instanceof ScMatrix) left.GetDimensions(leftSize);
  if (right instanceof ScMatrix) right.GetDimensions(rightSize);
  const columns = GetMinExtent(leftSize.column, rightSize.column);
  const rows = GetMinExtent(leftSize.row, rightSize.row);
  if (!ScMatrix.IsSizeAllocatable(columns, rows)) {
    this.SetError(FormulaError.MatrixSize);
    return true;
  }
  const result = new ScMatrix(columns, rows);
  for (let column = 0; column < columns; column++)
    for (let row = 0; row < rows; row++) {
      const a = left instanceof ScMatrix ? left.Get(column, row) : undefined;
      const b = right instanceof ScMatrix ? right.Get(column, row) : undefined;
      try {
        this.SetError(rightError || leftError);
        this.SetError(a?.GetError() ?? FormulaError.NONE);
        this.SetError(b?.GetError() ?? FormulaError.NONE);
        if (this.GetError() === FormulaError.NONE) {
          const scalarA =
            a?.nType === ScMatValType.String
              ? this["ConvertStringToValue"](a.GetString().getString())
              : (a?.fVal ?? (typeof left === "number" ? left : 0));
          const scalarB =
            b?.nType === ScMatValType.String
              ? this["ConvertStringToValue"](b.GetString().getString())
              : (b?.fVal ?? (typeof right === "number" ? right : 0));
          const value = MatrixCalculation(operation, scalarA, scalarB);
          this.SetError(GetDoubleErrorValue(value));
          if (this.GetError() === FormulaError.NONE) result.PutDouble(value, column, row);
        }
        const error = this.GetError();
        if (error !== FormulaError.NONE) result.PutError(error, column, row);
      } finally {
        this["nGlobalError"] = FormulaError.NONE;
        a?.dispose();
        b?.dispose();
      }
    }
  this["PushWithoutError"](new ScMatrixToken(result));
  return true;
}
