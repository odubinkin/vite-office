/** @fileoverview Implements borrowed SwPtrItem identity and cloning from pinned uiitems.hxx/uiitems.cxx. */
import { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { FN_PARAM_FTN_INFO } from "../../../inc/cmdid";
import { equalPageFootnoteInfo, type SwPageFootnoteInfo } from "../../core/layout/pagedesc";

/** Exchanges one independent copy of the descriptor-owned native footnote settings. */
export class SwPageFootnoteInfoItem extends SfxPoolItem {
  private readonly info: SwPageFootnoteInfo;

  /** Copies the original page-owned footnote info. @param info - Native geometry and separator settings. @returns Item. */
  public constructor(info: SwPageFootnoteInfo) {
    super(FN_PARAM_FTN_INFO);
    this.info = Object.freeze({ ...info });
  }

  /** Reads the original native item data. @returns Footnote settings. */
  public GetPageFootnoteInfo(): SwPageFootnoteInfo {
    return this.info;
  }

  /** Clones the entire native value for another item set. @returns Independent item. */
  public Clone(): SwPageFootnoteInfoItem {
    return new SwPageFootnoteInfoItem(this.info);
  }

  /** Compares page-owned footnote layout attributes. @param other - Proposed item. @returns Whether equal. */
  public equals(other: SfxPoolItem): boolean {
    return other instanceof SwPageFootnoteInfoItem && equalPageFootnoteInfo(this.info, other.info);
  }
}

/** Borrows an existing native owner; the item never copies or owns its graph. */
export class SwPtrItem extends SfxPoolItem {
  /** Captures a native pointer. @param which - Native identity. @param value - Borrowed owner or null. @returns Nothing. */
  public constructor(
    which: number,
    private readonly value: object | null,
  ) {
    super(which);
  }
  /** Returns the original borrowed owner. @returns Same pointer. */
  public GetValue(): object | null {
    return this.value;
  }
  /** Copies the item while borrowing the same owner. @returns Independent item. */
  public Clone(): SwPtrItem {
    return new SwPtrItem(this.Which(), this.value);
  }
  /** Compares native identity and pointer equality. @param other - Candidate item. @returns Whether equal. */
  public equals(other: SfxPoolItem): boolean {
    return (
      other instanceof SwPtrItem && other.Which() === this.Which() && other.value === this.value
    );
  }
  /** Preserves the native base failed UNO value query. @returns No exported pointer payload. */
  public override QueryValue(): undefined {
    return undefined;
  }
}
