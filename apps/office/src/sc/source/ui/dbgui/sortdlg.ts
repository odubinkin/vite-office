/** @fileoverview Original Calc Sort dialog with the Criteria and Options page owners. */
import type { ScUserList } from "../../core/tool/userlist";
import { ScSortItem } from "../app/uiitems.sort";
import { ScTabPageSortFields, ScTabPageSortOptions } from "./tpsort";

/** Owns the source sort page data exchange and accepted typed output item. */
export class ScSortDlg {
  readonly criteria: ScTabPageSortFields;
  readonly options: ScTabPageSortOptions;

  /** Initializes both source tabs with the original typed input item. @param item - Owned sort item. @param lists - Application sort lists. @returns Dialog model. */
  constructor(
    private readonly item: ScSortItem,
    lists?: ScUserList,
  ) {
    const { view } = item;
    if (!view) throw new Error("Calc Sort dialog requires view data");
    this.criteria = new ScTabPageSortFields(view, item.GetSortData());
    this.options = new ScTabPageSortOptions(view, item.GetSortData(), lists);
  }

  /** Copies the accepted Criteria and Options page values into the outgoing item. @returns Typed sort result. */
  GetOutputItem(): ScSortItem {
    const result = this.item.Clone();
    this.options.FillItemSet(result.GetSortData());
    return result;
  }

  /** Releases the original dialog input values. @returns Nothing. */
  Dispose(): void {
    this.item.Dispose();
  }
}
