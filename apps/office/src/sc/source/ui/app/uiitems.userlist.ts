/** @fileoverview Original ScUserListItem owns an independent copy of the Calc list collection. */
import { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { ScUserList } from "../../../inc/userlist";

/** Original message-pool Which identifier for the Sort Lists page. */
export const SCITEM_USERLIST = 1108;

/** Sfx option payload shared by the Calc options page and application preferences. */
export class ScUserListItem extends SfxPoolItem {
  private lists: ScUserList | undefined;

  /** Creates the original message-pool list item. @param lists - Optional collection to copy. @param which - Native Which identifier. @returns Item. */
  constructor(lists?: ScUserList, which = SCITEM_USERLIST) {
    super(which);
    if (lists) this.SetUserList(lists);
  }

  /** Replaces the original owned list value. @param lists - New collection. @returns Nothing. */
  SetUserList(lists: ScUserList): void {
    this.lists = new ScUserList(lists);
  }

  /** Returns the current typed option payload. @returns Borrowed collection if present. */
  GetUserList(): ScUserList | undefined {
    return this.lists;
  }

  /** Compares original payloads independently of identity. @param other - Other pool item. @returns Equality. */
  override equals(other: SfxPoolItem): boolean {
    if (!(other instanceof ScUserListItem)) return false;
    if (!this.lists || !other.lists) return this.lists === other.lists;
    return this.lists.Equals(other.lists);
  }

  /** Clones the entire original list collection. @returns Independent native item. */
  override Clone(): ScUserListItem {
    return new ScUserListItem(this.lists, this.Which());
  }
}
