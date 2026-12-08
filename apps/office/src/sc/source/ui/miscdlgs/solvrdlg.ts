/** @fileoverview Source Goal Seek modeless reference dialog draft and original validation order. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRefFlags, type ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { CellType } from "../../../inc/global";
import { scGoalSeekResourcesEnglish as R } from "../../../inc/globstr";
import { ScSolveParam } from "../../../inc/paramisc";
import { ScSolveItem } from "../app/uiitems.solve";
import type { ScViewData } from "../inc/viewdata";

/** Original Goal Seek reference fields that can acquire the worksheet picker. */
export type SolverReferenceField = "formula" | "variable";

/** Owns formula, target and variable fields for the current workbook. */
export class ScSolverDlg {
  readonly document: ScDocument;
  private readonly tab: number;
  private readonly formulaCell: ScAddress;
  private readonly variableCell: ScAddress;
  formula: string;
  variable = "";
  target = "";

  /** Loads prior input or starts with the cursor as the original formula field. @param view - Active worksheet view. @returns Native dialog model. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.tab = view.CurrentTabForData();
    this.formulaCell = new ScAddress(view.GetCurX(), view.GetCurY(), this.tab);
    this.variableCell = new ScAddress(this.formulaCell);
    const saved = this.document.GetGoalSeekSettings();
    this.formula = this.Format(saved.bDefined ? saved.aFormulaCell : this.formulaCell, false);
    if (saved.bDefined) {
      this.variable = this.Format(saved.aVariableCell, false);
      this.target = saved.sTargetValue;
    }
  }

  /** Formats the original field representation, with the sheet when required by pointing. @param address - Actual formula or variable cell. @param qualify - Include the sheet. @returns Absolute source reference. */
  private Format(address: ScAddress, qualify: boolean): string {
    const result = address.Format(
      qualify ? ScRefFlags.ADDR_ABS_3D : ScRefFlags.ADDR_ABS,
      qualify ? this.document : null,
      new ScAddress.Details(this.document.GetAddressConvention()),
    );
    try {
      return text(result);
    } finally {
      result.dispose();
    }
  }

  /** Updates the current source widget value. @param field - Original field identity. @param value - Entered display text. @returns Nothing. */
  SetText(field: SolverReferenceField | "target", value: string): void {
    this[field] = value;
  }

  /** Replaces the active field with the first cell of the actual pointed range. @param field - Native RefEdit identity. @param range - Picked area. @returns Selected single cell. */
  SetReference(field: SolverReferenceField, range: ScRange): ScAddress {
    const cell = field === "formula" ? this.formulaCell : this.variableCell;
    cell.assign(range.aStart);
    this[field] = this.Format(cell, cell.Tab() !== this.tab);
    return new ScAddress(cell);
  }

  /** Parses one source field in the workbook's address convention. @param address - Actual reference to update. @param value - Current field text. @returns Native validity bit. */
  private Parse(address: ScAddress, value: string): boolean {
    const input = unicode(value);
    try {
      return !!(
        address.Parse(
          input,
          this.document,
          new ScAddress.Details(this.document.GetAddressConvention()),
        ) & ScRefFlags.VALID
      );
    } finally {
      input.dispose();
    }
  }

  /** Saves the native attempted input, then follows the original warning and request sequence. @returns Typed native request or warning resource. */
  GetSolveItem(): ScSolveItem | string {
    const formula = this.Parse(this.formulaCell, this.formula);
    const variable = this.Parse(this.variableCell, this.variable);
    this.document.SetGoalSeekSettings({
      bDefined: true,
      aFormulaCell: this.formulaCell,
      aVariableCell: this.variableCell,
      sTargetValue: this.target,
    });
    if (!formula) return R.STR_INVALIDFORM;
    if (!variable) return R.STR_INVALIDVAR;
    const value = unicode(this.target);
    try {
      if (!this.document.GetFormatTable().IsNumberFormat(value, [0], [0])) return R.STR_INVALIDVAL;
    } finally {
      value.dispose();
    }
    if (this.document.GetCellType(this.formulaCell) !== CellType.CELLTYPE_FORMULA)
      return R.STR_NOFORMULA;
    return new ScSolveItem(new ScSolveParam(this.formulaCell, this.variableCell, this.target));
  }
}
