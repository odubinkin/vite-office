/** @fileoverview Retains the actual Writer node section for complete table deletion and undo. */
import { SwNodeIndex, SwPaM, SwPosition } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import type { SwRangeRedline } from "../doc/docredln";
import { PaMCorrAbs } from "../doc/doccorr";
import type { SwTableNode } from "../docnode/node";
import { SwUndoSectionRedlines } from "./unredln-section";
import { SwNodes } from "../docnode/nodes";
import type { SwTextNode } from "../txtnode/ndtxt";
import {
  createWriterCollapsedCursorState,
  SwUndo,
  SwUndoSaveContent,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Retains content indices and anchored formats through the existing native undo history. */
class TableDeleteContent extends SwUndoSaveContent {
  private redlines: SwUndoSectionRedlines | undefined;
  /** Removes content owners associated with the complete table section. @param table - Selected native table. @returns Nothing. */
  public Save(table: SwTableNode): void {
    const start = new SwPosition(table);
    const end = new SwPosition(table.EndOfSectionNode());
    try {
      this.redlines = new SwUndoSectionRedlines(start, end);
      this.DelContentIndex(start, end);
    } finally {
      end.Dispose();
      start.Dispose();
    }
  }

  /** Restores the saved content owners once their native nodes are connected again. @param document - Owner of the section. @returns Nothing. */
  public Restore(document: SwDoc): void {
    this.m_pHistory?.Rollback(document);
    this.m_pHistory = undefined;
    this.redlines?.Restore();
    this.redlines = undefined;
  }

  /** Releases detached redlines and ordinary section history. @param doc - Owner document. @returns Nothing. */
  public override Dispose(doc: SwDoc): void {
    this.redlines?.Dispose();
    super.Dispose(doc);
  }
}

/** Deletes the table's entire structural range and reattaches it on undo. */
export class SwUndoDeleteTable extends SwUndo {
  private readonly document: SwDoc;
  private readonly content = new TableDeleteContent();
  private sectionId: number | undefined;
  private position: number;
  private createdParagraph: SwTextNode | undefined;

  /** Temporarily removes a whole table for redline export, retaining the original nodes for the inverse splice. @param change - Structural deletion redline. @param table - Actual table. @param paragraphs - Table text and their saved copies. @returns Callback that restores the original table and redline positions. */
  public static DetachCopyForExport(
    change: SwRangeRedline,
    table: SwTableNode,
    paragraphs: ReadonlyMap<SwTextNode, SwTextNode>,
  ): () => void {
    const doc = table.GetDoc();
    const nodes = doc.GetNodes();
    const start = table.GetIndex();
    const end = table.EndOfSectionIndex();
    const following = nodes.at(end + 1);
    const placeholder = following.IsEndNode()
      ? nodes.MakeTextNode(following, doc.GetDfltTextFormatColl())
      : undefined;
    const anchor = placeholder ?? following;
    const oldPoint = change.GetPoint().GetNode();
    const oldMark = change.GetMark().GetNode();
    const pointAffinity = change.GetPoint().nContent.GetAffinity();
    const markAffinity = change.GetMark().nContent.GetAffinity();
    const restores: (() => void)[] = [];
    for (const entry of doc.GetIDocumentRedlineAccess().GetRedlineTable().entries()) {
      if (entry === change) continue;
      for (const bound of entry.HasMark()
        ? [entry.GetPoint(), entry.GetMark()]
        : [entry.GetPoint()]) {
        const index = bound.GetNodeIndex();
        if (index < start || index > end) continue;
        const node = bound.GetNode();
        const offset = bound.GetContentIndex();
        restores.push(
          /** Rebinds an original adjacent range after restoring the table. @returns Nothing. */
          () => bound.Assign(node, offset),
        );
        bound.Assign(anchor);
      }
    }
    for (const [source, copy] of paragraphs) {
      const original = source.SaveRedlineContentIndices(0, source.Len(), true);
      original(copy, 0);
      restores.push(
        /** Restores the original cell's bookmark and cursor indices. @returns Nothing. */
        () => original(source, 0),
      );
    }
    change.GetPoint().Assign(anchor);
    change.GetPoint().nContent.SetAffinity("before");
    change.DeleteMark();
    const removed = nodes.DetachSection(table);
    return /** Restores the actual table nodes and removes a save-only anchor paragraph. @returns Nothing. */ () => {
      nodes.RestoreTableSection(start, removed);
      for (const restore of restores) restore();
      change.GetPoint().Assign(oldPoint);
      change.GetPoint().nContent.SetAffinity(pointAffinity);
      change.SetMark();
      change.GetMark().Assign(oldMark);
      change.GetMark().nContent.SetAffinity(markAffinity);
      change.GetMark().SetOwnerKind("redline");
      if (placeholder) {
        const index = new SwNodeIndex(placeholder);
        try {
          nodes.DelNodes(index);
        } finally {
          index.Dispose();
        }
      }
    };
  }

  /** Stores the native table and the original cursor used by this deletion. @param table - Selected table node. @param before - Actual cursor before the command. @returns Nothing. */
  public constructor(table: SwTableNode, before: SwUndoCursorState) {
    const after = createWriterCollapsedCursorState(
      before.point.node,
      before.point.offset,
      before.pendingCharacterItems,
    );
    super("Delete Table", before, after);
    after.pendingCharacterItems.Dispose();
    this.document = table.GetDoc();
    this.position = table.GetIndex();
  }

  /** Moves the native table section into undo storage and moves the caret underneath it. @param context - Native shell history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const nodes = doc.GetNodes();
    const table = nodes.at(this.position) as SwTableNode;
    const parent = table.StartOfSectionNode();
    const sectionEnd = table.EndOfSectionNode();
    const following = nodes.at(sectionEnd.GetIndex() + 1);
    const forward = new SwPosition(sectionEnd);
    const backward = new SwPosition(table);
    const range = new SwPaM(forward, backward);
    try {
      const next = SwNodes.GoNext(forward)?.GetTextNode() ?? undefined;
      const previous = SwNodes.GoPrevious(backward)?.GetTextNode() ?? undefined;
      const onlyContent =
        parent.GetIndex() + 1 === table.GetIndex() && following === parent.EndOfSectionNode();
      const outerTable = parent.FindTableNode();
      const preferPrevious =
        previous !== undefined &&
        (next === undefined ||
          (next.FindTableNode() !== outerTable &&
            next.StartOfSectionNode().GetIndex() < previous.StartOfSectionNode().GetIndex()));
      let target = onlyContent ? undefined : preferPrevious ? previous : next;
      if (!target) {
        target = nodes.MakeTextNode(following, doc.GetDfltTextFormatColl());
        this.createdParagraph = target;
      }
      this.content.Save(table);
      this.position = table.GetIndex();
      const offset = target === previous ? target.Len() : 0;
      forward.Assign(target, offset);
      PaMCorrAbs(range, forward);
      this.sectionId = doc
        .GetUndoManager()
        .GetUndoNodes()
        .RetainSection(nodes.DetachTableSection(table, forward));
      this.SetAfterCursorPosition(forward);
    } finally {
      range.Dispose();
      backward.Dispose();
      forward.Dispose();
    }
  }

  /** Reattaches the original section before restoring registered content and cursor state. @param context - Native shell history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const id = this.sectionId;
    if (id === undefined) throw new Error("Missing deleted Writer table section.");
    const doc = context.GetDoc();
    const nodes = doc.GetNodes();
    const section = doc.GetUndoManager().GetUndoNodes().TakeSection(id);
    this.sectionId = undefined;
    nodes.RestoreTableSection(this.position, section);
    this.content.Restore(doc);
    if (this.createdParagraph) {
      nodes.removeTextNode(this.createdParagraph);
      this.createdParagraph = undefined;
    }
  }

  /** Releases detached table and content nodes when their history is discarded. @returns Nothing. */
  public override Dispose(): void {
    super.Dispose();
    this.content.Dispose(this.document);
    if (this.sectionId !== undefined) {
      this.document.GetUndoManager().GetUndoNodes().Release(this.sectionId);
      this.sectionId = undefined;
    }
  }
}
