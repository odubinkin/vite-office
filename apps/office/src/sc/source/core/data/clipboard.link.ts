/** @fileoverview Creates the original clipboard link formula from an absolute sheet reference. */
import type { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScFormulaCell } from "../../../inc/formulacell";
import { ScSingleRefData } from "../../../inc/refdata";
import { ScTokenArray } from "../../../inc/tokenarray";

/** Creates the native sheet-qualified formula cell without parsing or resolving through clipboard values. @param doc - Formula owner. @param source - Original worksheet address. @param destination - Formula position. @returns Owned formula cell. */
export function CreateClipboardLink(
  doc: ScDocument,
  source: ScAddress,
  destination: ScAddress,
): ScFormulaCell {
  const reference = new ScSingleRefData();
  reference.InitAddress(source);
  reference.SetFlag3D(true);
  const code = new ScTokenArray(doc);
  code.AddSingleReference(reference);
  return new ScFormulaCell(doc, destination, code);
}
