/** @fileoverview Owns numeric native table insertion history through Writer's SwUndoTableNdsChg from untbl.cxx. */
import type { SwTableInsertionRedlines } from "./unredln-table-insert";
import { assert } from "../../../../sal/inc/cassert";
import { RES_PAGEDESC, RES_BREAK } from "../../../inc/hintids";
import { RuntimeException } from "../../../../cppu/inc/com/sun/star/uno/RuntimeException";
import { HoriOrientation } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { SwClient, SwIterator } from "../../../inc/calbck";

import { SwTableLine, SwTableBox, type SwTable, type SwTableBoxFormat } from "../table/swtable";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import type {
  SwTableLineFormat,
  SwTableBoxFormat as SwNativeTableBoxFormat,
} from "../../../inc/swtblfmt";
import { MoveTableLineHint, MoveTableBoxHint } from "../../../inc/hints";
import type { SwFrameFormat } from "../layout/atrfrm";
import { SwTabFrame } from "../layout/tabfrm";
import { SwTableNode, SwContentNode, type SwNode, type SwTableBoxStartNode } from "../docnode/node";
import type { SwDoc } from "../doc/doc";
import type { SwInsertTableOptions } from "../../../inc/itabenum";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { SwNodeRange } from "../../../inc/ndindex";
import { TableMergeErr } from "../../../inc/tblenum";
import { SwTableCursor } from "../crsr/swcrsr";
import { SwPosition, SwNodeIndex, SwPaM } from "../crsr/pam";
import type { SwTextNode } from "../txtnode/ndtxt";
import {
  SwUndo,
  SwUndRng,
  createWriterCollapsedCursorState,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Native headline history retains only the table node index and old/new numeric counts. */
export class SwUndoTableHeadline extends SwUndo {
  private readonly tableNodeIndex: number;
  /** Captures native scalar history without retaining table or cursor snapshots. @param table - Original native table. @param oldCount - Capped original count. @param newCount - Authored uint16 count. @returns Nothing. */
  public constructor(
    table: SwTable,
    private readonly oldCount: number,
    private readonly newCount: number,
  ) {
    super("Table heading");
    this.tableNodeIndex = table.GetTableNode().GetIndex();
  }
  /** Resolves the actual table at the native stored index and invokes the document command. @param context - Original document context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      node = doc.nodes.at(this.tableNodeIndex) as SwTableNode;
    doc.SetRowsToRepeat(node.GetTable(), this.oldCount);
  }
  /** Replays the original authored count through the same native document command. @param context - Original document context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      node = doc.nodes.at(this.tableNodeIndex) as SwTableNode;
    doc.SetRowsToRepeat(node.GetTable(), this.newCount);
  }
}

/** Native rename history retains only names and resolves the live frame on replay. */
export class SwUndoRenameTable extends SwUndo {
  /** Captures names without a cursor or graph. @param oldName - Original name. @param newName - Accepted name. @returns Nothing. */
  public constructor(
    private readonly oldName: string,
    private readonly newName: string,
  ) {
    super("Rename Table");
  }
  /** Resolves the renamed owner. @param context - Native context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      format = doc.FindTableFormatByName(this.newName);
    if (format !== undefined) doc.SetTableName(format, this.oldName);
  }
  /** Resolves the original owner. @param context - Native context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      format = doc.FindTableFormatByName(this.oldName);
    if (format !== undefined) doc.SetTableName(format, this.newName);
  }
  /** Counts retained strings. @returns Payload units. */
  public override GetPayloadSize(): number {
    return this.oldName.length + this.newName.length;
  }
}

/** Native insertion history keeps numeric coordinates and construction attributes, recreating sections on Redo. */
export class SwUndoInsTable extends SwUndo {
  private readonly m_nSttNode: number;
  private readonly options: SwInsertTableOptions;
  private readonly boxFormat: SwTableBoxFormat | undefined;
  private readonly columnPositions: readonly number[] | null;
  /** Captures bounded construction parameters without retaining an inserted graph. @param options - Native insertion flags. @param rows - Row count. @param columns - Column count. @param name - Requested table name. @param cursor - Insertion point after any split. @param boxFormat - Represented browser autoformat attributes. @param adjust - Original horizontal orientation. @param columnsPosition - Copied native column-position vector. @returns Nothing. */
  public constructor(
    options: SwInsertTableOptions,
    private readonly rows: number,
    private readonly columns: number,
    private name: string,
    cursor: SwUndoCursorState,
    boxFormat?: SwTableBoxFormat,
    private readonly adjust: number = HoriOrientation.FULL,
    columnsPosition: readonly number[] | null = null,
  ) {
    super("Insert Table", cursor, cursor);
    this.columnPositions = columnsPosition?.slice() ?? null;
    this.m_nSttNode = cursor.point.node.GetIndex();
    this.options = { ...options };
    this.boxFormat =
      boxFormat === undefined
        ? undefined
        : {
            ...boxFormat,
            ...(boxFormat.box === undefined ? {} : { box: boxFormat.box.Clone() }),
            ...(boxFormat.frameSize === undefined
              ? {}
              : { frameSize: boxFormat.frameSize.Clone() }),
            ...(boxFormat.vertOrient === undefined
              ? {}
              : { vertOrient: boxFormat.vertOrient.Clone() }),
          };
  }
  /** Resolves the current recreated native owner. @param document - Actual document. @returns Connected table. */
  public GetTable(document: SwDoc): SwTable {
    return (document.GetNodes().at(this.m_nSttNode) as SwTableNode).GetTable();
  }
  /** Deletes the actual section rather than retaining its model graph. @param context - Native context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      index = new SwNodeIndex(doc.GetNodes(), this.m_nSttNode);
    try {
      const node = index.GetNode();
      if (!(node instanceof SwTableNode)) return;
      const table = node.GetTable(),
        format = table.GetFrameFormat();
      for (const client of new SwIterator(SwClient, format))
        if (client instanceof SwTabFrame && client.GetTable() === table) client.DestroyImpl();
      SwUndo.RemoveIdxFromSection(doc, this.m_nSttNode);
      const next = doc.GetNodes().at(node.EndOfSectionIndex() + 1);
      if (next instanceof SwContentNode)
        for (const which of [RES_PAGEDESC, RES_BREAK]) {
          const item = format.GetAttrSet().GetItemIfSet(which, false);
          if (item) next.SetAttr(item);
        }
      this.name = format.GetName();
      doc.GetNodes().DelNodes(index, node.EndOfSectionIndex() - index.GetIndex() + 1);
    } finally {
      index.Dispose();
    }
  }
  /** Executes the browser's existing initial-operation bridge with the original shell flag, independently of redo defaults. @param context - Actual shell-owned context. @returns Nothing. */
  public InsertFromShell(context: SwUndoRedoContext): void {
    this.Insert(context, true);
  }
  /** Reconstructs with the original redo defaults and restores the saved table name. @param context - Actual native context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    if (!context.GetDoc().GetEditShell()) throw new RuntimeException();
    this.Insert(context, false);
  }
  /** Shares represented construction without recording a duplicate undo action. @param context - Native shell context. @param initial - Initial shell execution rather than native redo. @returns Nothing. */
  private Insert(context: SwUndoRedoContext, initial: boolean): void {
    const document = context.GetDoc(),
      position = new SwPosition(document.GetNodes().at(this.m_nSttNode) as SwTextNode, 0);
    const undo = document.GetUndoManager(),
      enabled = undo.DoesUndo();
    undo.DoUndo(false);
    try {
      const table = document.InsertTable(
        this.options,
        position,
        this.rows,
        this.columns,
        this.adjust,
        null,
        this.columnPositions,
        initial,
        true,
        initial ? this.name : "",
      );
      if (!table)
        throw new Error("assert(table history insertion is outside the footnote section)");
      if (this.boxFormat)
        for (const row of table.GetTabLines())
          for (const box of row.GetTabBoxes()) box.SetFormat(this.boxFormat);
      if (!initial) table.GetFrameFormat().SetFormatName(this.name);
      this.name = table.GetName();
      const line = table.GetTabLines()[0] as SwTableLine,
        box = line.GetTabBoxes()[0] as SwTableBox,
        cell = box.GetParagraphs()[0] as SwTextNode;
      const items = cell.GetCharacterItemsAt(0),
        state = createWriterCollapsedCursorState(cell, 0, items);
      try {
        this.SetAfterCursor(state);
        if (initial) context.RestoreCursor(state);
      } finally {
        state.pendingCharacterItems.Dispose();
        items.Dispose();
      }
    } finally {
      undo.DoUndo(enabled);
      position.Dispose();
    }
  }
  /** Original action payload destruction releases copied native item values. @returns Nothing. */
  public override Dispose(): void {
    this.boxFormat?.box?.Dispose();
    this.boxFormat?.frameSize?.Dispose();
    this.boxFormat?.vertOrient?.Dispose();
    super.Dispose();
  }
}

/** Deletes a native frame format after its final represented client is removed. @param format - Prior native owner. @returns Nothing. */
function KillEmptyFrameFormat(format: SwFrameFormat): void {
  if (!format.HasWriterListeners()) format.DisposeModify();
}

/** Retains table attributes only, corresponding to native SaveTable's represented flat-grid slice. */
export class SaveTable {
  private readonly tableSet: SfxItemSet;
  private readonly lines;
  private readonly rowFormats: SfxItemSet[] = [];
  private readonly boxFormats: SfxItemSet[] = [];
  /** Captures independent attribute payload without copying text or graph owners. @param table - Original table. @returns Nothing. */
  public constructor(table: SwTable) {
    const tableItems = table.GetFrameFormat().GetAttrSet();
    this.tableSet = new SfxItemSet(tableItems.GetPool(), tableItems.GetRanges());
    this.tableSet.PutSet(tableItems);
    const formats = new Map<SwTableLineFormat, number>(),
      boxFormats = new Map<SwNativeTableBoxFormat, number>();
    this.lines = table.GetTabLines().map(
      /** Saves represented row and box attributes. @param row - Native row. @returns Independent attributes. */ (
        row,
      ) => {
        const format = row.GetFrameFormat();
        let index = formats.get(format);
        if (index === undefined) {
          index = this.rowFormats.length;
          const source = format.GetAttrSet(),
            saved = new SfxItemSet(source.GetPool(), source.GetRanges());
          saved.PutSet(source);
          this.rowFormats.push(saved);
          formats.set(format, index);
        }
        return {
          formatIndex: index,
          spans: row
            .GetTabBoxes()
            .map(
              /** Saves the signed grid row span. @param box - Original box. @returns Signed span. */ (
                box,
              ) => box.getRowSpan(),
            ),
          boxes: row.GetTabBoxes().map(
            /** Saves a shared native box item set once. @param box - Original box. @returns Saved format index. */ (
              box,
            ) => {
              const format = box.GetFrameFormat();
              let index = boxFormats.get(format);
              if (index === undefined) {
                index = this.boxFormats.length;
                const source = format.GetAttrSet(),
                  saved = new SfxItemSet(source.GetPool(), source.GetRanges());
                saved.PutSet(source);
                this.boxFormats.push(saved);
                boxFormats.set(format, index);
              }
              return index;
            },
          ),
        };
      },
    );
  }
  /** Restores attributes on original graph owners. @param table - Connected table. @returns Nothing. */
  public RestoreAttr(table: SwTable): void {
    const tableFormat = table.GetFrameFormat();
    tableFormat.GetAttrSet().ClearItem();
    tableFormat.GetAttrSet().PutSet(this.tableSet);
    writerClients0: for (const client of new SwIterator(SwClient, tableFormat)) {
      if (client instanceof SwTabFrame && client.GetTable() === table) {
        client.InvalidateAll();
        client.SetCompletePaint();
      }
      continue writerClients0;
    }
    const formats = this.rowFormats.map(
      /** Recreates one native owner for each saved item set. @param saved - Independent direct items. @returns New shared format. */
      (saved) => {
        const format = table.GetTableNode().GetDoc().MakeTableLineFormat();
        format.SetFormatAttrSet(saved);
        return format;
      },
    );
    const boxFormats = this.boxFormats.map(
      /** Recreates a shared native box format. @param saved - Independent direct items. @returns New native owner. */ (
        saved,
      ) => {
        const format = table.GetTableNode().GetDoc().MakeTableBoxFormat();
        format.SetFormatAttrSet(saved);
        return format;
      },
    );
    this.lines.forEach(
      /** Restores an original row and its boxes. @param saved - Retained attributes. @param index - Row index. @returns Nothing. */ (
        saved,
        index,
      ) => {
        const row = table.GetTabLines()[index] as SwTableLine;
        const previous = row.GetFrameFormat(),
          restored = formats[saved.formatIndex] as SwTableLineFormat;
        previous.CallSwClientNotify(new MoveTableLineHint(restored, row));
        row.RegisterToModify(restored);
        KillEmptyFrameFormat(previous);
        saved.boxes.forEach(
          /** Moves an original box to its shared restored format. @param index - Saved format index. @param column - Original column. @returns Nothing. */ (
            index,
            column,
          ) => {
            const box = row.GetTabBoxes()[column] as SwTableBox,
              previous = box.GetFrameFormat(),
              restored = boxFormats[index] as SwNativeTableBoxFormat;
            previous.CallSwClientNotify(new MoveTableBoxHint(restored, box));
            box.RegisterToModify(restored);
            box.setRowSpan(saved.spans[column] as number);
            KillEmptyFrameFormat(previous);
          },
        );
      },
    );
  }
  /** Returns the original box count in a stored row. @param row - Original row index. @returns Original cell count. */
  public GetBoxCount(row: number): number {
    return this.lines[row]?.boxes.length ?? 0;
  }

  /** Releases the separately owned table, row and cell item sets. @returns Nothing. */
  public Dispose(): void {
    this.tableSet.Dispose();
    for (const items of this.rowFormats) items.Dispose();
    for (const items of this.boxFormats) items.Dispose();
  }

  /** Reports retained attribute units, excluding document text. @returns Payload units. */
  public GetPayloadSize(): number {
    return (
      1 +
      this.lines.reduce(
        /** Counts retained row/box attributes. @param count - Prior units. @param row - Retained row. @returns Total units. */ (
          count,
          row,
        ) => count + 1 + row.boxes.length,
        0,
      )
    );
  }
}

/** Native table-attribute history swaps saved and current formats for both directions. */
export class SwUndoAttrTable extends SwUndo {
  private readonly m_nStartNode: number;
  private m_pSaveTable: SaveTable;
  /** Whether the original command requested scrolling with the table cursor. */
  public readonly frameCommand: boolean;
  /** Captures native table index and independent attributes. @param table - Connected table. @param cursor - Displayed native cursor. @returns Nothing. */
  public constructor(table: SwTable, cursor: SwUndoCursorState) {
    super("Table Properties", cursor, cursor);
    this.frameCommand = cursor.revealTableFrame === true;
    this.m_nStartNode = table.GetTableNode().GetIndex();
    this.m_pSaveTable = new SaveTable(table);
  }
  /** Reports attribute-only history size. @returns Payload units. */
  public override GetPayloadSize(): number {
    return this.m_pSaveTable.GetPayloadSize();
  }
  /** Swaps attributes on actual native table owners. @param context - Native undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const table = (context.GetDoc().GetNodes().at(this.m_nStartNode) as SwTableNode).GetTable(),
      current = new SaveTable(table);
    this.m_pSaveTable.RestoreAttr(table);
    this.m_pSaveTable = current;
    context
      .GetDoc()
      .NotifyModelChange({ kind: "node-content-changed", nodeIndex: this.m_nStartNode });
  }
  /** Reuses native attribute swapping for redo. @param context - Native redo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.UndoImpl(context);
  }
}

/** Native table insertion history stores numeric selected/new box starts and re-enters document insertion on redo. */
export class SwUndoTableNdsChg extends SwUndo {
  private readonly m_nSttNode: number;
  private readonly beforeNode: number;
  private readonly beforeContent: number;
  private readonly selectedBoxStarts: readonly number[];
  private readonly beforeAttributes: SaveTable;
  private insertedNodes: { index: number; nodeCount: number }[] = [];
  private customAfter = false;
  /** Captures numeric selection and original formats before mutation. @param table - Actual table. @param selection - Original selected boxes. @param before - Original cursor. @param count - Native count. @param behind - Trailing edge. @param columnMode - Native column insertion or split axis. @param tracking - Original structural changes. @param insertDummy - Whether to create dummy ranges. @param split - Optional split mode and original proportional heights. @returns Nothing. */
  public constructor(
    table: SwTable,
    selection: readonly SwTableBox[],
    before: SwUndoCursorState,
    private readonly count: number,
    private readonly behind: boolean,
    private readonly columnMode = false,
    private readonly split?: { readonly sameHeight: boolean; readonly heights?: readonly number[] },
    private readonly tracking: SwTableInsertionRedlines | null = null,
    private readonly insertDummy = true,
  ) {
    super(split ? "Split Cells" : columnMode ? "Insert Column" : "Insert Row", before, before);
    this.m_nSttNode = table.GetTableNode().GetIndex();
    this.beforeNode = before.point.node.GetIndex();
    this.beforeContent = before.point.offset;
    this.selectedBoxStarts = selection.map(
      /** Saves original native coordinates without graph owners. @param box - Selected box. @returns Start index. */
      (box) => box.GetStartNode().GetIndex(),
    );
    this.beforeAttributes = new SaveTable(table);
  }
  /** Releases the saved native table formats. @returns Nothing. */
  public override Dispose(): void {
    this.tracking?.Dispose();
    this.beforeAttributes.Dispose();
    super.Dispose();
  }
  /** Reports actual inserted node extents without retaining their sections. @returns Node units. */
  public override GetPayloadSize(): number {
    return this.insertedNodes.reduce(
      /** Counts inserted native nodes. @param sum - Prior units. @param saved - Numeric extent. @returns Total. */
      (sum, saved) => sum + saved.nodeCount,
      0,
    );
  }
  /** Removes currently connected inserted sections resolved by numeric starts. @param context - Native context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const nodes = context.GetDoc().GetNodes(),
      table = (nodes.at(this.m_nSttNode) as SwTableNode).GetTable();
    this.tracking?.Remove(context.GetDoc());
    let targetIndex = this.beforeNode;
    for (const saved of this.insertedNodes)
      if (saved.index <= targetIndex) targetIndex += saved.nodeCount;
    const target = nodes.at(targetIndex) as SwTextNode;
    if (this.columnMode) {
      for (const saved of [...this.insertedNodes].reverse()) {
        const box = table.GetTableBox(saved.index) as SwTableBox,
          line = table.GetTabLines().find(
            /** Finds the current actual row owner. @param row - Row. @returns Whether owned. */
            (row) => row.GetTabBoxes().includes(box),
          ) as SwTableLine,
          start = box.GetStartNode();
        nodes.RemoveTableBox(
          table,
          line,
          {
            box,
            nodes: nodes.entries().slice(start.GetIndex(), start.EndOfSectionNode().GetIndex() + 1),
          },
          target,
          this.beforeContent,
        );
      }
    } else {
      const starts = new Set(
          this.insertedNodes.map(
            /** Reads inserted numeric section starts. @param saved - Extent. @returns Start. */
            (saved) => saved.index,
          ),
        ),
        lines = table.GetTabLines().filter(
          /** Resolves actual inserted flat rows from native new boxes. @param line - Current row. @returns Whether inserted. */
          (line) =>
            line.GetTabBoxes().some(
              /** Matches connected native box starts. @param box - Current box. @returns Whether inserted. */
              (box) => starts.has(box.GetStartNode().GetIndex()),
            ),
        );
      for (const line of [...lines].reverse()) {
        const start = (line.GetTabBoxes()[0] as SwTableBox).GetStartNode(),
          end = (line.GetTabBoxes().at(-1) as SwTableBox).GetStartNode().EndOfSectionNode();
        nodes.RemoveTableRow(
          table,
          {
            line,
            nodes: nodes.entries().slice(start.GetIndex(), end.GetIndex() + 1),
          },
          target,
          this.beforeContent,
        );
      }
    }
    this.beforeAttributes.RestoreAttr(table);
  }
  /** Resolves original numeric selection and invokes the corresponding native document insertion. @param context - Native context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      table = (doc.GetNodes().at(this.m_nSttNode) as SwTableNode).GetTable(),
      selected = this.selectedBoxStarts.map(
        /** Resolves original selected boxes in the live graph. @param index - Numeric start. @returns Current owner. */
        (index) => table.GetTableBox(index) as SwTableBox,
      ),
      originalBoxes = table.GetTabLines().flatMap(
        /** Captures temporary original identities for new-box discovery. @param line - Row. @returns Actual cells. */
        (line) => line.GetTabBoxes(),
      );
    if (this.split)
      doc.SplitTable(
        selected,
        this.columnMode,
        this.count,
        this.split.sameHeight,
        undefined,
        this.split.heights,
      );
    else {
      // Replay the original recording mode even if the user has toggled it.
      const insert = this.columnMode ? "InsertCol" : "InsertRow";
      if (this.tracking || doc.GetIDocumentRedlineAccess().IsRedlineOn())
        doc[insert](
          selected,
          this.count,
          this.behind,
          this.insertDummy,
          undefined,
          undefined,
          this.tracking,
        );
      else doc[insert](selected, this.count, this.behind);
    }
    this.SaveNewBoxes(table, originalBoxes);
  }
  /** Records numeric new-box extents by original identity difference. @param table - Current table. @param originalBoxes - Temporary original box list. @param after - Optional preserved shell selection. @returns Nothing. */
  public SaveNewBoxes(
    table: SwTable,
    originalBoxes: readonly SwTableBox[],
    after?: SwUndoCursorState,
  ): void {
    this.insertedNodes = table.GetTabLines().flatMap(
      /** Discovers inserted connected boxes in native node order. @param line - Row. @returns Numeric extents. */
      (line) =>
        line
          .GetTabBoxes()
          .filter(
            /** Excludes original surviving owners. @param box - Current cell. @returns Whether inserted. */
            (box) => !originalBoxes.includes(box),
          )
          .map(
            /** Records actual section extents without retaining nodes. @param box - New box. @returns Numeric extent. */
            (box) => ({
              index: box.GetStartNode().GetIndex(),
              nodeCount:
                box.GetStartNode().EndOfSectionNode().GetIndex() -
                box.GetStartNode().GetIndex() +
                1,
            }),
          ),
    );
    if (after !== undefined) {
      this.customAfter = true;
      this.SetAfterCursor(after);
    } else if (!this.customAfter && this.insertedNodes.length > 0) {
      const first = table
        .GetTableNode()
        .GetNodes()
        .at((this.insertedNodes[0] as { index: number }).index + 1) as SwTextNode;
      this.SetAfterCursor(createWriterCollapsedCursorState(first, 0, first.GetCharacterItemsAt(0)));
    }
  }
}

