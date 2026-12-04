/** @fileoverview Original Sfx consolidation argument and message-pool identity. */
import { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { ScConsolidateParam } from "../../core/data/global2";

export const SCITEM_CONSOLIDATEDATA = 1105;

/** Owns the native consolidation command's parameter copy. */
export class ScConsolidateItem extends SfxPoolItem {
  private readonly data: ScConsolidateParam;

  /** Makes an independent command item. @param param - Consolidation parameters to copy. @param which - Original Which value. @returns Item. */
  constructor(param?: ScConsolidateParam, which = SCITEM_CONSOLIDATEDATA) {
    super(which);
    this.data = new ScConsolidateParam(param);
  }

  /** Reads the original owned parameter. @returns Borrowed command parameters. */
  GetData(): Readonly<ScConsolidateParam> {
    return this.data;
  }

  /** Compares the original typed payload. @param other - Command item. @returns Equality. */
  override equals(other: SfxPoolItem): boolean {
    return other instanceof ScConsolidateItem && this.data.equals(other.data);
  }

  /** Copies the complete original item. @returns Independent item. */
  override Clone(): ScConsolidateItem {
    return new ScConsolidateItem(this.data, this.Which());
  }
}
