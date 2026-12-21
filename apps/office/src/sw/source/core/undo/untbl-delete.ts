/** @fileoverview Owns the native table deletion history for partial row and column selections. */
import { SwPaM, SwPosition } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { PaMCorrAbs } from "../doc/doccorr";
import { SaveLeftRightBorder } from "../doc/tblrwcl";
import type { SwTableBoxStartNode, SwTableNode } from "../docnode/node";
import { SwTableBox, SwTableLine } from "../table/swtable";
import { PrepareDelBoxes } from "../table/swnewtable";
import { PrepareDeleteCol, type SwTableDeleteSelection } from "../table/swnewtable-delete";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwUndoSectionRedlines } from "./unredln-section";
import { SaveTable } from "./untbl";
import {
  createWriterCollapsedCursorState,
  SwUndo,
  SwUndoSaveContent,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Stores one contiguous native section and its Writer content ownership history. */
class DeletedTableSection extends SwUndoSaveContent {
  public sectionId = 0;
  private readonly redlines: SwUndoSectionRedlines;

  /** Collects the original section and records its content indices before removal. @param row - Native row coordinate. @param column - Box index, absent for an entire row. @param starts - Actual cell starts. @param target - Surviving cursor owner. @returns Nothing. */
  public constructor(
    public readonly row: number,
    public readonly column: number | undefined,
    public readonly starts: readonly SwTableBoxStartNode[],
    target: SwTextNode,
  ) {
    super();
    const start = new SwPosition(starts[0] as SwTableBoxStartNode);
    const end = new SwPosition((starts.at(-1) as SwTableBoxStartNode).EndOfSectionNode()),
      range = new SwPaM(start, end),
      destination = new SwPosition(target);
    try {
      this.redlines = new SwUndoSectionRedlines(start, end);
      this.DelContentIndex(start, end);
      PaMCorrAbs(range, destination);
    } finally {
      destination.Dispose();
      range.Dispose();
      end.Dispose();
      start.Dispose();
    }
  }

  /** Reattaches the section before resolving marks against its original offsets. @param table - Connected table node. @returns Nothing. */
  public Restore(table: SwTableNode): void {
    const doc = table.GetDoc(),
      nodes = doc.GetNodes(),
      owner = table.GetTable(),
      section = doc.GetUndoManager().GetUndoNodes().TakeSection(this.sectionId);
    if (this.column === undefined) {
      const line = new SwTableLine(doc.MakeTableLineFormat());
      for (const start of this.starts) line.AddBox(new SwTableBox(doc.MakeTableBoxFormat(), start));
      nodes.InsertTableRow(owner, { line, nodes: section }, this.row);
    } else {
      const line = owner.GetTabLines()[this.row] as SwTableLine,
        box = new SwTableBox(doc.MakeTableBoxFormat(), this.starts[0] as SwTableBoxStartNode);
      nodes.InsertTableBox(owner, line, { box, nodes: section }, this.column);
    }
    this.m_pHistory?.Rollback(doc);
    this.m_pHistory = undefined;
    this.redlines.Restore();
  }

  /** Releases detached redlines and ordinary section history. @param doc - Owner document. @returns Nothing. */
  public override Dispose(doc: SwDoc): void {
    this.redlines.Dispose();
    super.Dispose(doc);
  }
}

/** Retains sections in SwUndoNodes and reconstructs row and box formats through SaveTable. */
export class SwUndoTableDelete extends SwUndo {
  private readonly attributes: SaveTable;
  private readonly document: SwDoc;
  private readonly tableIndex: number;
  private readonly removed: number[] = [];
  private readonly targetIndex: number;
  private readonly sections: DeletedTableSection[] = [];

  /** Captures the native selection, widths and cursor before physical deletion. @param table - Selected table. @param selection - Logical column interval for a column deletion. @param boxes - Expanded physical selection. @param target - Surviving paragraph. @param before - Actual shell cursor. @returns Nothing. */
  public constructor(
    table: SwTableNode,
    private readonly selection: SwTableDeleteSelection["columns"],
    boxes: ReadonlySet<SwTableBox>,
    target: SwTextNode,
    before: SwUndoCursorState,
  ) {
    const after = createWriterCollapsedCursorState(target, 0, before.pendingCharacterItems);
    super(selection ? "Delete Columns" : "Delete Rows", before, after);
    after.pendingCharacterItems.Dispose();
    this.document = table.GetDoc();
    this.tableIndex = table.GetIndex();
    this.attributes = new SaveTable(table.GetTable());
    this.targetIndex = target.GetIndex();
    for (const box of boxes) this.removed.push(box.GetSttIdx());
  }

  /** Applies the native width, border and span preparation before removing sections in reverse order. @param context - Current document undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      nodes = doc.GetNodes(),
      undoNodes = doc.GetUndoManager().GetUndoNodes(),
      table = (nodes.at(this.tableIndex) as SwTableNode).GetTable(),
      lines = table.GetTabLines(),
      target = nodes.at(this.targetIndex) as SwTextNode,
      removed = new Set<SwTableBox>();
    for (const start of this.removed) removed.add(table.GetTableBox(start) as SwTableBox);
    // Park the live cursor before detaching boxes. Format notifications can
    // query the selection synchronously during both initial deletion and redo.
    context.ParkCursor?.(target);
    table.SetHTMLTableLayout(null);
    if (this.selection) PrepareDeleteCol(table, this.selection.min, this.selection.max);
    PrepareDelBoxes(lines, removed);
    for (const [row, line] of [...lines.entries()].reverse()) {
      const boxes = [...line.GetTabBoxes()];
      if (
        boxes.every(
          /** Detects a wholly deleted native row. @param box - Actual box. @returns Whether selected. */
          (box) => removed.has(box),
        )
      ) {
        const starts = boxes.map(
          /** Resolves actual connected sections. @param box - Original cell. @returns Section start. */
          (box) => box.GetStartNode(),
        );
        const history = new DeletedTableSection(row, undefined, starts, target),
          section = nodes
            .entries()
            .slice(
              (starts[0] as SwTableBoxStartNode).GetIndex(),
              (starts.at(-1) as SwTableBoxStartNode).EndOfSectionIndex() + 1,
            );
        nodes.RemoveTableRow(table, { line, nodes: section }, target, 0);
        history.sectionId = undoNodes.RetainSection(section);
        this.sections.push(history);
      } else {
        for (const [column, box] of [...boxes.entries()].reverse()) {
          if (!removed.has(box)) continue;
          const start = box.GetStartNode(),
            history = new DeletedTableSection(row, column, [start], target),
            section = nodes.entries().slice(start.GetIndex(), start.EndOfSectionIndex() + 1);
          SaveLeftRightBorder(box, line);
          nodes.RemoveTableBox(table, line, { box, nodes: section }, target, 0);
          history.sectionId = undoNodes.RetainSection(section);
          this.sections.push(history);
        }
      }
    }
    const position = new SwPosition(target);
    try {
      this.SetAfterCursorPosition(position);
    } finally {
      position.Dispose();
    }
  }

  /** Reconstructs the deleted native sections before restoring formats and spans. @param context - Current document undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const table = context.GetDoc().GetNodes().at(this.tableIndex) as SwTableNode;
    while (this.sections.length) this.sections.pop()?.Restore(table);
    this.attributes.RestoreAttr(table.GetTable());
  }

  /** Releases formats and deleted sections if history is discarded while deletion is active. @returns Nothing. */
  public override Dispose(): void {
    const doc = this.document,
      nodes = doc.GetUndoManager().GetUndoNodes();
    for (const section of this.sections.splice(0)) {
      section.Dispose(doc);
      nodes.Release(section.sectionId);
    }
    this.attributes.Dispose();
    super.Dispose();
  }
}
