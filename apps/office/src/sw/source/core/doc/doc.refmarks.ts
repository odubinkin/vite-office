/** @fileoverview Visits the original Writer reference-mark hints in native node order. */
import type { SwDoc } from "./doc";
import type { SwTextRefMark } from "../txtnode/atrref";

/** Enumerates connected reference marks in the original hint order. @param doc - Active Writer document. @returns Borrowed attached hints. */
export function* ForEachRefMark(doc: SwDoc): IterableIterator<SwTextRefMark> {
  for (const node of doc.GetNodes().entries())
    yield* node.GetTextNode()?.GetpSwpHints()?.GetReferenceMarks() ?? [];
}
