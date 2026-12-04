/** @fileoverview Numeric operands and sort order for Calc statistical functions. */
import { GetLookupMatrix } from "./interpr1";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { StackVar } from "../../../../formula/inc/token";
import { ScRefCellValue } from "../../../inc/cellvalue";
import { ScValueIterator } from "../../../inc/dociter";
import { SubtotalFlags } from "../../../inc/global";
import type { ScInterpreter } from "./interpr4";

/** A numeric value paired with its position before sorting. */
interface SortValue {
  value: number;
  index: number;
}

/** Partitions the numeric sequence while retaining the original indexes of equal values. @param array - Indexed numeric values. @param low - First element. @param high - Last element. @returns Nothing. */
function quickSort(array: SortValue[], low: number, high: number): void {
  if (high - low === 1) {
    if ((array[low] as SortValue).value > (array[high] as SortValue).value)
      [array[low], array[high]] = [array[high] as SortValue, array[low] as SortValue];
    return;
  }
  let left = low;
  let right = high;
  do {
    const pivot = (array[low] as SortValue).value;
    while (left <= high && (array[left] as SortValue).value < pivot) left++;
    while (right >= low && pivot < (array[right] as SortValue).value) right--;
    if (left <= right) {
      if (left !== right)
        [array[left], array[right]] = [array[right] as SortValue, array[left] as SortValue];
      left++;
      right--;
    }
  } while (left < right);
  if (right - low < high - left) {
    if (low < right) quickSort(array, low, right);
    if (left < high) quickSort(array, left, high);
  } else {
    if (left < high) quickSort(array, left, high);
    if (low < right) quickSort(array, low, right);
  }
}

/** Reads one numeric operand with the original distinction between direct values and referenced data. @param this - Active interpreter. @param values - Collected values. @param moments - Use the native CalculateSkew matrix and error policy. @returns Nothing. */
function CollectNumberOperand(this: ScInterpreter, values: number[], moments: boolean): void {
  const type = this["pStack"].at(-1)?.GetType();
  const flags = this["mnSubTotalFlags"];
  const ignoreErrors = !moments && Boolean(flags & SubtotalFlags.IgnoreErrVal);
  switch (type) {
    case StackVar.svDouble:
      values.push(this["GetDouble"]());
      break;
    case StackVar.svSingleRef: {
      const address = this["PopSingleRef"]();
      const cell = new ScRefCellValue(this.mrDoc, address);
      if (
        ignoreErrors &&
        (cell.getFormula()?.GetErrCode() ?? FormulaError.NONE) !== FormulaError.NONE
      )
        break;
      if (cell.hasNumeric()) values.push(this["GetCellValue"](address, cell));
      break;
    }
    case StackVar.svDoubleRef: {
      const range = this["PopDoubleRef"]();
      if (this.GetError() !== FormulaError.NONE) break;
      if (!moments) range.PutInOrder();
      const iterator = new ScValueIterator(this.mrContext, range, flags);
      const output = { error: FormulaError.NONE, value: 0 };
      for (let more = iterator.GetFirst(output); more; more = iterator.GetNext(output)) {
        if (ignoreErrors && output.error !== FormulaError.NONE) continue;
        values.push(output.value);
        if (output.error !== FormulaError.NONE) {
          this.SetError(output.error);
          break;
        }
      }
      break;
    }
    case StackVar.svMatrix:
    case StackVar.svExternalSingleRef:
    case StackVar.svExternalDoubleRef: {
      const matrix = GetLookupMatrix.call(this);
      if (!matrix) break;
      const size = { row: 0, column: 0 };
      matrix.GetDimensions(size);
      for (let col = 0; col < size.column; col++)
        for (let row = 0; row < size.row; row++) {
          if (moments ? matrix.IsStringOrEmpty(col, row) : !matrix.IsValue(col, row)) continue;
          const item = matrix.Get(col, row);
          try {
            const error = item.GetError();
            if (ignoreErrors && error !== FormulaError.NONE) continue;
            this.SetError(error);
            values.push(item.fVal);
          } finally {
            item.dispose();
          }
        }
      break;
    }
    default:
      this["PopError"]();
      this.SetError(FormulaError.IllegalParameter);
  }
}

/** Collects the numeric sequence in the original argument order or the stack order used by moment calculations. @param this - Active interpreter. @param count - Native arity. @param moments - Use CalculateSkew traversal. @returns Collected operands. */
export function GetNumberSequenceArray(
  this: ScInterpreter,
  count: number,
  moments = false,
): number[] {
  const stack = this["pStack"];
  if (!moments && count > 1) {
    const start = stack.length - count;
    for (let left = start, right = stack.length - 1; left < right; left++, right--) {
      const first = stack[left];
      const last = stack[right];
      if (first && last) [stack[left], stack[right]] = [last, first];
    }
  }
  const values: number[] = [];
  while (count-- > 0) {
    if (this.GetError() === FormulaError.NONE) CollectNumberOperand.call(this, values, moments);
    else this["PopError"]();
  }
  return values;
}

/** Collects a required numeric sequence and keeps its original indexes through the native sort. @param this - Active interpreter. @returns Sorted values with their source indexes. */
export function GetSortArray(this: ScInterpreter): SortValue[] {
  const values = GetNumberSequenceArray.call(this, 1);
  if (values.length > this.mrDoc.GetSheetLimits().GetMaxRowCount() * 2)
    this.SetError(FormulaError.MatrixSize);
  else if (!values.length) this.SetError(FormulaError.NoValue);
  if (this.GetError() !== FormulaError.NONE) return [];
  const sorted = values.map(
    /** Records the source order before sorting. @param value - Numeric value. @param index - Source position. @returns Indexed value. */
    (value, index) => ({ value, index }),
  );
  const last = sorted.length - 1;
  for (let index = 0; index + 4 <= last; index += 4) {
    const swap = Math.floor(Math.random() * last);
    [sorted[index], sorted[swap]] = [sorted[swap] as SortValue, sorted[index] as SortValue];
  }
  if (last > 0) quickSort(sorted, 0, last);
  return sorted;
}
