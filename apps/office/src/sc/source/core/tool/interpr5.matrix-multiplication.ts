/** @fileoverview Original MMULT and TRANSPOSE formulas over native typed matrices. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { KahanSum } from "../../../inc/kahan";
import { ScMatrixToken } from "../../../inc/token";
import type { ScInterpreter } from "./interpr4";
import { GetMatrix } from "./interpr5.matrix";
import { ScMatrix } from "./scmatrix";

/** Calculates one native matrix dot product with compensated summation. @param left - Left numeric matrix. @param right - Right numeric matrix. @param column - Result column. @param row - Result row. @param shared - Common inner dimension. @returns Numeric value or source error. */
function Product(
  left: ScMatrix,
  right: ScMatrix,
  column: number,
  row: number,
  shared: number,
): { value: number; error: FormulaError } {
  const sum = new KahanSum(0);
  for (let item = 0; item < shared; item++) {
    const a = left.Get(item, row);
    const b = right.Get(column, item);
    try {
      const error = a.GetError() || b.GetError();
      if (error !== FormulaError.NONE) return { value: 0, error };
      sum.add(a.fVal * b.fVal);
    } finally {
      a.dispose();
      b.dispose();
    }
  }
  return { value: sum.get(), error: FormulaError.NONE };
}

/** Evaluates the source transposition and compensated numeric product. @param this - Interpreter. @param opcode - Native function. @param count - Original arity. @returns Whether the function was handled. */
export function InterpretMatrixProduct(
  this: ScInterpreter,
  opcode: OpCode,
  count: number,
): boolean {
  if (opcode !== OpCode.ocMatMult && opcode !== OpCode.ocMatTrans) return false;
  const multiply = opcode === OpCode.ocMatMult;
  const required = multiply ? 2 : 1;
  if (count !== required) {
    this.SetError(
      count < required ? FormulaError.ParameterExpected : FormulaError.IllegalParameter,
    );
    this["PushDouble"](0);
    return true;
  }
  const right = GetMatrix.call(this);
  const left = multiply ? GetMatrix.call(this) : right;
  if (!left || !right) this.SetError(FormulaError.IllegalParameter);
  else {
    const a = { column: 0, row: 0 },
      b = { column: 0, row: 0 };
    left.GetDimensions(a);
    right.GetDimensions(b);
    if (!multiply) {
      const result = new ScMatrix(a.row, a.column);
      left.MatTrans(result);
      this["PushWithoutError"](new ScMatrixToken(result));
      return true;
    }
    if (!left.IsNumeric() || !right.IsNumeric()) this.SetError(FormulaError.NoValue);
    else if (a.column !== b.row || !ScMatrix.IsSizeAllocatable(b.column, a.row))
      this.SetError(FormulaError.IllegalArgument);
    else {
      const result = new ScMatrix(b.column, a.row);
      for (let row = 0; row < a.row; row++)
        for (let column = 0; column < b.column; column++) {
          const { value, error } = Product(left, right, column, row, a.column);
          if (error === FormulaError.NONE) result.PutDouble(value, column, row);
          else result.PutError(error, column, row);
        }
      this["PushWithoutError"](new ScMatrixToken(result));
      return true;
    }
  }
  this["PushDouble"](0);
  return true;
}
