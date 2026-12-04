/** @fileoverview Native range SUM and aggregate counting from interpr6.cxx. */
import type { ScRange } from "../../../inc/address";
import { ScRefCellValue } from "../../../inc/cellvalue";
import { ScHorizontalCellIterator, ScValueIterator } from "../../../inc/dociter";
import { SubtotalFlags } from "../../../inc/global";
import { FormulaStringToken, StackVar } from "../../../../formula/inc/token";
import type { ScMatrixToken } from "../../../inc/token";
import type { ScInterpreter } from "./interpr4";
import { KahanSum } from "../../../inc/kahan";
import { sumArray } from "../../../inc/arraysumfunctor";
import { ParseBlock, type CellStoreNode, type BlockFunction } from "../../../inc/mtvfunctions";
import {
  numeric_block,
  formula_block,
  element_type_numeric,
  element_type_formula,
  type ColumnBlockConstPosition,
  type CellStoreType,
} from "../../../inc/mtvelements";
import type { ScColumn } from "../../../inc/column";
import type { ColumnAction } from "../../../inc/columnspanset";
import type { ScFormulaCell } from "../../../inc/formulacell";
import type { ScInterpreterContext } from "../../../inc/interpretercontext";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import type { ScMatrix } from "../../../inc/scmatrix";
import type { base_element_block } from "../../../../external/mdds/include/mdds/multi_type_vector/types";

/** Aggregate opcodes with ordinary numeric and matrix execution in this interpreter slice. */
export type MatrixAggregate =
  typeof OpCode.ocSum | typeof OpCode.ocSumSQ | typeof OpCode.ocProduct | typeof OpCode.ocAverage;

/** Original IterateMatrix accumulation for the represented ordinary aggregate functions.
 * @param matrix - Matrix from the evaluation stack.
 * @param op - Aggregate opcode.
 * @param total - Running compensated interpreter result.
 * @returns Count contributed by the matrix.
 */
export function IterateMatrix(matrix: ScMatrix, op: MatrixAggregate, total: KahanSum): number {
  if (op === OpCode.ocProduct) {
    const result = matrix.Product(false);
    total.multiply_assign(result.maAccumulator);
    return result.mnCount;
  }
  const result = op === OpCode.ocSumSQ ? matrix.SumSquare(false) : matrix.Sum(false);
  total.add(result.maAccumulator);
  return result.mnCount;
}

/** Original block-wise numeric and formula accumulator,retaining source array partition and error behavior. */
export class NumericCellAccumulator implements BlockFunction {
  private readonly maSum = new KahanSum(0);
  private mnError = FormulaError.NONE;
  /** Original functor call over an actual native store node. @param node - Borrowed node. @param offset - Data offset. @param size - Data count. @returns Nothing. */
  call(node: CellStoreNode, offset: number, size: number): void {
    switch (node.type) {
      case element_type_numeric:
        if (size === 0) return;
        this.maSum.add(
          sumArray(numeric_block.data(node.data as base_element_block).advance(offset), size),
        );
        break;
      case element_type_formula:
        for (let i = offset; i < offset + size; i++) {
          const cell = formula_block.at(node.data as base_element_block, i) as ScFormulaCell,
            output = { error: FormulaError.NONE, value: 0 };
          if (!cell.GetErrorOrValue(output)) continue;
          if (output.error !== FormulaError.NONE) {
            this.mnError = output.error;
            return;
          }
          this.maSum.add(output.value);
        }
        break;
      default:
        break;
    }
  }
  /** Reads original accumulated error. @returns Error. */
  getError(): FormulaError {
    return this.mnError;
  }
  /** Borrows the actual accumulator as the native const result. @returns Sum. */
  getResult(): KahanSum {
    return this.maSum;
  }
}
/** Original default SUM column action using native block positions and ParseBlock. */
export class FuncSum implements ColumnAction {
  private mpCol: ScColumn | null = null;
  private readonly maPos: ColumnBlockConstPosition = {};
  private readonly mfSum = new KahanSum(0);
  private mnError = FormulaError.NONE;
  private mnNumFmt = 0;
  /** Retains the actual native interpreter context binding. @param mrContext - Context. @returns Action. */
  constructor(readonly mrContext: ScInterpreterContext) {}
  /** Initializes original column-block cursors. @param column - Actual allocated column. @returns Nothing. */
  startColumn(column: ScColumn): void {
    this.mpCol = column;
    column.InitBlockPosition(this.maPos);
  }
  /** Executes original numeric range accumulation after flag/error gates. @param first - First row. @param last - Last row. @param value - Native span flag. @returns Nothing. */
  execute(first: number, last: number, value: boolean): void {
    if (!value) return;
    if (this.mnError !== FormulaError.NONE) return;
    const action = new NumericCellAccumulator();
    this.maPos.miCellPos = ParseBlock(
      this.maPos.miCellPos as ReturnType<CellStoreType["cbegin"]>,
      (this.mpCol as ScColumn).GetCellStore(),
      action,
      first,
      last,
    );
    this.mnError = action.getError();
    if (this.mnError !== FormulaError.NONE) return;
    this.mfSum.add(action.getResult());
    this.mnNumFmt = (this.mpCol as ScColumn).GetNumberFormat(this.mrContext, last);
  }
  /** Reads the original range error. @returns Error. */
  getError(): FormulaError {
    return this.mnError;
  }
  /** Returns the number format of the last visited span. @returns Format index. */
  getNumberFormat(): number {
    return this.mnNumFmt;
  }
  /** Borrows the original compensated range result. @returns Sum. */
  getSum(): KahanSum {
    return this.mfSum;
  }
}

