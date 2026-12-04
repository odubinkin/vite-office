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

/** Retains content owners removed with an interval of complete original nodes. */
class SectionEdgeContentHistory extends SwUndoSaveContent {
  /** Saves content indices before detaching the range. @param first - Leading bound. @param limit - Exclusive end. @returns Nothing. */
  public Save(first: SwPosition, limit: SwPosition): void {
    this.DelContentIndex(first, limit, DelContentType.AllMask | DelContentType.CheckNoCntnt);
  }

  /** Restores content indices after attaching the original nodes. @param doc - Owning document. @returns Nothing. */
  public Restore(doc: SwDoc): void {
    this.m_pHistory?.Rollback(doc);
    this.m_pHistory = undefined;
  }
}

/** Owns the whole-node portion of native DeleteRange and DelFullPara at named section edges. */
export class SwUndoDeleteSectionEdge extends SwUndo {
  private readonly content = new SectionEdgeContentHistory();
  private detached: number | undefined;
  private index = 0;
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
    if (lower === upper) return;
    this.index = lower.GetIndex();
    const start = new SwPosition(lower);
    const limit = new SwPosition(upper);
    const target = new SwPosition(this.caret.node, this.caret.offset);
    const range = new SwPaM(limit, start);
    try {
      this.content.Save(start, limit);
      PaMCorrAbs(range, target);
      this.detached = doc
        .GetUndoManager()
        .GetUndoNodes()
        .RetainSection(
          nodes.DetachNodeRange(this.index, upper.GetIndex(), this.caret.node, this.caret.offset),
        );
    } finally {
      range.Dispose();
      target.Dispose();
      limit.Dispose();
      start.Dispose();
    }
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
    if (this.detached === undefined) return;
    const doc = context.GetDoc();
    const nodes = doc.GetUndoManager().GetUndoNodes().TakeSection(this.detached);
    doc.GetNodes().RestoreSection(this.index, nodes);
    this.detached = undefined;
    this.content.Restore(doc);
  }

  /** Releases still-detached nodes and their content indices. @returns Nothing. */
  public override Dispose(): void {
    const doc = this.span.first.node.GetDoc();
    this.content.Dispose(doc);
    if (this.detached !== undefined) doc.GetUndoManager().GetUndoNodes().Release(this.detached);
    super.Dispose();
  }
}
