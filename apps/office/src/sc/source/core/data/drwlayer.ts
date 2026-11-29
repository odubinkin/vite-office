/** @fileoverview Sheet drawing page ownership for native Detective validation circles. */

import { MAXCOLCOUNT } from "../../../inc/address";

/** Original cell anchor of a decorative validation circle. */
export interface ScValidationCircle {
  readonly column: number;
  readonly row: number;
}

/** Sheet-owned page for the represented internal drawing objects. */
export class ScDrawPage {
  private circles: ScValidationCircle[] = [];
  private circleIndex = new Set<number>();

  /** Packs an unsigned Calc cell anchor. @param column - Cell column. @param row - Cell row. @returns Unique coordinate key. */
  private CircleKey(column: number, row: number): number {
    return row * MAXCOLCOUNT + column;
  }

  /** Captures the ordered validation circle anchors. @returns Drawing objects. */
  GetValidationCircles(): readonly ScValidationCircle[] {
    return this.circles.slice();
  }

  /** Replaces the represented circle layer, retaining the native anchor order. @param circles - Snapshot. @returns Nothing. */
  SetValidationCircles(circles: readonly ScValidationCircle[]): void {
    this.circles = [...circles];
    this.circleIndex = new Set(
      circles.map(
        /** Indexes one circle anchor. @param circle - Drawing object. @returns Cell key. */
        ({ column, row }) => this.CircleKey(column, row),
      ),
    );
  }

  /** Queries a cell-anchored validity drawing. @param column - Cell column. @param row - Cell row. @returns Whether it exists. */
  HasValidationCircle(column: number, row: number): boolean {
    return this.circleIndex.has(this.CircleKey(column, row));
  }

  /** Adds a circle from the table:detective cell content. @param column - Target column. @param row - Target row. @returns Nothing. */
  InsertValidationCircle(column: number, row: number): void {
    if (this.HasValidationCircle(column, row)) return;
    this.circles.push({ column, row });
    this.circleIndex.add(this.CircleKey(column, row));
  }

  /** Removes the represented circles at an edited cell. @param column - Target column. @param row - Target row. @returns Whether a circle was removed. */
  DeleteValidationCircle(column: number, row: number): boolean {
    if (!this.circleIndex.delete(this.CircleKey(column, row))) return false;
    this.circles = this.circles.filter(
      /** Retains unaffected drawing objects. @param circle - Sheet object. @returns Whether to keep it. */
      (circle) => circle.column !== column || circle.row !== row,
    );
    return true;
  }
}
