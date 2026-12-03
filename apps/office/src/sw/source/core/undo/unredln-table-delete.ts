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
import type { SwRedlineTable } from "../doc/docredln";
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
  private readonly ranges: DeletionRange[] = [];
  private readonly inserted = new SwUndoRedlineEntries();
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
    for (const index of this.dummyIndices)
      (nodes.at(index) as SwTextNode).EraseText(0, CH_TXT_TRACKED_DUMMY_CHAR.length);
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
    let ordinal = 0;
    for (const index of this.dummyIndices) {
      const node = nodes.at(index) as SwTextNode;
      node.InsertText(CH_TXT_TRACKED_DUMMY_CHAR, 0, SwInsertFlags.NOHINTEXPAND);
      this.InsertRedline(access, ordinal++, node, 0, node, CH_TXT_TRACKED_DUMMY_CHAR.length);
    }
    for (const range of this.ranges)
      this.InsertRedline(
        access,
        ordinal++,
        nodes.at(range.first) as SwTextNode,
        range.start,
        nodes.at(range.last) as SwTextNode,
        range.end,
      );
    let target =
      this.caretIndex === undefined ? undefined : (nodes.at(this.caretIndex) as SwTextNode);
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
    this.inserted.Dispose();
    super.Dispose();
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
