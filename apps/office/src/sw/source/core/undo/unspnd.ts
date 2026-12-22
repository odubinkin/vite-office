/** @fileoverview Implements the bounded SwUndoSplitNode action from pinned LibreOffice unspnd.cxx. */

import type { SwTextNode } from "../txtnode/ndtxt";
import { SwPosition } from "../crsr/pam";
import { GetUndoTextNode, SwUndo, type SwUndoCursorState, type SwUndoRedoContext } from "./undobj";
import { SwInsertRedline } from "./unredln-insert";
import { SwHistory } from "./rolbck";
import { resetParagraphTextAttributes } from "../txtnode/txtedt";

/** Reversible paragraph split retaining node references and one content offset. */
export class SwUndoSplitNode extends SwUndo {
  /** Creates one split action. @param sourceParagraph - Original leading node. @param offset - Split offset. @param before - Cursor before split. @param after - Cursor after split. @param uncounted - Apply SwDoc::NoNum to the continuation. @returns Nothing. */
  public constructor(
    private readonly sourceParagraph: SwTextNode,
    private readonly offset: number,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
    private readonly uncounted = false,
  ) {
    super("New Paragraph", before, after);
    this.redline = SwInsertRedline.Create(sourceParagraph, offset);
    const hints = sourceParagraph.GetpSwpHints();
    if (hints !== undefined) {
      const history = new SwHistory();
      history.CopyAttr(hints, sourceParagraph.GetIndex(), 0, sourceParagraph.Len(), false);
      if (history.Count() !== 0) this.m_pHistory = history;
    }
  }

  /** Reports retained native history entries without retaining a full document snapshot. @returns Approximate payload units. */
  public override GetPayloadSize(): number {
    return 1 + (this.m_pHistory?.Count() ?? 0) * 4;
  }

  /** Releases native ranged attribute history when the action is discarded. @returns Nothing. */
  public override Dispose(): void {
    this.redline?.Dispose();
    this.m_pHistory?.Dispose();
    this.m_pHistory = undefined;
    super.Dispose();
  }

  /** Joins the split trailing node back into the leading node. @param context - Active Writer context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc();
    const source = GetUndoTextNode(document, this.sourceParagraph);
    const trailing = this.trailingParagraph;
    if (trailing?.GetIndex() !== source.GetIndex() + 1)
      throw new Error("SwUndoSplitNode requires the adjacent continuation.");
    this.redline?.BeforeUndo(source);
    source.JoinNext();
    this.redline?.AfterUndo(source);
    if (this.m_pHistory !== undefined) {
      resetParagraphTextAttributes(source);
      this.m_pHistory.TmpRollback(document, 0, false);
    }
  }

  /** Splits the leading node at the retained content offset. @param context - Active Writer context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc();
    const source = GetUndoTextNode(document, this.sourceParagraph);
    const splitPosition = new SwPosition(source, this.offset, "redline");
    const operations = document.GetDocumentContentOperationsManager();
    this.redline?.BeforeInsert(source, this.offset);
    try {
      this.trailingParagraph = operations.SplitNode(splitPosition, this.trailingParagraph);
    } finally {
      splitPosition.Dispose();
    }
    if (this.uncounted && this.trailingParagraph.GetNumRule())
      this.trailingParagraph.SetCountedInList(false);
    this.redline?.AfterInsert(source, this.offset, this.trailingParagraph, 0);
    this.m_pHistory?.SetTmpEnd(this.m_pHistory.Count());
    const after = new SwPosition(this.trailingParagraph, 0);
    try {
      this.SetAfterCursorPosition(after);
    } finally {
      after.Dispose();
    }
  }

  private readonly redline: SwInsertRedline | undefined;
  private trailingParagraph: SwTextNode | undefined;
  private m_pHistory: SwHistory | undefined;
}
