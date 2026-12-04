/** @fileoverview Adapts original single and double reference endpoints to Calc area growth. */
import type { FormulaToken } from "../../../../formula/inc/token";
import type { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScComplexRefData, type ScSingleRefData } from "../../../inc/refdata";
import { ScRefUpdateRes } from "../inc/refupdat";
import { ScRefUpdate } from "./refupdat";
import {
  ScDoubleRefToken,
  ScExternalDoubleRefToken,
  ScExternalSingleRefToken,
  ScSingleRefToken,
} from "./token.references";

/** Tests the original absolute-name requirements for one endpoint. @param reference - Native endpoint. @returns Whether row, column and any explicit sheet are absolute. */
function IsAbsoluteReference(reference: ScSingleRefData): boolean {
  return (
    !reference.IsColRel() &&
    !reference.IsRowRel() &&
    (!reference.IsFlag3D() || !reference.IsTabRel())
  );
}

/** Grows the original token while retaining its single or double reference type. @param token - Formula or name token. @param doc - Workbook. @param position - Reference origin. @param area - Growth source. @param x - Added columns. @param y - Added rows. @param absoluteOnly - Whether the owner requires absolute references. @returns Whether native growth reported a change. */
export function GrowReference(
  token: FormulaToken,
  doc: ScDocument,
  position: ScAddress,
  area: ScRange,
  x: number,
  y: number,
  absoluteOnly = false,
): boolean {
  let single: ScSingleRefData | undefined;
  let reference: ScComplexRefData;
  if (token instanceof ScSingleRefToken || token instanceof ScExternalSingleRefToken) {
    single = token.GetSingleRef();
    reference = new ScComplexRefData();
    reference.Ref1.assign(single);
    reference.Ref2.assign(single);
  } else if (token instanceof ScDoubleRefToken || token instanceof ScExternalDoubleRefToken)
    reference = token.GetDoubleRef();
  else return false;
  if (
    absoluteOnly &&
    (!IsAbsoluteReference(reference.Ref1) || !IsAbsoluteReference(reference.Ref2))
  )
    return false;
  const absolute = reference.toAbs(doc, position);
  if (ScRefUpdate.UpdateGrow(area, x, y, absolute) === ScRefUpdateRes.UR_NOTHING) return false;
  reference.SetRange(doc.GetSheetLimits(), absolute, position);
  single?.assign(reference.Ref1);
  return true;
}
