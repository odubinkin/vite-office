/** @fileoverview Records a native structural deletion without detaching the Writer table. */
import { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { CH_TXT_TRACKED_DUMMY_CHAR, RES_PRINT } from "../../../inc/hintids";
import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import { SwPosition } from "../crsr/pam";
import type { SwTableDeleteRedlines } from "../doc/DocumentRedlineManager-table-delete";
import { SwRedlineData } from "../doc/docredln";
import { SwUndoRedlineEntries } from "./unredln-entries";
import { SwUndoReviewRedlines } from "./unredln-review";
import { ResolveRedlineReviewRange } from "../doc/DocumentRedlineManager-review";
import type { SwRangeRedline, SwRedlineTable } from "../doc/docredln";
import type { SwTableNode } from "../docnode/node";
import { GetTextChangesOnly } from "../table/swtable-redline";
import type { SwTextNode } from "../txtnode/ndtxt";
import {
  createWriterCollapsedCursorState,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Original node-array coordinates of one newly tracked deletion interval. */
interface DeletionRange {
  readonly first: number;
  readonly start: number;
  readonly last: number;
  readonly end: number;
}

/** Stores the inserted tracking ranges and original direct format bits as one native table action. */
export class SwUndoTableDeleteRedline extends SwUndo {
  private readonly timestamp = new DateTime(DateTime.SYSTEM);
  private readonly author: number;
  private readonly tableIndex: number;
  private readonly caretIndex: number | undefined;
  private readonly markerIndices: number[] = [];
  private readonly previous: (boolean | undefined)[] = [];
  private readonly dummyIndices: number[] = [];
  private readonly appliedDummies: number[] = [];
  private readonly ranges: DeletionRange[] = [];
  private readonly inserted = new SwUndoRedlineEntries();
  private readonly layered: readonly SwRangeRedline[];
  private readonly cancelled: readonly SwRangeRedline[];
  private cancellation: SwUndoReviewRedlines | undefined;
  private createdParagraph: SwTextNode | undefined;

  /** Records original numeric coordinates and native cursor history. @param table - Actual structural table. @param plan - Native format and range plan. @param columns - Whether RES_PRINT belongs to boxes. @param target - Existing paragraph for the post-command caret. @param before - Cursor before recording. @param complete - Whether the command deletes the complete table. @returns Nothing. */
  public constructor(
    table: SwTableNode,
    plan: SwTableDeleteRedlines,
    private readonly columns: boolean,
    target: SwTextNode | undefined,
    before: SwUndoCursorState,
    complete: boolean,
  ) {
    const after = createWriterCollapsedCursorState(
      target ?? before.point.node,
      0,
      before.pendingCharacterItems,
    );
    super(complete ? "Delete Table" : columns ? "Delete Columns" : "Delete Rows", before, after);
    after.pendingCharacterItems.Dispose();
    this.layered = plan.layered;
    this.cancelled = plan.cancelled;
    this.author = table.GetDoc().GetIDocumentRedlineAccess().GetRedlineAuthor();
    this.tableIndex = table.GetIndex();
    this.caretIndex = target?.GetIndex();
    for (const node of plan.markers) this.markerIndices.push(node.GetIndex());
    for (const node of plan.dummies) this.dummyIndices.push(node.GetIndex());
    for (const { first, last } of plan.ranges)
      this.ranges.push({
        first: first.node.GetIndex(),
        start: first.offset,
        last: last.node.GetIndex(),
        end: last.offset,
      });
  }

  /** Restores the source attributes and removes the range and dummy content created by recording. @param context - Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      access = doc.GetIDocumentRedlineAccess().GetRedlineTable(),
      nodes = doc.GetNodes();
    this.inserted.Remove(access);
    for (const change of this.layered) change.PopData()?.Dispose();
    for (const index of this.appliedDummies.splice(0))
      (nodes.at(index) as SwTextNode).EraseText(0, CH_TXT_TRACKED_DUMMY_CHAR.length);
    this.cancellation?.UndoWithContext(this.ModelContext(context));
    this.cancellation?.Dispose();
    this.cancellation = undefined;
    for (const [position, index] of this.markerIndices.entries()) {
      const format = this.ClaimMarkerFormat(nodes.at(index) as SwTextNode);
      const value = this.previous[position];
      if (value === undefined) format.ResetFormatAttr(RES_PRINT);
      else format.SetFormatAttr(new SvxPrintItem(RES_PRINT, value));
    }
    this.previous.length = 0;
    if (this.createdParagraph) {
      nodes.removeTextNode(this.createdParagraph);
      this.createdParagraph = undefined;
    }
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Publishes the original deletion markers and ranges as one model transaction. @param context - Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      access = doc.GetIDocumentRedlineAccess().GetRedlineTable(),
      nodes = doc.GetNodes();
    for (const index of this.markerIndices) {
      const format = this.ClaimMarkerFormat(nodes.at(index) as SwTextNode);
      this.previous.push(GetTextChangesOnly(format, false));
      format.SetFormatAttr(new SvxPrintItem(RES_PRINT, false));
    }
    let target =
      this.caretIndex === undefined ? undefined : (nodes.at(this.caretIndex) as SwTextNode);
    // Cancelling a multi-paragraph insertion can shift later node indices.
    const dummies = this.dummyIndices.map((index) => nodes.at(index) as SwTextNode);
    for (const change of this.layered)
      change.PushData(new SwRedlineData(RedlineType.Delete, this.author, this.timestamp, 0, ""));
    let ordinal = 0;
    for (const range of this.ranges)
      this.InsertRedline(
        access,
        ordinal++,
        nodes.at(range.first) as SwTextNode,
        range.start,
        nodes.at(range.last) as SwTextNode,
        range.end,
      );
    // Register deletion bounds before removing text so live positions follow
    // the edits. A replayed insertion can have entirely new paragraph owners.
    if (this.cancelled.length) {
      const ranges = this.cancelled.map(
        /** Cancel only text here. Structural review belongs to Accept or Reject. @param change - Reattached insertion. @returns Live text range. */
        (change) => {
          const range = ResolveRedlineReviewRange(change, false);
          if (!range) throw new Error("Missing tracked table insertion during deletion");
          return { ...range, structural: false };
        },
      );
      const point = ranges[0]?.first;
      if (!point) throw new Error("Missing table insertion endpoint");
      const state = {
        activeParagraph: point.node,
        point,
        pendingCharacterItems: point.node.GetCharacterItemsAt(point.offset),
      };
      try {
        this.cancellation = new SwUndoReviewRedlines(ranges, false, state);
        this.cancellation.RedoWithContext(this.ModelContext(context));
      } finally {
        state.pendingCharacterItems.Dispose();
      }
    }
    for (const node of dummies) {
      this.appliedDummies.push(node.GetIndex());
      node.InsertText(CH_TXT_TRACKED_DUMMY_CHAR, 0, SwInsertFlags.NOHINTEXPAND);
      this.InsertRedline(access, ordinal++, node, 0, node, CH_TXT_TRACKED_DUMMY_CHAR.length);
    }
    if (!target) {
      const table = nodes.at(this.tableIndex) as SwTableNode;
      target = this.createdParagraph = nodes.MakeTextNode(
        nodes.at(table.EndOfSectionIndex() + 1),
        doc.GetDfltTextFormatColl(),
      );
    }
    const point = new SwPosition(target);
    try {
      this.SetAfterCursorPosition(point);
    } finally {
      point.Dispose();
    }
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Releases detached recorded ranges. @returns Nothing. */
  public override Dispose(): void {
    this.cancellation?.Dispose();
    this.inserted.Dispose();
    super.Dispose();
  }

  /** Leaves cursor restoration to the enclosing table command. @param context - Table undo context. @returns Text-only context. */
  private ModelContext(context: SwUndoRedoContext): SwUndoRedoContext {
    return {
      GetDoc: () => context.GetDoc(),
      RestoreCursor: (state) => state.pendingCharacterItems.Dispose(),
    };
  }

  /** Reattaches the native range with the timestamp and author of the original command. @param table - Live redline table. @param ordinal - Stable action position. @param first - Leading owner. @param start - Leading offset. @param last - Trailing owner. @param end - Trailing offset. @returns Nothing. */
  private InsertRedline(
    table: SwRedlineTable,
    ordinal: number,
    first: SwTextNode,
    start: number,
    last: SwTextNode,
    end: number,
  ): void {
    const left = new SwPosition(first, start),
      right = new SwPosition(last, end);
    try {
      this.inserted.Insert(
        table,
        ordinal,
        left,
        right,
        /** Creates the original command metadata. @returns Owned metadata. */ () =>
          new SwRedlineData(RedlineType.Delete, this.author, this.timestamp, 0, ""),
      );
    } finally {
      right.Dispose();
      left.Dispose();
    }
  }

  /** Resolves the current format owner after parts of the table were recreated by history. @param node - Cell paragraph. @returns Private row or box format. */
  private ClaimMarkerFormat(node: SwTextNode) {
    const box = node.GetTableBox();
    const owner = this.columns ? box : box?.GetUpper();
    if (!owner) throw new Error("Writer tracked table deletion lost its cell format.");
    return owner.ClaimFrameFormat();
  }
}
