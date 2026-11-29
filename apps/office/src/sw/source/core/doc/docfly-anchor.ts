/** @fileoverview Applies native fly anchor and in-content marker changes from docfly.cxx. */
import { VertOrientation as V } from "../../../../offapi/com/sun/star/text/VertOrientation";
import type { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds as A } from "../../../../svx/inc/swframetypes";
import type { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatFlyCnt } from "../../../inc/fmtflcnt";
import { RES_VERT_ORIENT } from "../../../inc/hintids";
import { SwTextFlyCnt } from "../../../inc/txtflcnt";
import type { SwNode } from "../docnode/node";
import type { SwFlyFrameFormat, SwFrameFormat } from "../layout/atrfrm";
import { MAX_HINTS } from "../txtnode/thints-nesting";

/** Checks the actual chain of owning fly formats before a new anchor is installed. @param format - Moving fly. @param target - Proposed anchor node. @returns Whether the anchor would enter a cyclic fly chain. */
export function IsFlyAnchorCycle(format: SwFlyFrameFormat, target: SwNode): boolean {
  const visited = new Set<SwFrameFormat>([format]);
  for (let owner = target.GetFlyFormat(); owner;) {
    if (visited.has(owner)) return true;
    visited.add(owner);
    owner = owner.GetAnchor().GetAnchorNode()?.GetFlyFormat();
  }
  return false;
}

/** Applies or restores a fly's anchor and original inline marker. @param format - Connected fly owner. @param anchor - Target native anchor. @param items - Other admitted format attributes. @param restore - Restore exact recorded formatting rather than converting inline orientation. @returns Whether the anchor exchange succeeded. */
export function ApplyFlyFrameAnchor(
  format: SwFlyFrameFormat,
  anchor: SwFormatAnchor,
  items: SfxItemSet,
  restore = false,
): boolean {
  const doc = format.GetDoc();
  const old = format.GetAnchor();
  const current = old.GetAnchorId();
  const oldNode = old.GetAnchorNode();
  const next = anchor.GetAnchorId();
  const target = anchor.GetAnchorNode();
  const text = target?.GetTextNode();
  const offset = anchor.GetAnchorContentOffset();
  if (
    (target &&
      (IsFlyAnchorCycle(format, target) ||
        target.GetDoc() !== doc ||
        doc.GetNodes().indexOfOrUndefined(target) === undefined)) ||
    (next === A.FLY_AT_PAGE ? anchor.GetPageNum() === 0 : !target) ||
    ((next === A.FLY_AS_CHAR || next === A.FLY_AT_CHAR) &&
      (!text || !Number.isInteger(offset) || offset < 0 || offset > text.Len())) ||
    (next === A.FLY_AT_FLY &&
      (!target || target.FindFlyStartNode() !== target || !target.GetFlyFormat()))
  )
    return false;

  const oldText = current === A.FLY_AS_CHAR ? old.GetAnchorNode()?.GetTextNode() : undefined;
  const oldOffset = old.GetAnchorContentOffset();
  const hint = oldText?.GetpSwpHints()?.GetTextAttrForCharAt(oldOffset);
  if (
    current === A.FLY_AS_CHAR &&
    (!(hint instanceof SwTextFlyCnt) || hint.GetAttr().GetFrameFormat() !== format)
  )
    return false;

  if (
    next === A.FLY_AS_CHAR &&
    text &&
    text !== oldText &&
    (text.GetSpaceLeft() === 0 || BigInt(text.GetpSwpHints()?.Count() ?? 0) >= MAX_HINTS)
  )
    return false;

  if (hint instanceof SwTextFlyCnt && oldText) {
    hint.GetAttr().SetFlyFormat();
    oldText.EraseText(oldOffset, 1);
  }

  if (next === A.FLY_AS_CHAR) anchor.GetContentAnchor()?.nContent.SetAffinity("before");
  format.SetFormatAttr(anchor);

  if (next === A.FLY_AS_CHAR && text) {
    // The live anchor indexes must remain on the marker while it is inserted.
    const inserted = new SwTextFlyCnt(new SwFormatFlyCnt(format), anchor.GetAnchorContentOffset());
    if (!text.InsertHint(inserted))
      throw new Error("Admitted Writer fly marker could not be inserted.");
    format.GetAnchor().GetContentAnchor()?.nContent.SetAffinity("after");
    if (!restore && !items.GetItemIfSet(RES_VERT_ORIENT, false)) {
      const vertical = format.GetVertOrient().Clone();
      const converted = inlineOrientation(vertical.GetVertOrient());
      if (converted !== undefined) {
        vertical.SetVertOrient(converted);
        items.MergeRange(RES_VERT_ORIENT, RES_VERT_ORIENT);
        items.Put(vertical, true);
      } else vertical.Dispose();
    }
  }
  format.SetFormatAttrSet(items);

  for (const node of new Set([oldNode, target])) {
    if (node) doc.NotifyModelChange({ kind: "node-content-changed", nodeIndex: node.GetIndex() });
  }
  return true;
}

/** Maps obsolete inline automatic positioning to permitted line-relative orientation. @param orientation - Previous orientation. @returns Replacement only for original conversion branches. */
function inlineOrientation(orientation: number): V | undefined {
  switch (orientation) {
    case V.LINE_TOP:
      return V.TOP;
    case V.LINE_CENTER:
    case V.NONE:
      return V.CENTER;
    case V.LINE_BOTTOM:
      return V.BOTTOM;
    default:
      return undefined;
  }
}
