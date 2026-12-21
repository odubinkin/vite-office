/** @fileoverview Maps physical Writer table endpoints to rendered paragraphs without changing the native selection. */
import type { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { SwTableCursor } from "../../source/core/crsr/swcrsr";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { SplitBoxMasters } from "../../source/core/table/swnewtable";

/** Finds the nearest visible selected paragraph for an endpoint inside a covered cell. @param range - Actual Writer range. @param position - Native point or mark. @returns Replacement visible endpoint only when the physical cell has no frame. */
export function visibleTableEndpoint(
  range: SwPaM,
  position: SwPosition,
): { node: SwTextNode; offset: number } | undefined {
  const original = position.GetNode();
  const box = original.GetTableBox();
  if (!box || box.getRowSpan() >= 1) return;
  const start = position === range.Start();
  const step = start ? 1 : -1;
  const nodes = original.GetNodes();
  const limit = (start ? range.End() : range.Start()).GetNodeIndex();
  const selected = range instanceof SwTableCursor ? range.GetSelectedBoxes() : undefined;
  for (
    let index = position.GetNodeIndex() + step;
    start ? index <= limit : index >= limit;
    index += step
  ) {
    const node = nodes.at(index).GetTextNode();
    if (!node) continue;
    const candidate = node.GetTableBox();
    if (candidate && candidate.getRowSpan() < 1) continue;
    if (selected && (!candidate || !selected.includes(candidate))) continue;
    return { node, offset: start ? 0 : node.Len() };
  }
  // A collapsed cursor after Escape may still point to a continuation.
  const table = original.FindTableNode()?.GetTable();
  const master = table && SplitBoxMasters(table, [box])[0];
  const node = master?.GetParagraphs().at(-1);
  return node ? { node, offset: node.Len() } : undefined;
}
