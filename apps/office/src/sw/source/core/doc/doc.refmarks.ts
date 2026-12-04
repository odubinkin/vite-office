/** @fileoverview Visits the original Writer reference-mark hints in native node order. */
import type { SwDoc } from "./doc";
import { SwUpdateAttr, UpdateAttrHint } from "../../../inc/hints";
import { DestroyTextNodeAttribute } from "../txtnode/thints-insert";
import type { SwFormatRefMark, SwTextRefMark } from "../txtnode/atrref";

/** Enumerates connected reference marks in the original hint order. @param doc - Active Writer document. @returns Borrowed attached hints. */
export function* ForEachRefMark(doc: SwDoc): IterableIterator<SwTextRefMark> {
  for (const node of doc.GetNodes().entries())
    yield* node.GetTextNode()?.GetpSwpHints()?.GetReferenceMarks() ?? [];
}

/** Deletes the connected native mark while retaining the actual text covered by a range. @param reference - Original attached format item. @returns Whether a mark was removed. */
export function DeleteFormatRefMark(reference: SwFormatRefMark): boolean {
  const hint = reference.GetTextRefMark();
  const node = hint?.GetTextNode();
  const hints = node?.GetpSwpHints();
  if (!hint || !node || !hints) return false;
  if (hint.HasDummyChar()) {
    node.EraseText(hint.GetStart(), 1);
  } else {
    hints.DeleteAtPos(hints.GetIndexOf(hint));
    const update = new SwUpdateAttr(hint.GetStart(), hint.GetAnyEnd(), hint.Which());
    DestroyTextNodeAttribute(hint);
    node.TryDeleteSwpHints();
    node.TriggerNodeUpdate(new UpdateAttrHint(undefined, update));
  }
  return true;
}
