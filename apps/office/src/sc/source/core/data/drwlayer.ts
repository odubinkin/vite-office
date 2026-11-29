/** @fileoverview Sheet drawing page ownership for native Detective validation circles. */

import { MAXCOLCOUNT, ScRange } from "../../../inc/address";

/** Original cell anchor of a decorative validation circle. */
export interface ScValidationCircle {
  readonly column: number;
  readonly row: number;
}

/** An anchored endpoint or range frame on the owning drawing page. */
export type ScDetectivePoint = readonly [column: number, row: number];
/** Source range frame with the original start and end cell anchors. */
export type ScDetectiveArea = readonly [
  column: number,
  row: number,
  endColumn: number,
  endRow: number,
];

/** Native internal arrow. A missing endpoint uses the other-sheet symbol. */
export interface ScDetectiveArrow {
  readonly source: ScDetectiveArea | null;
  readonly destination: ScDetectivePoint | null;
  readonly error: boolean;
}

/** Native undo snapshot of the internal drawing objects changed by a command. */
export interface ScDetectiveSnapshot {
  readonly circles?: readonly ScValidationCircle[];
  readonly arrows?: readonly ScDetectiveArrow[];
}

/** Drawing changes retained by the native deletion undo action. */
export interface ScDeleteObjectsUndo {
  readonly page: ScDrawPage;
  readonly before: ScDetectiveSnapshot;
  readonly after: ScDetectiveSnapshot;
}

/** Sheet-owned page for the represented internal drawing objects. */
export class ScDrawPage {
  private arrows: ScDetectiveArrow[] = [];
  private readonly arrowIndex = new Map<number, ScDetectiveArrow[]>();

  /** Applies only the draw object collections recorded by the original command. @param snapshot - Drawing changes. @returns Nothing. */
  RestoreDetective(snapshot: ScDetectiveSnapshot): void {
    if (snapshot.circles) this.SetValidationCircles(snapshot.circles);
    if (snapshot.arrows) this.SetDetectiveArrows(snapshot.arrows);
  }

  /** Removes the represented drawing objects contained in the selected cells. @param tab - Owning sheet. @param contains - Native rectangle or multi-mark containment. @returns Drawing changes, when present. */
  DeleteObjectsInArea(
    tab: number,
    contains: (range: ScRange) => boolean,
  ): ScDeleteObjectsUndo | undefined {
    const arrows = this.arrows.filter(
      /** Keeps arrows extending beyond the selected range. @param arrow - Current drawing object. @returns Whether to keep it. */ ({
        source,
        destination,
      }) => {
        const start = source ?? destination;
        const end = destination ?? source;
        if (!start || !end) return true;
        const range = new ScRange(
          Math.min(start[0], end[0]),
          Math.min(start[1], end[1]),
          tab,
          Math.max(source?.[2] ?? start[0], end[0]),
          Math.max(source?.[3] ?? start[1], end[1]),
          tab,
        );
        return !contains(range);
      },
    );
    const circles = this.circles.filter(
      /** Native validation circles use their associated cell. @param circle - Current drawing object. @returns Whether to keep it. */ ({
        column,
        row,
      }) => !contains(new ScRange(column, row, tab, column, row, tab)),
    );
    if (arrows.length === this.arrows.length && circles.length === this.circles.length) return;
    const before = { arrows: this.GetDetectiveArrows(), circles: this.GetValidationCircles() };
    const after = { arrows, circles };
    this.RestoreDetective(after);
    return { page: this, before, after };
  }

  /** Captures the native arrow objects in drawing order. @returns Page arrows. */
  GetDetectiveArrows(): readonly ScDetectiveArrow[] {
    return this.arrows.slice();
  }

  /** Replaces the internal connector objects. @param arrows - Drawing snapshot. @returns Nothing. */
  SetDetectiveArrows(arrows: readonly ScDetectiveArrow[]): void {
    this.arrows = [];
    this.arrowIndex.clear();
    for (const arrow of arrows) this.InsertDetectiveArrow(arrow);
  }

  /** Installs a native arrow imported with its local or other-sheet endpoints. @param arrow - Source drawing object. @returns Nothing. */
  InsertDetectiveArrow(arrow: ScDetectiveArrow): void {
    const point = arrow.destination ?? arrow.source;
    if (!point) return;
    this.arrows.push(arrow);
    const key = this.CircleKey(point[0], point[1]);
    const group = this.arrowIndex.get(key);
    if (group) group.push(arrow);
    else this.arrowIndex.set(key, [arrow]);
  }

  /** Borrows the arrows serialized with one worksheet cell. @param column - Anchor column. @param row - Anchor row. @returns Anchored objects. */
  GetDetectiveArrowsAt(column: number, row: number): readonly ScDetectiveArrow[] {
    return this.arrowIndex.get(this.CircleKey(column, row)) ?? [];
  }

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
