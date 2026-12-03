/** @fileoverview SwDoc::ResetAttrs for the native ranges used when rejecting formatting changes. */
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  RES_PARATR_BEGIN,
  RES_FRMATR_END,
  WRITER_TEXT_NODE_WHICH_RANGES,
} from "../../../inc/hintids";
import type { SwPaM } from "../crsr/pam";
import type { SwTextNode } from "../txtnode/ndtxt";
import { getTextFormatCollNodes, resetTextFormatCollAttributes } from "./docfmt";

/** Resets direct attributes and hints across the original marked interval. @param range - Original format redline endpoints, including an equal marked pair. @returns Nothing. */
export function ResetAttrs(range: SwPaM): void {
  const first = range.Start(),
    last = range.End();
  const firstNode = first.GetNode().GetTextNode(),
    lastNode = last.GetNode().GetTextNode();
  if (!firstNode || !lastNode) return;
  const firstOffset = first.GetContentIndex(),
    lastOffset = last.GetContentIndex();
  const convertFirst = firstOffset !== 0;
  const convertLast = lastOffset !== lastNode.Len() && (!convertFirst || firstNode !== lastNode);
  if (convertFirst && firstNode.GetpSwAttrSet()?.Count()) firstNode.FormatToTextAttr(firstNode);
  if (convertLast && lastNode.GetpSwAttrSet()?.Count()) lastNode.FormatToTextAttr(lastNode);

  // The source probes for complete paragraphs, then starts the node reset at the
  // original start node even when the first paragraph is only partially selected.
  const completeStart = first.GetNodeIndex() + Number(convertFirst);
  const completeEnd = last.GetNodeIndex() + Number(lastOffset === lastNode.Len());
  const doc = firstNode.GetDoc();
  const nodes = getTextFormatCollNodes(doc, range);
  for (const node of nodes) {
    if (completeStart < completeEnd && node.GetIndex() < completeEnd)
      resetTextFormatCollAttributes(node);
  }
  for (const node of nodes) {
    const start = node === firstNode ? firstOffset : 0;
    const end = node === lastNode ? lastOffset : node.Len();
    node.RstTextAttr(start, end - start);
  }
  doc.GetDocumentStateManager().SetModified();
}

/** Resets the source paragraph/frame ranges without resetting character hints. @param node - First paragraph of the formatting redline. @returns Nothing. */
export function ResetParagraphAttrs(node: SwTextNode): void {
  const doc = node.GetDoc();
  const direct = node.GetpSwAttrSet();
  if (direct?.Count()) {
    // ResetAttrs receives an unmarked point at the end of this paragraph.
    node.FormatToTextAttr(node);
    const reset = new SfxItemSet(doc.GetAttrPool(), WRITER_TEXT_NODE_WHICH_RANGES);
    try {
      for (const item of node.GetpSwAttrSet()?.entries() ?? []) {
        const which = item.Which();
        if (RES_PARATR_BEGIN <= which && which < RES_FRMATR_END) reset.Put(item);
      }
      if (reset.Count()) resetTextFormatCollAttributes(node, reset);
    } finally {
      reset.Dispose();
    }
  }
  doc.GetDocumentStateManager().SetModified();
}
