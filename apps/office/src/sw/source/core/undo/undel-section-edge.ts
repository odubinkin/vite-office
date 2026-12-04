/** @fileoverview Retains complete native nodes removed by an edge deletion in a section. */
import { CheckNodesRange, SwPaM, SwPosition } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { PaMCorrAbs } from "../doc/doccorr";
import { SwNodes } from "../docnode/nodes";
import type { SwNode } from "../docnode/node";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwRedlineReviewRange } from "../doc/DocumentRedlineManager-review";
import { GetInsertedRedlineSection } from "../doc/docredln.section";
import {
  DelContentType,
  SwUndo,
  SwUndoSaveContent,
  type SwUndoCursorPosition,
  type SwUndoRedoContext,
} from "./undobj";

/** Moves complete native node intervals into undo storage with their content indices. */
export class SwDeleteNodeRangeHistory extends SwUndoSaveContent {
  private detached: number | undefined;
  private index = 0;

  /** Moves the original nodes before a deletion joins or removes its boundary paragraphs. @param lower - First removed node. @param upper - First retained node following the interval. @param caret - Live correction target. @param selection - Original textual range for DeleteAndJoin. @returns Nothing. */
  public Move(lower: SwNode, upper: SwNode, caret: SwUndoCursorPosition, selection?: SwPaM): void {
    if (lower === upper) return;
    const doc = lower.GetDoc();
    const nodes = doc.GetNodes();
    const endIndex = upper.GetIndex();
    const lastNode = nodes.at(endIndex - 1);
    const start = new SwPosition(lower);
    const last = new SwPosition(lastNode, lastNode.GetTextNode()?.Len() ?? 0);
    const limit = new SwPosition(upper);
    const target = new SwPosition(caret.node, caret.offset);
    const range = new SwPaM(last, start);
    try {
      if (selection) {
        this.DelContentIndex(selection.GetMark(), selection.GetPoint());
        doc.GetIDocumentMarkAccess().DeleteMarks(lower, upper);
      } else
        this.DelContentIndex(start, limit, DelContentType.AllMask | DelContentType.CheckNoCntnt);
      this.index = lower.GetIndex();
      PaMCorrAbs(range, target);
      this.detached = doc
        .GetUndoManager()
        .GetUndoNodes()
        .RetainSection(
          nodes.DetachNodeRange(this.index, upper.GetIndex(), caret.node, caret.offset),
        );
    } finally {
      range.Dispose();
      target.Dispose();
      limit.Dispose();
      last.Dispose();
      start.Dispose();
    }
  }

  /** Restores original nodes and their saved content indices. @param doc - Owning document. @returns Nothing. */
  public Restore(doc: SwDoc): void {
    if (this.detached === undefined) return;
    const nodes = doc.GetUndoManager().GetUndoNodes().TakeSection(this.detached);
    doc.GetNodes().RestoreSection(this.index, nodes);
    this.detached = undefined;
    this.m_pHistory?.Rollback(doc);
    this.m_pHistory = undefined;
  }

  /** Releases retained native nodes and history. @param doc - Owning document. @returns Nothing. */
  public override Dispose(doc: SwDoc): void {
    if (this.detached !== undefined) doc.GetUndoManager().GetUndoNodes().Release(this.detached);
    this.detached = undefined;
    super.Dispose(doc);
  }
}

/** Owns the whole-node portion of native DeleteRange and DelFullPara at named section edges. */
export class SwUndoDeleteSectionEdge extends SwUndo {
  private readonly content = new SwDeleteNodeRangeHistory();
  private caret: SwUndoCursorPosition;

  /** Creates history for the complete nodes in the native edge decision. @param span - Accepted structural edge review. @returns Reversible deletion. */
  public constructor(private readonly span: SwRedlineReviewRange) {
    super("");
    this.caret = span.first;
  }

  /** Supplies the live surviving caret position to the outer review action. @returns Caret. */
  public GetCaret(): SwUndoCursorPosition {
    return this.caret;
  }

  /** Detaches the original nodes before the surrounding redline history rebinds its endpoints. @param context - Native undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const nodes = doc.GetNodes();
    const { first, last, change, sectionEdge } = this.span;
    let lower: SwNode;
    let upper: SwNode;
    if (sectionEdge === "prefix") {
      const section = GetInsertedRedlineSection(change);
      if (!section) throw new Error("Writer prefix review lost its section.");
      lower = nodes.at(section.GetIndex() + 1);
      upper = last.node;
      this.caret = { node: last.node, offset: 0 };
    } else {
      lower = first.node;
      upper = lower.StartOfSectionNode().EndOfSectionNode();
      this.caret = this.FindSurvivor(lower, upper);
    }
    this.content.Move(lower, upper, this.caret);
  }

  /** Chooses the next original content position or the preceding surviving paragraph. @param lower - First removed node. @param upper - Retained section end. @returns Live cursor outside the deleted range. */
  private FindSurvivor(lower: SwNode, upper: SwNode): SwUndoCursorPosition {
    const forward = new SwPosition(upper);
    const backward = new SwPosition(lower);
    try {
      const next = SwNodes.GoNext(forward)?.GetTextNode();
      if (next && this.SameStory(lower, next)) return { node: next, offset: 0 };
      const previous = SwNodes.GoPrevious(backward)?.GetTextNode();
      if (
        previous &&
        (this.SameStory(lower, previous) ||
          previous.GetIndex() > lower.StartOfSectionNode().GetIndex())
      )
        return { node: previous, offset: previous.Len() };
      throw new Error("Writer full paragraph deletion lost its surviving text position.");
    } finally {
      backward.Dispose();
      forward.Dispose();
    }
  }

  /** Keeps the deletion cursor in its original story and cell. @param origin - Deletion owner. @param target - Candidate paragraph. @returns Whether the paragraph can receive the cursor. */
  private SameStory(origin: SwNode, target: SwTextNode): boolean {
    return (
      (!origin.GetTableBox() || origin.GetTableBox() === target.GetTableBox()) &&
      origin.FindFlyStartNode() === target.FindFlyStartNode() &&
      CheckNodesRange(origin, target, true)
    );
  }

  /** Restores the original nodes before restoring their anchored content. @param context - Native undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.content.Restore(context.GetDoc());
  }

  /** Releases still-detached nodes and their content indices. @returns Nothing. */
  public override Dispose(): void {
    const doc = this.span.first.node.GetDoc();
    this.content.Dispose(doc);
    super.Dispose();
  }
}
