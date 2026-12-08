/** @fileoverview Retains the native identity and section of a removed anchored frame. */
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwPosition } from "../crsr/pam";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { SwTableNode, type SwNode, type SwStartNode } from "../docnode/node";
import { goNext } from "../docnode/nodes.navigation";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwFormatContent } from "../../../inc/fmtcntnt";
import { SwFormatFlyCnt } from "../../../inc/fmtflcnt";
import { SwTextFlyCnt } from "../../../inc/txtflcnt";
import { RES_ANCHOR, RES_CNTNT } from "../../../inc/hintids";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwFlyFrameFormat } from "../layout/atrfrm";

/** Finds the complete native fly section while validating the direct content owners. @param format - Connected fly. @param allowGraphic - Whether the caller retains rather than moves graphics. @returns Connected section or undefined. */
function GetFlySection(format: SwFlyFrameFormat, allowGraphic: boolean): SwStartNode | undefined {
  const start = format.GetContent().GetContentIdx()?.GetNode();
  if (!start?.IsStartNode() || start.GetStartNodeType() !== SwStartNodeType.SwFlyStartNode)
    return undefined;
  const end = start.EndOfSectionIndex();
  for (let index = start.GetIndex() + 1; index < end; index++) {
    const node = start.GetNodes().at(index);
    if (node.StartOfSectionNode() !== start) return undefined;
    if (node instanceof SwTableNode) {
      index = node.EndOfSectionIndex();
      if (index >= end) return undefined;
    } else if (!node.IsTextNode() && (!allowGraphic || !node.GetGrfNode())) return undefined;
  }
  return start;
}

/** Borrows a represented floating section admitted by delete history. @param format - Live floating format. @returns Original section or undefined. */
export function GetUndoFlySection(format: SwFlyFrameFormat): SwStartNode | undefined {
  const start = GetFlySection(format, true);
  if (!start) return undefined;
  const first = start.GetIndex() + 1;
  const end = start.EndOfSectionIndex();
  const doc = format.GetDoc();
  /** Checks the saved section's interior. @param index - Live node index. @returns Whether this section owns the node. */
  function inside(index: number): boolean {
    return first <= index && index < end;
  }
  for (const candidate of doc.GetSpzFrameFormats()) {
    const index = candidate.GetAnchor().GetAnchorNode()?.GetIndex();
    if (index !== undefined && (index === start.GetIndex() || inside(index))) return undefined;
  }
  for (const mark of doc.GetIDocumentMarkAccess().GetAllMarks())
    if (inside(mark.GetMarkStart().GetNodeIndex()) || inside(mark.GetMarkEnd().GetNodeIndex()))
      return undefined;
  return start;
}

/** Resolves the original connected text range and live native destination for UnfloatFrame. @param format - Selected text fly. @returns Native move boundaries or absence. */
export function GetUnfloatFlySource(format: SwFlyFrameFormat):
  | Readonly<{
      first: SwNode;
      destination: SwTextNode;
    }>
  | undefined {
  const start = GetFlySection(format, false);
  const anchor = format.GetAnchor().GetAnchorNode();
  if (!start || !anchor || !format.GetDoc().GetSpzFrameFormats().IsAlive(format)) return undefined;
  const nodes = start.GetNodes();
  const first = nodes.at(start.GetIndex() + 1);
  const last = start.EndOfSectionNode();
  if (first === last) return undefined;
  // A frame-bound child needs the source reanchoring phase before its owner can be removed.
  for (const candidate of format.GetDoc().GetSpzFrameFormats())
    if (candidate.GetAnchor().GetAnchorNode() === start) return undefined;
  const destination = GetFlyAnchorText(anchor);
  if (
    !destination ||
    (start.GetIndex() <= destination.GetIndex() && destination.GetIndex() <= last.GetIndex())
  )
    return undefined;
  return { first, destination };
}

/** Resolves an anchor's surviving text, including the first content of a parent fly. @param anchor - Actual original anchor node. @returns Outside text node, if available. */
function GetFlyAnchorText(anchor: SwNode): SwTextNode | undefined {
  const text = anchor.GetTextNode();
  if (text) return text;
  if (!anchor.IsStartNode()) return undefined;
  const point = new SwPosition(anchor);
  try {
    const next = goNext(point.nNode);
    return next?.FindFlyStartNode() === anchor ? (next.GetTextNode() ?? undefined) : undefined;
  } finally {
    point.Dispose();
  }
}

/** Native subset of SwUndoFlyBase and SwUndoDelLayFormat, embedded by the fly history entry. */
export class SwUndoDelLayFormat {
  private readonly sectionPosition: number;
  private readonly nodePosition: number | undefined;
  private readonly pageNumber: number;
  private readonly contentPosition: number;
  private readonly anchorType: RndStdIds;
  private sectionId: number | undefined;