/** Checks original filtered/hidden row exclusions. @param this - Interpreter. @param tab - Referenced sheet. @param row - Referenced row. @returns Whether excluded. */
function SkipCountRow(this: ScInterpreter, tab: number, row: number): boolean {
  const flags = this["mnSubTotalFlags"];
  const table = this.mrDoc.FetchTable(tab);
  return Boolean(
    (flags & SubtotalFlags.IgnoreFiltered && table?.getFilterData().rowFiltered(row)) ||
    (flags & SubtotalFlags.IgnoreHidden && table?.RowHidden(row)),
  );
}

/** Counts the populated cells in an original range, respecting the subtotal cell iterator flags. @param this - Interpreter. @param range - Native range. @returns Nonempty count. */
function CountRangeA(this: ScInterpreter, range: ScRange): number {
  const { aStart, aEnd } = range;
  const col: [number] = [0];
  const row: [number] = [0];
  const flags = this["mnSubTotalFlags"];
  let result = 0;
  for (let tab = aStart.Tab(); tab <= aEnd.Tab(); tab++) {
    if (!this.mrDoc.FetchTable(tab)) continue;
    const cells = new ScHorizontalCellIterator(
      this.mrDoc,
      tab,
      aStart.Col(),
      aStart.Row(),
      aEnd.Col(),
      aEnd.Row(),
    );
    for (let cell = cells.GetNext(col, row); cell; cell = cells.GetNext(col, row)) {
      if (SkipCountRow.call(this, tab, row[0])) continue;
      const formula = cell.getFormula();
      if (flags & SubtotalFlags.IgnoreNestedStAg && formula?.IsSubTotal()) continue;
      if (flags & SubtotalFlags.IgnoreErrVal && formula?.GetErrCode()) continue;
      result++;
    }
  }
  return result;
}

/** Counts numeric values with the same range and subtotal exclusions as other numeric aggregates. @param this - Interpreter. @param range - Native range. @returns Numeric count. */
function CountRange(this: ScInterpreter, range: ScRange): number {
  const iterator = new ScValueIterator(this.mrContext, range, this["mnSubTotalFlags"]);
  const output = { error: FormulaError.NONE, value: 0 };
  let result = 0;
  for (let more = iterator.GetFirst(output); more; more = iterator.GetNext(output))
    result += Number(output.error === FormulaError.NONE);
  this.SetError(output.error);
  return result;
}

/** Executes the COUNT and COUNTA branches of native IterateParameters. @param this - Interpreter. @param count - Native arity. @param countA - Count nonempty values including text and errors. @returns Nothing. */
export function IterateCount(this: ScInterpreter, count: number, countA: boolean): void {
  this["nGlobalError"] = FormulaError.NONE;
  let result = 0;
  while (count-- > 0) {
    const token = this["pStack"].at(-1);
    switch (token?.GetType()) {
      case StackVar.svString:
        this["pStack"].pop();
        if (!countA)
          this["ConvertStringToValue"]((token as FormulaStringToken).GetString().getString());
        result += Number(this.GetError() === FormulaError.NONE);
        this["nGlobalError"] = FormulaError.NONE;
        break;
      case StackVar.svDouble:
        this["pStack"].pop();
        result++;
        break;
      case StackVar.svError:
        this["pStack"].pop();
        result += Number(countA && !(this["mnSubTotalFlags"] & SubtotalFlags.IgnoreErrVal));
        break;
      case StackVar.svSingleRef: {
        const address = this["PopSingleRef"]();
        if (this.GetError() === FormulaError.NoRef) {
          this["PushDouble"](0);
          return;
        }
        if (SkipCountRow.call(this, address.Tab(), address.Row())) break;
        const cell = new ScRefCellValue(this.mrDoc, address);
        if (countA) result += Number(!cell.isEmpty());
        else if (cell.hasNumeric()) {
          this["GetCellValue"](address, cell);
          result += Number(this.GetError() === FormulaError.NONE);
          this["nGlobalError"] = FormulaError.NONE;
        }
        break;
      }
      case StackVar.svDoubleRef: {
        const range = this["PopDoubleRef"]();
        if (this.GetError() === FormulaError.NoRef) {
          this["PushDouble"](0);
          return;
        }
        result += countA ? CountRangeA.call(this, range) : CountRange.call(this, range);
        break;
      }
      case StackVar.svExternalSingleRef: {
        const value = this["PopExternalSingleRef"]();
        if (this.GetError() !== FormulaError.NONE) {
          result += Number(countA && !(this["mnSubTotalFlags"] & SubtotalFlags.IgnoreErrVal));
          this["nGlobalError"] = FormulaError.NONE;
        } else if (value)
          result += Number(
            countA
              ? value.GetType() !== StackVar.svEmptyCell
              : value.GetType() === StackVar.svDouble,
          );
        break;
      }
      case StackVar.svExternalDoubleRef: {
        const matrix = this["PopExternalDoubleRef"]();
        if (matrix) result += matrix.Count(countA, countA);
        break;
      }
      case StackVar.svMatrix: {
        const matrix = (this["pStack"].pop() as ScMatrixToken).GetMatrix();
        if (matrix) result += matrix.Count(countA, countA);
        break;
      }
      default:
        while (count-- >= 0) this["PopError"]();
        this.SetError(FormulaError.IllegalParameter);
    }
  }
  this["PushDouble"](result);
}
