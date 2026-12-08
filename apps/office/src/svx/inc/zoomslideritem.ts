/** @fileoverview Original SvxZoomSliderItem range and snapping point state. */
import { SfxUInt16Item } from "../../svl/source/items/intitem";
import type { SfxPoolItem } from "../../svl/source/items/poolitem";

export const SID_ATTR_ZOOMSLIDER = 11208;

/** Native zoom slider command percentage and its source control bounds. */
export class SvxZoomSliderItem extends SfxUInt16Item {
  private readonly values: number[] = [];

  /** Initializes the original slider item. @param value - Current percentage. @param min - Lower control limit. @param max - Upper control limit. @param which - Source slot. @returns Item. */
  constructor(
    value = 100,
    private readonly min = 20,
    private readonly max = 600,
    which = SID_ATTR_ZOOMSLIDER,
  ) {
    super(which, value);
  }

  /** Returns the original default range and value. @returns Default item. */
  static override CreateDefault(): SvxZoomSliderItem {
    return new SvxZoomSliderItem();
  }

  /** Returns the lower bound exposed to the control. @returns Minimum. */
  GetMinZoom(): number {
    return this.min;
  }

  /** Returns the upper bound exposed to the control. @returns Maximum. */
  GetMaxZoom(): number {
    return this.max;
  }

  /** Adds a source snap position. @param position - Percentage. @returns Nothing. */
  AddSnappingPoint(position: number): void {
    this.values.push(position);
  }

  /** Returns the original snap positions. @returns Percentage values. */
  GetSnappingPoints(): readonly number[] {
    return this.values;
  }

  /** Copies the original control state. @returns Independent item. */
  override Clone(): SvxZoomSliderItem {
    const copy = new SvxZoomSliderItem(this.GetValue(), this.min, this.max, this.Which());
    for (const value of this.values) copy.AddSnappingPoint(value);
    return copy;
  }

  /** Compares value, bounds and source snap locations. @param other - Item. @returns Equality. */
  override equals(other: SfxPoolItem): boolean {
    return (
      other instanceof SvxZoomSliderItem &&
      super.equals(other) &&
      this.min === other.min &&
      this.max === other.max &&
      this.values.length === other.values.length &&
      this.values.every(
        /** Compares corresponding source snap positions. @param value - Snap position. @param index - Point offset. @returns Whether it matches. */
        (value, index) => value === other.values[index],
      )
    );
  }
}
