/** @fileoverview Native text fly anchors and represented content-frame placement from flycnt.cxx. */
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import type { SwDoc } from "../doc/doc";
import type { SwGrfNode } from "../graphic/ndgrf";
import { SwTableNode, type SwStartNode } from "../docnode/node";
import { RelOrientation } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import type { SwTextFrame } from "../text/txtfrm";
import type { SwTextNode } from "../txtnode/ndtxt";
import { GetLayoutFlyAnchor } from "./frmtool";
import { SwFlyFrameFormat } from "./atrfrm";

/** Actual text frame content bound to its native anchor. */
export type BoundTextFrame = Readonly<{
  format: SwFlyFrameFormat;
  content: readonly (SwTextNode | SwTableNode)[];
}>;
/** Native export frame sets indexed by their actual text owner. */
export type BoundTextFrames = ReadonlyMap<SwTextNode, readonly BoundTextFrame[]>;

/** Collects native text frame formats by their actual anchored Writer paragraph. @param document - Native Writer model. @param includeInline - Includes formats occupying a native text marker. @param skipHidden - Filters section visibility for layout. @returns Bound frame sets. */
export function CollectTextFlyFrames(
  document: SwDoc,
  includeInline = false,
  skipHidden = false,
): BoundTextFrames {
  const anchored = new Map<SwTextNode, BoundTextFrame[]>();
  for (const format of document.GetSpzFrameFormats()) {
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const anchor = format.GetAnchor();
    const owner = anchor.GetAnchorNode()?.GetTextNode();
    const start = format.GetContent().GetContentIdx()?.GetNode();
    if (
      !owner ||
      (skipHidden && owner.IsInHiddenSection()) ||
      !start?.IsStartNode() ||
      document.nodes.at(start.GetIndex() + 1).GetGrfNode() !== null ||
      (anchor.GetAnchorId() !== RndStdIds.FLY_AT_PARA &&
        anchor.GetAnchorId() !== RndStdIds.FLY_AT_CHAR &&
        !(includeInline && anchor.GetAnchorId() === RndStdIds.FLY_AS_CHAR))
    )
      continue;
    const frames = anchored.get(owner) ?? [];
    frames.push({ format, content: document.nodes.GetSectionContent(start, skipHidden) });
    anchored.set(owner, frames);
  }
  return anchored;
}

/** Collects page-registered flies independently of document text. @param document - Native Writer model. @param skipHidden - Filters section visibility for layout. @returns Bound objects by one-based physical page. */
export function CollectPageFlyFrames(
  document: SwDoc,
  skipHidden = false,
): ReadonlyMap<number, readonly BoundFlyFrame[]> {
  const pages = new Map<number, BoundFlyFrame[]>();
  const nodes = document.GetNodes();
  for (const format of document.GetSpzFrameFormats()) {
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const anchor = format.GetAnchor();
    const page = anchor.GetPageNum();
    if (anchor.GetAnchorId() !== RndStdIds.FLY_AT_PAGE || !page) continue;
    const start = format.GetContent().GetContentIdx()?.GetNode();
    if (!start?.IsStartNode()) continue;
    const graphic = nodes.at(start.GetIndex() + 1).GetGrfNode();
    const frames = pages.get(page) ?? [];
    frames.push(
      graphic
        ? { format, graphic }
        : { format, content: nodes.GetSectionContent(start, skipHidden) },
    );
    pages.set(page, frames);
  }
  return pages;
}

/** Rebinds painted flies to the native visible text frame without changing any original anchor. @param model - Formats grouped by original text owner. @returns Visible formats grouped by layout owner. */
function AppendObjs<T extends { readonly format: SwFlyFrameFormat }>(
  model: ReadonlyMap<SwTextNode, readonly T[]>,
): ReadonlyMap<SwTextNode, readonly T[]> {
  const visible = new Map<SwTextNode, T[]>();
  for (const frames of model.values()) {
    for (const frame of frames) {
      const anchor = GetLayoutFlyAnchor(frame.format.GetAnchor());
      if (!anchor) continue;
      const occurrences = visible.get(anchor.node);
      if (occurrences) occurrences.push(frame);
      else visible.set(anchor.node, [frame]);
    }
  }
  return visible;
}

/** Collects floating text frames admitted by the current document layout. @param document - Native Writer model. @returns Text flies by visible text owner. */
export function CollectTextLayoutFlyFrames(document: SwDoc): BoundTextFrames {
  const frames = CollectTextFlyFrames(document, false, true);
  return document.GetIDocumentRedlineAccess().IsHideRedlines() ? AppendObjs(frames) : frames;
}

/** Selects the original fly anchor fragment, with a boundary character belonging to its follow. @param format - Connected native fly. @param frame - Native anchor master or follow. @returns Whether this fragment carries the anchor. */
export function IsTextFlyAnchorFrame(format: SwFlyFrameFormat, frame: SwTextFrame): boolean {
  const anchor = format.GetAnchor();
  const layout = GetLayoutFlyAnchor(anchor);
  if (layout?.node !== frame.GetTextNodeFirst()) return false;
  if (anchor.GetAnchorId() === RndStdIds.FLY_AT_PARA) return !frame.IsFollow();
  const { offset } = layout;
  return (
    offset >= frame.start && (offset < frame.end || (offset === frame.end && !frame.GetFollow()))
  );
}

