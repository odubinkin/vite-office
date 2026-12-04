/** @fileoverview Native extrema, variance, deviation and SUBTOTAL dispatch from interpr1.cxx. */
import { FormulaError, GetDoubleErrorValue } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import {
  FormulaByteToken,
  StackVar,
  type FormulaDoubleToken,
  type FormulaToken,
} from "../../../../formula/inc/token";
import { approxSub } from "../../../../sal/inc/rtl/math";
import { ScRefCellValue } from "../../../inc/cellvalue";
import { ScValueIterator } from "../../../inc/dociter";
import { ScSubTotalFunc, SubtotalFlags } from "../../../inc/global";
import { KahanSum } from "../../../inc/kahan";
import type { ScMatrixToken } from "../../../inc/token";
import { InterpretMatrixProduct } from "./interpr5.matrix-multiplication";
import { InterpretChiSquare } from "./interpr3.chi-distribution";
import { InterpretStudentT } from "./interpr3.t-distribution";
import { InterpretStandardNormal } from "./interpr3.normal-distribution";
import { InterpretRightTailF } from "./interpr3.f-distribution";
import { ScSumProduct } from "./interpr5";
import { InterpretPairedStatistic } from "./interpr3.paired";
import { InterpretDescriptiveStatistic } from "./interpr3.descriptive";
import type { ScInterpreter } from "./interpr4";
import { IterateCount } from "./interpr6";
import type { ScMatrix } from "./scmatrix";

const subtotalFunctions = {
  [ScSubTotalFunc.AVE]: OpCode.ocAverage,
  [ScSubTotalFunc.CNT]: OpCode.ocCount,
  [ScSubTotalFunc.CNT2]: OpCode.ocCount2,
  [ScSubTotalFunc.MAX]: OpCode.ocMax,
  [ScSubTotalFunc.MIN]: OpCode.ocMin,
  [ScSubTotalFunc.PROD]: OpCode.ocProduct,
  [ScSubTotalFunc.STD]: OpCode.ocStDev,
  [ScSubTotalFunc.STDP]: OpCode.ocStDevP,
  [ScSubTotalFunc.SUM]: OpCode.ocSum,
  [ScSubTotalFunc.VAR]: OpCode.ocVar,
  [ScSubTotalFunc.VARP]: OpCode.ocVarP,
} as const;

/** Applies native selector flags and dispatches the original aggregate. @param this - Interpreter. @param count - Native parameter count. @returns Nothing. */
export function ScSubTotal(this: ScInterpreter, count: number): void {
  const stack = this["pStack"];
  const start = stack.length - count;
  const selector = stack[start];
  if (count < 2 || !selector) {
    this.SetError(FormulaError.IllegalParameter);
    this["PushDouble"](0);
    return;
  }
  this["PushWithoutError"](selector);
  let operation = this["GetInt32"]();
  this["mnSubTotalFlags"] |= SubtotalFlags.IgnoreNestedStAg | SubtotalFlags.IgnoreFiltered;
  if (operation > 100) {
    this["mnSubTotalFlags"] |= SubtotalFlags.IgnoreHidden;
    operation -= 100;
  }
  try {
    const opcode = subtotalFunctions[operation as keyof typeof subtotalFunctions];
    if (this.GetError() !== FormulaError.NONE || opcode === undefined) {
      this.SetError(FormulaError.IllegalArgument);
      this["PushDouble"](0);
    } else if (
      opcode === OpCode.ocSum ||
      opcode === OpCode.ocAverage ||
      opcode === OpCode.ocProduct
    )
      this["IterateParameters"](opcode, count - 1);
    else if (opcode === OpCode.ocCount || opcode === OpCode.ocCount2)
      IterateCount.call(this, count - 1, opcode === OpCode.ocCount2);
    else InterpretStatistics.call(this, opcode, count - 1);
    const result = stack.pop();
    stack.length = start;
    if (result) this["PushWithoutError"](result);
  } finally {
    this["mnSubTotalFlags"] = SubtotalFlags.NONE;
  }
}

/** Reads numeric matrix entries in original column order. @param this - Interpreter. @param matrix - Matrix operand. @param accept - Numeric accumulation. @returns Nothing. */
function accumulateMatrix(
  this: ScInterpreter,
  matrix: ScMatrix,
  accept: (value: number) => void,
): void {
  const size = { column: 0, row: 0 };
  matrix.GetDimensions(size);
  for (let col = 0; col < size.column; col++) {
    for (let row = 0; row < size.row; row++) {
      if (matrix.IsStringOrEmpty(col, row)) continue;
      const value = matrix.Get(col, row);
      try {
        const error = value.GetError();
        if (error !== FormulaError.NONE) {
          if (this["mnSubTotalFlags"] & SubtotalFlags.IgnoreErrVal) continue;
          this.SetError(error);
          return;
        }
        accept(value.fVal);
      } finally {
        value.dispose();
      }
    }
  }
}

