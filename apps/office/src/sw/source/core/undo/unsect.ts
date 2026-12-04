/** @fileoverview Writer section update history from the native unsect.cxx owner. */
import { RES_CNTNT } from "../../../inc/hintids";
import { SfxItemIter } from "../../../../svl/inc/itemiter";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SwEndNode } from "../docnode/node";
import { SectionUp } from "../docnode/nodes.section";
import type { SwSectionData } from "../docnode/section";
import { SwTOXBaseSection } from "../inc/doctxm";
import type { SwTOXBase } from "../tox/tox";
import {
  ApplySectionFlags,
  FindVisibleOutsideSection,
  GetSectionFlags,
  type SectionFlags,
} from "../docnode/ndsect-update";
import type { SwSectionNode } from "../docnode/ndsect";
import { SwUndo, type SwUndoRedoContext } from "./undobj";

/** Native CHGSECTION history for section data and format changes. */
export class SwUndoUpdateSection extends SwUndo {
  private readonly index: number;
  private readonly previous: SectionFlags;
  private readonly nextItems: SfxItemSet | undefined;
  private readonly previousItems: SfxItemSet | undefined;

  /** Captures original section state and the admitted update. @param region - Original section node. @param next - Accepted new flags. @param items - Accepted direct format delta. @returns Reversible update. */
  public constructor(
    region: SwSectionNode,
    private readonly next: SectionFlags,
    items?: SfxItemSet,
  ) {
    super("Change Section");
    this.index = region.GetIndex();
    this.previous = GetSectionFlags(region);
    if (!items?.Count()) return;
    this.nextItems = items.Clone();
    this.previousItems = items.Clone(false);
    const direct = region.GetSection().GetFormat().GetAttrSet();
    for (const iter = new SfxItemIter(items); !iter.IsAtEnd(); iter.Next()) {
      const item = direct.GetItemIfSet(iter.GetCurWhich(), false);
      if (item) this.previousItems.Put(item);
    }
  }

  /** Releases both owned format deltas. @returns Nothing. */
  public override Dispose(): void {
    this.nextItems?.Dispose();
    this.previousItems?.Dispose();
    super.Dispose();
  }

  /** Restores the original section attributes. @param context - Native undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.apply(context, this.previous, this.previousItems, this.nextItems);
  }

  /** Applies the admitted update to the section. @param context - Native redo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.apply(context, this.next, this.nextItems);
  }

  /** Resolves the section through the original history node index. @param context - Current undo document. @param flags - Saved values. @param items - Direct format delta. @param reset - Original delta whose absent previous items become inherited again. @returns Nothing. */
  private apply(
    context: SwUndoRedoContext,
    flags: SectionFlags,
    items?: SfxItemSet,
    reset?: SfxItemSet,
  ): void {
    const section = context.GetDoc().GetNodes().at(this.index).GetSectionNode();
    if (!section) throw new Error("Writer section history lost its original section.");
    const format = section.GetSection().GetFormat();
    if (reset && items) {
      for (const iter = new SfxItemIter(reset); !iter.IsAtEnd(); iter.Next()) {
        const which = iter.GetCurWhich();
        if (!items.GetItemIfSet(which, false)) format.ResetFormatAttr(which);
      }
    }
    if (items) format.SetFormatAttrSet(items);
    ApplySectionFlags(section, flags);
    const cursor = context.GetCursor?.();
    if (
      !cursor ||
      !flags.hidden ||
      !flags.condHidden ||
      cursor.End().GetNodeIndex() <= section.GetIndex() ||
      cursor.Start().GetNodeIndex() >= section.EndOfSectionIndex()
    )
      return;
    const outside = FindVisibleOutsideSection(section);
    if (!outside) return;
    const offset = outside.GetIndex() < section.GetIndex() ? outside.Len() : 0;
    const pendingCharacterItems = outside.GetCharacterItemsAt(offset);
    try {
      context.RestoreCursor({
        activeParagraph: outside,
        point: { node: outside, offset },
        pendingCharacterItems,
      });
    } finally {
      pendingCharacterItems.Dispose();
    }
  }
}

/** Native DELSECTION undo retains section metadata while the content stays in the document. */
export class SwUndoDelSection extends SwUndo {
  private readonly start: number;
  private readonly contentLength: number;
  private readonly data: SwSectionData;
  private readonly index: SwTOXBase | undefined;
  private readonly attributes: SfxItemSet;

  /** Snapshots the original connected section and its direct format delta. @param region - Section to remove. @returns Reversible deletion of the section boundaries. */
  public constructor(region: SwSectionNode) {
    super("Delete Section");
    this.start = region.GetIndex();
    this.contentLength = region.EndOfSectionIndex() - this.start - 1;
    const section = region.GetSection();
    this.data = section.GetSectionData().Clone();
    this.index = section instanceof SwTOXBaseSection ? section.tox.Clone() : undefined;
    this.attributes = section.GetFormat().GetAttrSet().Clone();
    this.attributes.SetParent(undefined);
    this.attributes.ClearItem(RES_CNTNT);
  }

  /** Releases the stored direct section format. @returns Nothing. */
  public override Dispose(): void {
    this.attributes.Dispose();
    super.Dispose();
  }

  /** Restores matching boundaries around the same connected content. @param context - Active Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const nodes = doc.GetNodes();
    const first = nodes.at(this.start);
    const tail = this.contentLength ? nodes.at(this.start + this.contentLength - 1) : undefined;
    const last = tail instanceof SwEndNode ? tail.StartOfSectionNode() : tail;
    const data = this.data.Clone();
    const section = nodes.InsertTextSection(first, data, this.index?.Clone(), last, false);
    section.GetSection().GetFormat().SetFormatAttrSet(this.attributes);
    if (data.hidden && data.condHidden && data.condition)
      data.condHidden = doc
        .getIDocumentFieldsAccess()
        .CalculateSectionCondition(this.start, data.condition);
  }

  /** Deletes the original section boundaries while retaining all descendants. @param context - Active Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const region = context.GetDoc().GetNodes().at(this.start).GetSectionNode();
    if (!region || !SectionUp(region))
      throw new Error("Writer section history lost its original section.");
  }
}
