/** @fileoverview Native explicit matrix IF admission, path execution, and typed result projection. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import {
  FormulaDoubleToken,
  FormulaErrorToken,
  FormulaStringToken,
  StackVar,
  type FormulaJumpToken,
} from "../../../../formula/inc/token";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { ScAddress } from "../../../inc/address";
import { ScMatrixMode } from "../../../inc/formulacell";
import { ScMatrixToken } from "../../../inc/token";
import { ScMatValType } from "../../../inc/types";
import type { ScInterpreter } from "./interpr4";
import { GetMatrix } from "./interpr5.matrix";
import { ScJumpMatrix } from "./jumpmatrix";
import type { ScMatrix, MatrixCoordinates } from "./scmatrix";

/** Reads the source array context flag. @param this - Formula interpreter. @returns Whether operands are evaluated as arrays. */
export function IsInArrayContext(this: ScInterpreter): boolean {
  return this["bMatrixFormula"] || this.pMyFormulaCell?.GetMatrixFlag() === ScMatrixMode.Formula;
}

/** Tests whether the source value is already a matrix or represents a range in an explicit calculation. @param this - Active interpreter. @param offset - Operand position from the top of the stack. @returns Native matrix admission. */
export function IsMatrixParameter(this: ScInterpreter, offset = 1): boolean {
  const type = this["pStack"].at(-offset)?.GetType();
  return (
    type === StackVar.svMatrix ||
    type === StackVar.svExternalDoubleRef ||
    (type === StackVar.svDoubleRef && IsInArrayContext.call(this))
  );
}

/** Reads one native matrix point as a numeric operand with string conversions and encoded errors. @param this - Formula interpreter. @param matrix - Source matrix. @param position - Matrix coordinate. @returns Numeric value or an error fallback. */
export function GetDoubleFromMatrix(
  this: ScInterpreter,
  matrix: ScMatrix | undefined | null,
  position: MatrixCoordinates,
): number {
  if (!matrix) return 0;
  const coordinate = { ...position };
  if (!matrix.ValidColRowOrReplicated(coordinate)) {
    this.SetError(FormulaError.NoValue);
    return 0;
  }
  const value = matrix.Get(coordinate.column, coordinate.row);
  try {
    if (value.nType === ScMatValType.String)
      return this["ConvertStringToValue"](value.GetString().getString());
    this.SetError(value.GetError());
    return this.GetError() === FormulaError.NONE ? value.fVal : 0;
  } finally {
    value.dispose();
  }
}

