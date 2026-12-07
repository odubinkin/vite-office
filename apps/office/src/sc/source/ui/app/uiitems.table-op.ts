/** @fileoverview Native calculation-table payload carried by the SID_TABOP Sfx request. */
import { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { ScTabOpParam } from "../../../inc/paramisc";

/** Owns the source calculation-table arguments. */
export class ScTabOpItem extends SfxPoolItem {
  private readonly theTabOpData: ScTabOpParam;

  /** Copies the original typed argument. @param which - Native Sfx request identity. @param input - Native table operation parameters. @returns Request item. */
  constructor(which: number, input: Readonly<ScTabOpParam>) {
    super(which);
    this.theTabOpData = new ScTabOpParam(input);
  }

  /** Reads the owned native value. @returns Table operation parameters. */
  GetData(): Readonly<ScTabOpParam> {
    return this.theTabOpData;
  }

  /** Compares source argument values. @param other - Compared Sfx item. @returns Whether equal. */
  override equals(other: SfxPoolItem): boolean {
    return other instanceof ScTabOpItem && this.theTabOpData.equals(other.theTabOpData);
  }

  /** Clones the native item with independent reference values. @returns Cloned request item. */
  override Clone(): ScTabOpItem {
    return new ScTabOpItem(this.Which(), this.theTabOpData);
  }
}
