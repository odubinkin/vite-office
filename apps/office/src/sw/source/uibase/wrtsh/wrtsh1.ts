/** @fileoverview Implements the persistent Writer editing shell and SwPaM ownership from pinned LibreOffice `sw/source/uibase/wrtsh/wrtsh1.cxx`. */
import type { SfxShell } from "../../../../sfx2/source/control/dispatch";
import {
  SvxIndentValue,
  SvxRightMarginItem,
  SvxFirstLineIndentItem,
  SvxTextLeftMarginItem,
} from "../../../../editeng/inc/lrspitem";
import { SfxListUndoAction, type SfxUndoAction } from "../../../../svl/source/undo/undo";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { subscribeToSwModify } from "../../../inc/calbck";
import type { SwModelHint } from "../../../inc/hints";
import type { SwViewOption } from "../../../inc/viewopt";
import type { SwView } from "../uiview/view";
import { SwPosition, type WriterTextRange } from "../../core/crsr/pam";
import { SwCursor, SwTableCursor, type SwTableSelectionAxis } from "../../core/crsr/swcrsr";
import { PopMode } from "../../core/crsr/trvltbl";
import { SwTableBoxStartNode, SwTableNode } from "../../core/docnode/node";
import type { SwDoc as WriterDocument } from "../../core/doc/doc";
import type { SwLineNumberInfo } from "../../../inc/lineinfo";
import { isWriterParagraphStyle, type WriterParagraphStyle } from "../../core/doc/fmtcol";
import { setTextFormatCollAtShell, fillParagraphStyleByExample } from "../../core/edit/edfcol";
import type { WriterHyperlink } from "../../core/txtnode/fmtatr2";
import type {
  SwTextFragment,
  SwTextNode as WriterParagraph,
  WriterCharacterFormat,
  WriterParagraphAlignment,
} from "../../core/txtnode/ndtxt";
import { WRITER_MAX_LIST_LEVEL, type WriterParagraphListKind } from "../../core/doc/list";
import { SwListShell } from "../shells/listsh";
import type { WriterListLevelCommand } from "../../core/edit/ednumber";
import { SwFEShell } from "../../core/frmedt/fetab";
import { createWriterAnnotationCommands } from "../shells/textfld";
import { SwTextShell, type WriterParagraphFormatValue } from "../shells/textsh1";
import { SvxTabStopItem, SvxTabStop } from "../../../../editeng/inc/tstpitem";
import type { SwDocShell } from "../app/docsh";
import { SwTransferable } from "../dochdl/swdtflvr";
import {
  createWriterCollapsedCursorState,
  createWriterUndoCursorState,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "../../core/undo/undobj";
import type { UndoManager } from "../../core/undo/docundo";
import {
  RES_CHRATR_FONT,
  RES_CHRATR_FONTSIZE,
  RES_MARGIN_FIRSTLINE,
  RES_MARGIN_RIGHT,
  RES_MARGIN_TEXTLEFT,
  RES_PARATR_TABSTOP,
} from "../../../inc/hintids";
import { SvxFontHeightItem, SvxFontItem } from "../../../../editeng/source/items/textitem";
import { WriterDialogController } from "../dialog/writer-dialog-controller";
import {
  InsertAtCursor,
  InsertText,
  DeleteAtCursor,
  DeleteCurrentTable,
  DeleteSelectedFly,
  SplitAtCursor,
  ReplaceRange,
  PasteAtCursor,
  PastePlainText,
  SplitParagraph,
  MergeParagraphWithPrevious,
  MergeParagraphWithNext,
  AdjustParagraphRulerIndent,
  type WriterParagraphIndentValue,
} from "./wrtsh-editing";
import { deleteWriterWord } from "./wrtsh-word";
import { isMoveLeftMargin, moveLeftMarginAtShell } from "../../core/edit/edattr";
import { pasteWriterTransfer, type WriterPasteDocument } from "../dochdl/swdtflvr";
import type { WriterPageDescriptorValue } from "../../core/layout/pagedesc";
import { setPageDescriptor } from "./wrtsh1-page";
import { SwUndoTableNumFormat } from "../../core/undo/untbl.numformat";
import { SwUndoRecordedDelete } from "../../core/undo/unredln-delete";
import { SwUndoDelete, SwUndoJoinParagraphs } from "../../core/undo/undel";
import { SwUndoAttrTable } from "../../core/undo/untbl";
import { SwUndoAttr, SwUndoParagraphItem } from "../../core/undo/unattr";
import { SwUndoNumOrNoNum } from "../../core/undo/unnum";
import {
  GetSelectionType,
  IsTableSelection,
  IsCursorInTable,
  RejectRepeatedHeadlineSelection,
} from "./wrtsh-selection";
import type { SelectionType } from "../inc/wrtsh";
import type { SwRootFrame } from "../../core/layout/newfrm";
import { SwTextCursor } from "../../core/text/itrtxt";
import { MoveShellMargin } from "./move";
export type { WriterParagraphIndentValue } from "./wrtsh-editing";
/** Finds commands that end with SCROLLWIN even when the caret and text stay fixed. Table border drags keep the view locked. @param action - Applied or replayed Writer action. @returns Whether the command requests cursor scrolling. */
function actionRevealsCursor(action: SfxUndoAction<SwUndoRedoContext>): boolean {
  // Deleting the other selected cells can leave the active cell empty throughout replay.
  if (action instanceof SwUndoDelete || action instanceof SwUndoRecordedDelete)
    return action.HasTableSelectionBefore();
  // Joining an empty paragraph can leave both the point and text unchanged.
  if (action instanceof SwUndoJoinParagraphs) return true;
  // A hyperlink can change only the hints, preserving text, point and mark.
  if (action instanceof SwUndoAttr || action instanceof SwUndoParagraphItem) return true;
  if (action instanceof SwUndoAttrTable) return action.frameCommand;
  if (action instanceof SwUndoTableNumFormat) return action.explicitFormat;
  if (action instanceof SfxListUndoAction) {
    for (let index = 0; index < action.GetActionCount(); ++index)
      if (actionRevealsCursor(action.GetUndoAction(index))) return true;
  }
  return false;
}

/** Shell-owned temporary extended-text-input state corresponding to LibreOffice SwExtTextInput. */
interface WriterCompositionState {
  /** Cursor or selection replaced when the composition is committed. */
  readonly cursor: SwUndoCursorState;
  /** Latest browser composition text, not yet written into SwDoc. */
  text: string;
}
/** Persistent Writer editing shell over one document shell and one direction-preserving PaM. */
export class SwWrtShell extends SwFEShell {
  /** SwFEShell table insertion axis retained from a successful edge cut until the next copy. */
  public tableInsertMode: SwTableSelectionAxis | undefined;
  private readonly textShell: SwTextShell;
  private composition: WriterCompositionState | undefined;
  private readonly docShellSubscription: () => void;
  private readonly listShell: SwListShell;
  private pendingCharacterItems: SfxItemSet;
  private readonly undoContext: SwUndoRedoContext;
  private historyRevision = 0;
  /** Creates a shell at the end of the first Writer paragraph. @param docShell - Persistent owning document shell. @param dialogController - Writer dialog lifecycle controller. @param layout - Persistent view layout, or standalone shell layout. @param viewOptions - Existing view options or standalone defaults. @param m_rView - Exact native view, absent for standalone core shells. @returns Nothing. */
  public constructor(
    private readonly docShell: SwDocShell,
    dialogController: WriterDialogController = new WriterDialogController(),
    layout?: SwRootFrame,
    viewOptions?: SwViewOption,
    private readonly m_rView?: SwView,
  ) {
    super(viewOptions, layout);
    const paragraph = docShell.GetDoc().paragraphs[0] as WriterParagraph;
    const position = new SwPosition(paragraph, paragraph.Len());
    try {
      this.cursor = new SwCursor(position);
    } finally {
      position.Dispose();
    }
    this.BindViewDocument(this.GetDoc());
    this.pendingCharacterItems = paragraph.GetCharacterItemsAt(paragraph.Len());
    this.undoContext = {
      GetDoc: /** Returns the shell's current SwDoc. @returns Active document. */ () =>
        this.docShell.GetDoc(),
      GetCursor: /** Borrows the displayed shell selection. @returns Current cursor. */ () =>
        this.getShellCursor(),
      ParkCursor:
        /** Releases the cell selection before structural notifications. @param target - Surviving paragraph. @returns Nothing. */ (
          target,
        ) => this.AssignCursor(target, 0),
      RestoreCursor:
        /** Restores one action cursor boundary. @param state - Stored state. @returns Nothing. */ (
          state,
        ) => this.RestoreCursorState(state),
      RestoreFlySelection:
        /** Restores original frame mode for Writer undo. @param format - Restored layout object, if any. @returns Nothing. */
        (format) => {
          if (format) this.SelectFlyFrame(format);
          else this.UnselectFrame();
        },
    };
    this.textShell = new SwTextShell(
      this,
      dialogController,
      createWriterAnnotationCommands(this, m_rView),
    );
    this.listShell = new SwListShell(this);
    this.docShellSubscription = docShell.Subscribe(
      /** Relays one document-shell hint into the editing shell. @param hint - Typed shell hint. @returns Nothing. */ (
        hint,
      ) => this.ReceiveDocShellHint(hint),
    );
  }
  /** Returns the persistent owning document shell. @returns SwDocShell. */
  public GetDocShell(): SwDocShell {
    return this.docShell;
  }
  /** Returns the source view retained by this shell without consulting another current view. @returns Owning Writer view. */
  public GetView(): SwView {
    if (this.m_rView === undefined) throw new Error("SwWrtShell has no attached SwView.");
    return this.m_rView;
  }
  /** Moves to the native visual line start. @param select - Extend selection. @param basic - Basic API call. @returns Native admission. */
  public LeftMargin(select = false, basic = false): boolean {
    return this.RunNotificationTransaction(
      /** Publishes final native movement state once. @returns Admission. */ () =>
        MoveShellMargin(this, true, select, basic),
    );
  }
  /** Moves to the native visual line end. @param select - Extend selection. @param basic - Basic API call includes spaces. @returns Native admission. */
  public RightMargin(select = false, basic = false): boolean {
    return this.RunNotificationTransaction(
      /** Publishes final native movement state once. @returns Admission. */ () =>
        MoveShellMargin(this, false, select, basic),
    );
  }
  /** Returns the current canonical Writer document. @returns Shell-owned SwDoc. */
  public GetDoc(): WriterDocument {
    this.docShell.EnsureOpen();
    return this.docShell.GetDoc();
  }
  /** Returns document-owned line-number state. @returns Independent configuration. */
  public GetLineNumberInfo(): SwLineNumberInfo {
    return this.GetDoc().GetLineNumberInfo();
  }
  /** Replaces the document line-number configuration. @param info - New configuration. @returns Whether changed. */
  public SetLineNumberInfo(info: SwLineNumberInfo): boolean {
    return this.GetDoc().SetLineNumberInfo(info);
  }
  /** Changes line-number painting through the Writer shell. @param paint - Visible state. @returns Whether changed. */
  public SetPaintLineNumbers(paint: boolean): boolean {
    const info = this.GetLineNumberInfo();
    info.SetPaintLineNumbers(paint);
    return this.SetLineNumberInfo(info);
  }
  /** Starts native selection before moving to section, table or document beginning. @param select - Extend selection. @returns Native movement result. */
  public StartOfSection(select = false): boolean {
    return this.MoveSectionBoundary(true, select);
  }
  /** Starts native selection before moving to section, table or document end. @param select - Extend selection. @returns Native movement result. */
  public EndOfSection(select = false): boolean {
    return this.MoveSectionBoundary(false, select);
  }
  /** Queries native flag identities through the source-owned represented selection body. @returns Text/table/list flags. */
  public GetSelectionType(): SelectionType {
    return GetSelectionType(this);
  }
  /** Resolves native table context from selected boxes or the ordinary point section. @returns Current table node. */
  public IsCursorInTable(): SwTableNode | undefined {
    return IsCursorInTable(this);
  }
  /** Enters native standard mode at the displayed point, releasing all marks and cell rings. @returns Nothing. */
  public EnterStdMode(): void {
    this.cursor.Assign(this.getShellCursor().GetPoint());
    this.ClearTableCursor();
    this.cursor.DeleteMark();
    this.UpdateTableCursor();
  }
  /** Selects rows through the native core cursor owner. @returns Whether selected. */
  public SelectTableRow(): boolean {
    return this.SelTableRow();
  }
  /** Routes native table mouse selection to the frame shell. @param start - Captured device point. @param end - Optional drag point. @param rowDrag - Row-edge projection. @returns Whether admitted. */
  public SelectTableRowCol(
    start: import("../../../inc/fesh").SwTableMousePoint,
    end?: import("../../../inc/fesh").SwTableMousePoint,
    rowDrag = false,
  ): boolean {
    return this.SelTableRowCol(start, end, rowDrag);
  }
  /** Selects columns through the native core cursor owner. @returns Whether selected. */
  public SelectTableCol(): boolean {
    return this.SelTableCol();
  }
  /** Selects the current cell through the native core cursor owner. @returns Whether selected. */
  public SelectTableCell(): boolean {
    return this.SelTableBox();
  }
  /** Selects the current table through native content boundaries. @returns Whether selected. */
  public SelectTable(): boolean {
    // FN_TABLE_SELECT_ALL moves to both GotoCurrTable boundaries. Unlike
    // contextual SelAll, it skips nested content and boxes without a frame.
    if (!this.IsCursorInTable()?.GetTable().GetTabLines().length) return false;
    const selection = new SwTableCursor(this.getShellCursor().GetPoint());
    if (!selection.MoveTable(true)) {
      selection.Dispose();
      return false;
    }
    selection.SetMark();
    if (!selection.MoveTable(false)) {
      selection.Dispose();
      return false;
    }
    if (this.tableCursor) {
      this.tableCursor.Assign(selection.GetPoint(), selection.GetMark());
      this.tableCursor.enhancedSelection = undefined;
      selection.Dispose();
    } else {
      this.cursor.Assign(selection.GetMark());
      this.tableCursor = selection;
    }
    // Keep GotoCurrTable endpoints for navigation without reducing the
    // selected boxes to the rectangle between the visible paragraphs.
    this.tableCursor.IsCursorMovedUpdate();
    this.tableCursor.wholeTableSelection = true;
    this.tableCursor.NewTableSelection();
    this.UpdateTableCursor();
    return true;
  }
  /** Implements the cell and table GoStart/GoEnd decision order from move.cxx. @param start - Beginning direction. @param select - Extend selection. @returns Native movement result. */
  private MoveSectionBoundary(start: boolean, select: boolean): boolean {
    return this.RunNotificationTransaction(
      /** Brackets selection-mode changes and final cursor state. @returns Native movement result. */ () => {
        if (!select) {
          if (this.tableCursor !== undefined) this.cursor.Assign(this.tableCursor.GetPoint());
          this.ClearTableCursor();
          this.cursor.DeleteMark();
        } else if (!this.getShellCursor().HasMark()) this.getShellCursor().SetMark();
        let moved = false;
        if (
          this.getShellCursor().GetPoint().GetNode().StartOfSectionNode() instanceof
          SwTableBoxStartNode
        ) {
          if ((!start || !this.HasBoxSelection()) && this.getShellCursor().MoveSection(start))
            moved = true;
          else moved = this.MoveCurrentTable(start);
        }
        if (!moved) {
          // SttEndDoc addresses the ordinary cursor, but UpdateCursor still displays
          // the marked table cursor. Keep its materialized cell ranges intact until
          // the user leaves selection mode instead of extending a cell into the body.
          moved = this.IsTableMode() || this.cursor.SttEndDoc(start);
        }
        const point = this.getShellCursor().GetPoint();
        this.pendingCharacterItems = this.GetActiveParagraph().GetCharacterItemsAt(
          point.GetContentIndex(),
        );
        this.docShell.GetUndoManager().BreakUndoGrouping();
        this.NotifySelection();
        return moved;
      },
    );
  }
  /** Converts a marked ordinary cursor to table mode and compares unchanged existing endpoints. @param start - Beginning direction. @returns Whether the shell accepts table movement. */
  private MoveCurrentTable(start: boolean): boolean {
    let checkPosition = true;
    if (this.tableCursor === undefined && this.cursor.HasMark()) {
      this.tableCursor = new SwTableCursor(this.cursor.GetPoint());
      this.cursor.DeleteMark();
      this.tableCursor.SetMark();
      checkPosition = false;
    }
    const cursor = this.getShellCursor(),
      point = cursor.GetPoint(),
      node = point.GetNode(),
      offset = point.GetContentIndex();
    return (
      cursor.MoveTable(start) &&
      (!checkPosition || point.GetNode() !== node || point.GetContentIndex() !== offset)
    );
  }
  /** Refreshes shell-owned input/bindings after traversal, retaining input during saved temporary selections. @param restored - Native saved-position restoration. @returns Nothing. */
  protected override UpdateTableCursor(restored = false): void {
    if (!restored && this.GetStackCursor() === undefined)
      this.pendingCharacterItems = this.GetActiveParagraph().GetCharacterItemsAt(
        this.getShellCursor().GetPoint().GetContentIndex(),
      );
    this.docShell.GetUndoManager().BreakUndoGrouping();
    this.NotifySelection();
  }
  /** Creates a model-based transfer object over the current persistent selection. @returns Transfer object. */
  public CreateTransferable(): SwTransferable {
    return new SwTransferable(this);
  }
  /** Returns the Writer editing command shell for top-priority frame registration. @returns SfxShell adapter. */
  public GetCommandShell(): SfxShell {
    return this.textShell.GetShell();
  }
  /** Returns the existing native text command owner. @returns Text shell. */
  public GetTextShell(): SwTextShell {
    return this.textShell;
  }
  /** Returns the context shell that owns list toolbar execution and state. @returns Active list shell. */
  public GetListShell(): SwListShell {
    return this.listShell;
  }
  /** Returns the active document-owned paragraph. @returns Active text node. */
  public GetActiveParagraph(): WriterParagraph {
    return this.getShellCursor().GetPoint().GetNode() as WriterParagraph;
  }
  /** Returns pending direct attributes for a collapsed caret. @returns Copied attribute state. */
  public GetPendingCharacterItems(): SfxItemSet {
    return this.pendingCharacterItems.Clone();
  }
  /** Replaces pending direct attributes on behalf of the active text shell. @param attributes - Next caret attributes. @returns Nothing. */
  public SetPendingCharacterItems(items: SfxItemSet): void {
    this.pendingCharacterItems = items.Clone();
    // Explicit character commands also end an action at a word boundary,
    // where only the next character changes. Cursor travel refreshes items separately.
    ++this.cursorRevealRevision;
  }
  /** Tracks explicit cursor reveal requests from formatting, history and table selection. @returns Latest reveal revision. */
  public GetCursorRevealRevision(): number {
    return this.cursorRevealRevision;
  }
  /** Publishes a cursor/attribute state change owned by a child context shell. @param reveal - Request SCROLLWIN even for a stationary cursor. @returns Nothing. */
  public NotifySelectionChanged(reveal = false): void {
    if (reveal) ++this.cursorRevealRevision;
    this.NotifySelection();
  }
  /** Returns the locale/device-resolved Western text default. @returns Font family. */
  public GetDefaultFontFamily(): string {
    return (
      this.GetDoc().GetAttrPool().GetUserOrPoolDefaultItem(RES_CHRATR_FONT) as SvxFontItem
    ).GetFamilyName();
  }
  /** Returns the active paragraph's effective Western text height. @returns Font height in points. */
  public GetDefaultFontSizePt(): number {
    return (
      (this.GetActiveParagraph().GetAttr(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight() / 20
    );
  }
  /** Subscribes to cursor and pending-attribute changes. @param listener - View invalidation callback. @returns Cleanup removing it. */
  public Subscribe(listener: (hint: SwModelHint) => void): () => void {
    return subscribeToSwModify(
      this,
      /** Forwards one editing-shell hint. @param _source - Editing shell. @param hint - Typed hint. @returns Nothing. */ (
        _source,
        hint,
      ) => listener(hint),
    );
  }
  /** Rebinds cursor state before propagating one document-shell hint. @param hint - Typed shell hint. @returns Nothing. */
  private ReceiveDocShellHint(hint: SwModelHint): void {
    this.RunNotificationTransaction(
      /** Rebinds and propagates one parent hint atomically. @returns Nothing. */ () => {
        if (
          hint.kind === "document-replaced" ||
          (hint.kind === "model-transaction" &&
            hint.hints.some(
              /** Detects a replacement inside a transaction. @param nested - Atomic hint. @returns Whether it replaces the model. */ (
                nested,
              ) => nested.kind === "document-replaced",
            ))
        )
          this.DocumentReplaced();
        if (hint.kind === "model-transaction")
          for (const nested of hint.hints) this.CallSwClientNotify(nested);
        else this.CallSwClientNotify(hint);
      },
    );
  }
  /** Rebinds the persistent PaM after explicit document replacement. @returns Nothing. */
  public DocumentReplaced(): void {
    const paragraph = this.GetDoc().paragraphs[0] as WriterParagraph;
    this.composition = undefined;
    this.BindViewDocument(this.GetDoc());
    this.pendingCharacterItems = paragraph.GetCharacterItemsAt(paragraph.Len());
    this.AssignCursor(paragraph, paragraph.Len());
    this.NotifySelection();
  }
  /** Releases the persistent PaM and broadcaster registrations. @returns Nothing. */
  public Close(): void {
    this.docShellSubscription();
    while (this.Pop(PopMode.DeleteStack)) {
      /* Release registered native stack positions. */
    }
    this.tableCursor?.Dispose();
    this.tableCursor = undefined;
    while (this.cursor.GetNext() !== this.cursor) this.cursor.GetNext().Dispose();
    this.cursor.Dispose();
    this.ReleaseViewDocument();
    this.DisposeModify();
  }
  /** Collapses the persistent cursor to one canonical Writer position. @param position - Document-owned node/content position. @returns Whether the cursor changed. */
  public SetCursor(position: SwPosition): boolean {
    return this.SetPaM(position);
  }
  /** Assigns canonical Writer positions to the persistent PaM. @param point - Moving endpoint. @param mark - Optional fixed endpoint. @param inFrontOfLabel - Validated native label affinity. @param repeated - Whether the point is in a physical follow headline. @returns Whether the cursor changed. */
  public SetPaM(
    point: SwPosition,
    mark?: SwPosition,
    inFrontOfLabel = false,
    repeated = false,
  ): boolean {
    return this.RunNotificationTransaction(
      /** Publishes native label invalidation and final cursor state together like SwCallLink. @returns Whether cursor changed. */ () => {
        const pointNode = point.GetNode() as WriterParagraph;
        const markNode = mark?.GetNode() as WriterParagraph | undefined;
        if (
          pointNode.GetDoc() !== this.GetDoc() ||
          (markNode !== undefined && markNode.GetDoc() !== this.GetDoc())
        )
          return false;
        const currentPoint = this.getShellCursor().GetPoint();
        const currentMark = this.getShellCursor().HasMark()
          ? this.getShellCursor().GetMark()
          : undefined;
        if (
          currentPoint.GetNode() === pointNode &&
          currentPoint.GetContentIndex() === point.GetContentIndex() &&
          currentMark?.GetNode() === markNode &&
          currentMark?.GetContentIndex() === mark?.GetContentIndex() &&
          this.IsInFrontOfLabel() === inFrontOfLabel &&
          this.IsInRepeatedHeadline() === repeated
        )
          return false;
        this.pendingCharacterItems = pointNode.GetCharacterItemsAt(point.GetContentIndex());
        SwTextCursor.SetRightMargin(false);
        this.docShell.GetUndoManager().BreakUndoGrouping();
        this.ClearFlySelection();
        this.ClearTableCursor();
        this.cursor.Assign(point, mark);
        this.SetInRepeatedHeadline(repeated);
        if (inFrontOfLabel || this.IsInFrontOfLabel())
          this.cursor.SetInFrontOfLabel_(!inFrontOfLabel);
        this.SetInFrontOfLabel(inFrontOfLabel);
        this.NotifySelection();
        return true;
      },
    );
  }
  /** Applies interactive table-mode admission separately from low-level PaM assignment, as native UpdateCursor does. @param point - Moving hit. @param mark - Fixed hit. @param inRepeatedHeadline - Actual follow headline occurrence. @param inFrontOfLabel - Validated native label affinity. @param pointInRepeatedHeadline - Physical occurrence of the moving endpoint. @returns Whether cursor changed. */
  public UpdateCursor(
    point: SwPosition,
    mark?: SwPosition,
    inRepeatedHeadline = false,
    inFrontOfLabel = false,
    pointInRepeatedHeadline = inRepeatedHeadline,
  ): boolean {
    const doc = this.GetDoc();
    if (point.GetNode().GetDoc() !== doc || (mark !== undefined && mark.GetNode().GetDoc() !== doc))
      return false;
    const section = point.GetNode().StartOfSectionNode();
    // UpdateCursor retains an existing table cursor when its moving point
    // returns to the anchor box. An ordinary text range still starts as text.
    const tableSelection =
      IsTableSelection(point, mark) ||
      (this.IsTableMode() &&
        section instanceof SwTableBoxStartNode &&
        section === mark?.GetNode().StartOfSectionNode() &&
        section === this.getShellCursor().GetMark().GetNode().StartOfSectionNode());
    if (
      inRepeatedHeadline &&
      mark !== undefined &&
      section instanceof SwTableBoxStartNode &&
      (section.StartOfSectionNode() as SwTableNode).GetTable().GetRowsToRepeat() > 0 &&
      (tableSelection || this.HasBoxSelection())
    )
      return RejectRepeatedHeadlineSelection(this, point, mark);
    return this.RunNotificationTransaction(
      /** Publishes only the final native cursor ownership. @returns Whether changed. */ () => {
        const changed = this.SetPaM(point, mark, inFrontOfLabel, pointInRepeatedHeadline);
        if (!tableSelection || !mark || this.HasBoxSelection()) return changed;
        this.StartTableSelection(point, mark);
        return true;
      },
    );
  }

  /** Separates table selection endpoints from the ordinary editing cursor. @param point - Moving cell position. @param mark - Original anchor. @returns Nothing. */
  private StartTableSelection(point: SwPosition, mark: SwPosition): void {
    this.tableCursor = new SwTableCursor(point, mark);
    this.cursor.DeleteMark();
    this.NotifySelection();
  }

  /** Applies UpdateCursor after Navigator steps left from its destination. @param point - Resolved target. @param mark - Original body anchor. @returns Nothing. */
  public SelectToContent(point: SwPosition, mark: SwPosition): void {
    if (!this.SetPaM(point, mark)) return;
    // At document start we cannot step out of the table. UpdateCursor enters
    // table mode, but MakeSelUnions finds no boxes for a body anchor.
    if (point.GetNode().FindTableNode() && !mark.GetNode().FindTableNode())
      this.StartTableSelection(point, mark);
  }

  /** Focuses a canonical text node without accepting a UI key. @param paragraph - Document-owned node. @returns Nothing. */
  public FocusNode(paragraph: WriterParagraph): void {
    if (paragraph.GetDoc() !== this.GetDoc()) return;
    if (this.getShellCursor().GetPoint().GetNode() === paragraph) {
      return;
    }
    const position = new SwPosition(paragraph, paragraph.Len());
    try {
      this.SetPaM(position);
    } finally {
      position.Dispose();
    }
  }
  /** Selects the current native cell, then table, then surrounding text from actual range state. @returns Nothing. */
  public SelectAll(): void {
    this.RunNotificationTransaction(
      /** Publishes only final native selection and pending attributes. @returns Nothing. */ () => {
        const inTable = this.IsCursorInTable() !== undefined;
        if (
          this.HasWholeTabSelection() ||
          (inTable &&
            this.getShellCursor().GetMark().GetNode().StartOfSectionNode() instanceof
              SwTableBoxStartNode &&
            this.ExtendedSelectedAll() !== undefined)
        ) {
          if (this.MoveOutOfTable()) {
            this.EnterStdMode();
            this.MoveStartText();
            this.cursor.SetMark();
            this.cursor.MoveSection(false);
          } else this.TrySelectOuterTable();
        } else {
          const cursor = this.getShellCursor();
          if (cursor.HasMark() && cursor.GetPoint() === cursor.End()) cursor.Exchange();
          const saved = new SwCursor(
            cursor.GetPoint(),
            cursor.HasMark() ? cursor.GetMark() : undefined,
          );
          let full = !saved.MoveSection(true);
          saved.Exchange();
          full = !saved.MoveSection(false) && full;
          saved.Dispose();
          if (inTable && (full || this.HasBoxSelection())) this.SelTable();
          else {
            if (inTable) cursor.MoveSection(true);
            else this.MoveStartText();
            cursor.SetMark();
            cursor.MoveSection(false);
          }
        }
        if (this.StartsWith_() !== "none" && (!inTable || !this.HasWholeTabSelection()))
          this.ExtendedSelectAll(false);
        this.UpdateTableCursor();
      },
    );
  }
  /** Pastes at the current canonical PaM without a projected string selection. @param paste - Parsed clipboard content. @returns Whether content changed. */
  public PasteAtCursor(paste: WriterPasteDocument): boolean {
    return PasteAtCursor(this, paste);
  }
  /** Reads plain clipboard text at native selected-cell points. @param text - Plain clipboard text. @returns Whether imported. */
  public PastePlainTextAtCursor(text: string): boolean {
    return !this.HasReadonlySel() && PastePlainText(this, text);
  }
  /** Inserts text at the persistent Writer cursor, matching the bounded SwWrtShell insertion boundary. @param text - Text to insert or replace the selection with. @returns Whether the document changed. */
  public Insert(text: string): boolean {
    return InsertText(this, text);
  }
  /** Inserts a line break inside the current paragraph. @returns Whether a line break was inserted. */
  public InsertLineBreak(): boolean {
    if (this.HasReadonlySel() || this.GetSelectedFlyFrame()) return false;
    this.ResetCursorStack();
    const cursor = this.GetCursor();
    if (cursor.HasMark() && cursor.Start().compare(cursor.End()) !== 0 && !this.DelRight())
      return false;
    return this.Insert("\n");
  }
  /** Replaces the current Writer selection without joining ordinary typing undo groups. @param text - Replacement text. @returns Whether content changed. */
  public Replace(text: string): boolean {
    return text.length > 0 && InsertAtCursor(this, text, false);
  }
  /** Inserts a paragraph break at the persistent Writer cursor. @returns Whether a break was inserted. */
  public SplitNode(): boolean {
    return !this.HasReadonlySel() && SplitAtCursor(this);
  }
  /** Changes numbering at an unselected paragraph start. @param numOn - Count the current item when true. @returns Whether numbering changed. */
  public NumOrNoNum(numOn = true): boolean {
    const point = this.getShellCursor().GetPoint(),
      node = point.GetNode() as WriterParagraph;
    if (
      this.getShellCursor().HasMark() ||
      point.GetContentIndex() !== 0 ||
      node.GetNumRule() === undefined ||
      (!node.HasNumber() && !node.HasBullet())
    )
      return false;
    if (node.IsCountedInList() === numOn) {
      return !numOn &&
        node.GetNumRule(false) !== undefined &&
        node.GetActualListLevel() >= 0 &&
        node.GetActualListLevel() <= WRITER_MAX_LIST_LEVEL
        ? this.DelNumRules()
        : false;
    }
    return this.ApplyAction(
      new SwUndoNumOrNoNum(node, node.IsCountedInList(), numOn, this.CaptureCursorState()),
      false,
      /** Executes the native document operation while retaining its boolean-only history. @returns Nothing. */
      () => {
        this.GetDoc().NumOrNoNum(node, !numOn);
      },
    );
  }
  /** Removes paragraph-start indentation in the native firstline/hanging/left order. @returns Whether a paragraph item changed. */
  public TryRemoveIndent(): boolean {
    const node = this.GetActiveParagraph();
    const first = (node.GetAttr(RES_MARGIN_FIRSTLINE) as SvxFirstLineIndentItem).Clone();
    const offset = first.ResolveTextFirstLineOffset(),
      margin = (node.GetAttr(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem).ResolveTextLeft();
    if (offset === 0 && margin === 0) return false;
    first.SetTextFirstLineOffset(SvxIndentValue.zero());
    const textLeft = offset < 0 ? margin + offset : offset > 0 ? margin : 0;
    return this.SetParagraphItems([
      first,
      new SvxTextLeftMarginItem(SvxIndentValue.twips(textLeft), RES_MARGIN_TEXTLEFT),
    ]);
  }
  /** Deletes the preceding grapheme or the current selection. @returns Whether content changed. */
  public DelLeft(): boolean {
    return this.DeleteCharacter("backspace");
  }
  /** Deletes the following grapheme or the current selection. @returns Whether content changed. */
  public DelRight(): boolean {
    return this.DeleteCharacter("delete");
  }
  /** Completes the non-idle action at a paragraph edge even when the join is blocked. @param direction - Native deletion direction. @returns Whether content changed. */
  private DeleteCharacter(direction: "backspace" | "delete"): boolean {
    if (this.GetSelectedFlyFrame()) return DeleteSelectedFly(this);
    if (this.HasReadonlySel()) return false;
    if (this.IsTableMode()) {
      return this.RunNotificationTransaction(
        /** SwActContext also ends when all selected cells were empty and no undo action ran. @returns Whether the selection was cleared. */ () => {
          const revision = this.cursorRevealRevision;
          const changed = DeleteAtCursor(this, direction);
          if (changed && revision === this.cursorRevealRevision) this.NotifySelectionChanged(true);
          return changed;
        },
      );
    }
    if (DeleteAtCursor(this, direction)) return true;
    // DelLeft and DelRight restore the cursor before UnoActionContext ends.
    // EndAllAction requests SCROLLWIN even across a table cell boundary.
    const cursor = this.GetCursor();
    if (!cursor.HasMark() && !cursor.IsMultiSelection() && !this.IsTableMode()) {
      const point = cursor.GetPoint();
      const edge = direction === "backspace" ? 0 : point.GetNode().GetTextNode()?.Len();
      if (point.GetContentIndex() === edge) this.NotifySelectionChanged(true);
    }
    return false;
  }
  /** Deletes to the native word boundary while publishing only the final cursor. @param forward - Logical direction. @returns Whether content or selection changed. */
  public DeleteWord(forward: boolean): boolean {
    return this.RunNotificationTransaction(
      /** Keeps the temporary mark internal. @returns Whether deleted. */ () =>
        deleteWriterWord(this, forward),
    );
  }
  /** Begins browser extended text input while retaining the exact Writer selection it may replace. @returns Nothing. */
  public StartComposition(): void {
    if (this.composition !== undefined || this.HasReadonlySel()) return;
    this.docShell.GetUndoManager().BreakUndoGrouping();
    this.composition = { cursor: this.CaptureCursorState(), text: "" };
  }
  /** Updates temporary extended text without mutating the canonical Writer document. @param text - Latest complete browser composition string. @returns Nothing. */
  public UpdateComposition(text: string): void {
    if (this.composition === undefined) this.StartComposition();
    // A protected cell can reject StartComposition while the browser still
    // delivers updates and a final compositionend.
    if (this.composition) this.composition.text = text;
  }
  /** Commits one extended-text-input unit through the same selection-replacing shell insertion used upstream. @returns Whether document content changed. */
  public EndComposition(): boolean {
    const composition = this.composition;
    if (composition === undefined) return false;
    this.composition = undefined;
    this.RestoreCursorState(composition.cursor);
    if (composition.text.length === 0) {
      this.NotifySelection();
      return false;
    }
    const changed = InsertAtCursor(this, composition.text, false);
    /* istanbul ignore next -- non-empty composition at a valid registered cursor always inserts. */
    if (!changed) this.NotifySelection();
    return changed;
  }
  /** Deletes the canonical visible selection, including ranges spanning text nodes. @returns Whether content changed. */
  public DeleteSelection(): boolean {
    return this.getShellCursor().HasMark() && this.DelRight();
  }
  /** Replaces one same-paragraph range with a native Writer text fragment. @param range - Target range. @param replacement - Inserted native fragment. @returns Whether document content changed. */
  public ReplaceRange(range: WriterTextRange, replacement: SwTextFragment): boolean {
    return ReplaceRange(this, range, replacement);
  }
  /** Pastes one safe transfer document at the persistent SwPaM as a single Writer undo transaction. @param paste - Parsed clipboard paragraphs and list metadata. @returns Whether document content or paragraph formatting changed. */
  public Paste(paste: WriterPasteDocument): boolean {
    return pasteWriterTransfer(paste, this);
  }
  /** Splits one paragraph at a canonical Writer position. @param position - Source node and content offset. @param uncounted - Continue the current list item without a new marker. @returns New trailing paragraph. */
  public SplitParagraph(position: SwPosition, uncounted = false): WriterParagraph {
    return SplitParagraph(this, position, uncounted);
  }
  /** Joins a non-first paragraph into its preceding node. @param paragraph - Paragraph whose preceding break is removed. @returns Whether a merge occurred. */
  public MergeParagraphWithPrevious(paragraph: WriterParagraph): boolean {
    return MergeParagraphWithPrevious(this, paragraph);
  }
  /** Joins the following paragraph into the selected node. @param paragraph - Paragraph whose following break is removed. @returns Whether a merge occurred. */
  public MergeParagraphWithNext(paragraph: WriterParagraph): boolean {
    return MergeParagraphWithNext(this, paragraph);
  }
  /** Toggles direct character formatting over a range or pending caret state. @param format - Writer character format. @param range - Optional same-paragraph selection. @returns Whether document content changed. */
  public ToggleCharacterFormat(format: WriterCharacterFormat, range?: WriterTextRange): boolean {
    return this.textShell.ToggleCharacterFormat(format, range);
  }
  /** Reads one uniform selected or caret hyperlink for dialog editing. @returns Hyperlink metadata or undefined. */
  public GetHyperlinkAtCursor(): WriterHyperlink | undefined {
    return this.textShell.GetHyperlinkAtCursor();
  }
  /** Applies or removes a hyperlink using the persistent Writer selection. @param hyperlink - Replacement metadata or undefined. @param text - Text inserted for a collapsed caret. @param range - Optional DOM-resolved range. @returns Whether the document changed. */
  public SetHyperlink(
    hyperlink: WriterHyperlink | undefined,
    text?: string,
    range?: WriterTextRange,
  ): boolean {
    return this.textShell.SetHyperlink(hyperlink, text, range);
  }
  /** Applies a font family. @param fontFamily - Selected family. @returns Whether document content changed. */
  public SetFontFamily(fontFamily: string | SvxFontItem): boolean {
    return this.textShell.SetFontFamily(fontFamily);
  }

  /** Applies a font height. @param fontSizePt - Selected height in points. @returns Whether document content changed. */
  public SetFontSize(fontSizePt: number): boolean {
    return this.textShell.SetFontSize(fontSizePt);
  }

  /** Applies a foreground or highlight color through the text shell. */
  /** Handles Writer formatting state. @param property - Input value. @param value - Input value. @returns Callback result. */ public SetCharacterColor(
    property: "color" | "highlight",
    value: string,
  ): boolean {
    return this.textShell.SetCharacterColor(property, value);
  }

  /** Applies a direct paragraph item through the text shell. */
  /** Handles Writer formatting state. @param item - Input value. @returns Callback result. */ public SetParagraphItem(
    item: SfxPoolItem,
  ): boolean {
    return this.textShell.SetParagraphItem(item);
  }

  /** Applies one paragraph dialog transaction through the text shell. */
  /** Handles Writer formatting state. @param items - Input value. @returns Callback result. */ public SetParagraphItems(
    items: readonly SfxPoolItem[],
  ): boolean {
    return this.textShell.SetParagraphItems(items);
  }

  /** Commits accepted paragraph dialog values in one undo entry. @param value - Primitive dialog draft. @returns Whether changed. */
  public ApplyParagraphFormat(value: WriterParagraphFormatValue): boolean {
    return this.textShell.ApplyParagraphFormat(value);
  }

  /** Applies proportional line spacing. @param percent - Percent. @returns Whether changed. */
  public SetLineSpacingPercent(percent: number): boolean {
    return this.textShell.SetLineSpacingPercent(percent);
  }

  /** Replaces explicit tab positions through the text shell. @param positions - Twip positions. @returns Whether changed. */
  public SetTabStopPositions(positions: readonly number[]): boolean {
    return this.textShell.SetTabStopPositions(positions);
  }

  /** Adds a ruler tab at an absolute position. @param position - Twip position. @returns Whether changed. */
  public AddRulerTabStop(position: number): boolean {
    if (!Number.isInteger(position) || position <= 0 || position > 32767) return false;
    const current = this.GetActiveParagraph().GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem;
    const inserted = current.Clone();
    inserted.Insert(new SvxTabStop(position));
    return this.SetParagraphItem(inserted);
  }

  /** Moves one displayed tab marker by its drag delta. @param index - Sorted stop index. @param delta - Twip delta. @returns Whether changed. */
  public MoveRulerTabStop(index: number, delta: number): boolean {
    const current = this.GetActiveParagraph().GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem;
    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= current.Count() ||
      !Number.isFinite(delta)
    )
      return false;
    return this.MoveRulerTabStops(
      new Map([[index, Math.round(current.At(index).GetTabPos() + delta)]]),
    );
  }

  /** Repositions original item indices together, preserving tab types, leaders and hidden defaults. @param positions - Original indices and target twips. @returns Whether the paragraph changed. */
  public MoveRulerTabStops(positions: ReadonlyMap<number, number>): boolean {
    if (!positions.size) return false;
    const current = this.GetActiveParagraph().GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem;
    const moved = current.Clone();
    // Remove all old positions before insertion so overlapping moves do not erase a neighbor.
    for (let index = current.Count() - 1; index >= 0; index--)
      if (positions.has(index)) moved.Remove(index);
    for (const [index, position] of positions) {
      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= current.Count() ||
        !Number.isInteger(position) ||
        position > 32767
      )
        return false;
      const selected = current.At(index);
      if (position > 0)
        moved.Insert(
          new SvxTabStop(
            position,
            selected.GetAdjustment(),
            selected.GetDecimal(),
            selected.GetFill(),
          ),
        );
    }
    return this.SetParagraphItem(moved);
  }

  /** Applies paragraph alignment through one shell-owned history transition. @param alignment - Next alignment. @returns Whether content changed. */
  public SetParagraphAlignment(alignment: WriterParagraphAlignment): boolean {
    return this.textShell.SetParagraphAlignment(alignment);
  }

  /** Original edit-shell FillByEx uses the current point, independent of selection travel. @param collection - Actual destination owner. @returns Nothing. */
  public FillByEx(collection: import("../../core/doc/fmtcol").SwTextFormatColl): void {
    fillParagraphStyleByExample(this.GetDoc(), this.GetCursor(), collection);
  }

  /** Applies a paragraph style through one native range history transition, including repeated requests. @param style - Next style. @param resetAllCharAttrs - Initial native full-character reset. @returns Whether the valid request was applied. */
  public SetParagraphStyle(style: WriterParagraphStyle, resetAllCharAttrs = false): boolean {
    const document = this.GetDoc();
    if (!isWriterParagraphStyle(style) && document.FindTextFormatColl(style) === undefined)
      throw new Error(`Unsupported Writer paragraph style: ${style}`);
    return setTextFormatCollAtShell(this, document.GetTextFormatColl(style), resetAllCharAttrs);
  }

  /** Applies or removes the active paragraph's default list. @param kind - Next list kind. @returns Whether content changed. */
  public SetParagraphListKind(kind: WriterParagraphListKind): boolean {
    return this.textShell.SetParagraphListKind(kind);
  }

  /** Continues the selected list from the nearest earlier list. @returns Whether a list was joined. */
  public ContinueNumbering(): boolean {
    return this.textShell.ContinueNumbering();
  }

  /** Promotes or demotes the active list paragraph. @param command - Level transition. @returns Whether content changed. */
  public ChangeParagraphListLevel(command: WriterListLevelCommand): boolean {
    return this.listShell.Execute(command);
  }

  /** Executes the text-shell indent command: list levels for list items and a direct left margin otherwise. @param increase - Whether to increase indentation. @param modulus - Snap to the document tab grid. @returns Whether content changed. */
  public ChangeParagraphIndent(increase: boolean, modulus = true): boolean {
    return this.textShell.ChangeParagraphIndent(increase, modulus);
  }

  /** Executes the upstream edit-shell margin operation on the whole selected node range. @param right - Increase direction. @param modulus - Snap to default tabs. @returns Whether changed. */
  public MoveLeftMargin(right: boolean, modulus = true): boolean {
    if (!this.IsMoveLeftMargin(right, modulus)) return false;
    return this.RunNotificationTransaction(
      /** Executes native range history and one shell cursor invalidation. @returns True. */ () => {
        moveLeftMarginAtShell(this, right, modulus);
        this.NotifySelection();
        return true;
      },
    );
  }

  /** Reports upstream edit-shell margin availability for the selected node range. @param right - Increase direction. @param modulus - Snap to default tabs. @returns Whether enabled. */
  public IsMoveLeftMargin(right: boolean, modulus = true): boolean {
    return isMoveLeftMargin(this.GetDoc(), this.getShellCursor(), right, modulus);
  }

  /** Applies named page format as one Writer undo action. @param value - Replacement geometry. @param descriptorName - Target identity. @param items - Native page attributes. @returns Whether it changed. */
  public SetPageDescriptor(
    value: WriterPageDescriptorValue,
    descriptorName = value.name,
    items?: SfxItemSet,
  ): boolean {
    return setPageDescriptor(this, value, descriptorName, items);
  }
  /** Applies a page ruler drag to the current descriptor. @param edge - Dragged margin. @param delta - Twip drag delta. @returns Whether changed. */
  public AdjustPageMargin(edge: "left" | "right" | "top" | "bottom", delta: number): boolean {
    if (!Number.isFinite(delta)) return false;
    const page = this.GetDoc().GetPageDesc().GetValue();
    const clamp =
      /** Keeps a minimum text area. @param value - Candidate margin. @param oppositeBoundary - Opposite edge. @returns Clamped margin. */ (
        value: number,
        oppositeBoundary: number,
      ): number => Math.max(0, Math.min(value, oppositeBoundary - 567));
    switch (edge) {
      case "left":
        return this.SetPageDescriptor({
          ...page,
          leftMargin: clamp(page.leftMargin + delta, page.width - page.rightMargin),
        });
      case "right":
        return this.SetPageDescriptor({
          ...page,
          rightMargin: clamp(page.rightMargin - delta, page.width - page.leftMargin),
        });
      case "top":
        return this.SetPageDescriptor({
          ...page,
          topMargin: clamp(page.topMargin + delta, page.height - page.bottomMargin),
        });
      case "bottom":
        return this.SetPageDescriptor({
          ...page,
          bottomMargin: clamp(page.bottomMargin - delta, page.height - page.topMargin),
        });
    }
  }
  /** Applies ruler margin items through paragraph attribute history, retaining automatic mode. @param value - Replacement indent tuple. @returns Whether the selected paragraph attributes changed. */
  public SetParagraphRulerIndents(value: WriterParagraphIndentValue): boolean {
    const paragraph = this.GetActiveParagraph();
    const firstLine = (paragraph.GetAttr(RES_MARGIN_FIRSTLINE) as SvxFirstLineIndentItem).Clone();
    firstLine.SetTextFirstLineOffset(SvxIndentValue.twips(value.firstLine));
    return this.SetParagraphItems([
      firstLine,
      new SvxTextLeftMarginItem(SvxIndentValue.twips(value.left), RES_MARGIN_TEXTLEFT),
      new SvxRightMarginItem(SvxIndentValue.twips(value.right), RES_MARGIN_RIGHT),
    ]);
  }
  /** Applies one paragraph ruler drag to the active paragraph. @param edge - Dragged marker. @param delta - Twip drag delta. @returns Whether changed. */
  public AdjustParagraphRulerIndent(edge: "left" | "firstLine" | "right", delta: number): boolean {
    return AdjustParagraphRulerIndent(this, edge, delta);
  }

  /** Reports whether the text-shell indent command has an available transition. @param increase - Whether to increase indentation. @returns Whether enabled. */
  public CanChangeParagraphIndent(increase: boolean): boolean {
    return this.textShell.CanChangeParagraphIndent(increase);
  }

  /** Restores the preceding Writer history state. @returns Whether navigation occurred. */
  public Undo(): boolean {
    return this.NavigateHistory(
      this.docShell.GetUndoManager().GetUndoAction(),
      /** Runs shell Undo. @returns Whether navigation occurred. */ () =>
        this.docShell.Undo(this.undoContext),
    );
  }

  /** Restores the following Writer history state. @returns Whether navigation occurred. */
  public Redo(): boolean {
    return this.NavigateHistory(
      this.docShell.GetUndoManager().GetRedoAction(),
      /** Runs shell Redo. @returns Whether navigation occurred. */ () =>
        this.docShell.Redo(this.undoContext),
    );
  }

  /** Deletes the full current native table as one Writer history action. @returns Whether the table was removed. */
  public DeleteTable(): boolean {
    return DeleteCurrentTable(this);
  }

  /** Executes one semantic action and publishes cursor-state invalidation. @param action - Reversible Writer action. @param tryMerge - Whether adjacent typing/deletion grouping is allowed. @param execute - Initial native operation when its flags differ from redo. @returns True after successful execution. */
  public ApplyAction(
    action: SfxUndoAction<SwUndoRedoContext>,
    tryMerge = false,
    execute?: (context: SwUndoRedoContext) => void,
  ): boolean {
    return this.RunNotificationTransaction(
      /** Aggregates model, lifecycle, and cursor changes. @returns True after execution. */ () => {
        this.docShell.ApplyUndoAction(
          action,
          this.undoContext,
          tryMerge,
          execute === undefined
            ? undefined
            : /** Runs initial native work with the shell-owned history context. @returns Nothing. */ () =>
                execute(this.undoContext),
        );
        if (actionRevealsCursor(action)) ++this.cursorRevealRevision;
        this.NotifySelection();
        return true;
      },
    );
  }

  /** Records the layout occurrence resolved for the restored point without resetting pending character items or rebuilding its mark. @param index - Mounted text node. @param repeated - Whether it belongs to a repeated table heading. @returns Nothing. */
  public UpdateHeadlineFrame(index: number, repeated: boolean): void {
    if (this.IsTableMode() || this.IsInRepeatedHeadline() === repeated) return;
    const point = this.getShellCursor().GetPoint();
    if (point.GetNodeIndex() !== index || !point.GetNode().GetTableBox()) return;
    this.SetInRepeatedHeadline(repeated);
    this.NotifySelection();
  }

  /** Identifies completed Undo and Redo operations in this view, including unchanged cursor positions. @returns History navigation revision. */
  public GetHistoryRevision(): number {
    return this.historyRevision;
  }

  /** Runs one history navigation as one editing-shell notification transaction. @param action - Next history action. @param navigate - Undo or Redo callback. @returns Whether navigation occurred. */
  private NavigateHistory(
    action: SfxUndoAction<SwUndoRedoContext> | undefined,
    navigate: () => boolean,
  ): boolean {
    if (!action || this.docShell.GetUndoManager().IsInListAction()) return false;
    return this.RunNotificationTransaction(
      /** Adds cursor invalidation to the parent transaction. @returns Whether navigation occurred. */ () => {
        // SwEditShell releases cell selections before replay. Synchronous
        // format queries must never see boxes detached by the history action.
        if (this.IsTableMode()) this.ClearMark();
        this.ClearTableBoxContent();
        const changed = navigate();
        if (changed) {
          // SwWrtShell::Do ends the action even when replaying word formatting
          // leaves the character position unchanged and has no mark to reveal.
          if (actionRevealsCursor(action)) ++this.cursorRevealRevision;
          ++this.historyRevision;
          this.NotifySelection();
        }
        return changed;
      },
    );
  }
  /** Captures point, mark direction, active paragraph, and pending attributes for one action boundary. @returns Complete cursor state. */
  public CaptureCursorState(): SwUndoCursorState {
    const cursor = this.getShellCursor();
    const point = cursor.GetPoint();
    const mark = cursor.HasMark() ? cursor.GetMark() : undefined;
    const rowSpanOffset = cursor.GetCursorRowSpanOffset();
    return {
      ...(rowSpanOffset ? { rowSpanOffset } : {}),
      ...(this.tableCursor === undefined ? {} : { tableSelection: true }),
      ...(this.tableCursor?.wholeTableSelection ? { wholeTableSelection: true } : {}),
      ...(this.tableCursor?.enhancedSelection
        ? { enhancedSelection: this.tableCursor.enhancedSelection }
        : {}),
      ...createWriterUndoCursorState(
        point.GetNode() as WriterParagraph,
        point.GetContentIndex(),
        mark?.GetNode() as WriterParagraph | undefined,
        mark?.GetContentIndex(),
        this.GetActiveParagraph(),
        this.pendingCharacterItems,
      ),
    };
  }

  /** Creates a collapsed action endpoint while retaining pending direct attributes. @param paragraph - Target node. @param offset - Target content offset. @returns Complete cursor state. */
  public CreateCollapsedCursorState(paragraph: WriterParagraph, offset: number): SwUndoCursorState {
    if (paragraph.GetDoc() !== this.GetDoc()) throw new Error("Writer cursor node is foreign.");
    const state = createWriterCollapsedCursorState(paragraph, offset, this.pendingCharacterItems);
    const cursor = this.getShellCursor();
    const rowSpanOffset = cursor.GetCursorRowSpanOffset();
    if (
      rowSpanOffset &&
      cursor.GetPoint().GetNode().FindTableBoxStartNode() === paragraph.FindTableBoxStartNode()
    )
      return { ...state, rowSpanOffset };
    return state;
  }

  /** Installs current native endpoints reconstructed by history or owned by this shell's composition. @param state - Current cursor boundary. @returns Nothing. */
  private RestoreCursorState(state: SwUndoCursorState): void {
    const pointNode = state.point.node;
    const point = new SwPosition(pointNode, Math.min(state.point.offset, pointNode.Len()));
    const markNode = state.mark?.node;
    const mark =
      state.mark === undefined || markNode === undefined
        ? undefined
        : new SwPosition(markNode, Math.min(state.mark.offset, markNode.Len()));
    this.pendingCharacterItems = state.pendingCharacterItems.Clone();
    this.ClearTableCursor();
    this.cursor.Assign(point, mark);
    if (state.tableSelection === true) {
      this.tableCursor = new SwTableCursor(point);
      this.tableCursor.Assign(point, mark);
      this.tableCursor.IsCursorMovedUpdate();
      this.tableCursor.enhancedSelection = state.enhancedSelection;
      this.tableCursor.wholeTableSelection = state.wholeTableSelection === true;
      this.tableCursor.NewTableSelection();
      this.cursor.DeleteMark();
    }
    this.getShellCursor().SetRowSpanOffset(state.rowSpanOffset ?? 0);
    point.Dispose();
    mark?.Dispose();
  }

  /** Mutates the existing PaM identity to a collapsed model position. @param paragraph - Target node. @param offset - UTF-16 content offset. @returns Nothing. */
  private AssignCursor(paragraph: WriterParagraph, offset: number): void {
    this.ClearTableCursor();
    const point = new SwPosition(paragraph, offset);
    try {
      this.cursor.Assign(point);
    } finally {
      point.Dispose();
    }
  }
  /** Publishes shell-local selection state invalidation. @returns Nothing. */
  private NotifySelection(): void {
    if (this.tableCursor?.IsCursorMovedUpdate()) this.tableCursor.NewTableSelection();
    if (!this.IsInRepeatedHeadline()) this.SetInRepeatedHeadline(false);
    this.CheckTableBoxContent();
    this.CallSwClientNotify({ kind: "cursor-selection-changed" });
  }
}
/** Exposes the current shell history type for command-state tests without duplicating ownership. */
export type SwWrtShellHistory = UndoManager;
