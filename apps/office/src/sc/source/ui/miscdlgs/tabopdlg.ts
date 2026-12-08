/** @fileoverview Original modeless Calc Multiple Operations dialog fields and validation. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { scTabOpResourcesEnglish as R } from "../../../inc/globstr";
import { ScTabOpMode, ScTabOpParam } from "../../../inc/paramisc";
import { ConvertDoubleRef, ConvertSingleRef } from "../../core/tool/address.ref-address";
import { ScTabOpItem } from "../app/uiitems.table-op";
import type { ScViewData } from "../inc/viewdata";
import { SID_TABOP } from "../view/cellsh1.table-op";

/** Original reference edit widget identities. */
export type TabOpReferenceField = "formulas" | "row" | "col";
/** Native message and field to focus after the warning. */
type TabOpError = { readonly field: TabOpReferenceField; readonly message: string };

/** Owns three source RefEdit values and their typed Sfx transport. */
export class ScTabOpDlg {
  readonly document: ScDocument;
  readonly values: Record<TabOpReferenceField, string> = { formulas: "", row: "", col: "" };
  private readonly tab: number;
  private readonly input = new ScTabOpParam();

  /** Starts with the original empty edits and the cursor's sheet context. @param view - Active worksheet. @returns Native dialog model. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.tab = view.CurrentTabForData();
    this.input.aRefFormulaCell.Set(view.GetCurX(), view.GetCurY(), this.tab, false, false, false);
  }

  /** Points the formula range or the corresponding single input cell. @param field - Active reference edit. @param range - Picked worksheet range. @returns Effective reference highlight. */
  SetReference(field: TabOpReferenceField, range: ScRange): ScRange {
    const selected = field === "formulas" ? new ScRange(range) : new ScRange(range.aStart);
    const flags = range.aStart.Tab() === this.tab ? ScRefFlags.RANGE_ABS : ScRefFlags.RANGE_ABS_3D;
    const details = new ScAddress.Details(this.document.GetAddressConvention());
    if (field === "formulas") {
      this.input.aRefFormulaCell.Set(selected.aStart, false, false, false);
      this.input.aRefFormulaEnd.Set(selected.aEnd, false, false, false);
    } else {
      const reference = field === "row" ? this.input.aRefRowCell : this.input.aRefColCell;
      reference.Set(selected.aStart, false, false, false);
    }
    const value =
      field === "formulas"
        ? selected.Format(this.document, flags, details)
        : selected.aStart.Format(flags, this.document, details);
    try {
      this.values[field] = text(value);
    } finally {
      value.dispose();
    }
    return selected;
  }

  /** Applies the original field validation and row/column precedence. @returns Native command item or the warning and focus target. */
  GetTabOpItem(): ScTabOpItem | TabOpError {
    const { formulas, row, col } = this.values;
    if (!formulas) return { field: "formulas", message: R.STR_NOFORMULASPECIFIED };
    if (!row && !col) return { field: "row", message: R.STR_NOCOLROW };
    const doc = this.document;
    const tab = this.tab;
    const details = new ScAddress.Details(doc.GetAddressConvention());
    const input = this.input;
    const first = input.aRefFormulaCell;
    const last = input.aRefFormulaEnd;
    const range = formulas.includes(":");
    const valid = range
      ? ConvertDoubleRef(doc, formulas, tab, first, last, details)
      : ConvertSingleRef(doc, formulas, tab, first, details);
    if (!valid) return { field: "formulas", message: R.STR_WRONGFORMULA };
    if (!range) last.assign(first);

    let error: TabOpError | undefined;
    input.meMode = ScTabOpMode.Column;
    if (row) {
      if (!ConvertSingleRef(doc, row, tab, input.aRefRowCell, details))
        error = { field: "row", message: R.STR_WRONGROWCOL };
      else if (!col && first.Col() !== last.Col())
        error = { field: "row", message: R.STR_NOCOLFORMULA };
      else input.meMode = ScTabOpMode.Row;
    }
    if (col) {
      if (!ConvertSingleRef(doc, col, tab, input.aRefColCell, details))
        error = { field: "col", message: R.STR_WRONGROWCOL };
      else if (input.meMode === ScTabOpMode.Row) {
        input.meMode = ScTabOpMode.Both;
        ConvertSingleRef(doc, formulas, tab, first, details);
      } else if (first.Row() !== last.Row())
        error = { field: "formulas", message: R.STR_NOROWFORMULA };
    }
    return error ?? new ScTabOpItem(SID_TABOP, input);
  }
}