/** Stores one original typed result after evaluating only the selected branch. @param this - Active interpreter. @param jump - Active jump and result matrix. @param position - Current matrix coordinate. @param stackBase - Original stack depth. @returns Nothing. */
function StoreJumpResult(
  this: ScInterpreter,
  jump: ScJumpMatrix,
  { column, row }: MatrixCoordinates,
  stackBase: number,
): void {
  const stack = this["pStack"];
  const { result } = jump;
  if (this.GetError() === FormulaError.NONE && stack.length === stackBase + 1) {
    const type = stack.at(-1)?.GetType();
    if (type === StackVar.svSingleRef) this["PushCellResultToken"](this["PopSingleRef"]());
    else if (type === StackVar.svDoubleRef) {
      const range = this["PopDoubleRef"]();
      const width = range.aEnd.Col() - range.aStart.Col() + 1;
      const height = range.aEnd.Row() - range.aStart.Row() + 1;
      if (this.GetError() === FormulaError.NONE) {
        if ((width !== 1 && column >= width) || (height !== 1 && row >= height))
          this.SetError(FormulaError.NotAvailable);
        else
          this["PushCellResultToken"](
            new ScAddress(
              range.aStart.Col() + (width === 1 ? 0 : column),
              range.aStart.Row() + (height === 1 ? 0 : row),
              range.aStart.Tab(),
            ),
          );
        if (!jump.AdjustResult(width, height)) this.SetError(FormulaError.MatrixSize);
      }
    } else if (type === StackVar.svExternalDoubleRef || type === StackVar.svMatrix) {
      const matrix = GetMatrix.call(this);
      if (matrix) {
        const size = { column: 0, row: 0 };
        matrix.GetDimensions(size);
        if (!jump.AdjustResult(size.column, size.row)) this.SetError(FormulaError.MatrixSize);
        if (!matrix.ValidColRowOrReplicated({ column, row }))
          this.SetError(FormulaError.NotAvailable);
        if (this.GetError() === FormulaError.NONE) {
          const value = matrix.Get(column, row);
          try {
            if (value.nType === ScMatValType.String)
              result.PutString(value.GetString(), column, row);
            else if (value.nType === ScMatValType.Boolean)
              result.PutBoolean(value.GetBoolean(), column, row);
            else if (value.nType === ScMatValType.EmptyPath) result.PutEmptyPath(column, row);
            else if (value.nType === ScMatValType.Value) result.PutDouble(value.fVal, column, row);
            else result.PutEmpty(column, row);
          } finally {
            value.dispose();
          }
          return;
        }
      } else this.SetError(FormulaError.UnknownVariable);
    } else if (type === StackVar.svExternalSingleRef) {
      const value = this["PopExternalSingleRef"]();
      if (value) this["PushWithoutError"](value);
    }
  }
  let error = this.GetError();
  const token = stack.length === stackBase + 1 ? stack.at(-1) : undefined;
  if (error === FormulaError.NONE) {
    if (token instanceof FormulaDoubleToken) {
      if (this["nRetFmtType"] === SvNumFormatType.LOGICAL)
        result.PutBoolean(token.GetDouble() !== 0, column, row);
      else result.PutDouble(token.GetDouble(), column, row);
    } else if (token instanceof FormulaStringToken)
      result.PutString(token.GetString(), column, row);
    else if (token instanceof FormulaErrorToken) error = token.GetError();
    else if (token?.GetType() === StackVar.svMissing) result.PutDouble(0, column, row);
    else if (token?.GetType() === StackVar.svEmptyCell) result.PutEmpty(column, row);
    else error = FormulaError.UnknownStackVariable;
  }
  if (error !== FormulaError.NONE) result.PutError(error, column, row);
  this["nGlobalError"] = FormulaError.NONE;
  stack.length = stackBase;
}

/** Evaluates an original matrix condition, honoring the selected per-position branch. @param this - Formula interpreter. @param token - Native conditional opcode. @param execute - RPN path executor. @returns Whether the matrix path handled the condition. */
export function ScIfJump(
  this: ScInterpreter,
  token: FormulaJumpToken,
  execute: (start: number, stop: number) => void,
): boolean {
  if (this["matrixPosition"] || !IsMatrixParameter.call(this)) return false;
  const operand = GetMatrix.call(this);
  const size = { column: 0, row: 0 };
  operand?.GetDimensions(size);
  if (!operand || !size.column || !size.row) {
    this.SetError(FormulaError.IllegalParameter);
    return true;
  }
  const jump = new ScJumpMatrix(operand, token.GetJump());
  const stackBase = this["pStack"].length;
  try {
    for (const position of jump) {
      const path = jump.GetJump(position);
      if ("start" in path) {
        this["matrixPosition"] = position;
        this["nRetFmtType"] = SvNumFormatType.NUMBER;
        this["nRetFmtIndex"] = 0;
        execute(path.start, path.stop);
        StoreJumpResult.call(this, jump, position, stackBase);
      } else if (path.error !== FormulaError.NONE)
        jump.result.PutError(path.error, position.column, position.row);
      else jump.result.PutBoolean(path.value, position.column, position.row);
    }
  } finally {
    this["matrixPosition"] = undefined;
  }
  this["PushWithoutError"](new ScMatrixToken(jump.result));
  return true;
}
