/** @fileoverview Native Calc ScSubTotalDlg grouping pages and accepted typed descriptor. */
import type { ScUserList } from "../../core/tool/userlist";
import { ScSubTotalParam } from "../../core/data/subtotalparam";
import { ScSubTotalItem } from "../app/uiitems.subtotals";
import { ScTpSubTotalGroup, ScTpSubTotalOptions } from "./tpsubt";

/** Owns the original group and Options pages of the Subtotals dialog. */
export class ScSubTotalDlg {
  readonly groups: ScTpSubTotalGroup[];
  readonly options: ScTpSubTotalOptions;
  private readonly draft: ScSubTotalParam;

  /** Opens the three group tabs and Options for the original item. @param source - Typed source descriptor. @param lists - Native sort lists. @returns Dialog model. */
  constructor(
    private readonly source: ScSubTotalItem,
    lists?: ScUserList,
  ) {
    const view = source.view;
    if (!view) throw new Error("Calc Subtotals dialog requires view data");
    const initial = source.GetSubTotalData();
    this.draft = new ScSubTotalParam().assign(initial);
    this.groups = initial.aGroups.map(
      /** Initializes one grouping page. @param _group - Source group. @param level - Group tab index. @returns Tab owner. */
      (_group, level) => new ScTpSubTotalGroup(view, initial, level),
    );
    this.options = new ScTpSubTotalOptions(view, initial, lists, this.draft);
  }

  /** Reads native results from all group pages and Options. @param applyOptions - Whether Options was activated. @returns Typed output. */
  GetOutputItem(applyOptions: boolean): ScSubTotalItem {
    if (applyOptions) this.options.FillItemSet();
    for (const [level, page] of this.groups.entries()) {
      const group = this.draft.aGroups[level];
      if (group) page.FillItemSet(group);
    }
    return new ScSubTotalItem(this.source.view, this.draft);
  }

  /** Reads the original input item for the native Remove response. @returns Remove request. */
  GetRemoveItem(): ScSubTotalItem {
    const result = this.source.Clone();
    const data = result.GetSubTotalData();
    data.bRemoveOnly = true;
    data.bReplace = true;
    return result;
  }
}
