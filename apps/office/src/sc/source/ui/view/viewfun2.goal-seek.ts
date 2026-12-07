/** @fileoverview Original ScViewFunc Solve result formatting, editability and value-entry boundary. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import type { Color } from "../../../../tools/inc/color";
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { scGoalSeekResourcesEnglish as R } from "../../../inc/globstr";
import type { ScSolveParam } from "../../../inc/paramisc";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import type { ScViewFunc } from "./viewfunc";

/** Reference and result held while the original question awaits a response. */
export interface ScSolveResult {
  readonly document: ScDocument;
  readonly variable: ScAddress;
  readonly value: number;
  readonly message: string;
}

/** Runs the original Solve for an editable variable cell, formatting its exact or closest result with the cell's number format. @param view - Original worksheet view. @param data - Typed request. @returns Pending native question, if allowed. */
export function Solve(view: ScViewFunc, data: Readonly<ScSolveParam>): ScSolveResult | undefined {
  const doc = view.GetViewData().GetDocument();
  const [col, row, tab] = data.aRefVariableCell.GetVars();
  const tester = ScEditableTester.CreateAndTestBlock(doc, tab, col, row, col, row);
  if (!tester.IsEditable()) {
    view.ErrorMessage(tester.GetMessageId());
    return undefined;
  }
  const target = unicode(data.pStrTargetVal ?? "");
  const output = new OUString();
  try {
    const [formulaCol, formulaRow, formulaTab] = data.aRefFormulaCell.GetVars();
    const result: [number] = [0];
    const exact = doc.Solver(formulaCol, formulaRow, formulaTab, col, row, tab, target, result);
    const paint: [Color | null] = [null];
    const value = result[0];
    doc.GetFormatTable().GetOutputString(value, doc.GetNumberFormat(col, row, tab), output, paint);
    const formatted = text(output);
    const message = exact
      ? R.STR_MSSG_SOLVE_0 + formatted + R.STR_MSSG_SOLVE_1
      : R.STR_MSSG_SOLVE_2 + R.STR_MSSG_SOLVE_3 + formatted + R.STR_MSSG_SOLVE_4;
    return { document: doc, variable: new ScAddress(data.aRefVariableCell), value, message };
  } finally {
    output.dispose();
    target.dispose();
  }
}

/** Applies an accepted native result through the existing numeric cell action and history. @param shell - Current document shell. @param result - Original confirmed solve result. @returns Whether the value was entered. */
export function EnterSolveValue(shell: ScDocShell, result: ScSolveResult): boolean {
  return (
    shell.GetDocument() === result.document &&
    shell.GetDocFunc().SetValueCell(result.variable, result.value, true)
  );
}
