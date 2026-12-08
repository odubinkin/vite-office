/** @fileoverview Native SwUndoTableToText over live paragraphs and temporarily detached table structure. */
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { AnnotationMark } from "../crsr/annotationmark";
import { SwPosition } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { SwBookmark } from "../doc/docbm";
import {
  ConvertTableToText,
  RestoreTableToTextStructure,
  type TableToTextJoin,
  type TableToTextStructure,
} from "../docnode/ndtbl-table-to-text";
import { SwTableNode, type SwNode } from "../docnode/node";
import { SwTextNode } from "../txtnode/ndtxt";
import { SwHistory } from "./rolbck";
import { SwUndo, type SwUndoCursorState, type SwUndoRedoContext } from "./undobj";

/** Records the original table range, removed separators and original table structure. */
export class SwUndoTableToText extends SwUndo {
  private readonly first: number;
  private readonly document: SwDoc;
  private structure: readonly TableToTextStructure[] = [];
  private joins: TableToTextJoin[] = [];
  private history = new SwHistory();
  private sectionId: number | undefined;
  private readonly removedText: number[] = [];

  /** Captures the selected native table and original cursor. @param table - Original table node. @param delimiter - Native UTF-16 delimiter. @param before - Original cursor and selection. @returns Nothing. */
  public constructor(
    table: SwTableNode,
    private readonly delimiter: string,
    before: SwUndoCursorState,
  ) {
    super("Table to Text", before, before);
    this.first = table.GetIndex();
    this.document = table.GetDoc();
  }

  /** Counts retained structural and formatting data independently of the remaining live document. @returns Retained history units. */
  public override GetPayloadSize(): number {
    return this.structure.length + this.joins.length + this.history.Count();
  }

  /** Converts the live table at the saved numeric position and retains its detached owners. @param context - Native document history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      nodes = doc.GetNodes();
    const table = nodes.at(this.first);
    if (!(table instanceof SwTableNode))
      throw new Error("Table conversion redo requires a live table.");
    const end = table.EndOfSectionIndex(),
      detached: SwNode[] = [];
    this.structure = nodes
      .entries()
      .slice(this.first, end + 1)
      .map(
        /** Saves the actual section hierarchy for replay with live text owners. @param node - Original section entry. @returns Entry and containing section. */ (
          node,
        ) => ({ node, parent: node.StartOfSectionNode() }),
      );
    this.history.Dispose();
    this.history = new SwHistory();
    this.joins = [];
    this.SaveHistory(this.first, end);
    const target = ConvertTableToText(table, this.delimiter, this.joins, detached);
    const undoNodes = doc.GetUndoManager().GetUndoNodes();
    this.sectionId = undoNodes.RetainSection(detached);
    for (const { following } of this.joins) this.removedText.push(undoNodes.RetainNode(following));
    const caret = new SwPosition(target, 0);
    try {
      this.SetAfterCursorPosition(caret);
    } finally {
      caret.Dispose();
    }
  }

  /** Separates joined paragraphs, reattaches the former table and restores native history. @param context - Active document history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      nodes = doc.GetNodes();
    const undoNodes = doc.GetUndoManager().GetUndoNodes();
    if (this.sectionId === undefined) throw new Error("Missing converted Writer table section.");
    for (const { leading, following, offset } of [...this.joins].reverse()) {
      // Split after the separator first so registered positions at the next cell's leading
      // boundary keep their original relative offset.
      leading.SplitContent(offset + 1, { node: following, preserveFormat: true });
      following.SetStartOfSection(leading.StartOfSectionNode());
      leading.EraseText(offset, 1);
      nodes.insertTextNodeAfter(leading, following);
    }
    RestoreTableToTextStructure(this.structure, this.first);
    undoNodes.TakeSection(this.sectionId);
    this.sectionId = undefined;
    for (const id of this.removedText.splice(0)) undoNodes.Release(id);
    for (const { node } of this.structure)
      if (node instanceof SwTextNode) {
        node.ResetAllAttr();
        node.ClearSwpHintsArr(false);
      }
    this.history.TmpRollback(doc, 0, false);
    this.structure = [];
    this.joins = [];
  }

  /** Disposes retained structure and paragraph owners once they are no longer needed for undo. @returns Nothing. */
  public override Dispose(): void {
    const undoNodes = this.document.GetUndoManager().GetUndoNodes();
    if (this.sectionId !== undefined) undoNodes.Release(this.sectionId);
    this.sectionId = undefined;
    for (const id of this.removedText.splice(0)) undoNodes.Release(id);
    this.structure = [];
    this.joins = [];
    this.history.Dispose();
    super.Dispose();
  }

  /** Copies native text format, registered marks and floating-anchor history before nodes move. @param start - First original node index. @param end - Table's end index. @returns Nothing. */
  private SaveHistory(start: number, end: number): void {
    for (const { node } of this.structure) {
      if (!(node instanceof SwTextNode)) continue;
      const index = node.GetIndex();
      this.history.AddColl(node.GetTextFormatColl(), index, node.GetNodeType());
      const items = node.GetpSwAttrSet();
      if (items) this.history.CopyFormatAttr(items, index);
      this.history.CopyAttr(node.GetpSwpHints(), index, 0, node.Len(), false);
    }
    for (const mark of this.document.GetIDocumentMarkAccess().GetAllMarks()) {
      if (!(mark instanceof SwBookmark || mark instanceof AnnotationMark)) continue;
      if (mark.GetMarkStart().GetNodeIndex() > end || mark.GetMarkEnd().GetNodeIndex() < start)
        continue;
      const index = mark.GetMarkPos().GetNodeIndex();
      this.history.AddIMark(mark, start <= index && index < end, mark.IsExpanded());
    }
    for (const format of this.document.GetSpzFrameFormats()) {
      const anchor = format.GetAnchor(),
        type = anchor.GetAnchorId();
      if (type !== RndStdIds.FLY_AT_CHAR && type !== RndStdIds.FLY_AT_PARA) continue;
      const index = anchor.GetAnchorNode()?.GetIndex();
      if (index !== undefined && start <= index && index < end)
        this.history.AddChangeFlyAnchor(format);
    }
  }
}
