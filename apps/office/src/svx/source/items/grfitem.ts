/** @fileoverview Shared graphic crop item from grfitem.cxx. */
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import {
  GraphicCrop,
  cppu_detail_getUnoType_GraphicCrop,
} from "../../../offapi/com/sun/star/text/GraphicCrop";
import { Length, toTwips } from "../../../o3tl/inc/unit_conversion";
import { CONVERT_TWIPS, SfxPoolItem } from "../../../svl/inc/poolitem";
import { convertTwipToMm100 } from "../../../tools/inc/UnitConversion";

/** Original four-side crop values in native item order. */
export type GraphicCropValues = readonly [left: number, right: number, top: number, bottom: number];

/** Owns the four original signed crop edges in the item pool's metric. */
export abstract class SvxGrfCrop extends SfxPoolItem {
  private crop: GraphicCropValues;

  /** Constructs missing crop sides as zeros. @param which - Concrete crop identity. @param crop - Crop values in native order. @returns Item. */
  protected constructor(which: number, crop: GraphicCropValues = [0, 0, 0, 0]) {
    super(which);
    this.crop = [...crop];
  }

  /** Compares the four native edge values. @param other - Candidate value. @returns Equality. */
  override equals(other: SfxPoolItem): boolean {
    return (
      other instanceof SvxGrfCrop &&
      this.Which() === other.Which() &&
      this.GetLeft() === other.GetLeft() &&
      this.GetRight() === other.GetRight() &&
      this.GetTop() === other.GetTop() &&
      this.GetBottom() === other.GetBottom()
    );
  }

  /** Reads the native left crop. @returns Signed length. */
  GetLeft(): number {
    return this.crop[0];
  }
  /** Writes the native left crop. @param value - Signed length. @returns Nothing. */
  SetLeft(value: number): void {
    this.crop = [value | 0, this.crop[1], this.crop[2], this.crop[3]];
  }

  /** Reads the native right crop. @returns Signed length. */
  GetRight(): number {
    return this.crop[1];
  }
  /** Writes the native right crop. @param value - Signed length. @returns Nothing. */
  SetRight(value: number): void {
    this.crop = [this.crop[0], value | 0, this.crop[2], this.crop[3]];
  }

  /** Reads the native top crop. @returns Signed length. */
  GetTop(): number {
    return this.crop[2];
  }
  /** Writes the native top crop. @param value - Signed length. @returns Nothing. */
  SetTop(value: number): void {
    this.crop = [this.crop[0], this.crop[1], value | 0, this.crop[3]];
  }

  /** Reads the native bottom crop. @returns Signed length. */
  GetBottom(): number {
    return this.crop[3];
  }
  /** Writes the native bottom crop. @param value - Signed length. @returns Nothing. */
  SetBottom(value: number): void {
    this.crop = [this.crop[0], this.crop[1], this.crop[2], value | 0];
  }

  /** Reads the four exact item values. @returns Independent tuple. */
  override QueryValue(): GraphicCropValues;
  /** Outputs the native UNO GraphicCrop. @param output - Destination Any. @param member - Metric conversion flag. @returns Native success. */
  override QueryValue(output: Any, member?: number): boolean;
  /** Reads the raw item or its UNO projection. @param output - Optional destination. @param member - Metric conversion flag. @returns Crop or success. */
  override QueryValue(output?: Any, member = 0): GraphicCropValues | boolean {
    if (!output) return [...this.crop];
    /** Converts an item edge for the UNO property. @param value - Native edge. @returns UNO edge. */
    function edge(value: number): number {
      return member & CONVERT_TWIPS ? Number(convertTwipToMm100(BigInt(value))) : value;
    }
    output.insert(
      new GraphicCrop(
        edge(this.GetTop()),
        edge(this.GetBottom()),
        edge(this.GetLeft()),
        edge(this.GetRight()),
      ),
      cppu_detail_getUnoType_GraphicCrop,
    );
    return true;
  }

  /** Stores the original typed struct or a browser snapshot. @param value - UNO property or item tuple. @param member - Metric conversion flag. @returns Whether accepted. */
  override PutValue(value: unknown, member = 0): boolean {
    if (value instanceof Any) {
      const destination = new GraphicCrop();
      if (!value.extract(destination, cppu_detail_getUnoType_GraphicCrop)) return false;
      /** Converts a UNO edge to the item metric. @param side - UNO edge. @returns Native edge. */
      function edge(side: number): number {
        return member & CONVERT_TWIPS ? Number(toTwips(BigInt(side), Length.mm100)) : side;
      }
      const { Left, Right, Top, Bottom } = destination;
      this.crop = [edge(Left), edge(Right), edge(Top), edge(Bottom)];
      return true;
    }
    if (
      !Array.isArray(value) ||
      value.length !== 4 ||
      !value.every(
        /** Checks the original signed-long domain. @param side - Edge. @returns Validity. */ (
          side,
        ) => Number.isInteger(side) && (side | 0) === side,
      )
    )
      return false;
    this.crop = [value[0], value[1], value[2], value[3]];
    return true;
  }
}
