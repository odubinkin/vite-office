/** @fileoverview Ports registered body-text join flags and preparation from pinned sw/source/core/doc/docedt.cxx. */
import type { SwDocStat } from "./docstat";
import { CountWords } from "../txtnode/txtedt";
import type { SwPaM, SwPosition } from "../crsr/pam";
import { SwEndNode, type SwNode } from "../docnode/node";
import { SwTextNode } from "../txtnode/ndtxt";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RES_BREAK, RES_CHRATR_BEGIN, RES_CHRATR_END, RES_PAGEDESC } from "../../../inc/hintids";

/** Normalizes native deletion direction and selects the surviving boundary. @param range - Actual selection. @returns Join and previous-survivor flags. */
export function sw_GetJoinFlags(range: SwPaM): { joinText: boolean; joinPrev: boolean } {
  if (range.GetPoint().GetNode() === range.GetMark().GetNode())
    return { joinText: false, joinPrev: false };
  const start = range.Start(),
    end = range.End(),
    first = start.GetNode(),
    last = end.GetNode();
  if (!(first instanceof SwTextNode) || !(last instanceof SwTextNode))
    return { joinText: false, joinPrev: false };
  let exchange = start === range.GetPoint();
  if (start.GetContentIndex() === 0 && last.Len() !== end.GetContentIndex()) exchange = !exchange;
  if (exchange) range.Exchange();
  return { joinText: true, joinPrev: range.GetPoint() === start };
}

/** Identifies the transparent named section sentinels in native text deletion. @param node - Node in the selected interval. @returns Whether this is a named section boundary. */
export function IsNamedSectionBoundary(node: SwNode): boolean {
  return (
    node.GetSectionNode() !== null ||
    (node instanceof SwEndNode && node.StartOfSectionNode().GetSectionNode() !== null)
  );
}

/** Admits text endpoints in one owner with any complete named sections between them. @param first - Leading position. @param last - Trailing position. @returns Original selected nodes or undefined at an unsupported structural barrier. */
export function GetDeleteAndJoinNodes(first: SwPosition, last: SwPosition): SwNode[] | undefined {
  const start = first.GetNode(),
    end = last.GetNode();
  if (
    !start.GetTextNode() ||
    !end.GetTextNode() ||
    start.GetNodes() !== end.GetNodes() ||
    start.StartOfSectionNode() !== end.StartOfSectionNode()
  )
    return undefined;
  const selected = start
    .GetNodes()
    .entries()
    .slice(first.GetNodeIndex(), last.GetNodeIndex() + 1);
  return selected.every(
    /** Checks the native model families allowed within this splice. @param node - Original document node. @returns Whether text or a named section boundary. */
    (node) => node.GetTextNode() !== null || IsNamedSectionBoundary(node),
  )
    ? selected
    : undefined;
}

/** Joins the next registered body text node using native survivor and direct-property preparation. Actual CutImpl/InsertHint ownership and nontext graph families remain unverified. @param range - Corrected point at the first boundary. @param joinPrev - Whether the trailing node survives. @returns Whether text nodes joined. */
export function sw_JoinText(range: SwPaM, joinPrev: boolean): boolean {
  const first = range.GetPoint().GetNode();
  if (!(first instanceof SwTextNode)) return false;
  const nodes = first.GetNodes(),
    last = nodes.at(first.GetIndex() + 1);
  if (!(last instanceof SwTextNode)) return false;
  if (!joinPrev) {
    PrepareJoinNext(first, last);
    first.JoinNext();
    return true;
  }
  last.ResetAttr([RES_BREAK, RES_PAGEDESC]);
  const direct = first.GetpSwAttrSet();
  if (direct !== undefined) {
    const breaks = new SfxItemSet(first.GetDoc().GetAttrPool(), [[RES_PAGEDESC, RES_BREAK]]);
    breaks.PutSet(direct);
    if (breaks.Count() !== 0) last.SetAttr(breaks);
  }
  first.FormatToTextAttr(last);
  last.JoinPrev();
  return true;
}

/** Prepares the surviving paragraph's direct attributes as in sw_JoinText. @param first - Surviving node. @param last - Joined node. @returns Nothing. */
export function PrepareJoinNext(first: SwTextNode, last: SwTextNode): void {
  if (first.Len() !== 0) {
    last.FormatToTextAttr(first);
    return;
  }
  first.ResetAttr(RES_CHRATR_BEGIN, RES_CHRATR_END - 1);
  const direct = last.GetpSwAttrSet();
  if (direct === undefined) return;
  const items = new SfxItemSet(first.GetDoc().GetAttrPool(), [
    [RES_CHRATR_BEGIN, RES_CHRATR_END - 1],
  ]);
  try {
    items.PutSet(direct);
    first.SetAttr(items);
  } finally {
    items.Dispose();
  }
}

/** Accumulates the original document range into native statistics, clipping the outer text nodes. @param start - Ordered leading position. @param end - Ordered trailing position. @param stat - Native counter accumulator. @returns Nothing. */
export function CountWordsInRange(start: SwPosition, end: SwPosition, stat: SwDocStat): void {
  if (start.compare(end) >= 0) return;
  const first = start.GetNodeIndex();
  const last = end.GetNodeIndex();
  const nodes = start.GetNode().GetNodes();
  for (let index = first; index <= last; ++index) {
    const node = nodes.at(index).GetTextNode();
    if (!node) continue;
    const from = index === first ? start.GetContentIndex() : 0;
    const to = index === last ? end.GetContentIndex() : node.Len();
    if (index !== last || to > from) CountWords(node, stat, from, to);
  }
}
