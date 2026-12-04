/** @fileoverview Native per-coordinate conditional jumps and typed matrix result storage. */
import { CreateDoubleError, FormulaError } from "../../../../formula/inc/errorcodes";
import { ScMatValType } from "../../../inc/types";
import { ScMatrix, type MatrixCoordinates } from "./scmatrix";

/** Original evaluation path or fallback for one matrix element. */
export type ScJumpMatrixPath =
  | { readonly start: number; readonly stop: number }
  | { readonly value: boolean; readonly error: FormulaError };

/** Owns conditional matrix coordinates and result cells in original column-major order. */
export class ScJumpMatrix implements Iterable<MatrixCoordinates> {
  readonly result: ScMatrix;
  private readonly size = { column: 0, row: 0 };
  private readonly resultSize: MatrixCoordinates;
  private column = 0;
  private row = 0;

  /** Sets up the original conditional shape and branch instruction table. @param condition - Native condition matrix. @param jump - RPN jump table including endpoint. @returns Jump matrix. */
  constructor(
    private readonly condition: ScMatrix,
    private readonly jump: Readonly<Int16Array>,
  ) {
    condition.GetDimensions(this.size);
    this.resultSize = { ...this.size };
    this.result = new ScMatrix(this.size.column, this.size.row);
  }

  /** Chooses the original active branch or propagates a typed condition error. @param position - Current matrix coordinate. @returns The selected branch path or its scalar fallback. */
  GetJump(position: MatrixCoordinates): ScJumpMatrixPath {
    const condition = this.condition.Get(position.column, position.row);
    try {
      const error =
        condition.nType === ScMatValType.String ? FormulaError.NoValue : condition.GetError();
      if (error !== FormulaError.NONE) return { value: false, error };
      const value = condition.fVal !== 0;
      const count = this.jump[0] as number;
      const branch = value ? 1 : 2;
      if (branch >= count) return { value, error };
      return {
        start: (this.jump[branch] as number) + 1,
        stop: this.jump[branch + 1] as number,
      };
    } finally {
      condition.dispose();
    }
  }

  /** Extends the original result along axes shared by a scalar or vector condition. @param columns - Selected branch width. @param rows - Selected branch height. @returns Whether the extension can be represented. */
  AdjustResult(columns: number, rows: number): boolean {
    const nextColumns =
      this.size.column === 1 ? Math.max(columns, this.resultSize.column) : this.resultSize.column;
    const nextRows =
      this.size.row === 1 ? Math.max(rows, this.resultSize.row) : this.resultSize.row;
    if (nextColumns === this.resultSize.column && nextRows === this.resultSize.row) return true;
    if (!ScMatrix.IsSizeAllocatable(nextColumns, nextRows)) return false;
    this.result.Resize(nextColumns, nextRows, CreateDoubleError(FormulaError.NotAvailable));
    if (this.size.row === 1 && this.column !== 0 && nextRows > this.resultSize.row) {
      this.column = 0;
      this.row = this.resultSize.row - 1;
    }
    this.resultSize.column = nextColumns;
    this.resultSize.row = nextRows;
    return true;
  }

  /** Traverses in original matrix column order. @returns Current result coordinates. */
  *[Symbol.iterator](): IterableIterator<MatrixCoordinates> {
    while (this.column < this.resultSize.column) {
      yield { column: this.column, row: this.row };
      if (++this.row >= this.resultSize.row) {
        this.row = 0;
        this.column++;
      }
    }
  }
}
