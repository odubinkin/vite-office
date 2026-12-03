/** @fileoverview Implements direct character and paragraph attribute undo from pinned LibreOffice unattr.cxx. */
import type { SwRootFrame } from "../layout/newfrm";
import { CheckParaRedlineMerge } from "../text/redlnitr";
import { ApplyFlyFrameAnchor } from "../doc/docfly-anchor";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RndStdIds as AnchorId } from "../../../../svx/inc/swframetypes";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import { SfxItemIter } from "../../../../svl/inc/itemiter";
import { SwClient, type SwModify } from "../../../inc/calbck";
import type { SwModelHint } from "../../../inc/hints";
import { SvxTabStopItem } from "../../../../editeng/inc/tstpitem";
import { RES_ANCHOR, RES_PARATR_TABSTOP, RES_CNTNT, POOLATTR_END } from "../../../inc/hintids";
import { SfxUndoAction } from "../../../../svl/source/undo/undo";
import type { SwFormat } from "../attr/format";
import {
  RES_TXTFMTCOLL,
  RES_CHRFMT,
  RES_FRMFMT,
  RES_FLYFRMFMT,
  RES_DRAWFRMFMT,
  RES_GRFFMTCOLL,
} from "../../../inc/hintids";
import type { SvxFontItem } from "../../../../editeng/inc/fontitem";
import type { SwTextFragment, SwTextNode, WriterParagraphAlignment } from "../txtnode/ndtxt";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { SwPaM, SwPosition, type WriterTextRange } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { SwRegHistory, SwHistory } from "./rolbck";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  RES_CHRATR_BEGIN,
  RES_CHRATR_END,
  WRITER_CHARACTER_WHICH_RANGES,
} from "../../../inc/hintids";
import { getTextFormatCollNodes } from "../doc/docfmt";
import { DestroyTextNodeAttribute } from "../txtnode/thints-insert";
import { SwFormatRefMark, SwTextRefMark } from "../txtnode/atrref";
import { SwpHints } from "../txtnode/ndhints";
import { setCharacterItems } from "../txtnode/ndhints-font";
import { InsertCharFormat } from "../doc/DocumentContentOperationsManager.attr";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwFormatCharFormat } from "../txtnode/fmtatr2";
import { SwFormatAutoFormat } from "../txtnode/txatbase";
import { MakeTextAttr } from "../txtnode/thints";
import { clipHintOutsideRange } from "../txtnode/ndhints-range";
import { AssertTextNodeRange } from "../txtnode/ndtxt-hints";
import {
  ResetTextNodeHintItems,
  resetFullParagraphAutoFormat,
  resetParagraphTextAttributes,
} from "../txtnode/txtedt";
import {
  CopyTextFragment,
  CopyUndoFragment,
  GetFragmentPayloadSize,
  GetUndoFragmentLength,
  GetUndoTextNode,
  SwUndRng,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Native SwUndoAttr reference-mark branch. Point marks use dummy-character insertion history. */
export class SwUndoAttrRefMark extends SwUndo {
  /** Records the range receiving the mark. @param name - Original reference name. @param range - Native range. @param cursor - Selection retained by the edit. @returns Nothing. */
  constructor(
    private readonly name: string,
    range: SwPaM,
    cursor: SwUndoCursorState,
  ) {
    super("Set Reference", cursor, cursor);
    this.range = new SwUndRng(range);
  }

  private readonly range: SwUndRng;

  /** Removes only the named range attribute. @param context - Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc();
    const hint = document.GetRefMark(this.name)?.GetTextRefMark();
    const node = hint?.GetTextNode();
    const hints = node?.GetpSwpHints();
    if (!node || !hint || !hints) return;
    hints.DeleteAtPos(hints.GetIndexOf(hint));
    DestroyTextNodeAttribute(hint);
    document.NotifyModelChange({ kind: "attribute-set-changed", nodeIndex: node.GetIndex() });
    document.getIDocumentFieldsAccess().GetReferenceFieldType().UpdateGetReferences();
  }

  /** Restores the named attribute without replacing its text. @param context - Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc();
    const node = document.GetNodes().at(this.range.m_nSttNode).GetTextNode();
    if (
      !node?.InsertHint(
        new SwTextRefMark(
          new SwFormatRefMark(this.name),
          this.range.m_nSttContent,
          this.range.m_nEndContent,
        ),
      )
    )
      throw new Error("Writer could not create the reference mark.");
    document.getIDocumentFieldsAccess().GetReferenceFieldType().UpdateGetReferences();
  }
}

/** Native RES_CHRFMT reset history for StyleApply's full-node range, separate from collection history. */
export class SwUndoResetAttr extends SwUndo {
  private readonly m_rDoc: SwDoc;
  private readonly range: SwUndRng;
  private history: readonly Readonly<{ index: number; hints: SwpHints }>[];

  /** Captures the expanded range before initial exact text reset. @param range - Original inclusive paragraph range. @param state - Expanded full-node cursor state. @param layout - Original editor layout. @returns Nothing. */
  public constructor(range: SwPaM, state: SwUndoCursorState, layout?: SwRootFrame) {
    super("Reset Attributes", state, state);
    this.m_rDoc = state.point.node.GetDoc();
    this.range = new SwUndRng(range);
    const hideRedlines = layout?.IsHideRedlines();
    this.history = getTextFormatCollNodes(this.m_rDoc, range)
      .filter(
        /** Skips fully hidden continuation nodes during the original exact reset. @param node - Original model node. @returns Whether its text attributes participate. */
        (node) => {
          const merge = hideRedlines ? CheckParaRedlineMerge(node) : undefined;
          return !merge || node === merge.first || node === merge.last;
        },
      )
      .map(
        /** Captures independent native hint payload. @param node - Owned text node. @returns Hint history. */
        (node) => ({
          index: node.GetIndex(),
          hints: node.GetpSwpHints()?.clone() ?? new SwpHints(node.GetDoc().GetAttrPool()),
        }),
      );
  }

  /** Performs the initial exact reset without restoring a history cursor. @returns Nothing. */
  public ApplyExact(): void {
    const previous = this.history;
    this.history = this.history.map(
      /** Captures text reset at its own native boundary after collection/delete-set processing. @param entry - Range node. @returns Current hint history. */
      ({ index }) => {
        const node = this.m_rDoc.GetNodes().at(index) as SwTextNode;
        return {
          index,
          hints: node.GetpSwpHints()?.clone() ?? new SwpHints(node.GetDoc().GetAttrPool()),
        };
      },
    );
    for (const entry of previous) entry.hints.Dispose();
    for (const { index } of this.history)
      resetFullParagraphAutoFormat(this.m_rDoc.GetNodes().at(index) as SwTextNode);
  }

  /** Releases owned per-node hint snapshots when the reset action is discarded. @returns Nothing. */
  public override Dispose(): void {
    for (const entry of this.history) entry.hints.Dispose();
    this.history = [];
    super.Dispose();
  }

  /** Reports retained hint payload only. @returns Payload units. */
  public override GetPayloadSize(): number {
    return this.history.reduce(
      /** Counts native retained hints. @param size - Prior total. @param entry - Hint owner. @returns Total. */
      (size, entry) => size + entry.hints.Count(),
      0,
    );
  }

  /** Restores original hints before collection history rollback. @param context - Current native owner. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    for (const entry of this.history)
      GetUndoTextNode(
        context.GetDoc(),
        this.m_rDoc.GetNodes().at(entry.index) as SwTextNode,
      ).SetTextHints(entry.hints);
  }

  /** Uses native RES_CHRFMT redo's default non-exact reset, independent of collection name lookup. @param context - Current native owner. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc(),
      node = GetUndoTextNode(
        document,
        this.m_rDoc.GetNodes().at(this.range.m_nSttNode) as SwTextNode,
      ),
      point = new SwPosition(node, 0),
      range = new SwPaM(point);
    try {
      this.range.SetPaM(range);
      for (const current of getTextFormatCollNodes(document, range))
        resetParagraphTextAttributes(current);
    } finally {
      range.Dispose();
      point.Dispose();
    }
  }
}

/** Captures a native character attribute edit for shell commands and document operations. @param range - Same-node range. @param items - Direct attributes. @param before - Cursor before. @param after - Cursor after. @returns Attribute history action. */
export function MakeCharacterFormattingUndo(
  range: WriterTextRange,
  items: SfxItemSet,
  before: SwUndoCursorState,
  after: SwUndoCursorState,
): SwUndoAttr {
  const { node, start, end } = range;
  const doc = node.GetDoc();
  const pool = doc.GetAttrPool();
  const collapsed = start === end;
  const original = collapsed
    ? { text: "", hints: new SwpHints(pool) }
    : node.CaptureTextFragment(start, end);
  const replacement = { text: original.text, hints: new SwpHints(pool) };
  const insertion = new SfxItemSet(pool, WRITER_CHARACTER_WHICH_RANGES);
  try {
    if (collapsed) {
      for (const hint of node.GetpSwpHints()?.entries() ?? []) {
        if (hint.GetStart() !== start || hint.GetEnd() !== end) continue;
        const copy = hint.clone();
        copy.SetStart(0);
        copy.SetEnd(0);
        original.hints.Insert(copy);
        if (hint.format instanceof SwFormatAutoFormat)
          insertion.PutSet(hint.format.GetStyleHandle());
        else replacement.hints.Insert(copy.clone());
      }
      insertion.PutSet(items);
      replacement.hints.Insert(MakeTextAttr(doc, insertion, 0, 0));
    } else {
      replacement.hints.Dispose();
      replacement.hints = setCharacterItems(
        original.hints,
        pool,
        original.text.length,
        0,
        original.text.length,
        items.entries(),
        node.GetSwAttrSet(),
      );
    }
    const fullNode =
      start === 0 &&
      end === node.Len() &&
      !node
        .GetpSwpHints()
        ?.entries()
        .some(
          /** Native full-node SetAttr uses hints when a character format is present. @param hint - Original hint. @returns Native flag. */ (
            hint,
          ) => hint.IsCharFormatAttr(),
        );
    return new SwUndoAttr(
      node,
      start,
      original,
      replacement,
      before,
      after,
      fullNode ? items : undefined,
    );
  } finally {
    original.hints.Dispose();
    replacement.hints.Dispose();
    insertion.Dispose();
  }
}

/** Reversible direct character formatting over one same-node range. */
export class SwUndoAttr extends SwUndo {
  private readonly m_rDoc: SwDoc;
  private readonly m_nNode: number;
  private readonly afterFragment: SwTextFragment;
  private readonly beforeFragment: SwTextFragment;
  private readonly changedWhich = new Set<number>();
  private readonly directItems: SfxItemSet | undefined;
  private directHistory: SwHistory | undefined;

  /** Creates a direct-format action. @param paragraph - Target node. @param start - Formatted range start. @param beforeFragment - Original native fragment. @param afterFragment - Resulting native fragment. @param before - Cursor before formatting. @param after - Cursor after formatting. @param directItems - Full-node character set when the native paragraph branch applies. @returns Nothing. */
  public constructor(
    paragraph: SwTextNode,
    private readonly start: number,
    beforeFragment: SwTextFragment,
    afterFragment: SwTextFragment,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
    directItems?: SfxItemSet,
  ) {
    super("Character Formatting", before, after);
    this.directItems = directItems?.Clone();
    this.m_rDoc = paragraph.GetDoc();
    this.m_nNode = paragraph.GetIndex();
    this.beforeFragment = CopyUndoFragment(beforeFragment);
    this.afterFragment =
      directItems === undefined
        ? CopyUndoFragment(afterFragment)
        : {
            text: beforeFragment.text,
            hints:
              ResetTextNodeHintItems(paragraph, beforeFragment.hints, directItems) ??
              beforeFragment.hints.clone(),
          };
    const families = new Set(
      [...this.beforeFragment.hints.entries(), ...this.afterFragment.hints.entries()].map(
        /** Reads native ranged item identity. @param hint - Original snapshot attribute. @returns WhichId. */
        (hint) => hint.Which(),
      ),
    );
    for (const which of families) {
      const original = new SwpHints(
          paragraph.GetDoc().GetAttrPool(),
          this.beforeFragment.hints.entries().filter(
            /** Selects one original item family. @param hint - Snapshot attribute. @returns Whether selected. */
            (hint) => hint.Which() === which,
          ),
        ),
        replacement = new SwpHints(
          paragraph.GetDoc().GetAttrPool(),
          this.afterFragment.hints.entries().filter(
            /** Selects one replacement family. @param hint - Snapshot attribute. @returns Whether selected. */
            (hint) => hint.Which() === which,
          ),
        );
      if (!original.equals(replacement)) this.changedWhich.add(which);
      original.Dispose();
      replacement.Dispose();
    }
  }

  /** Releases actual fragment, direct-set and retained history owners. @returns Nothing. */
  public override Dispose(): void {
    this.afterFragment.hints.Dispose();
    this.beforeFragment.hints.Dispose();
    this.directItems?.Dispose();
    this.directHistory?.Dispose();
    super.Dispose();
  }

  /** Performs the initial family-only mutation without restoring a history cursor; full native ResetAttrs history remains unverified. @returns Nothing. */
  public ApplyExact(): void {
    if (this.directItems === undefined) this.ApplyAttributes(this.m_rDoc, this.afterFragment);
    this.ApplyDirectItems(this.m_rDoc);
  }

  /** Reports changed range hints only. @returns Approximate payload units. */
  public override GetPayloadSize(): number {
    return GetFragmentPayloadSize(this.beforeFragment) + GetFragmentPayloadSize(this.afterFragment);
  }

  /** Restores changed attributes without replacing text or splitting unrelated original owners. @param context - Active Writer context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    if (this.directHistory !== undefined) {
      this.directHistory.TmpRollback(context.GetDoc(), 0);
      this.directHistory.SetTmpEnd(this.directHistory.Count());
    }
    this.ApplyAttributes(context.GetDoc(), this.beforeFragment);
  }

  /** Reapplies changed attributes while preserving native text and unrelated hint identities. @param context - Active Writer context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    if (this.directItems === undefined) this.ApplyAttributes(context.GetDoc(), this.afterFragment);
    this.ApplyDirectItems(context.GetDoc());
  }

  /** Applies full-node character values through original attribute setters and registered old/reset history. @param document - Original document. @returns Nothing. */
  private ApplyDirectItems(document: SwDoc): void {
    if (this.directItems === undefined) return;
    const node = GetUndoTextNode(document, this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode);
    this.directHistory = new SwHistory();
    const recorder = new SwRegHistory(node, node, this.directHistory);
    try {
      resetParagraphTextAttributes(node, false, this.directItems);
      node.SetAttr(this.directItems);
    } finally {
      recorder.Dispose();
    }
  }

  /** Applies the represented ranged item-family delta; complete native SwHistory/InsertItemSet remains unverified. @param document - Current graph. @param fragment - Attribute snapshot. @returns Nothing. */
  private ApplyAttributes(document: SwDoc, fragment: SwTextFragment): void {
    const node = GetUndoTextNode(document, this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode),
      end = this.start + GetUndoFragmentLength(fragment);
    AssertTextNodeRange(node, this.start, end);
    if (this.changedWhich.size === 0) return;
    const hints = node.GetOrCreateSwpHints();
    for (const hint of hints.entries()) {
      if (
        !this.changedWhich.has(hint.Which()) ||
        (end === this.start
          ? hint.GetStart() !== this.start || hint.GetEnd() !== end
          : hint.GetEnd() <= this.start || hint.GetStart() >= end)
      )
        continue;
      hints.DeleteAtPos(hints.entries().indexOf(hint));
      if (end !== this.start)
        for (const retained of clipHintOutsideRange(hint, this.start, end)) hints.Insert(retained);
    }
    for (const hint of fragment.hints.entries()) {
      if (!this.changedWhich.has(hint.Which())) continue;
      const replacement = hint.clone();
      replacement.start += this.start;
      replacement.SetEnd(replacement.GetEnd() + this.start);
      hints.Insert(replacement);
    }
    hints.MergePortions(node);
    document.NotifyModelChange({ kind: "attribute-set-changed", nodeIndex: node.GetIndex() });
  }
}

/** Original SwUndoAttr history path for insertion of a named character format item. */
export class SwUndoCharFormat extends SwUndo {
  private readonly range: SwUndRng;
  private readonly history = new SwHistory();

  /** Captures the original insertion range, style name and cursor. @param range - Shell PaM. @param name - Style owner name. @param mode - Original flags. @param state - Current shell cursor. @returns Nothing. */
  public constructor(
    range: SwPaM,
    private readonly name: string,
    private readonly mode: SetAttrMode,
    state: SwUndoCursorState,
  ) {
    super("Character Formatting", state, state);
    this.range = new SwUndRng(range);
  }

  /** Borrows original native mutation history. @returns History recorder. */
  public GetHistory(): SwHistory {
    return this.history;
  }

  /** Reports the retained native entries. @returns Undo payload size. */
  public override GetPayloadSize(): number {
    return this.history.Count();
  }

  /** Releases all retained items. @returns Nothing. */
  public override Dispose(): void {
    this.history.Dispose();
    super.Dispose();
  }

  /** Rolls back native hint changes. @param context - Active document. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.history.TmpRollback(context.GetDoc(), 0);
    this.history.SetTmpEnd(this.history.Count());
  }

  /** Replays InsertItemSet's named format branch, which skips the InsertPoolItem-only reset. @param context - Active document. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const style = doc.FindCharFormatByName(this.name);
    if (!style) return;
    const position = new SwPosition(
      doc.GetNodes().at(this.range.m_nSttNode),
      this.range.m_nSttContent,
    );
    const range = new SwPaM(position);
    position.Dispose();
    const item = new SwFormatCharFormat(style);
    try {
      this.range.SetPaM(range);
      InsertCharFormat(doc, range, item, this.mode & ~SetAttrMode.REMOVE_ALL_ATTR);
    } finally {
      range.Dispose();
      item.Dispose();
    }
  }
}

/** Reversible replacement of one direct paragraph item, retaining inherited state. */
export class SwUndoParagraphItem extends SwUndo {
  private readonly m_rDoc: SwDoc;
  private readonly m_nNode: number;
  private readonly beforeItem: SfxPoolItem | undefined;
  private readonly afterItem: SfxPoolItem | undefined;
  private readonly which: number;
  /** Stores the direct item before and after a paragraph edit. @param paragraph - Target node. @param beforeItem - Previous direct item. @param afterItem - Replacement item. @param before - Prior cursor. @param after - Result cursor. */
  /** Handles Writer formatting state. @param paragraph - Input value. @param beforeItem - Input value. @param afterItem - Input value. @param before - Input value. @param after - Input value. @returns Callback result. */ public constructor(
    paragraph: SwTextNode,
    beforeItem: SfxPoolItem | undefined,
    afterItem: SfxPoolItem | undefined,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
  ) {
    super("Paragraph Formatting", before, after);
    this.m_rDoc = paragraph.GetDoc();
    this.m_nNode = paragraph.GetIndex();
    this.beforeItem = beforeItem?.Clone() as SfxPoolItem | undefined;
    const which = afterItem?.Which() ?? beforeItem?.Which();
    if (which === undefined) throw new Error("Expected a paragraph item to apply or reset.");
    this.which = which;
    this.afterItem = afterItem?.Clone() as SfxPoolItem | undefined;
  }

  /** Native unique old/new item destruction. @returns Nothing. */
  public override Dispose(): void {
    this.afterItem?.Dispose();
    this.beforeItem?.Dispose();
    super.Dispose();
  }

  /** Reports the scalar item pair. @returns Payload units. */
  public override GetPayloadSize(): number {
    return 2;
  }

  /** Restores the previous direct or inherited item. @param context - Undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const node = GetUndoTextNode(
      context.GetDoc(),
      this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode,
    );
    if (this.beforeItem === undefined) node.ResetAttr(this.which);
    else node.SetAttr(this.beforeItem);
  }

  /** Applies the replacement item. @param context - Undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const node = GetUndoTextNode(
      context.GetDoc(),
      this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode,
    );
    if (this.afterItem === undefined) node.ResetAttr(this.which);
    else node.SetAttr(this.afterItem);
  }
}

/** Builds a font-family range undo action. @param paragraph - Target node. @param start - Range start. @param end - Range end. @param family - Font family. @param before - Initial cursor. @param after - Final cursor. @returns Undo action or undefined for a no-op. */
export function CreateWriterFontUndo(
  paragraph: SwTextNode,
  start: number,
  end: number,
  family: string | SvxFontItem,
  before: SwUndoCursorState,
  after: SwUndoCursorState,
): SwUndoAttr | undefined {
  const beforeFragment = CopyTextFragment(paragraph, start, end);
  const afterFragment = paragraph.CreateFontTextFragment(start, end, family);
  try {
    return beforeFragment.hints.equals(afterFragment.hints)
      ? undefined
      : new SwUndoAttr(paragraph, start, beforeFragment, afterFragment, before, after);
  } finally {
    beforeFragment.hints.Dispose();
    afterFragment.hints.Dispose();
  }
}

/** Builds a font-height range undo action. @param paragraph - Target node. @param start - Range start. @param end - Range end. @param fontSizeTwips - Font height in twips. @param before - Initial cursor. @param after - Final cursor. @returns Undo action or undefined for a no-op. */
export function CreateWriterFontSizeUndo(
  paragraph: SwTextNode,
  start: number,
  end: number,
  fontSizeTwips: number,
  before: SwUndoCursorState,
  after: SwUndoCursorState,
): SwUndoAttr | undefined {
  const beforeFragment = CopyTextFragment(paragraph, start, end);
  const afterFragment = paragraph.CreateFontSizeTextFragment(start, end, fontSizeTwips);
  try {
    return beforeFragment.hints.equals(afterFragment.hints)
      ? undefined
      : new SwUndoAttr(paragraph, start, beforeFragment, afterFragment, before, after);
  } finally {
    beforeFragment.hints.Dispose();
    afterFragment.hints.Dispose();
  }
}

/** Reversible RES_PARATR_ADJUST change for one paragraph. */
export class SwUndoParagraphFormat extends SwUndo {
  private readonly m_rDoc: SwDoc;
  private readonly m_nNode: number;
  /** Creates one alignment action. @param paragraph - Target node. @param beforeAlignment - Original adjustment. @param afterAlignment - New adjustment. @param before - Cursor before formatting. @param after - Cursor after formatting. @returns Nothing. */
  public constructor(
    paragraph: SwTextNode,
    private readonly beforeAlignment: WriterParagraphAlignment,
    private readonly afterAlignment: WriterParagraphAlignment,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
  ) {
    super("Paragraph Formatting", before, after);
    this.m_rDoc = paragraph.GetDoc();
    this.m_nNode = paragraph.GetIndex();
  }

  /** Reports two scalar item values. @returns Payload units. */
  public override GetPayloadSize(): number {
    return 2;
  }

  /** Restores the previous paragraph adjustment. @param context - Active Writer context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    GetUndoTextNode(
      context.GetDoc(),
      this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode,
    ).SetParagraphAlignment(this.beforeAlignment);
  }

  /** Reapplies the paragraph adjustment. @param context - Active Writer context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    GetUndoTextNode(
      context.GetDoc(),
      this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode,
    ).SetParagraphAlignment(this.afterAlignment);
  }
}

/** Original range margin action owns old native history and reexecutes the document mutation on redo. */
export class SwUndoMoveLeftMargin extends SwUndo {
  private readonly range: SwUndRng;
  private readonly m_rDoc: SwDoc;
  private readonly m_pHistory = new SwHistory();
  private readonly hasCursorState: boolean;
  /** Captures native range, direction and modulus, with an optional shell cursor adjunct. @param range - Original selection. @param right - Increase direction. @param m_bModulus - Snapping policy. @param state - Optional shell cursor state. @returns Nothing. */
  public constructor(
    range: SwPaM,
    private readonly right: boolean,
    private readonly m_bModulus: boolean,
    state?: SwUndoCursorState,
  ) {
    super("Move Left Margin", state, state);
    this.range = new SwUndRng(range);
    this.m_rDoc = range.GetPoint().GetNode().GetDoc();
    this.hasCursorState = state !== undefined;
  }
  /** Releases the native history member when the action is discarded. @returns Nothing. */
  public override Dispose(): void {
    this.m_pHistory.Dispose();
    super.Dispose();
  }

  /** Borrows the original retained history for initial registered mutation. @returns Original history. */
  public GetHistory(): SwHistory {
    return this.m_pHistory;
  }
  /** Reports native retained history entries rather than obsolete scalar margin pairs. @returns Entries. */
  public override GetPayloadSize(): number {
    return this.m_pHistory.Count();
  }
  /** Restores old direct/reset entries and reenables them for the next undo cycle. @param context - Native undo owner. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.m_pHistory.TmpRollback(this.GetDoc(context), 0);
    this.m_pHistory.SetTmpEnd(this.m_pHistory.Count());
    const range = this.AddUndoRedoPaM(context);
    range.Dispose();
  }
  /** Reexecutes native document semantics with current defaults and undo disabled by the manager. @param context - Native redo owner. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const range = this.AddUndoRedoPaM(context);
    try {
      context.GetDoc().MoveLeftMargin(range, this.right, this.m_bModulus);
    } finally {
      range.Dispose();
    }
  }
  /** Repeats the original command on the current repeat selection. @param context - Native repeat owner and selection. @returns Nothing. */
  public RepeatImpl(context: { GetDoc(): SwDoc; GetRepeatPaM(): SwPaM }): void {
    context.GetDoc().MoveLeftMargin(context.GetRepeatPaM(), this.right, this.m_bModulus);
  }
  /** Validates original document ownership before modifying history or constructing a range. @param context - Current undo owner. @returns Matching original document. */
  private GetDoc(context: SwUndoRedoContext): SwDoc {
    GetUndoTextNode(
      context.GetDoc(),
      this.m_rDoc.GetNodes().at(this.range.m_nSttNode) as SwTextNode,
    );
    return context.GetDoc();
  }
  /** Reconstructs the original numeric range against current native indices. @param context - Current graph and cursor destination. @returns Independent disposable native range. */
  private AddUndoRedoPaM(context: SwUndoRedoContext): SwPaM {
    const doc = this.GetDoc(context),
      position = new SwPosition(doc.GetNodes().at(this.range.m_nSttNode) as SwTextNode, 0),
      range = new SwPaM(position);
    position.Dispose();
    this.range.SetPaM(range);
    if (!this.hasCursorState)
      context.RestoreCursor({
        activeParagraph: range.GetPoint().GetNode() as SwTextNode,
        pendingCharacterItems: new SfxItemSet(doc.GetAttrPool(), [
          [RES_CHRATR_BEGIN, RES_CHRATR_END - 1],
        ]),
        point: {
          node: range.GetPoint().GetNode() as SwTextNode,
          offset: range.GetPoint().GetContentIndex(),
        },
        ...(range.HasMark()
          ? {
              mark: {
                node: range.GetMark().GetNode() as SwTextNode,
                offset: range.GetMark().GetContentIndex(),
              },
            }
          : {}),
      });
    return range;
  }
}

/** Native text-format history owns the old delta, including INVALID entries used by ChgFormat for newly authored items. */
export class SwUndoFormatAttr extends SfxUndoAction<SwUndoRedoContext> {
  public m_oOldSet: SfxItemSet | undefined;
  private readonly m_sFormatName: string;
  private readonly m_nFormatWhich: number;
  private anchorPosition: { node: number; offset: number } | undefined;
  /** Original item-set rvalue or scalar constructor; represented name-lookup families use their actual document tables. @param source - Transferred set or borrowed item. @param format - Actual native format. @returns Action. */
  public constructor(source: SfxItemSet | SfxPoolItem, format: SwFormat) {
    super();
    this.m_sFormatName = format.GetName();
    this.m_nFormatWhich = format.Which();
    this.m_oOldSet =
      source instanceof SfxItemSet ? source : format.GetAttrSet().CloneAsValue(false);
    if (!(source instanceof SfxItemSet)) this.m_oOldSet.Put(source);
    // Original Init never retains a content-node index that can become stale.
    this.m_oOldSet.ClearItem(RES_CNTNT);
    this.SaveFlyAnchor();
  }
  /** Native optional old item-set member destruction. @returns Nothing. */
  public override Dispose(): void {
    this.m_oOldSet?.Dispose();
    this.m_oOldSet = undefined;
  }
  /** Original PutAttr overwrites previously recorded values and excludes content indices. @param item - Borrowed old item. @param doc - Original owner. @returns Nothing. */
  public PutAttr(item: SfxPoolItem, doc: SwDoc): void {
    void doc;
    if (item.Which() !== RES_CNTNT) this.m_oOldSet?.Put(item);
    if (item.Which() === RES_ANCHOR) this.SaveFlyAnchor();
  }
  /** Retains the existing browser translation of this native undo operation. @returns Label. */
  public override GetComment(): string {
    return "Change Style Attributes";
  }
  /** Applies the native old set and captures the reverse delta through original format notifications. @param context - Current document. @returns Nothing. */
  public override UndoWithContext(context: SwUndoRedoContext): void {
    if (!this.m_oOldSet) return;
    const format = this.GetFormat(context.GetDoc());
    if (!format) return;
    const helper = new SwUndoFormatAttrHelper(format);
    try {
      const anchor = this.m_oOldSet.GetItemIfSet(RES_ANCHOR, false);
      let restored = false;
      if (anchor instanceof SwFormatAnchor && format instanceof SwFlyFrameFormat) {
        restored = this.RestoreFlyAnchor(format, anchor, this.m_oOldSet);
        if (!restored) this.m_oOldSet.ClearItem(RES_ANCHOR);
      }
      if (!restored) format.SetFormatAttrSet(this.m_oOldSet);
      const undo = helper.GetUndo();
      if (undo) {
        this.m_oOldSet.Dispose();
        this.m_oOldSet = undo.m_oOldSet;
        this.anchorPosition = undo.anchorPosition;
        undo.m_oOldSet = undefined;
      } else this.m_oOldSet.ClearItem();
    } finally {
      helper.Dispose();
    }
    if (format instanceof SwFlyFrameFormat) context.RestoreFlySelection?.(format);
  }
  /** Stores the original numeric anchor coordinates, leaving no registered position in Undo history. @returns Nothing. */
  private SaveFlyAnchor(): void {
    const item = this.m_oOldSet?.GetItemIfSet(RES_ANCHOR, false);
    if (!(item instanceof SwFormatAnchor)) return;
    const node = item.GetAnchorNode();
    if (!node || item.GetAnchorId() === AnchorId.FLY_AT_PAGE) {
      this.anchorPosition = undefined;
      return;
    }
    this.anchorPosition = { node: node.GetIndex(), offset: item.GetAnchorContentOffset() };
    this.m_oOldSet?.Put(new SwFormatAnchor(item.GetAnchorId()), true);
  }

  /** Restores the original marker and attribute set at the recorded numeric anchor position. @param format - Resolved original fly. @param anchor - Stored anchor type. @param items - Other recorded items. @returns Whether the anchor position was still available. */
  private RestoreFlyAnchor(
    format: SwFlyFrameFormat,
    anchor: SwFormatAnchor,
    items: SfxItemSet,
  ): boolean {
    const type = anchor.GetAnchorId();
    const coordinates = this.anchorPosition;
    const doc = format.GetDoc();
    const node = coordinates && doc.GetNodes().entries()[coordinates.node];
    const text = node?.GetTextNode();
    if (
      type !== AnchorId.FLY_AT_PAGE &&
      (type === AnchorId.FLY_AT_FLY
        ? node?.FindFlyStartNode() !== node
        : !text || (coordinates?.offset ?? 0) > text.Len())
    )
      return false;

    const next = new SwFormatAnchor(type, anchor.GetPageNum());
    const position = node && new SwPosition(node, coordinates?.offset ?? 0);
    const delta = items.Clone();
    try {
      if (position) next.SetAnchor(position);
      delta.ClearItem(RES_ANCHOR);
      return ApplyFlyFrameAnchor(format, next, delta, true);
    } finally {
      position?.Dispose();
      next.Dispose();
      delta.Dispose();
    }
  }

  /** Original represented name lookup branches over real family tables. Volatile table/section/box node-index capture, draw-selection responsibilities remain unported. @param document - Actual document. @returns Actual named owner or absence. */
  private GetFormat(document: SwDoc): SwFormat | undefined {
    switch (this.m_nFormatWhich) {
      case RES_TXTFMTCOLL:
        return document.FindTextFormatCollByName(this.m_sFormatName);
      case RES_CHRFMT:
        return document.FindCharFormatByName(this.m_sFormatName);
      case RES_GRFFMTCOLL: {
        const format = document.GetDfltGrfFormatColl();
        return format.GetName() === this.m_sFormatName ? format : undefined;
      }
      case RES_FRMFMT:
      case RES_FLYFRMFMT:
      case RES_DRAWFRMFMT: {
        const special = document.GetSpzFrameFormats();
        const position = special.findByTypeAndName(this.m_nFormatWhich, this.m_sFormatName);
        if (position !== special.typeAndNameEnd()) return special.GetFormatByTypeAndName(position);
        return document.FindFrameFormatByName(this.m_sFormatName);
      }
      default:
        return undefined;
    }
  }
  /** Original redo calls the same operation. @param context - Current document. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    this.UndoWithContext(context);
  }
}

/** Native ResetAttrAtFormat history retains the direct attributes and exact format owner. */
export class SwUndoFormatResetAttr extends SwUndo {
  private readonly original: SfxItemSet;

  /** Captures only direct attributes that the reset will clear. @param format - Actual style owner. @param ids - WhichIds to reset. @returns Undo action. */
  constructor(
    private readonly format: SwFormat,
    ids: readonly number[],
  ) {
    super("Reset Style Attributes");
    const attributes = format.GetAttrSet();
    this.original = new SfxItemSet(attributes.GetPool(), attributes.GetRanges());
    for (const which of ids) {
      const item = attributes.GetItemIfSet(which, false);
      if (item) this.original.Put(item);
    }
  }

  /** Releases the old native item set. @returns Nothing. */
  public override Dispose(): void {
    this.original.Dispose();
  }

  /** Restores the original direct style attributes. @returns Nothing. */
  protected override UndoImpl(): void {
    this.format.SetFormatAttrSet(this.original);
    this.broadcastStyleChange();
  }

  /** Clears exactly the same old direct attributes. @returns Nothing. */
  protected override RedoImpl(): void {
    for (const item of this.original.entries()) this.format.ResetFormatAttr(item.Which());
    this.broadcastStyleChange();
  }

  /** Refreshes style lists and their document clients. @returns Nothing. */
  private broadcastStyleChange(): void {
    this.format
      .GetDoc()
      .NotifyModelChange({ kind: "format-inheritance-changed", formatId: this.format.GetName() });
  }
}

/** Original format notification helper owns the captured SwUndoFormatAttr until its old set is transferred. */
export class SwUndoFormatAttrHelper extends SwClient {
  private m_pUndo: SwUndoFormatAttr | undefined;
  /** Registers the actual client on the actual text collection. @param m_rFormat - Borrowed collection. @returns Helper. */
  constructor(private readonly m_rFormat: SwFormat) {
    super();
    this.RegisterToModify(m_rFormat);
  }
  /** Borrows the captured native action. @returns Action or absence. */
  GetUndo(): SwUndoFormatAttr | undefined {
    return this.m_pUndo;
  }
  /** Original explicit unique-pointer ownership transfer, distinct from borrowed GetUndo. @returns Owned action or absence. */
  ReleaseUndo(): SwUndoFormatAttr | undefined {
    const result = this.m_pUndo;
    this.m_pUndo = undefined;
    return result;
  }
  /** Native captured-action member destruction precedes SwClient-base cleanup. @returns Nothing. */
  public override Dispose(): void {
    this.m_pUndo?.Dispose();
    this.m_pUndo = undefined;
    super.Dispose();
  }
  /** Original change and legacy-item callbacks retain native old-before-new admission. @param source - Notifying owner. @param hint - Original hint. @returns Nothing. */
  protected override SwClientNotify(source: SwModify, hint: SwModelHint): void {
    void source;
    if (hint.kind === "attr-set-change") {
      if (!hint.m_pOld || !hint.m_pNew) return;
      const set = hint.m_pOld.GetChgSet();
      if (!this.m_pUndo) this.m_pUndo = new SwUndoFormatAttr(new SfxItemSet(set), this.m_rFormat);
      else
        for (const iterator = new SfxItemIter(set); !iterator.IsAtEnd(); iterator.Next())
          this.m_pUndo.PutAttr(iterator.GetCurItem(), this.m_rFormat.GetDoc());
      return;
    }
    if (hint.kind === "object-dying")
      throw new Error("SwUndoFormatAttrHelper owner died during capture.");
    if (hint.kind !== "legacy-modify" || !hint.m_pOld || !hint.m_pNew) return;
    if (hint.m_pOld.Which() <= POOLATTR_END) {
      if (!this.m_pUndo) this.m_pUndo = new SwUndoFormatAttr(hint.m_pOld, this.m_rFormat);
      else this.m_pUndo.PutAttr(hint.m_pOld, this.m_rFormat.GetDoc());
    }
  }
}

/** Native default-attribute undo swaps via the default text collection's actual notification channel. */
export class SwUndoDefaultAttr extends SfxUndoAction<SwUndoRedoContext> {
  private m_oOldSet: SfxItemSet | undefined;
  private m_pTabStop: SvxTabStopItem | undefined;
  /** Original default undo captures tab stops separately because their values may be mutated in place. @param set - Old defaults. @param doc - Owning document. @returns Action. */
  constructor(set: SfxItemSet, doc: SwDoc) {
    super();
    void doc;
    const tabs = set.GetItemIfSet(RES_PARATR_TABSTOP, false) as SvxTabStopItem | undefined;
    if (tabs) {
      this.m_pTabStop = tabs.Clone();
      if (set.Count() !== 1) this.m_oOldSet = new SfxItemSet(set);
    } else this.m_oOldSet = new SfxItemSet(set);
  }
  /** Native optional set and unique tab-stop member destruction. @returns Nothing. */
  public override Dispose(): void {
    this.m_pTabStop?.Dispose();
    this.m_pTabStop = undefined;
    this.m_oOldSet?.Dispose();
    this.m_oOldSet = undefined;
  }
  /** Native default-attribute operation label. @returns Label. */
  public override GetComment(): string {
    return "Modify default values";
  }
  /** Original old-set notification transfer precedes the independent tab-stop swap. @param context - Current document. @returns Nothing. */
  public override UndoWithContext(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    if (this.m_oOldSet) {
      const helper = new SwUndoFormatAttrHelper(doc.GetDfltTextFormatColl());
      try {
        doc.SetDefault(this.m_oOldSet);
        this.m_oOldSet.Dispose();
        this.m_oOldSet = undefined;
        const captured = helper.GetUndo();
        if (captured?.m_oOldSet) {
          this.m_oOldSet = captured.m_oOldSet;
          captured.m_oOldSet = undefined;
        }
      } finally {
        helper.Dispose();
      }
    }
    if (this.m_pTabStop) {
      const old = doc.GetDefault(RES_PARATR_TABSTOP).Clone() as SvxTabStopItem;
      doc.SetDefault(this.m_pTabStop);
      this.m_pTabStop.Dispose();
      this.m_pTabStop = old;
    }
  }
  /** Original redo reuses UndoImpl. @param context - Current document. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    this.UndoWithContext(context);
  }
}
