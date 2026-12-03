/** @fileoverview Numeric Writer SwUndoTextToTable over the native text split, deletion and node owners. */
import { SwBookmark } from "../doc/docbm";
import { AnnotationMark } from "../crsr/annotationmark";
import { SwHistory } from "./rolbck";
import { SwPosition } from "../crsr/pam";
import { ConvertTextToTable, RestoreTextToTableNodes } from "../docnode/ndtbl-convert";
import { SwTableNode } from "../docnode/node";
import { SwTextNode } from "../txtnode/ndtxt";
import { RES_BREAK, RES_PAGEDESC } from "../../../inc/hintids";
import type { SwInsertTableOptions } from "../../../inc/itabenum";
import { SwUndoDelete } from "./undel";
import {
  createWriterCollapsedCursorState,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";
import { SwUndoSplitNode } from "./unspnd";

/** Keeps the original numeric selection and only the native undo records needed to reconstruct its text. */
export class SwUndoTextToTable extends SwUndo {
  private readonly startOffset: number;
  private readonly endOffset: number;
  private readonly firstIndex: number;
  private readonly endIndex: number;
  private readonly actions: SwUndo[] = [];
  private history = new SwHistory();
  private extraParagraphIndex: number | undefined;
  private tableIndex = -1;
  private rowCounts: readonly number[] = [];
  private name: string | undefined;

  /** Captures the admitted native selection and requested conversion. @param before - Editing selection. @param separator - Original UTF-16 delimiter. @param options - Native insertion flags. @param columnPositions - Optional physical tab positions. @returns Nothing. */
  constructor(
    before: SwUndoCursorState,
    private readonly separator: string,
    private readonly options: SwInsertTableOptions,
    private readonly columnPositions?: readonly number[],
  ) {
    super("Text to Table", before, before);
    const mark = before.mark ?? before.point,
      point = before.point;
    const first =
      point.node.GetIndex() < mark.node.GetIndex() ||
      (point.node === mark.node && point.offset < mark.offset);
    const start = first ? point : mark,
      end = first ? mark : point;
    this.startOffset = start.offset;
    this.endOffset = end.offset;
    this.firstIndex = start.node.GetIndex();
    this.endIndex = end.node.GetIndex();
  }

  /** Counts retained native formatting and delimiter history. @returns Saved payload units. */
  public override GetPayloadSize(): number {
    return this.actions.reduce(
      /** Counts one native text edit. @param sum - Prior payload. @param action - Retained change. @returns Total. */ (
        sum,
        action,
      ) => sum + action.GetPayloadSize(),
      this.rowCounts.length + this.history.Count(),
    );
  }

  /** Disposes the owned granular native history. @returns Nothing. */
  public override Dispose(): void {
    for (const action of this.actions.splice(0)) action.Dispose();
    this.history.Dispose();
    super.Dispose();
  }

  /** Wraps selected text as actual table sections and adds original ragged-row padding. @param context - Active undo shell. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      nodes = doc.GetNodes();
    for (const action of this.actions.splice(0)) action.Dispose();
    const textContext = this.TextContext(context);
    this.history.Dispose();
    this.history = new SwHistory();
    for (const mark of doc.GetIDocumentMarkAccess().GetAllMarks()) {
      if (mark instanceof SwBookmark || mark instanceof AnnotationMark) {
        const point = mark.GetMarkPos().GetNodeIndex(),
          end = mark.GetMarkEnd().GetNodeIndex();
        const start = mark.GetMarkStart().GetNodeIndex();
        if (start <= this.endIndex && end >= this.firstIndex)
          this.history.AddIMark(
            mark,
            point >= this.firstIndex && point <= this.endIndex,
            mark.IsExpanded(),
          );
      }
    }

    for (let index = this.firstIndex; index <= this.endIndex; ++index) {
      const paragraph = nodes.at(index) as SwTextNode;
      const items = paragraph.GetpSwAttrSet();
      if (items?.GetItemIfSet(RES_BREAK, false) || items?.GetItemIfSet(RES_PAGEDESC, false))
        this.history.CopyFormatAttr(items, index);
    }

    this.name ??= doc.GetUniqueTableName();
    const converted = ConvertTextToTable(doc, {
      start: nodes.at(this.firstIndex) as SwTextNode,
      startOffset: this.startOffset,
      end: nodes.at(this.endIndex) as SwTextNode,
      endOffset: this.endOffset,
      name: this.name,
      separator: this.separator,
      options: this.options,
      ...(this.columnPositions ? { columnPositions: this.columnPositions } : {}),
      split:
        /** Records one native text split. @param node - Leading paragraph. @param offset - UTF-16 boundary. @returns Trailing paragraph. */ (
          node,
          offset,
        ) => this.Split(node, offset, textContext),
      deleteSeparator:
        /** Records one native separator deletion. @param node - Trailing paragraph. @param separator - Original deleted character. @returns Nothing. */ (
          node,
          separator,
        ) => this.DeleteSeparator(node, separator, textContext),
    });
    const { table, first, rowCounts, extraParagraphIndex } = converted;
    this.tableIndex = table.GetTableNode().GetIndex();
    this.rowCounts = rowCounts;
    this.extraParagraphIndex = extraParagraphIndex;
    const caret = new SwPosition(first, 0);
    try {
      this.SetAfterCursorPosition(caret);
    } finally {
      caret.Dispose();
    }
  }

  /** Reopens original text nodes, rejoins split paragraphs and restores separators. @param context - Active undo shell. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const nodes = context.GetDoc().GetNodes();
    const table = nodes.at(this.tableIndex) as SwTableNode;
    const extra =
      this.extraParagraphIndex === undefined ? undefined : nodes.at(this.extraParagraphIndex);
    RestoreTextToTableNodes(table.GetTable(), this.rowCounts);
    if (extra instanceof SwTextNode) nodes.removeTextNode(extra);
    const textContext = this.TextContext(context);
    for (const action of [...this.actions].reverse()) action.UndoWithContext(textContext);
    this.history.TmpRollback(context.GetDoc(), 0, false);
  }

  /** Supplies a document to internal native text edits whose cursor is owned by the outer conversion. @param context - Live editing context. @returns Document-only context. */
  private TextContext(context: SwUndoRedoContext): SwUndoRedoContext {
    return {
      GetDoc: /** Returns the same document as the active shell. @returns Document. */ () =>
        context.GetDoc(),
      RestoreCursor:
        /** Releases the intermediate text cursor state. @param state - Internal cursor. @returns Nothing. */ (
          state,
        ) => state.pendingCharacterItems.Dispose(),
    };
  }

  /** Reuses the existing native split and paragraph-format undo. @param node - Original leading paragraph. @param offset - Native UTF-16 split offset. @param context - Document-only context. @returns Actual trailing node. */
  private Split(node: SwTextNode, offset: number, context: SwUndoRedoContext): SwTextNode {
    const state = CaptureTextToTableCursor(node, offset);
    try {
      const action = new SwUndoSplitNode(node, offset, state, state);
      this.actions.push(action);
      action.RedoWithContext(context);
      return node.GetNodes().at(node.GetIndex() + 1) as SwTextNode;
    } finally {
      state.pendingCharacterItems.Dispose();
    }
  }

  /** Records the original separator before native deletion. @param node - Actual split paragraph. @param separator - Original character. @param context - Document-only context. @returns Nothing. */
  private DeleteSeparator(node: SwTextNode, separator: string, context: SwUndoRedoContext): void {
    const state = CaptureTextToTableCursor(node, 0);
    try {
      const action = new SwUndoDelete(node, 0, separator, "delete", undefined, state, state);
      this.actions.push(action);
      action.RedoWithContext(context);
    } finally {
      state.pendingCharacterItems.Dispose();
    }
  }
}

/** Captures a native internal cursor and releases the borrowed attribute query. @param node - Actual paragraph. @param offset - Content offset. @returns Native cursor state. */
function CaptureTextToTableCursor(node: SwTextNode, offset: number): SwUndoCursorState {
  const items = node.GetCharacterItemsAt(offset);
  try {
    return createWriterCollapsedCursorState(node, offset, items);
  } finally {
    items.Dispose();
  }
}
