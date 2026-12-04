/** @fileoverview Native typed ScSubTotalItem for worksheet commands and tab pages. */
import { SfxPoolItem } from "../../../../svl/inc/poolitem";
import { ScSubTotalParam } from "../../core/data/subtotalparam";
import type { ScViewData } from "../view/viewdata";

export const SCITEM_SUBTDATA = 1104;

/** Retains a borrowed view and the copied original subtotal descriptor. */
export class ScSubTotalItem extends SfxPoolItem {
  private readonly data: ScSubTotalParam;

  /** Captures the source parameter for the subtotal pages or dispatch. @param view - Original view data, when present. @param source - Native subtotal settings. @param which - Original WhichId. @returns Subtotal parameter item. */
  constructor(
    readonly view: ScViewData | null,
    source: ScSubTotalParam,
    which = SCITEM_SUBTDATA,
  ) {
    super(which);
    this.data = new ScSubTotalParam().assign(source);
  }

  /** Borrows the typed subtotal descriptor. @returns Original subtotal values. */
  GetSubTotalData(): ScSubTotalParam {
    return this.data;
  }

  /** Reads original view and param equality for an item set. @param other - Candidate item. @returns Equality. */
  override equals(other: SfxPoolItem): boolean {
    if (!(other instanceof ScSubTotalItem) || other.view !== this.view) return false;
    return this.data.equals(other.data);
  }

  /** Copies the original subtotal parameter and view identity. @returns Owned item. */
  override Clone(): ScSubTotalItem {
    return new ScSubTotalItem(this.view, this.data, this.Which());
  }
}
