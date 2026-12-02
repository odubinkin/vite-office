/** @fileoverview Calc edit shell character escapement state and attribute dispatch. */
import { SvxEscapement } from "../../../../editeng/inc/svxenum";
import type { ScDocument } from "../../../inc/document";
import type { ScInputHandler } from "../inc/inputhdl";

/** Reads superscript/subscript state from the current edit selection. @param input - Active Calc input handler. @param selection - Browser edit selection. @param mode - Queried writing position. @returns Checked state, or undefined without an active edit view. */
export function GetAttrState(
  input: ScInputHandler,
  selection: readonly [number, number],
  mode: SvxEscapement,
): boolean | undefined {
  if (!input.IsInputMode() || input.validityAlerts.GetSnapshot()) return undefined;
  return (input.GetEditEngine()?.GetEscapement(...selection) ?? SvxEscapement.Off) === mode;
}

/** Applies the original edit-shell position toggle to the current selection or insertion caret. @param input - Active Calc input handler. @param doc - Workbook. @param draft - Current browser text. @param selection - Edit selection. @param mode - Requested writing position. @returns Whether the edit action was applied. */
export function ExecuteAttr(
  input: ScInputHandler,
  doc: ScDocument,
  draft: string,
  selection: readonly [number, number],
  mode: SvxEscapement,
): boolean {
  const checked = GetAttrState(input, selection, mode);
  if (checked === undefined) return false;
  input
    .EnsureEditEngine(doc, draft)
    .SetEscapement(...selection, checked ? SvxEscapement.Off : mode);
  input.SetModified();
  return true;
}