/** Original embedded graphic and its connected Writer fly format. */
export type BoundGraphicFrame = Readonly<{
  format: SwFlyFrameFormat;
  graphic: SwGrfNode;
}>;

/** Collects represented raster frames by their actual text anchor, including page stories. @param document - Native document. @param includeInline - Include as-character anchors. @returns Graphic frames by anchor paragraph. */
export function CollectGraphicFlyFrames(
  document: SwDoc,
  includeInline = false,
): ReadonlyMap<SwTextNode, readonly BoundGraphicFrame[]> {
  const anchored = new Map<SwTextNode, BoundGraphicFrame[]>();
  for (const format of document.GetSpzFrameFormats()) {
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const anchor = format.GetAnchor();
    const node = anchor.GetAnchorNode()?.GetTextNode();
    const start = format.GetContent().GetContentIdx()?.GetNode();
    if (
      !node ||
      !start?.IsStartNode() ||
      (anchor.GetAnchorId() !== RndStdIds.FLY_AT_PARA &&
        anchor.GetAnchorId() !== RndStdIds.FLY_AT_CHAR &&
        !(includeInline && anchor.GetAnchorId() === RndStdIds.FLY_AS_CHAR))
    )
      continue;
    const graphic = document.nodes.at(start.GetIndex() + 1).GetGrfNode();
    if (!graphic) continue;
    const frames = anchored.get(node) ?? [];
    frames.push({ format, graphic });
    anchored.set(node, frames);
  }
  return anchored;
}

/** Collects floating graphics admitted by the current document layout. @param document - Native Writer model. @returns Graphics by visible text owner. */
export function CollectGraphicLayoutFlyFrames(
  document: SwDoc,
): ReadonlyMap<SwTextNode, readonly BoundGraphicFrame[]> {
  const frames = CollectGraphicFlyFrames(document);
  return document.GetIDocumentRedlineAccess().IsHideRedlines() ? AppendObjs(frames) : frames;
}

/** A native floating frame and the original content it paints. */
export type BoundFlyFrame = BoundTextFrame | BoundGraphicFrame;

/** Finds original frame-bound dependants indexed by the parent fly section node. @param document - Native document. @param skipHidden - Filters section visibility for layout. @returns Children in native format order. */
export function CollectFlyAtFlyFrames(
  document: SwDoc,
  skipHidden = false,
): ReadonlyMap<SwStartNode, readonly BoundFlyFrame[]> {
  const children = new Map<SwStartNode, BoundFlyFrame[]>();
  const nodes = document.GetNodes();
  for (const format of document.GetSpzFrameFormats()) {
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const anchor = format.GetAnchor();
    if (anchor.GetAnchorId() !== RndStdIds.FLY_AT_FLY) continue;
    const parent = anchor.GetAnchorNode();
    const start = format.GetContent().GetContentIdx()?.GetNode();
    if (!parent?.IsStartNode() || parent.FindFlyStartNode() !== parent || !start?.IsStartNode())
      continue;
    const graphic = nodes.at(start.GetIndex() + 1).GetGrfNode();
    const siblings = children.get(parent) ?? [];
    siblings.push(
      graphic
        ? { format, graphic }
        : { format, content: nodes.GetSectionContent(start, skipHidden) },
    );
    children.set(parent, siblings);
  }
  return children;
}

/** Finds the single table that starts and ends a fly section. @param format - Connected fly. @returns Original table node. */
export function GetFlySingleTable(format: SwFlyFrameFormat): SwTableNode | undefined {
  const start = format.GetContent().GetContentIdx()?.GetNode();
  if (!start?.IsStartNode()) return undefined;
  const first = start.GetNodes().at(start.GetIndex() + 1);
  if (first instanceof SwTableNode && first.EndOfSectionIndex() + 1 === start.EndOfSectionIndex())
    return first;
  return undefined;
}

/** Collects represented body-anchored split flies without changing table owners. @param document - Native model. @param anchored - Connected fly formats optionally borrowed from the rendering pass. @returns Original flies and their body positions. */
export function CollectSplitFlyTables(
  document: SwDoc,
  anchored = CollectTextLayoutFlyFrames(document),
) {
  const result: { format: SwFlyFrameFormat; table: SwTableNode; anchorIndex: number }[] = [];
  for (const [anchorIndex, node] of document.paragraphs.entries()) {
    for (const { format } of anchored.get(node) ?? []) {
      const anchor = format.GetAnchor();
      if (
        !format.GetFlySplit().GetValue() ||
        (anchor.GetAnchorId() !== RndStdIds.FLY_AT_PARA && GetLayoutFlyAnchor(anchor)?.offset !== 0)
      )
        continue;
      const vertical = format.GetVertOrient();
      if (
        vertical.GetVertOrient() === VertOrientation.BOTTOM &&
        vertical.GetRelationOrient() === RelOrientation.PAGE_PRINT_AREA
      )
        continue;
      const table = GetFlySingleTable(format);
      if (table) result.push({ format, table, anchorIndex });
    }
  }
  return result;
}