/** Native cell merge history keeps the original grid and moves existing nodes back into restored sections. */
export class SwUndoTableMerge extends SwUndo {
  private readonly tableIndex: number;
  private readonly selection: SwUndRng;
  private readonly wholeTable: boolean;
  private readonly saved: SaveTable;
  private readonly moves: { row: number; column: number; start: number; count: number }[] = [];
  private removed: readonly (readonly number[])[] = [];
  private masterIndex = 0;

  /** Saves the table layout and native selection before changing either. @param table - Original table. @param range - Original selection. @param before - Optional editing-shell cursor. @returns Merge history. */
  constructor(table: SwTable, range: SwPaM, before?: SwUndoCursorState) {
    super("Merge Cells", before);
    this.tableIndex = table.GetTableNode().GetIndex();
    this.selection = new SwUndRng(range);
    this.wholeTable = range instanceof SwTableCursor && range.wholeTableSelection;
    this.saved = new SaveTable(table);
  }

  /** Releases saved table attributes and inherited cursor state. @returns Nothing. */
  public override Dispose(): void {
    this.saved.Dispose();
    super.Dispose();
  }

  /** Counts retained native attributes and movement coordinates. @returns Saved history units. */
  public override GetPayloadSize(): number {
    return this.saved.GetPayloadSize() + this.moves.length * 4;
  }

