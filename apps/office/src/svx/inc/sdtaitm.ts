/** @fileoverview Native drawing text vertical alignment item from sdtaitm.hxx. */
import { Any } from "../../cppu/inc/com/sun/star/uno/Any";
import {
  TextVerticalAdjust,
  cppu_detail_getUnoType_TextVerticalAdjust,
} from "../../offapi/com/sun/star/drawing/TextVerticalAdjust";
import { SfxEnumItem } from "../../svl/inc/eitem";
import type { SfxItemPool } from "../../svl/source/items/itempool";

export { TextVerticalAdjust as SdrTextVertAdjust } from "../../offapi/com/sun/star/drawing/TextVerticalAdjust";

/** Original Sdr item with a caller-supplied Which for Writer fly formats. */
export class SdrTextVertAdjustItem extends SfxEnumItem<TextVerticalAdjust> {
  /** Stores the original top default or a copied value. @param source - Native alignment or original item. @param which - Normally the drawing item's identifier. @returns Native item. */
  constructor(
    source: TextVerticalAdjust | SdrTextVertAdjustItem = TextVerticalAdjust.TOP,
    which = 1077,
  ) {
    if (source instanceof SdrTextVertAdjustItem) super(source);
    else super(which, source);
  }

  /** Copies the pooled item and its original Which. @param pool - Unused native pool. @returns Independent item. */
  public override Clone(pool?: SfxItemPool): SdrTextVertAdjustItem {
    void pool;
    return new SdrTextVertAdjustItem(this);
  }

  /** Reads the scalar value for browser transport. @returns Native alignment. */
  public override QueryValue(): number;
  /** Returns the original UNO enum. @param output - Destination Any. @param member - Ignored member. @returns Success. */
  public override QueryValue(output: Any, member?: number): boolean;
  /** Returns the native enum. @param output - Optional UNO destination. @param member - Ignored member. @returns Enum or success. */
  public override QueryValue(output?: Any, member = 0): number | boolean {
    void member;
    if (!output) return this.GetValue();
    output.insert([this.GetValue()], cppu_detail_getUnoType_TextVerticalAdjust);
    return true;
  }

  /** Reads TextVerticalAdjust or the source integer fallback. @param input - Native Any. @param member - Ignored member. @returns Whether extracted. */
  public override PutValue(input: unknown, member: number): boolean {
    void member;
    if (!(input instanceof Any)) return false;
    const value: [number] = [0];
    if (
      !input.extract(value, cppu_detail_getUnoType_TextVerticalAdjust) &&
      !input.extract(value, "sal_Int32")
    )
      return false;
    this.SetValue(value[0] as TextVerticalAdjust);
    return true;
  }
}
