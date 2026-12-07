/** @fileoverview Original zoom kind, enabled choices and pooled zoom command item. */
import { SfxUInt16Item } from "../../svl/source/items/intitem";
import type { SfxPoolItem } from "../../svl/source/items/poolitem";

export const SID_ATTR_ZOOM = 10000;

/** Reads the integral zoom published from the native double fraction. @param value - Actual percent used for geometry. @returns Source truncated percentage. */
export function zoomPercentFromFraction(value: number): number {
  return Math.trunc((value / 100) * 100);
}

/** Native zoom kind declaration order consumed by view settings. */
export enum SvxZoomType {
  PERCENT,
  OPTIMAL,
  WHOLEPAGE,
  PAGEWIDTH,
  PAGEWIDTH_NOBORDER,
}

/** Original zoom choices enabled by the calling view shell. */
export enum SvxZoomEnableFlags {
  NONE = 0x0000,
  N50 = 0x0001,
  N75 = 0x0002,
  N100 = 0x0004,
  N150 = 0x0008,
  N200 = 0x0010,
  OPTIMAL = 0x1000,
  WHOLEPAGE = 0x2000,
  PAGEWIDTH = 0x4000,
  ALL = 0x701f,
}

/** Carries the percentage, zoom type and allowed choices in the original Sfx slot. */
export class SvxZoomItem extends SfxUInt16Item {
  private valueSet = SvxZoomEnableFlags.ALL;

  /** Initializes the original command item. @param type - Source zoom type. @param value - Unsigned percentage. @param which - Original slot ID. @returns Item. */
  constructor(
    private type = SvxZoomType.PERCENT,
    value = 0,
    which = SID_ATTR_ZOOM,
  ) {
    super(which, value);
  }

  /** Returns the native default item. @returns Default. */
  static override CreateDefault(): SvxZoomItem {
    return new SvxZoomItem();
  }

  /** Reads the original zoom mode. @returns Zoom mode. */
  GetType(): SvxZoomType {
    return this.type;
  }

  /** Changes the original zoom mode. @param value - New mode. @returns Nothing. */
  SetType(value: SvxZoomType): void {
    this.type = value;
  }

  /** Reads the active dialog choices. @returns Native mask. */
  GetValueSet(): SvxZoomEnableFlags {
    return this.valueSet;
  }

  /** Sets the original allowed choices. @param flags - Native mask. @returns Nothing. */
  SetValueSet(flags: SvxZoomEnableFlags): void {
    this.valueSet = flags;
  }

  /** Copies the complete zoom argument across Sfx dispatch. @returns Independent item. */
  override Clone(): SvxZoomItem {
    const copy = new SvxZoomItem(this.type, this.GetValue(), this.Which());
    copy.SetValueSet(this.valueSet);
    return copy;
  }

  /** Compares the original value, zoom type and choice bits. @param other - Item to compare. @returns Equality. */
  override equals(other: SfxPoolItem): boolean {
    return (
      other instanceof SvxZoomItem &&
      super.equals(other) &&
      this.type === other.type &&
      this.valueSet === other.valueSet
    );
  }
}