  /** Records a whole-node move before appending the original content to its master. @param box - Source cell. @param master - Target cell. @param range - Actual original text or nested table sections. @param destination - Target insertion boundary. @returns Whether moved. */
  public MoveBoxContent(
    box: SwTableBox,
    master: SwTableBox,
    range: SwNodeRange,
    destination: SwNode,
  ): boolean {
    const table = master.GetStartNode().FindTableNode()?.GetTable();
    const line = box.GetUpper();
    assert(table !== undefined && line !== null, "Cell merge range belongs to the original table.");
    const move = {
      row: table.GetTabLines().indexOf(line),
      column: line.GetTabBoxes().indexOf(box),
      start: destination.GetIndex() - master.GetStartNode().GetIndex(),
      count: range.aEnd.GetIndex() - range.aStart.GetIndex(),
    };
    if (
      !destination.GetDoc().GetDocumentContentOperationsManager().MoveNodeRange(range, destination)
    )
      return false;
    this.moves.push(move);
    return true;
  }

  /** Records the missing cells in their source rows while those rows still exist. @param table - Active table. @param boxes - Cells marked for deletion. @returns Nothing. */
  public SetSelBoxes(table: SwTable, boxes: ReadonlySet<SwTableBox>): void {
    this.removed = table
      .GetTabLines()
      .map(
        /** Records deleted columns in each original row. @param line - Original row. @returns Removed column coordinates. */ (
          line,
        ) =>
          line
            .GetTabBoxes()
            .flatMap(
              /** Keeps only cells removed by the original merge machinery. @param box - Original cell. @param column - Column coordinate. @returns Optional column. */ (
                box,
                column,
              ) => (boxes.has(box) ? [column] : []),
            ),
      );
  }

