/** @fileoverview Adapts native merged paragraph extents to browser text and selection coordinates. */
import type { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import type { WriterCursorPosition, WriterCursorSelection } from "../editor/writer-selection-types";
import type { MergedPara } from "../../source/core/text/redlnitr";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import type { WriterParagraphProjection, WriterTextPortion } from "./writer-view-projection";

/** Projects the visible portions and uses the native paragraph-properties owner. @param merge - Native merged paragraph. @param paragraphs - Original paragraph projections. @returns Display paragraph with the first node's frame identity. */
export function projectMergedParagraph(
  merge: MergedPara,
  paragraphs: ReadonlyMap<SwTextNode, WriterParagraphProjection>,
): WriterParagraphProjection {
  const first = paragraphs.get(merge.first) as WriterParagraphProjection;
  const properties = paragraphs.get(merge.paragraphProperties) as WriterParagraphProjection;
  const runs: WriterTextPortion[] = [];
  let viewOffset = 0;
  for (const extent of merge.extents) {
    for (const run of paragraphs.get(extent.node)?.runs ?? []) {
      const start = Math.max(extent.start, run.startOffset);
      const end = Math.min(extent.end, run.startOffset + run.text.length);
      if (start >= end) continue;
      runs.push(
        Object.freeze({
          ...run,
          startOffset: viewOffset + start - extent.start,
          text: run.text.slice(start - run.startOffset, end - run.startOffset),
        }),
      );
    }
    viewOffset += extent.end - extent.start;
  }
  return Object.freeze({
    ...properties,
    id: first.id,
    nodeIndex: first.nodeIndex,
    runs: Object.freeze(runs),
    text: merge.text,
  });
}

/** Converts the oriented native range to visible browser positions. @param range - Original registered range. @param label - Whether the caret precedes a label. @param merges - Visible merges by text node. @param getNodeId - Browser paragraph identity. @returns Browser selection. */
export function projectWriterSelection(
  range: SwPaM,
  label: boolean,
  merges: ReadonlyMap<SwTextNode, MergedPara>,
  getNodeId: (node: SwTextNode) => string,
): WriterCursorSelection {
  /** Projects one endpoint, keeping the model coordinate on ordinary frames. @param position - Original model position. @returns Browser coordinate. */
  function projectPosition(position: SwPosition): WriterCursorPosition {
    const node = position.GetNode() as SwTextNode;
    const merge = merges.get(node);
    const offset = position.GetContentIndex();
    return {
      nodeIndex: merge?.first.GetIndex() ?? position.GetNodeIndex(),
      offset: merge?.MapModelToView(node, offset) ?? offset,
      paragraphId: getNodeId(merge?.first ?? node),
    };
  }
  return Object.freeze({
    ...(range.HasMark() ? { mark: projectPosition(range.GetMark()) } : {}),
    point: {
      ...projectPosition(range.GetPoint()),
      ...(label ? { inFrontOfLabel: true } : {}),
    },
  });
}
