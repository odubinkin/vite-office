/** @fileoverview Original worksheet page-range boundaries and preview numbering. */
import { ScRange, type ScAddress } from "../../../inc/address";

/** Print area and original inclusive page endings in the two worksheet axes. */
export class ScPrintRangeData {
  readonly range: ScRange;
  firstPage = 1;

  /** Captures one source print range and its native page ends. @param range - Print area. @param columns - Inclusive column ends. @param rows - Inclusive row ends. @param topDown - Vertical-first page ordering. @param automatic - Whether the range comes from used cells. @returns Range data. */
  constructor(
    range: Readonly<ScRange>,
    readonly columns: readonly number[],
    readonly rows: readonly number[],
    readonly topDown = true,
    readonly automatic = true,
  ) {
    this.range = new ScRange(range);
  }

  /** Calculates the original displayed page number from the selected ordering. @param column - Page column index. @param row - Page row index. @returns Page number. */
  GetPageNumber(column: number, row: number): number {
    return (
      this.firstPage +
      (this.topDown ? column * this.rows.length + row : row * this.columns.length + column)
    );
  }
}

/** Owns the native print range data used by Calc's Page Break Preview. */
export class ScPageBreakData {
  private readonly ranges: ScPrintRangeData[] = [];

  /** Stores the next native range after its page distribution was calculated. @param range - Completed native range. @returns Nothing. */
  Append(range: ScPrintRangeData): void {
    this.ranges.push(range);
  }

  /** Borrows the ordered preview ranges. @returns Print areas with their calculated page boundaries. */
  GetRanges(): readonly ScPrintRangeData[] {
    return this.ranges;
  }

  /** Checks whether a cell contributes to the output of the native print ranges. @param cell - Actual visible cell position. @returns Whether the cell is printed. */
  Contains(cell: ScAddress): boolean {
    return this.ranges.some(
      /** Checks the original explicit or used-area range. @param item - Printed range. @returns Whether it contains the cell. */
      ({ range }) => range.Contains(cell),
    );
  }

  /** Compares the range bounds that trigger an upstream preview re-paint. @param other - Previous page-break data. @returns Whether the range bounds match. */
  equals(other: ScPageBreakData): boolean {
    return (
      this.ranges.length === other.ranges.length &&
      this.ranges.every(
        /** Compares the corresponding original print endpoints. @param area - Current area. @param index - Range index. @returns Range equality. */
        ({ range }, index) => {
          const prior = other.ranges[index]?.range;
          return (
            prior !== undefined &&
            range.aStart.equals(prior.aStart) &&
            range.aEnd.equals(prior.aEnd)
          );
        },
      )
    );
  }

  /** Continues numbering after the previous range's last page. @returns Nothing. */
  AddPages(): void {
    let page = 1;
    for (const range of this.ranges) {
      range.firstPage = page;
      page += range.columns.length * range.rows.length;
    }
  }
}