  /** Moves the format and its section into Writer undo ownership. @param source - Covered inline point or floating format. @returns Deletion history. */
  constructor(source: SwTextFlyCnt | SwFlyFrameFormat) {
    const hint = source instanceof SwTextFlyCnt ? source : undefined;
    const format = source instanceof SwTextFlyCnt ? source.GetAttr().GetFrameFormat() : source;
    if (!(format instanceof SwFlyFrameFormat))
      throw new Error("Writer fly history requires a fly format.");
    const section = hint?.GetGraphicSection() ?? GetUndoFlySection(format);
    const anchor = format.GetAnchor();
    const node = anchor.GetAnchorNode();
    this.pageNumber = anchor.GetPageNum();
    if (!section || (!node && !this.pageNumber))
      throw new Error("Writer fly history requires an anchored fly section.");
    this.format = format;
    this.anchorType = anchor.GetAnchorId();
    this.contentPosition = anchor.GetAnchorContentOffset();
    const doc = format.GetDoc();
    const nodes = section.GetNodes();
    this.sectionPosition = section.GetIndex();
    format.ResetFormatAttr(RES_CNTNT);
    this.sectionId = doc
      .GetUndoManager()
      .GetUndoNodes()
      .RetainSection(
        nodes.DetachFlySection(
          section,
          node ? GetFlyAnchorText(node) : undefined,
          this.contentPosition,
        ),
      );
    this.nodePosition = node?.GetIndex();
    if (hint) {
      hint.GetAttr().SetFlyFormat();
      node?.GetTextNode()?.EraseText(this.contentPosition, 1);
    }
    format.ResetFormatAttr(RES_ANCHOR);
    doc.GetSpzFrameFormats().erase(format);
  }

  private readonly format: SwFlyFrameFormat;

  /** Restores the original special format, graphic section, and inline marker. @param retainedMarker - Existing marker for a caption wrapper. @returns Nothing. */
  Restore(retainedMarker?: SwFormatFlyCnt): void {
    const id = this.sectionId;
    if (id === undefined) return;
    const doc = this.format.GetDoc();
    const nodes = doc.GetNodes();
    const node = this.nodePosition === undefined ? undefined : nodes.at(this.nodePosition);
    const section = doc.GetUndoManager().GetUndoNodes().TakeSection(id);
    const start = section[0];
    if (!start?.IsStartNode()) throw new Error("Writer fly history requires a section start.");
    doc.GetSpzFrameFormats().push_back(this.format);
    nodes.RestoreFlySection(this.sectionPosition, section);
    const content = new SwFormatContent(start);
    try {
      this.format.SetFormatAttr(content);
    } finally {
      content.Dispose();
    }
    if (this.anchorType === RndStdIds.FLY_AS_CHAR && !retainedMarker) {
      const hint = new SwTextFlyCnt(new SwFormatFlyCnt(this.format), this.contentPosition);
      const text = node?.GetTextNode();
      if (!text) throw new Error("Writer inline history requires a text anchor.");
      text.InsertHint(hint, SetAttrMode.NOHINTEXPAND);
    } else {
      const position = node ? new SwPosition(node, this.contentPosition) : undefined;
      const anchor = new SwFormatAnchor(this.anchorType, this.pageNumber);
      try {
        if (position) anchor.SetAnchor(position);
        this.format.SetFormatAttr(anchor);
      } finally {
        anchor.Dispose();
        position?.Dispose();
      }
    }
    retainedMarker?.SetFlyFormat(this.format);
    this.sectionId = undefined;
  }

  /** Releases both detached owners when the history is discarded. @returns Nothing. */
  Dispose(): void {
    if (this.sectionId === undefined) return;
    this.format.GetDoc().GetUndoManager().GetUndoNodes().Release(this.sectionId);
    this.format.Dispose();
    this.sectionId = undefined;
  }
}

/** Finds the exact native floating format or inline marker admitted by layout undo. @param format - Selected frame. @returns Current deletion source. */
export function GetFlyDeletionSource(
  format: SwFlyFrameFormat,
): SwTextFlyCnt | SwFlyFrameFormat | undefined {
  if (!format.GetDoc().GetSpzFrameFormats().IsAlive(format) || !GetUndoFlySection(format))
    return undefined;
  const anchor = format.GetAnchor();
  const target = anchor.GetAnchorNode();
  if (anchor.GetAnchorId() === RndStdIds.FLY_AT_PAGE)
    return anchor.GetPageNum() ? format : undefined;
  if (anchor.GetAnchorId() === RndStdIds.FLY_AT_FLY)
    return target?.IsStartNode() && target.FindFlyStartNode() === target ? format : undefined;
  const node = target?.GetTextNode();
  if (!node) return undefined;
  if (anchor.GetAnchorId() !== RndStdIds.FLY_AS_CHAR) return format;
  const hint = node.GetpSwpHints()?.GetTextAttrForCharAt(anchor.GetAnchorContentOffset());
  return hint?.GetAttr().GetFrameFormat() === format ? hint : undefined;
}
