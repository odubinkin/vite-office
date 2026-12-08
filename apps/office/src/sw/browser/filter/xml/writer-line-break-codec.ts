/** @fileoverview Transfers clearing line-break points on Writer's document graph. */
import { SwFormatLineBreak, SwLineBreakClear } from "../../../inc/formatlinebreak";
import { CH_TXTATR_NEWLINE } from "../../../inc/hintids";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwTextLineBreak } from "../../../source/core/txtnode/attrlinebreak";
import type { SwTextNode } from "../../../source/core/txtnode/ndtxt";

/** Primitive clear value at its original LF in a Writer graph. */
export interface WriterLineBreakRecord {
  readonly offset: number;
  readonly clear: SwLineBreakClear;
}

/** Records the native points. Plain LF text already travels in the node string. @param node - Source paragraph. @returns Portable line breaks. */
export function encodeLineBreaks(node: SwTextNode): readonly WriterLineBreakRecord[] {
  return (node.GetpSwpHints()?.GetLineBreaks() ?? []).map(
    /** Transfers a native line break. @param hint - Attached line break. @returns Portable point. */
    (hint) => ({ offset: hint.GetStart(), clear: hint.GetAttr().GetValue() }),
  );
}

/** Restores the native points on the transported LF characters. @param node - Restored paragraph. @param records - Portable line breaks. @returns Nothing. */
export function decodeLineBreaks(
  node: SwTextNode,
  records: readonly WriterLineBreakRecord[] | undefined,
): void {
  if (records === undefined) return;
  if (!Array.isArray(records)) throw new Error("Stored Writer line breaks are invalid.");
  for (const record of records as readonly WriterLineBreakRecord[]) {
    if (
      !record ||
      !Number.isInteger(record.offset) ||
      node.GetText().charAt(record.offset) !== CH_TXTATR_NEWLINE ||
      !Number.isInteger(record.clear) ||
      record.clear < SwLineBreakClear.NONE ||
      record.clear > SwLineBreakClear.ALL
    )
      throw new Error("Stored Writer line break is invalid.");
    const hint = new SwTextLineBreak(new SwFormatLineBreak(record.clear), record.offset);
    if (!node.InsertHint(hint, SetAttrMode.NOTXTATRCHR))
      throw new Error("Stored Writer line break could not be attached.");
  }
}
