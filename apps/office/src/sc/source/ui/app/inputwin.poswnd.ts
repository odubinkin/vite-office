/** @fileoverview Source ScPosWnd input classification and visible range mode resources. */
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import { ScRangeData } from "../../core/tool/rangenam";
import { RutlNameScope, ScRangeUtil } from "../../../inc/rangeutl";
import { ScMarkType, type ScViewData } from "../inc/viewdata";

/** Original position box entry for opening its range-name dialog. */
export const ManageNamesLabel = "Manage Names...";

/** The resolved action of ScPosWnd for the current input. */
export type ScNameInput =
  | { kind: "empty" | "manage" | "define" | "bad-name" | "bad-selection" }
  | { kind: "cell" | "range" | "row" | "database"; range: ScRange }
  | { kind: "name"; scope: RutlNameScope }
  | { kind: "sheet"; tab: number };

/** Classifies the editable position text in native dispatch order. @param view - Actual worksheet view. @param label - Position text. @param direct - Resolve SID_CURRENTCELL or SID_JUMPTOMARK without a position-box scope override. @returns Native action and resolved target when applicable. */
export function GetNameInputType(view: ScViewData, label: string, direct = false): ScNameInput {
  if (!label) return { kind: "empty" };
  if (label === ManageNamesLabel) return { kind: "manage" };
  const doc = view.GetDocument();
  const current = new ScAddress(view.GetCurX(), view.GetCurY(), view.CurrentTabForData());
  const range = new ScRange(current);
  const conv = FormulaGrammar.AddressConvention;
  const conventions = new Set([doc.GetAddressConvention()]);
  if (direct) {
    // tabvwsh3.cxx lcl_ParseRangeOrAddress tries the document convention first.
    conventions.add(conv.CONV_OOO);
    conventions.add(conv.CONV_XL_A1);
    conventions.add(conv.CONV_XL_R1C1);
  }
  const value = unicode(label);
  try {
    for (const convention of conventions) {
      const details = new ScAddress.Details(convention, direct ? current : 0);
      range.assign(current);
      if (range.Parse(value, doc, details) & ScRefFlags.VALID) return { kind: "range", range };
      const address = new ScAddress(current);
      if (address.Parse(value, doc, details) & ScRefFlags.VALID)
        return { kind: "cell", range: new ScRange(address) };
    }
    const scope = direct
      ? RutlNameScope.Names
      : label.endsWith(")")
        ? RutlNameScope.NamesLocal
        : RutlNameScope.NamesGlobal;
    if (ScRangeUtil.MakeRangeFromName(label, doc, current, range, scope, direct))
      return { kind: "name", scope };
    if (ScRangeUtil.MakeRangeFromName(label, doc, current, range, RutlNameScope.Database))
      return { kind: "database", range };
    if (/^\d+$/u.test(label)) {
      const row = Number(label) - 1;
      if (row >= 0 && row <= doc.MaxRow())
        return {
          kind: "row",
          range: new ScRange(new ScAddress(current.Col(), row, current.Tab())),
        };
    }
    const sheet: [number] = [-1];
    if (doc.GetTable(value, sheet)) return { kind: "sheet", tab: sheet[0] };
    if (direct || ScRangeData.IsNameValid(label, doc) !== "valid") return { kind: "bad-name" };
    return {
      kind: view.GetSimpleArea(range) === ScMarkType.SC_MARK_SIMPLE ? "define" : "bad-selection",
    };
  } finally {
    value.dispose();
  }
}

const nameInputTips: Partial<Record<ScNameInput["kind"], string>> = {
  cell: "Select Cell",
  range: "Select Range",
  name: "Select Range",
  database: "Select Database Range",
  row: "Go To Row",
  sheet: "Go To Sheet",
  define: "Define Name for Range",
};

/** Returns the original quick-help label for the action associated with the draft. @param view - Actual worksheet view. @param value - Position draft. @returns Localized source caption for represented actions. */
export function GetNameInputTip(view: ScViewData, value: string): string | undefined {
  return nameInputTips[GetNameInputType(view, value).kind];
}
