/** @fileoverview Owns full review of a native tracked section insertion. */
import { CheckNodesRange, SwPaM, SwPosition } from "../crsr/pam";
import { GetInsertedRedlineSection } from "../doc/docredln.section";
import type { SwRangeRedline } from "../doc/docredln";
import { PaMCorrAbs } from "../doc/doccorr";
import type { SwSectionNode } from "../docnode/ndsect";
import { SwNodes } from "../docnode/nodes";
import type { SwTextNode } from "../txtnode/ndtxt";
import {
  SwRedlineSaveData,
  SwUndo,
  SwUndoSaveContent,
  type SwUndoCursorPosition,
  type SwUndoRedoContext,
} from "./undobj";
import { SwUndoReviewOverlaps } from "./unredln-overlap";

/** Retains original anchors and marks across complete section removal. */
class SectionContentHistory extends SwUndoSaveContent {
  /** Saves document indices and anchored owners before detaching the native nodes. @param start - Section start. @param end - Section end. @returns Nothing. */
  public Save(start: SwPosition, end: SwPosition): void {
    this.DelContentIndex(start, end);
  }

  /** Restores content owners after reattaching the original nodes. @param section - Original section. @returns Nothing. */
  public Restore(section: SwSectionNode): void {
    this.m_pHistory?.Rollback(section.GetDoc());
    this.m_pHistory = undefined;
  }
}

/** Accepts the native range or rejects it by deleting the complete structural range. */
export class SwUndoReviewSection extends SwUndo {
  private original: SwRedlineSaveData | undefined;
  private readonly overlaps = new SwUndoReviewOverlaps();
  private readonly content = new SectionContentHistory();
  private detached: number | undefined;
  private position: number;
  private fallback: SwTextNode | undefined;
  private caret: SwUndoCursorPosition;

  /** Binds a complete tracked section and its review decision. @param change - Original redline. @param section - Structural range owner. @param cursor - First selectable text position. @param reject - Whether to remove the inserted content. @returns Reversible native review. */
  public constructor(
    private readonly change: SwRangeRedline,
    private section: SwSectionNode,
    cursor: SwUndoCursorPosition,
    private readonly reject: boolean,
  ) {
    super("");
    this.position = section.GetIndex();
    this.caret = cursor;
  }

  /** Provides the native surviving position for the outer review action. @returns Live cursor position. */
  public GetCaret(): SwUndoCursorPosition {
    return this.caret;
  }

  /** Applies full structural review through the original redline table and undo node storage. @param context - Native Writer undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const section = GetInsertedRedlineSection(this.change);
    if (!section) throw new Error("Tracked section review lost its structural boundaries.");
    this.section = section;
    const doc = context.GetDoc();
    const nodes = doc.GetNodes();
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    this.original = new SwRedlineSaveData(this.change, table);
    this.original.Remove();
    if (!this.reject) return;
    const lower = new SwPosition(section);
    const upper = new SwPosition(section.EndOfSectionNode());
    const range = new SwPaM(upper, lower);
    const target = this.FindOutside(section);

    try {
      this.overlaps.Delete(
        table,
        this.change,
        this.change.Start(),
        this.change.End(),
        /** Moves the original section to undo storage together with its content. @returns Nothing. */
        () => {
          const position = new SwPosition(target.node, target.offset);
          try {
            this.content.Save(lower, upper);
            PaMCorrAbs(range, position);
            this.position = section.GetIndex();
            this.detached = doc
              .GetUndoManager()
              .GetUndoNodes()
              .RetainSection(nodes.DetachSection(section, target.node, target.offset));
            this.caret = target;
          } finally {
            position.Dispose();
          }
        },
      );
    } finally {
      range.Dispose();
      upper.Dispose();
      lower.Dispose();
    }
  }

  /** Finds a surviving text position within the story, creating the obligatory paragraph if needed. @param section - Rejected insertion. @returns Native caret outside the section. */
  private FindOutside(section: SwSectionNode): SwUndoCursorPosition {
    const end = new SwPosition(section.EndOfSectionNode());
    const start = new SwPosition(section);
    try {
      const following = SwNodes.GoNext(end)?.GetTextNode();
      if (following && this.SameStory(section, following)) return { node: following, offset: 0 };
      const previous = SwNodes.GoPrevious(start)?.GetTextNode();
      if (previous && this.SameStory(section, previous))
        return { node: previous, offset: previous.Len() };
      const nodes = section.GetNodes();
      const next = nodes.at(section.EndOfSectionIndex() + 1);
      const provisional = nodes.MakeTextNode(next, section.GetDoc().GetDfltTextFormatColl());
      if (this.fallback) nodes.replaceTextNode(provisional, this.fallback);
      else this.fallback = provisional;
      return { node: this.fallback, offset: 0 };
    } finally {
      end.Dispose();
      start.Dispose();
    }
  }

  /** Keeps review caret correction within the original story and cell. @param section - Removed section. @param text - Surviving text. @returns Whether the text is in the same owner. */
  private SameStory(section: SwSectionNode, text: SwTextNode): boolean {
    return (
      section.GetTableBox() === text.GetTableBox() &&
      section.FindFlyStartNode() === text.FindFlyStartNode() &&
      CheckNodesRange(section, text, true)
    );
  }

  /** Restores the removed nodes and original tracked boundaries in document order. @param context - Native Writer undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const nodes = doc.GetNodes();
    if (this.detached !== undefined) {
      this.overlaps.RemoveSurvivingRanges();
      const stored = doc.GetUndoManager().GetUndoNodes().TakeSection(this.detached);
      nodes.RestoreSection(this.position, stored);
      this.detached = undefined;
      this.content.Restore(this.section);
      this.overlaps.Restore();
      if (this.fallback) nodes.removeTextNode(this.fallback);
    }
    this.original?.Restore();
  }

  /** Destroys history owners that are still detached. @returns Nothing. */
  public override Dispose(): void {
    const doc = this.section.GetDoc();
    this.original?.Dispose();
    this.overlaps.Dispose();
    this.content.Dispose(doc);
    if (this.detached !== undefined) doc.GetUndoManager().GetUndoNodes().Release(this.detached);
    super.Dispose();
  }
}
