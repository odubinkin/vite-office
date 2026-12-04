/** @fileoverview Native matrix argument conversion for scalar worksheet function opcodes. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { FormulaDoubleToken, FormulaErrorToken } from "../../../../formula/inc/token";
import { ScMatrixToken } from "../../../inc/token";
import { IsMatrixParameter } from "./interpr1.jump-matrix";
import type { ScInterpreter } from "./interpr4";
import { GetMatrix } from "./interpr5.matrix";
import { ScMatrix, type MatrixCoordinates } from "./scmatrix";

/** Runs the scalar function for each point of its array-valued parameters in the original order. @param this - Formula interpreter. @param count - Source parameter count. @param evaluate - Original scalar opcode. @returns Whether the function was evaluated as an array. */
export function ConvertMatrixParameters(
  this: ScInterpreter,
  count: number,
  evaluate: () => void,
): boolean {
  const stack = this["pStack"];
  const base = stack.length - count;
  if (this["matrixPosition"] || base < 0) return false;
  const conversion = Array.from(
    { length: count },
    /** Tests an argument's original matrix mode. @param _unused - Unused array entry. @param index - Source parameter index. @returns Whether conversion is needed. */
    (_unused, index) => IsMatrixParameter.call(this, count - index),
  );
  if (!conversion.includes(true)) return false;
  const parameters = stack.splice(base);
  const dimensions: MatrixCoordinates = { column: 1, row: 1 };
  for (const [index, argument] of parameters.entries()) {
    if (!conversion[index]) continue;
    stack.push(argument);
    const matrix = GetMatrix.call(this);
    if (!matrix) {
      parameters[index] = new FormulaErrorToken(this.GetError() || FormulaError.UnknownVariable);
      this["nGlobalError"] = FormulaError.NONE;
      stack.length = base;
      continue;
    }
    const size = { column: 0, row: 0 };
    matrix.GetDimensions(size);
    dimensions.column = Math.max(dimensions.column, size.column);
    dimensions.row = Math.max(dimensions.row, size.row);
    parameters[index] = new ScMatrixToken(matrix);
  }
  if (!ScMatrix.IsSizeAllocatable(dimensions.column, dimensions.row)) {
    this.SetError(FormulaError.MatrixSize);
    return true;
  }
  const result = new ScMatrix(dimensions.column, dimensions.row);
  try {
    for (let column = 0; column < dimensions.column; column++)
      for (let row = 0; row < dimensions.row; row++) {
        this["matrixPosition"] = { column, row };
        for (const argument of parameters) this["PushWithoutError"](argument);
        evaluate();
        const value = stack.at(-1);
        const error = this.GetError();
        if (error !== FormulaError.NONE) result.PutError(error, column, row);
        else if (value instanceof FormulaDoubleToken)
          result.PutDouble(value.GetDouble(), column, row);
        else result.PutError(FormulaError.UnknownStackVariable, column, row);
        this["nGlobalError"] = FormulaError.NONE;
        stack.length = base;
      }
  } finally {
    this["matrixPosition"] = undefined;
  }
  this["PushWithoutError"](new ScMatrixToken(result));
  return true;
}