/** Traverses scalar and range operands for the original statistical functions. @param this - Interpreter. @param parameterCount - Parameter count. @param accept - Numeric accumulation. @param extreme - Native MIN/MAX opcode if this is an extreme calculation. @returns Nothing. */
function GetStVarParams(
  this: ScInterpreter,
  parameterCount: number,
  accept: (value: number) => void,
  extreme?: typeof OpCode.ocMin | typeof OpCode.ocMax,
): void {
  const flags = this["mnSubTotalFlags"];
  while ((extreme !== undefined || this.GetError() === FormulaError.NONE) && parameterCount-- > 0) {
    const token = this["pStack"].at(-1);
    switch (token?.GetType()) {
      case StackVar.svDouble:
        accept(this["GetDouble"]());
        break;
      case StackVar.svSingleRef: {
        const address = this["PopSingleRef"]();
        const cell = new ScRefCellValue(this.mrDoc, address);
        if (cell.hasNumeric()) accept(this["GetCellValue"](address, cell));
        break;
      }
      case StackVar.svDoubleRef: {
        const range = this["PopDoubleRef"]();
        if (this.GetError() !== FormulaError.NONE) break;
        const iterator = new ScValueIterator(this.mrContext, range, flags);
        const output = { error: FormulaError.NONE, value: 0 };
        for (let more = iterator.GetFirst(output); more; more = iterator.GetNext(output)) {
          if (output.error !== FormulaError.NONE) {
            this.SetError(output.error);
            break;
          }
          accept(output.value);
        }
        break;
      }
      case StackVar.svExternalSingleRef: {
        const value = this["PopExternalSingleRef"]();
        if (value?.GetType() === StackVar.svDouble)
          accept((value as FormulaDoubleToken).GetDouble());
        else if (extreme !== undefined && value?.GetType() === StackVar.svString) accept(0);
        break;
      }
      case StackVar.svExternalDoubleRef:
      case StackVar.svMatrix: {
        const matrix =
          token?.GetType() === StackVar.svExternalDoubleRef
            ? this["PopExternalDoubleRef"]()
            : (this["pStack"].pop() as ScMatrixToken).GetMatrix();
        if (!matrix) break;
        if (extreme === undefined) accumulateMatrix.call(this, matrix, accept);
        else {
          const ignoreErrors = Boolean(flags & SubtotalFlags.IgnoreErrVal);
          const value =
            extreme === OpCode.ocMin
              ? matrix.GetMinValue(ignoreErrors)
              : matrix.GetMaxValue(ignoreErrors);
          accept(value);
        }
        break;
      }
      default:
        this["PopError"]();
        this.SetError(FormulaError.IllegalParameter);
    }
  }
}

/** Dispatches the normal extrema and deviation family, including the native two-pass variance. @param this - Interpreter. @param opcode - Aggregate opcode. @param count - Argument count. @returns Whether dispatched. */
export function InterpretStatistics(this: ScInterpreter, opcode: OpCode, count: number): boolean {
  const extrema = opcode === OpCode.ocMin || opcode === OpCode.ocMax;
  if (extrema) {
    if (!count) {
      this.SetError(FormulaError.ParameterExpected);
      this["PushDouble"](0);
    } else {
      const minimum = opcode === OpCode.ocMin;
      let result = minimum ? Number.MAX_VALUE : -Number.MAX_VALUE;
      let lastValue = 0;
      GetStVarParams.call(
        this,
        count,
        /** Compares each numeric operand against the running extreme. @param value - Numeric operand. @returns Nothing. */ (
          value,
        ) => {
          lastValue = value;
          if (minimum ? result > value : result < value) result = value;
        },
        opcode,
      );
      if (!Number.isFinite(lastValue)) this.SetError(GetDoubleErrorValue(lastValue));
      this["PushDouble"]((minimum ? lastValue < result : lastValue > result) ? 0 : result);
    }
  } else if (
    opcode === OpCode.ocVar ||
    opcode === OpCode.ocVarP ||
    opcode === OpCode.ocStDev ||
    opcode === OpCode.ocStDevP ||
    opcode === OpCode.ocDevSq
  ) {
    const values: number[] = [];
    const sum = new KahanSum(0);
    GetStVarParams.call(
      this,
      count,
      /** Records each value for the second pass and updates the compensated mean. @param value - Numeric operand. @returns Nothing. */ (
        value,
      ) => {
        values.push(value);
        sum.add(value);
      },
    );
    const population = opcode === OpCode.ocVarP || opcode === OpCode.ocStDevP;
    const divisor = values.length - Number(!population);
    if (opcode === OpCode.ocDevSq ? !values.length : divisor <= 0)
      this.SetError(FormulaError.DivisionByZero);
    let squared = 0;
    if (this.GetError() === FormulaError.NONE) {
      const mean = sum.get() / values.length;
      for (const value of values) {
        const delta = approxSub(value, mean);
        squared += delta * delta;
      }
    }
    const result = opcode === OpCode.ocDevSq ? squared : squared / Math.max(1, divisor);
    this["PushDouble"](
      opcode === OpCode.ocStDev || opcode === OpCode.ocStDevP ? Math.sqrt(result) : result,
    );
  } else return false;
  return true;
}

/** Uses native byte arity for the extra aggregate functions. @param this - Interpreter. @param token - Formula opcode token. @returns Whether dispatched. */
export function InterpretStatisticOpcode(this: ScInterpreter, token: FormulaToken): boolean {
  if (!(token instanceof FormulaByteToken)) return false;
  const opcode = token.GetOpCode(),
    count = token.GetByte();
  if (opcode === OpCode.ocSumProduct) {
    ScSumProduct.call(this, count);
    return true;
  }
  return (
    InterpretStatistics.call(this, opcode, count) ||
    InterpretDescriptiveStatistic.call(this, opcode, count) ||
    InterpretPairedStatistic.call(this, opcode, count) ||
    InterpretRightTailF.call(this, opcode, count) ||
    InterpretStandardNormal.call(this, opcode, count) ||
    InterpretStudentT.call(this, opcode, count) ||
    InterpretChiSquare.call(this, opcode, count) ||
    InterpretMatrixProduct.call(this, opcode, count)
  );
}
