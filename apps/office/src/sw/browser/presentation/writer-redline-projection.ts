/** @fileoverview Adapts native merged paragraph extents to browser text and selection coordinates. */
import { SwTableCursor } from "../../source/core/crsr/swcrsr";
import { visibleTableEndpoint } from "../editor/writer-table-endpoint";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { FontLineStyle, FontStrikeout } from "../../../tools/inc/fontenum";
import { RedlineFlags } from "../../inc/IDocumentRedlineAccess";
import type { SwRedlineData } from "../../source/core/doc/docredln";
import type { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import type { WriterCursorPosition, WriterCursorSelection } from "../editor/writer-selection-types";
import type { MergedPara } from "../../source/core/text/redlnitr";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import type { WriterParagraphProjection, WriterTextPortion } from "./writer-view-projection";

/** Default light-scheme author colors from the native ColorConfig. */
export const authorColors = [
  "#c69200",
  "#0646a2",
  "#579d1c",
  "#692b9d",
  "#c5000b",
  "#008080",
  "#8c8400",
  "#35556b",
  "#d17600",
] as const;

/** Projects the native standard redline author attributes. @param change - Original tracked change. @returns Display formatting overrides. */
function authorAttributes(change: SwRedlineData): Partial<WriterTextPortion["attributes"]> {
  const color = authorColors[change.GetAuthor() % authorColors.length] as string;
  switch (change.GetType()) {
    case RedlineType.Insert:
      return {
        color,
        underline: true,
        underlineLine: {
          style: FontLineStyle.LINESTYLE_SINGLE,
        },
      };
    case RedlineType.Delete:
      return {
        color,
        strikeout: FontStrikeout.STRIKEOUT_SINGLE,
      };
    case RedlineType.Format:
    case RedlineType.FmtColl:
    case RedlineType.ParagraphFormat:
      return { bold: true, color: "#000000" };
    default:
      return {};
  }
}

/** Overlays shown redlines at original text boundaries without changing the model's character items. @param node - Original text owner. @param portions - Normal projected portions. @returns Projected display portions. */
export function projectShownRedlines(
  node: SwTextNode,
  portions: readonly WriterTextPortion[],
): readonly WriterTextPortion[] {
  const access = node.GetDoc().GetIDocumentRedlineAccess();
  if (
    access.IsHideRedlines() ||
    (access.GetRedlineFlags() & RedlineFlags.ShowMask) !== RedlineFlags.ShowMask
  )
    return portions;
  const spans = [];
  for (const change of access.GetRedlineTable().entries()) {
    if (change.Start().GetNodeIndex() > node.GetIndex()) break;
    const bounds = change.CalcStartEnd(node);
    if (!bounds) continue;
    const data = change.GetRedlineData();
    const secondary = data.GetNext();
    const attributes = {
      ...(secondary ? authorAttributes(secondary) : {}),
      ...authorAttributes(data),
    };
    if (data.GetMovedID() !== 0) {
      attributes.color = "#008000";
      if (attributes.strikeout) attributes.strikeout = FontStrikeout.STRIKEOUT_DOUBLE;
      else {
        attributes.underline = true;
        attributes.underlineLine = { style: FontLineStyle.LINESTYLE_DOUBLE };
      }
    }
    spans.push({ bounds, attributes });
  }
  if (spans.length === 0) return portions;

  const result: WriterTextPortion[] = [];
  for (const portion of portions) {
    const start = portion.startOffset,
      end = start + portion.text.length;
    const boundaries = new Set<number>([start, end]);
    for (const {
      bounds: [low, high],
    } of spans) {
      if (start < low && low < end) boundaries.add(low);
      if (start < high && high < end) boundaries.add(high);
    }
    const offsets = [...boundaries].sort(
      /** Orders model offsets. @param left - First candidate. @param right - Second candidate. @returns Numeric order. */
      (left, right) => left - right,
    );
    for (let index = 1; index < offsets.length; index++) {
      const low = offsets[index - 1] as number,
        high = offsets[index] as number;
      const attributes = { ...portion.attributes };
      for (const { bounds, attributes: override } of spans)
        if (bounds[0] <= low && low < bounds[1]) Object.assign(attributes, override);
      if (low !== start && attributes.characterBox) attributes.joinsPreviousCharacterBox = true;
      result.push(
        Object.freeze({
          ...portion,
          attributes: Object.freeze(attributes),
          startOffset: low,
          text: portion.text.slice(low - start, high - start),
        }),
      );
    }
  }
  return Object.freeze(result);
}

/** Projects the native owner and continuation slots for each connected text frame. @param nodes - Original text owners. @param paragraphs - Original display paragraphs in model order. @param merges - Visible merges indexed by their model members. @returns Text projections in model order. */
export function projectRedlineParagraphs(
  nodes: readonly SwTextNode[],
  paragraphs: readonly WriterParagraphProjection[],
  merges: ReadonlyMap<SwTextNode, MergedPara>,
): ReadonlyMap<SwTextNode, WriterParagraphProjection> {
  const original = new Map(
    nodes.map(
      /** Indexes the original portions by model owner. @param node - Model owner. @param index - Text node order. @returns Original projection entry. */
      (node, index) => [node, paragraphs[index] as WriterParagraphProjection] as const,
    ),
  );
  if (merges.size === 0) return original;
  const visible = new Map(original);
  for (const [node, merge] of merges) {
    visible.set(
      node,
      merge.first === node
        ? projectMergedParagraph(merge, original)
        : Object.freeze({
            ...(original.get(node) as WriterParagraphProjection),
            mergedContinuation: true,
          }),
    );
  }
  return visible;
}

/** Projects the visible portions and uses the native paragraph-properties owner. @param merge - Native merged paragraph. @param paragraphs - Original paragraph projections. @returns Display paragraph with the first node's frame identity. */
function projectMergedParagraph(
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
    const visible = visibleTableEndpoint(range, position);
    const node = visible?.node ?? (position.GetNode() as SwTextNode);
    const merge = merges.get(node);
    const offset = visible?.offset ?? position.GetContentIndex();
    return {
      nodeIndex: merge?.first.GetIndex() ?? node.GetIndex(),
      offset: merge?.MapModelToView(node, offset) ?? offset,
      paragraphId: getNodeId(merge?.first ?? node),
    };
  }
  // A body anchor outside the table belongs to the shell only. Rendering
  // it as a text range would select the entire leading table in the DOM.
  const showMark =
    range.HasMark() &&
    (!(range instanceof SwTableCursor) || range.GetMark().GetNode().FindTableNode() !== null);
  return Object.freeze({
    ...(showMark ? { mark: projectPosition(range.GetMark()) } : {}),
    point: {
      ...projectPosition(range.GetPoint()),
      ...(label ? { inFrontOfLabel: true } : {}),
    },
  });
}
