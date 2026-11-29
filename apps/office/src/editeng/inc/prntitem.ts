/** @fileoverview Native frame Print boolean item from prntitem.hxx. */
import { SfxBoolItem } from "../../svl/source/items/cenumitm";
import type { SfxItemPool } from "../../svl/source/items/itempool";

/** Original caller-supplied Which and true default. */
export class SvxPrintItem extends SfxBoolItem {
  /** Initializes or copies the original print flag. @param source - Which or concrete item. @param print - Native flag. @returns Item. */
  constructor(source: number | SvxPrintItem, print = true) {
    super(source, print);
  }

  /** Copies the flag and caller-owned identifier. @param pool - Unused native pool. @returns Independent item. */
  public override Clone(pool?: SfxItemPool): SvxPrintItem {
    void pool;
    return new SvxPrintItem(this);
  }
}
