/** @fileoverview Frame style application history from the native SwUndoSetFlyFormat in undobj1.cxx. */
import { SfxUndoAction } from "../../../../svl/source/undo/undo";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { SwPosition } from "../crsr/pam";
import { SetFrameFormatToFly } from "../doc/docfly";
import { ApplyFlyFrameAnchor } from "../doc/docfly-anchor";
import type { SwFlyFrameFormat, SwFrameFormat } from "../layout/atrfrm";
import type { SwUndoRedoContext } from "./undobj";

/** The unregistered coordinates stored by the native frame-style Undo. */
interface FlyStyleAnchor {
  readonly type: RndStdIds;
  readonly node: number | undefined;
  readonly content: number;
}

/** SwUndoSetFlyFormat keeps the surviving fly, which attributes were overridden and both style names. */
export class SwUndoSetFlyFormat extends SfxUndoAction<SwUndoRedoContext> {
  private readonly oldStyle: string;
  private readonly newStyle: string;
  private readonly oldItems: SfxItemSet;
  private readonly oldAnchor: FlyStyleAnchor;
  private newAnchor: FlyStyleAnchor | undefined;

  /** Saves old direct values before any style or anchor mutation. @param format - Actual selected fly. @param style - Newly applied ordinary frame style. @param which - Affected attribute identifiers. @returns Undo action. */
  constructor(
    private readonly format: SwFlyFrameFormat,
    style: SwFrameFormat,
    private readonly which: readonly number[],
  ) {
    super();
    this.oldStyle = format.DerivedFrom()?.GetName() ?? "";
    this.newStyle = style.GetName();
    const items = format.GetAttrSet();
    this.oldItems = new SfxItemSet(items.GetPool(), items.GetRanges());
    for (const id of which) {
      const item = items.GetItemIfSet(id, false);
      if (item) this.oldItems.Put(item);
    }
    this.oldAnchor = this.ReadAnchor();
  }

  /** Records the native changed anchor after applying the style. @returns Nothing. */
  public SaveNewAnchor(): void {
    this.newAnchor = this.ReadAnchor();
  }

  /** Releases retained pooled records. @returns Nothing. */
  public override Dispose(): void {
    this.oldItems.Dispose();
  }

  /** Returns the native style application history label. @returns Display label. */
  public override GetComment(): string {
    return "Apply " + this.newStyle;
  }

  /** Restores the old named parent, direct overrides and original selected fly. @param context - Writer history context. @returns Nothing. */
  public override UndoWithContext(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const style = doc.FindFrameFormatByName(this.oldStyle);
    if (!style || !doc.GetSpzFrameFormats().IsAlive(this.format)) return;
    this.format.SetDerivedFrom(style);
    for (const id of this.which)
      if (!this.oldItems.GetItemIfSet(id, false)) this.format.ResetFormatAttr(id);
    this.format.SetFormatAttrSet(this.oldItems);
    if (this.newAnchor) {
      const anchor = this.MakeAnchor(this.oldAnchor);
      const empty = new SfxItemSet(doc.GetAttrPool(), this.oldItems.GetRanges());
      try {
        ApplyFlyFrameAnchor(this.format, anchor, empty, true);
      } finally {
        empty.Dispose();
        anchor.Dispose();
      }
    }
    doc.NotifyModelChange({ kind: "document-modified", modified: true });
    context.RestoreFlySelection?.(this.format);
  }

  /** Reapplies the named style if it still exists in the ordinary frame table. @param context - Writer history context. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const style = doc.FindFrameFormatByName(this.newStyle);
    if (!style || !doc.GetSpzFrameFormats().IsAlive(this.format)) return;
    const anchor = this.newAnchor && this.MakeAnchor(this.newAnchor);
    try {
      SetFrameFormatToFly(this.format, style, anchor);
      context.RestoreFlySelection?.(this.format);
    } finally {
      anchor?.Dispose();
    }
  }

  /** Captures the same node and content positions as native Writer without registering a live index. @returns Stored anchor coordinates. */
  private ReadAnchor(): FlyStyleAnchor {
    const anchor = this.format.GetAnchor();
    const type = anchor.GetAnchorId();
    return {
      type,
      node: anchor.GetAnchorNode()?.GetIndex(),
      content:
        type === RndStdIds.FLY_AT_PAGE ? anchor.GetPageNum() : anchor.GetAnchorContentOffset(),
    };
  }

  /** Rebuilds the original typed anchor or uses page one if its position is unavailable. @param saved - Stored anchor coordinates. @returns Owned anchor item. */
  private MakeAnchor(saved: FlyStyleAnchor): SwFormatAnchor {
    if (saved.type === RndStdIds.FLY_AT_PAGE) return new SwFormatAnchor(saved.type, saved.content);
    const node =
      saved.node === undefined ? undefined : this.format.GetDoc().GetNodes().entries()[saved.node];
    const inline = saved.type === RndStdIds.FLY_AS_CHAR || saved.type === RndStdIds.FLY_AT_CHAR;
    if (
      !node ||
      (saved.type === RndStdIds.FLY_AT_FLY
        ? !node.IsStartNode() || node.GetStartNodeType() !== SwStartNodeType.SwFlyStartNode
        : !node.IsTextNode()) ||
      (inline && saved.content > (node.GetTextNode()?.Len() ?? 0))
    )
      return new SwFormatAnchor(RndStdIds.FLY_AT_PAGE, 1);
    const point = new SwPosition(node, inline ? saved.content : 0);
    const anchor = new SwFormatAnchor(saved.type);
    try {
      anchor.SetAnchor(point);
      return anchor;
    } finally {
      point.Dispose();
    }
  }
}
