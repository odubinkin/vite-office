/** @fileoverview ScInputHandler validation admission and source error responses. */
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import type { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { GetCellValidation } from "../../core/data/documen3";
import { ScValidErrorStyle } from "../../core/data/validat";

/** Stop, Warning and Information presentations with the stored error strings. */
export interface ScValidityAlert {
  readonly style: ScValidErrorStyle.Stop | ScValidErrorStyle.Warning | ScValidErrorStyle.Info;
  readonly title: string;
  readonly message: string;
}

/** Returns the native admission or the alert that will resolve it. @param doc - Workbook. @param pos - Original edit cell. @param input - Edited text. @returns Admission, silent rejection or modal request. */
export function CheckInputValidation(
  doc: ScDocument,
  pos: ScAddress,
  input: OUStringConstReference,
): boolean | ScValidityAlert {
  const rule = GetCellValidation(doc, pos);
  if (!rule) return true;
  const [show, title, message, style] = rule.GetErrMsg();
  if (!show || rule.IsDataValid(input, pos)) return true;
  if (style === ScValidErrorStyle.None || style === ScValidErrorStyle.Macro) return false;
  return { style, title: title || "Vite Office Calc", message: message || "Invalid value." };
}
