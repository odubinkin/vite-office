/** @fileoverview Original calculation-table formula placement on the selected native sheets. */
import { RID_STRLIST_FUNCTION_NAMES_ENGLISH } from "../../../../formula/inc/core_resource";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { OpCode } from "../../../../formula/inc/opcode";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRefAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScFormulaCell } from "../../../inc/formulacell";
import type { ScMarkData } from "../../../inc/markdata";
import { ScTabOpMode, type ScTabOpParam } from "../../../inc/paramisc";

/** Builds the actual formula references and native bounded result rectangle. @param doc - Active workbook. @param input - Selected table operation parameters. @param tab - First populated marked sheet. @param left - Selection start column. @param top - Selection start row. @param right - Selection end column. @param bottom - Selection end row. @returns Source formula and output bounds. */
function BuildTableOperation(
  doc: ScDocument,
  input: Readonly<ScTabOpParam>,
  tab: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
) {
  const {
    aRefFormulaCell: formula,
    aRefFormulaEnd: end,
    aRefRowCell: row,
    aRefColCell: column,
    meMode,
  } = input;
  const refs: ScRefAddress[] = [];
  const target = new ScRefAddress();
  switch (meMode) {
    case ScTabOpMode.Column: {
      target.Set(formula.GetAddress(), true, false, false);
      const value = new ScRefAddress();
      value.Set(left, top, tab, false, true, true);
      refs.push(target, column, value);
      left++;
      right = Math.min(right, end.Col() - formula.Col() + left + 1);
      break;
    }
    case ScTabOpMode.Row: {
      target.Set(formula.GetAddress(), false, true, false);
      const value = new ScRefAddress();
      value.Set(left, top, tab, true, false, true);
      refs.push(target, row, value);
      top++;
      bottom = Math.min(bottom, end.Row() - formula.Row() + top + 1);
      break;
    }
    case ScTabOpMode.Both: {
      target.Set(left, top + 1, tab, false, true, true);
      const value = new ScRefAddress();
      value.Set(left + 1, top, tab, true, false, true);
      refs.push(formula, column, target, row, value);
      left++;
      top++;
      break;
    }
  }
  const args = refs.map(
    /** Emits one original textual reference. @param reference - Native source reference. @returns Formula argument. */ (
      reference,
    ) => {
      const value = reference.GetRefString(doc, tab);
      try {
        return text(value);
      } finally {
        value.dispose();
      }
    },
  );
  const symbols = RID_STRLIST_FUNCTION_NAMES_ENGLISH;
  const source =
    "=" +
    symbols.get(OpCode.ocTableOp) +
    symbols.get(OpCode.ocOpen) +
    args.join(symbols.get(OpCode.ocSep)) +
    symbols.get(OpCode.ocClose);
  return { source, left, top, right, bottom };
}

/** Inserts original table-op formula cells cloned from one native reference formula. @param this - Workbook. @param input - Native table parameters. @param firstCol - First selected column. @param firstRow - First selected row. @param lastCol - Last selected column. @param lastRow - Last selected row. @param marks - Actual selected sheets. @returns Nothing. */
export function InsertTableOp(
  this: ScDocument,
  input: Readonly<ScTabOpParam>,
  firstCol: number,
  firstRow: number,
  lastCol: number,
  lastRow: number,
  marks: ScMarkData,
): void {
  const tabs: number[] = [];
  for (const tab of marks.GetSelectedTabs()) {
    if (tab >= this.GetTableCount()) break;
    if (this.FetchTable(tab)) tabs.push(tab);
  }
  const tab = tabs[0];
  if (tab === undefined) return;
  const { source, left, top, right, bottom } = BuildTableOperation(
    this,
    input,
    tab,
    Math.min(firstCol, lastCol),
    Math.min(firstRow, lastRow),
    Math.max(firstCol, lastCol),
    Math.max(firstRow, lastRow),
  );
  if (left > right || top > bottom) return;
  const formula = unicode(source);
  const origin = new ScFormulaCell(
    this,
    new ScAddress(left, top, tab),
    formula,
    FormulaGrammar.Grammar.GRAM_NATIVE,
  );
  try {
    for (let col = left; col <= right; col++)
      for (let row = top; row <= bottom; row++)
        for (const sheet of tabs) {
          const address = new ScAddress(col, row, sheet);
          this.SetFormulaCell(address, origin.Clone(address));
        }
  } finally {
    origin.Dispose();
    formula.dispose();
  }
}
