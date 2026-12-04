/** @fileoverview Original typed Calc sort dialog item, copying the owned parameter. */
import { SfxPoolItem } from "../../../../svl/inc/poolitem";
import { ScSortParam } from "../../core/data/sortparam";
import type { ScViewData } from "../view/viewdata";

export const SCITEM_SORTDATA = 1102;

/** Native ScSortItem with original view identity and an independent descriptor. */
export class ScSortItem extends SfxPoolItem {
  private readonly data: ScSortParam;

  /** Copies the descriptor while borrowing original view data. @param view - Source view or null. @param param - Source descriptor. @param which - Original item identity. @returns Sort item. */
  constructor(
    readonly view: ScViewData | null,
    param: ScSortParam,
    which = SCITEM_SORTDATA,
  ) {
    super(which);
    this.data = new ScSortParam().assign(param);
  }

  /** Borrows the sort descriptor. @returns Native input or output values. */
  GetSortData(): ScSortParam {
    return this.data;
  }

  /** Compares view identity and original sort values. @param other - Native pool item. @returns Equality. */
  override equals(other: SfxPoolItem): boolean {
    return other instanceof ScSortItem && other.view === this.view && this.data.equals(other.data);
  }

  /** Copies the owned sort parameter. @returns Independent sort item. */
  override Clone(): ScSortItem {
    return new ScSortItem(this.view, this.data, this.Which());
  }

  /** Releases the retained native locale fields. @returns Nothing. */
  override Dispose(): void {
    this.data.Dispose();
  }
}
