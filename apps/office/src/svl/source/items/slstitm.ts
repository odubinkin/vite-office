/** @fileoverview Implements the native shared SfxStringListItem used by status field bindings. */
import { SfxPoolItem } from "./poolitem";

/** An Sfx item holding an ordered, shared string list. */
export class SfxStringListItem extends SfxPoolItem {
  private list?: string[];

  /** Copies supplied list data into new native backing storage. @param which - Slot identity. @param list - Original list, when supplied. @returns Native item. */
  public constructor(which = 0, list?: readonly string[]) {
    super(which);
    if (list) this.list = [...list];
  }

  /** Borrows the native backing vector, allocating it lazily. @returns Mutable list shared with clones. */
  public GetList(): string[] {
    return (this.list ??= []);
  }

  /** Clones the item while retaining the existing vector identity. @returns Native item copy. */
  public Clone(): SfxStringListItem {
    const item = new SfxStringListItem(this.Which());
    if (this.list) item.list = this.list;
    return item;
  }

  /** Compares the identity of the shared native list. @param other - Candidate item. @returns Whether equal. */
  public equals(other: SfxPoolItem): boolean {
    return (
      other instanceof SfxStringListItem &&
      this.Which() === other.Which() &&
      this.list === other.list
    );
  }

  /** Returns a detached sequence for the UNO value boundary. @returns List values. */
  public override QueryValue(): readonly string[] {
    return [...(this.list ?? [])];
  }
}