  /** Retains the surviving master position and the collapsed post-command cursor. @param master - Surviving master cell. @param before - Optional editing-shell cursor. @returns Nothing. */
  public SetMaster(master: SwTableBox, before?: SwUndoCursorState): void {
    this.masterIndex = master.GetStartNode().GetIndex();
    const paragraph = master.GetParagraphs()[0];
    if (before && paragraph)
      this.SetAfterCursor({
        point: { node: paragraph, offset: 0 },
        activeParagraph: paragraph,
        pendingCharacterItems: before.pendingCharacterItems,
      });
  }

  /** Restores deleted box sections, reverses the original moves and reapplies native table attributes. @param context - Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc(),
      nodes = doc.GetNodes();
    const table = (nodes.at(this.tableIndex) as SwTableNode).GetTable();
    const master = table.GetTableBox(this.masterIndex);
    const masterLine = master?.GetUpper();
    assert(
      master !== undefined && masterLine != null,
      "Cell merge undo requires its surviving master.",
    );
    const standard = doc.GetDfltTextFormatColl();
    for (const [row, columns] of this.removed.entries()) {
      if (!columns.length) continue;
      const existing = table.GetTabLines()[row];
      const wholeRow = columns.length === this.saved.GetBoxCount(row);
      const line = wholeRow ? new SwTableLine(masterLine.GetFrameFormat()) : existing;
      if (!line) throw new Error("Writer merge undo requires a surviving line.");
      const rowBoundary =
        existing?.GetTabBoxes()[0]?.GetStartNode() ?? table.GetTableNode().EndOfSectionNode();
      for (const column of columns) {
        const boxes = line.GetTabBoxes();
        const last = boxes.at(-1);
        let boundary = rowBoundary;
        if (!wholeRow) {
          assert(last !== undefined, "A partially merged row retains a cell.");
          boundary =
            boxes[column]?.GetStartNode() ?? nodes.at(last.GetStartNode().EndOfSectionIndex() + 1);
        }
        const start = nodes.MakeTextSection(
          boundary,
          SwStartNodeType.SwTableBoxStartNode,
          standard,
        ) as SwTableBoxStartNode;
        line.AddBox(new SwTableBox(master.GetFrameFormat(), start), column);
      }
      if (wholeRow) table.AddLine(line, row);
    }
    for (const move of [...this.moves].reverse()) {
      const source = this.GetRestoredBox(table, move.row, move.column).GetStartNode();
      const separator = new SwNodeIndex(source, 1);
      const start = master.GetStartNode().GetIndex() + move.start;
      const range = new SwNodeRange(nodes, start, start + move.count);
      try {
        if (!doc.GetDocumentContentOperationsManager().MoveNodeRange(range, separator.GetNode()))
          throw new Error("Writer merge undo could not restore the original cell contents.");
        nodes.DelNodes(separator);
      } finally {
        separator.Dispose();
        range.Dispose();
      }
    }
    this.saved.RestoreAttr(table);
    doc.NotifyModelChange({ kind: "node-content-changed", nodeIndex: this.tableIndex });
  }

  /** Finds a restored cell by its saved row and column. @param table - Current table. @param row - Original row. @param column - Original column. @returns Restored cell. */
  private GetRestoredBox(table: SwTable, row: number, column: number): SwTableBox {
    const cell = table.GetTabLines()[row]?.GetTabBoxes()[column];
    assert(cell !== undefined, "Cell merge undo requires the restored grid.");
    return cell;
  }

  /** Reapplies the native merge to its original numerical range. @param context - Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const position = new SwPosition(doc.GetNodes().at(this.selection.m_nSttNode));
    const range = this.wholeTable ? new SwTableCursor(position) : new SwPaM(position);
    try {
      this.selection.SetPaM(range);
      if (range instanceof SwTableCursor) range.wholeTableSelection = true;
      if (doc.MergeTable(range) !== TableMergeErr.Ok)
        throw new Error("Writer merge redo could not reapply its original selection.");
    } finally {
      position.Dispose();
      range.Dispose();
    }
  }
}
