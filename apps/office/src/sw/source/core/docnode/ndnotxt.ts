/** @fileoverview Writer's common non-text content node and graphic/frame attribute range. */
import type { Size } from "../../../../tools/inc/gen";
import type { SwGrfFormatColl } from "../../../inc/fmtcol";
import {
  RES_FRMATR_BEGIN,
  RES_FRMATR_END,
  RES_GRFATR_BEGIN,
  RES_GRFATR_END,
  RES_UNKNOWNATR_BEGIN,
  RES_UNKNOWNATR_END,
} from "../../../inc/hintids";
import { SwContentNode, type SwStartNode } from "./node";
import type { SwNodes } from "./nodes";

/** Original Which ranges for the non-text content attribute set. */
export const aNoTextNodeSetRange = [
  [RES_FRMATR_BEGIN, RES_FRMATR_END - 1],
  [RES_GRFATR_BEGIN, RES_GRFATR_END - 1],
  [RES_UNKNOWNATR_BEGIN, RES_UNKNOWNATR_END - 1],
] as const;

/** Canonical coordinates and ownership flags for a non-text node's wrap contour. */
export interface SwNoTextContour {
  readonly polygons: readonly (readonly (readonly [x: number, y: number])[])[];
  readonly pixel: boolean;
  readonly automatic: boolean;
}

/** Native content with physical extent and no text span. */
export abstract class SwNoTextNode extends SwContentNode {
  private contour: SwNoTextContour | undefined;
  private automaticContourCreated = false;

  /** An imported regeneration flag alone does not provide a usable native contour. @returns Whether the node has an authored or computed contour. */
  HasContour(): boolean {
    return (
      this.automaticContourCreated ||
      (!!this.contour && (!this.contour.automatic || this.contour.polygons.length > 0))
    );
  }

  /** Stores the generated contour on the same owner as an authored contour. @param polygon - Original bitmap polygon. @returns Nothing. */
  CreateContour(polygon: SwNoTextContour["polygons"][number]): void {
    if (this.HasContour()) return;
    this.SetContour(
      { automatic: true, pixel: true, polygons: polygon.length ? [polygon] : [] },
      true,
    );
  }

  /** Borrows the native contour in its stored property metric. @returns Stored contour and flags. */
  GetContourAPI(): SwNoTextContour | undefined {
    return this.contour;
  }

  /** Stores independently owned contour vertices and coordinate flags. @param value - Original contour data or absence. @returns Nothing. */
  SetContourAPI(value: SwNoTextContour | undefined): void {
    this.SetContour(value, false);
  }

  /** Updates geometry and generation state together before invalidating the view. @param value - Original contour data. @param generated - Whether the graphics device supplied the contour. @returns Nothing. */
  private SetContour(value: SwNoTextContour | undefined, generated: boolean): void {
    this.automaticContourCreated = generated;
    this.contour =
      value &&
      Object.freeze({
        pixel: value.pixel,
        automatic: value.automatic,
        polygons: Object.freeze(
          value.polygons.map(
            /** Captures the original polygon independently. @param polygon - Source ring. @returns Const vertices. */
            (polygon) =>
              Object.freeze(
                polygon.map(
                  /** Retains the original integer point. @param point - Source coordinates. @returns Const point. */
                  ([x, y]) => Object.freeze([x, y] as const),
                ),
              ),
          ),
        ),
      });
    this.GetDoc().NotifyModelChange({
      kind: generated ? "graphic-contour-calculated" : "node-content-changed",
      nodeIndex: this.GetNodes().indexOfOrUndefined(this),
    });
  }

  /** Creates a non-text content node with its actual graphic style. @param nodes - Native array. @param section - Containing section. @param coll - Native graphic format collection. @returns Nothing. */
  constructor(nodes: SwNodes, section: SwStartNode, coll: SwGrfFormatColl) {
    super(nodes, section, coll, "graphic");
  }

  /** Uses the original non-text content length. @returns Zero. */
  Len(): number {
    return 0;
  }

  /** Gets the physical extent of the content. @returns Size in twips. */
  abstract GetTwipSize(): Size;

  /** Selects native frame and graphic attributes. @returns The non-text WhichId range. */
  protected override GetAttrSetRanges(): readonly (readonly [number, number])[] {
    return aNoTextNodeSetRange;
  }
}
