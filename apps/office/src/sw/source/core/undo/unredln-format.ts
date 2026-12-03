/** @fileoverview Attribute history nested inside native Writer redline rejection. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwPaM, SwPosition } from "../crsr/pam";
import { ResetAttrs, ResetParagraphAttrs } from "../doc/docfmt-reset";
import { getTextFormatCollNodes } from "../doc/docfmt";
import type { SwRangeRedline } from "../doc/docredln";
import { SwpHints } from "../txtnode/ndhints";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";

/** Restorable paragraph values affected by native ResetAttrs and the previous-format payload. */
interface RedlineFormatHistory {
  readonly node: SwTextNode;
  readonly style: ReturnType<SwTextNode["GetParagraphStyle"]>;
  readonly items: SfxItemSet | undefined;
  readonly hints: SwpHints;
  readonly emptyListStyle: boolean;
}

/** Owns the formatting mutations that accompany the native rejection of a redline. */
export class SwUndoRejectRedlineFormat {
  private readonly history: readonly RedlineFormatHistory[];

  /** Captures native paragraph values before any changes to the range or attributes. @param change - Original redline. @returns Formatting history. */
  public constructor(private readonly change: SwRangeRedline) {
    const doc = change.Start().GetNode().GetDoc();
    const range = new SwPaM(change.GetPoint(), change.GetMark());
    try {
      this.history = getTextFormatCollNodes(doc, range).map(
        /** Keeps the original collection, direct items, list flag and hint owners. @param node - Participating paragraph. @returns Owned history. */
        (node) => ({
          node,
          style: node.GetParagraphStyle(),
          items: node.GetpSwAttrSet()?.Clone(),
          hints: node.GetpSwpHints()?.clone() ?? new SwpHints(doc.GetAttrPool()),
          emptyListStyle: node.IsEmptyListStyleDueToSetOutlineLevelAttr(),
        }),
      );
    } finally {
      range.Dispose();
    }
  }

  /** Applies lcl_RejectRedline's formatting or saved deletion payload. @returns Nothing. */
  public Redo(): void {
    const type = this.change.GetRedlineData().GetType();
    const range = new SwPaM(this.change.GetPoint(), this.change.GetMark());
    try {
      const node = range.Start().GetNode().GetTextNode();
      if (type === RedlineType.Format) ResetAttrs(range);
      else if (type === RedlineType.ParagraphFormat && node) {
        ResetParagraphAttrs(node);
        if (node.GetNumRule()) {
          const point = new SwPosition(node, node.Len());
          const paragraph = new SwPaM(point);
          try {
            node.GetDoc().DelNumRules(paragraph);
          } finally {
            paragraph.Dispose();
            point.Dispose();
          }
        }
      }
      this.change.GetExtraData()?.Reject(range);
    } finally {
      range.Dispose();
    }
  }

  /** Restores the original items and hints without touching the node text. @returns Nothing. */
  public Undo(): void {
    for (const { node, style, items, hints, emptyListStyle } of this.history) {
      if (node.GetParagraphStyle() !== style)
        node.ChgFormatColl(node.GetDoc().GetTextFormatColl(style));
      node.ResetAllAttr();
      if (items?.Count()) node.SetAttr(items);
      if (emptyListStyle) node.SetEmptyListStyleDueToSetOutlineLevelAttr();
      else if (node.IsEmptyListStyleDueToSetOutlineLevelAttr())
        node.ResetEmptyListStyleDueToResetOutlineLevelAttr();
      node.SetTextHints(hints);
    }
  }

  /** Releases the owned paragraph attribute snapshots. @returns Nothing. */
  public Dispose(): void {
    for (const { items, hints } of this.history) {
      items?.Dispose();
      hints.Dispose();
    }
  }
}
