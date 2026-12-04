/** @fileoverview Writer section update history from the native unsect.cxx owner. */
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwUndoInsertSectionRedlines } from "./unredln-section";
import { RES_BREAK, RES_CNTNT, RES_PAGEDESC } from "../../../inc/hintids";
import { SfxItemIter } from "../../../../svl/inc/itemiter";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SwPosition } from "../crsr/pam";
import { SwEndNode } from "../docnode/node";
import { SectionUp } from "../docnode/nodes.section";
import type { SwSectionData } from "../docnode/section";
import { SwTOXBaseSection } from "../inc/doctxm";
import type { SwTOXBase } from "../tox/tox";
import {
  ApplySectionFlags,
  FindVisibleOutsideSection,
  GetSectionFlags,
  MakeSectionLayoutItems,
  type SectionLayoutChanges,
  type SectionFlags,
} from "../docnode/ndsect-update";
import type { SwSectionNode } from "../docnode/ndsect";
import type { SectionInsertionRange } from "../docnode/ndsect-insert";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwUndoSplitNode } from "./unspnd";
import {
  createWriterCollapsedCursorState,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Native INSSECTION history restores the original boundaries and paragraph splits. */
export class SwUndoInsSection extends SwUndo {
  private section: SwSectionNode | undefined;
  private emptyParagraph: SwTextNode | undefined;
  private readonly splits: SwUndoSplitNode[] = [];
  private movedPageAttributes: SfxItemSet | undefined;
  private readonly pointIsStart: boolean;
  private readonly redlines: SwUndoInsertSectionRedlines;

  /** Captures the admitted range and section format. @param range - Original section edges. @param data - Authored section data. @param protect - Native section protection flag. @param layout - Represented format delta. @param cursor - Original shell cursor. @returns Reversible section insertion. */
  public constructor(
    private readonly range: SectionInsertionRange,
    private readonly data: SwSectionData,
    private readonly protect: boolean,
    private readonly layout: SectionLayoutChanges,
    cursor: SwUndoCursorState,
  ) {
    super("Insert Section", cursor, cursor);
    this.redlines = new SwUndoInsertSectionRedlines(
      range.start.GetDoc().GetIDocumentRedlineAccess(),
    );
    this.pointIsStart =
      cursor.point.node === range.start && cursor.point.offset === range.startOffset;
  }

  /** Releases retained split history and page attributes. @returns Nothing. */
  public override Dispose(): void {
    for (const split of this.splits) split.Dispose();
    this.movedPageAttributes?.Dispose();
    this.redlines.Dispose();
    super.Dispose();
  }

  /** Removes the inserted section and any empty paragraph, then rejoins the original text. @param context - Active Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.redlines.Remove();
    if (!this.section || !SectionUp(this.section))
      throw new Error("Writer insertion history lost its connected section.");
    if (this.emptyParagraph) {
      context.GetDoc().GetNodes().removeTextNode(this.emptyParagraph);
      if (this.movedPageAttributes) this.range.start.SetAttr(this.movedPageAttributes);
    }
    const splitContext = this.SplitContext(context);
    for (const split of [...this.splits].reverse()) split.UndoWithContext(splitContext);
    this.redlines.Restore();
    if (this.redlines.HasChanges())
      context.GetDoc().NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Inserts the section around its selected nodes or creates a new paragraph at the point. @param context - Active Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const manager = doc.GetIDocumentRedlineAccess();
    const flags = manager.GetRedlineFlags();
    this.redlines.Capture();
    try {
      manager.SetRedlineFlags((flags & ~RedlineFlags.ShowMask) | RedlineFlags.Ignore);
      this.InsertSection(context);
    } finally {
      manager.SetRedlineFlags(flags);
    }
    if (this.section) this.redlines.Insert(this.section);
    if (this.redlines.HasChanges()) doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Inserts the section while recording for its internal paragraph splits is suspended. @param context - Active Writer history context. @returns Nothing. */
  private InsertSection(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const nodes = doc.GetNodes();
    const { start, end, startOffset, endOffset } = this.range;
    const splitContext = this.SplitContext(context);
    const atEnd = startOffset !== 0 && startOffset === start.Len();
    let { first, last } = this.range;
    let nextSplit = 0;
    const split =
      /** Reuses native split history at the real boundary. @param node - Leading paragraph. @param offset - UTF-16 edge. @returns Trailing paragraph. */
      (node: SwTextNode, offset: number): SwTextNode => {
        const action = this.splits[nextSplit] ?? this.MakeSplit(node, offset);
        this.splits[nextSplit++] = action;
        action.RedoWithContext(splitContext);
        return nodes.at(node.GetIndex() + 1).GetTextNode() as SwTextNode;
      };
    if (last === end && endOffset !== end.Len()) split(end, endOffset);
    if (first === start && startOffset && (last || startOffset !== start.Len())) {
      first = split(start, startOffset);
      if (last === start) last = first;
    }
    const section = nodes.InsertTextSection(first, this.data.Clone(), undefined, last, false);
    this.section = section;
    const format = section.GetSection().GetFormat();
    const items = MakeSectionLayoutItems(section, this.layout);
    try {
      format.SetFormatAttrSet(items);
    } finally {
      items.Dispose();
    }
    if (!last) {
      const source = !startOffset || atEnd ? start : (first.GetTextNode() as SwTextNode);
      const provisional = nodes.MakeTextNode(
        section.EndOfSectionNode(),
        source.GetTextFormatColl(),
      );
      const paragraph = this.emptyParagraph ?? provisional;
      if (paragraph !== provisional) {
        paragraph.SetStartOfSection(section);
        nodes.replaceTextNode(provisional, paragraph);
      }
      const attributes = source.GetpSwAttrSet()?.Clone();
      if (attributes)
        try {
          if (atEnd) {
            attributes.ClearItem(RES_PAGEDESC);
            attributes.ClearItem(RES_BREAK);
          } else if (!startOffset) {
            this.movedPageAttributes?.Dispose();
            this.movedPageAttributes = attributes.Clone(false);
            for (const which of [RES_PAGEDESC, RES_BREAK]) {
              const item = start.GetSwAttrSet().GetItemIfSet(which, false);
              if (item) {
                this.movedPageAttributes.Put(item);
                start.ResetAttr(which);
              }
            }
          }
          paragraph.SetAttr(attributes);
        } finally {
          attributes.Dispose();
        }
      this.emptyParagraph = paragraph;
    }
    const visible = this.data.hidden ? FindVisibleOutsideSection(section) : undefined;
    const hidden = visible !== undefined;
    const condHidden =
      !hidden ||
      !this.data.condition ||
      doc
        .getIDocumentFieldsAccess()
        .CalculateSectionCondition(section.GetIndex(), this.data.condition);
    ApplySectionFlags(section, {
      name: this.data.name,
      condition: this.data.condition,
      hidden,
      condHidden,
      protected: this.protect,
    });
    const pendingCharacterItems = start.GetCharacterItemsAt(0);
    try {
      if (hidden && condHidden && visible) {
        const caret = new SwPosition(
          visible,
          visible.GetIndex() < section.GetIndex() ? visible.Len() : 0,
        );
        try {
          this.SetAfterCursorPosition(caret);
        } finally {
          caret.Dispose();
        }
      } else if (last) {
        const leading = first.GetTextNode() ?? start;
        const trailing = last.GetTextNode() ?? end;
        const anchor = { node: leading, offset: 0 };
        const focus = { node: trailing, offset: trailing.Len() };
        // The native range keeps its initial direction across paragraph splits.
        const backwards = this.pointIsStart;
        this.SetAfterCursor({
          pendingCharacterItems,
          activeParagraph: backwards ? leading : trailing,
          point: backwards ? anchor : focus,
          mark: backwards ? focus : anchor,
        });
      } else {
        const caret = new SwPosition(
          startOffset && !atEnd ? (first.GetTextNode() ?? start) : start,
          atEnd ? startOffset : 0,
        );
        try {
          this.SetAfterCursorPosition(caret);
        } finally {
          caret.Dispose();
        }
      }
    } finally {
      pendingCharacterItems.Dispose();
    }
  }

  /** Captures the split's paragraph state independently of the outer cursor. @param node - Leading paragraph. @param offset - Split offset. @returns Reversible split. */
  private MakeSplit(node: SwTextNode, offset: number): SwUndoSplitNode {
    const items = node.GetCharacterItemsAt(offset);
    const caret = createWriterCollapsedCursorState(node, offset, items);
    try {
      return new SwUndoSplitNode(node, offset, caret, caret);
    } finally {
      items.Dispose();
      caret.pendingCharacterItems.Dispose();
    }
  }

  /** Uses native split actions while leaving cursor restoration to INSSECTION. @param context - Active edit history context. @returns Document-only split context. */
  private SplitContext(context: SwUndoRedoContext): SwUndoRedoContext {
    return {
      GetDoc: /** Borrows the current Writer document. @returns Document. */ () => context.GetDoc(),
      RestoreCursor:
        /** Releases the intermediate split cursor state. @param state - Internal cursor. @returns Nothing. */
        (state) => state.pendingCharacterItems.Dispose(),
    };
  }
}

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
