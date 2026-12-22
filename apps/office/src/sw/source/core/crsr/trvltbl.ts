/** @fileoverview Owns native table-cell shell traversal from LibreOffice trvltbl.cxx. */
import { GetTextFieldAtPos, type SwTextField, type SwTextFieldValue } from "../../../inc/txtfld";
import { SwViewShell } from "../view/viewsh";
import type { SwFrameFormat } from "../layout/atrfrm";
import { SwTableBoxStartNode, SwTableNode, type SwNode, type SwStartNode } from "../docnode/node";
import { ChkBoxNumFormat } from "../docnode/ndtbl.numformat";
import { RES_BOXATR_FORMULA } from "../../../inc/hintids";
import { SectionType } from "../docnode/section";
import { SwCursor, SwTableCursor } from "./swcrsr";
import { SwTable, type SwTableBox } from "../table/swtable";
import { SwTextNode } from "../txtnode/ndtxt";
import { GetTextNodeExpandedText } from "../txtnode/ndtxt-hints";
import type { SwDoc } from "../doc/doc";
import type { SwUndoCursorState } from "../undo/undobj";
import type { SwTableLine } from "../table/swtable";
import { SwRootFrame } from "../layout/newfrm";
import { SwViewOption } from "../../../inc/viewopt";
import { SwPosition, type SwPaM } from "./pam";

/** Reads a represented frame's inherited content-protection bit. @param format - Native layout format. @returns Whether its content is protected. */
export function isContentProtected(format: SwFrameFormat | undefined): boolean {
  return format?.GetProtect().IsContentProtected() === true;
}

/** Checks text ranges across complete tables, including extended selection at a document edge. @param range - Ordinary text selection. @param table - Enclosed table. @returns Whether the range covers every cell. */
function coversTable(range: SwPaM, table: SwTableNode): boolean {
  const start = range.Start(),
    end = range.End();
  // A table and its first/last box each contribute a section boundary.
  return (
    (start.GetNodeIndex() < table.GetIndex() ||
      (start.GetNodeIndex() === table.GetIndex() + 2 && start.GetContentIndex() === 0)) &&
    (end.GetNodeIndex() > table.EndOfSectionIndex() ||
      (end.GetNodeIndex() === table.EndOfSectionIndex() - 2 &&
        end.GetContentIndex() === end.GetNode().GetTextNode()?.Len()))
  );
}

/** Follows the native containing table formats up to an enclosing cell or story. @param node - Text or nested table owner. @param selection - Cell selection or a text range spanning a whole table. @returns Whether a layout ancestor protects the content. */
export function isInProtectedTable(node: SwNode, selection?: SwPaM): boolean {
  for (let box = node.GetTableBox(); box !== null;) {
    const table = box.GetStartNode().FindTableNode();
    if (table === null) return false;
    // A continuation is never an independent caret target. Its actual protection
    // and the master's protection are both checked for complete box selections.
    if (box.getRowSpan() < 1) {
      if (!selection?.HasMark()) return true;
      if (selection instanceof SwTableCursor) {
        if (!selection.SelectedBoxMaster(box)) return true;
      } else if (!coversTable(selection, table)) return true;
    }
    if (isContentProtected(table.GetTable().GetFrameFormat())) return true;
    for (let parent: SwTableBox | null = box; parent !== null;) {
      const line = parent.GetUpper();
      if (isContentProtected(parent.GetFrameFormat()) || isContentProtected(line?.GetFrameFormat()))
        return true;
      parent = line?.GetUpper() ?? null;
    }
    box = table.GetTableBox();
  }
  return false;
}

/** Tests the represented frame and section protection of a text position. @param node - Document node. @returns Whether an owning format protects its text. */
export function IsProtectedContent(node: SwNode): boolean {
  return protectedContent(node);
}

/** Checks native content including physical table selection endpoints. @param node - Endpoint. @param selection - Selected cell owners. @returns Whether protected. */
function protectedContent(node: SwNode, selection?: SwPaM): boolean {
  const visited = new Set<SwNode>();
  for (let owner: SwNode | undefined = node; owner !== undefined;) {
    if (visited.has(owner)) return true;
    visited.add(owner);
    const fly = owner.GetFlyFormat();
    if (isInProtectedTable(owner, selection) || isContentProtected(fly)) return true;
    for (
      let section = owner.FindSectionNode();
      section;
      section = section.StartOfSectionNode().FindSectionNode()
    )
      if (section.GetSection().IsProtect()) return true;
    owner = fly?.GetAnchor().GetAnchorNode() ?? undefined;
  }
  return false;
}

/** Reads the represented protection checks of a native range. @param range - Point and optional mark. @returns Whether the range intersects protected content. */
export function IsProtectedRange(range: SwPaM): boolean {
  const start = range.Start(),
    end = range.End();
  if (protectedContent(start.GetNode(), range) || protectedContent(end.GetNode(), range))
    return true;
  const nodes = start.GetNode().GetNodes();
  if (start.GetNodeIndex() + 3 >= end.GetNodeIndex()) return false;
  for (let index = start.GetNodeIndex() + 1; index < end.GetNodeIndex(); ++index) {
    const section = nodes.at(index).GetSectionNode()?.GetSection();
    const type = section?.GetSectionData().type;
    if (type !== SectionType.ToxHeader && type !== SectionType.ToxContent && section?.IsProtect())
      return true;
  }
  return false;
}

/** Resolves the first eligible content node in a native table section. @param table - Connected table owner. @param allowProtected - Whether the view admits protected cell text. @returns First eligible table cell, if any. */
export function GetTableCursorStart(
  table: SwTableNode,
  allowProtected: boolean,
): SwTextNode | undefined {
  const nodes = table.GetNodes();
  for (let index = table.GetIndex() + 1; index < table.EndOfSectionIndex(); index++) {
    const node = nodes.at(index);
    if (!(node instanceof SwTextNode) || node.FindTableNode() !== table) continue;
    if (allowProtected || !isInProtectedTable(node)) return node;
  }
  return undefined;
}

/** Native extended range retains the first structural node and trailing table owners. */
export type ExtendedSelection = readonly [SwNode, readonly SwTableNode[]];

/** Kind of structural content at the first or last edge of a Writer text. */
type StartsWith = "none" | "table" | "hidden-section" | "hidden-paragraph";

/** Resolves the XText owner, treating tables and named sections as transparent. @param node - Actual native endpoint. @returns Its text owner. */
function FindTextStart(node: SwNode): SwStartNode {
  let owner = node.StartOfSectionNode();
  while (owner instanceof SwTableNode || owner.GetSectionNode()) owner = owner.StartOfSectionNode();
  return owner;
}

/** Looks past visible named sections at either edge of the original story. @param owner - Native XText owner. @param forward - Whether to examine the start. @returns Native edge kind. */
function GetTextEdge(owner: SwStartNode, forward: boolean): StartsWith {
  const nodes = owner.GetNodes();
  const start = owner.GetIndex();
  const end = owner.EndOfSectionIndex();
  const step = forward ? 1 : -1;
  for (let index = forward ? start + 1 : end - 1; start < index && index < end; index += step) {
    const node = nodes.at(index);
    const boundary = !forward && node.IsEndNode() ? node.StartOfSectionNode() : node;
    if (boundary instanceof SwTableNode) return "table";
    const section = boundary.GetSectionNode()?.GetSection().GetSectionData();
    if (section) {
      if (section.hidden && section.condHidden) return "hidden-section";
      continue;
    }
    if (!forward && node.IsEndNode()) continue;
    const paragraph = node.GetTextNode();
    if (
      paragraph?.IsHiddenByParaField() ||
      paragraph?.FindSectionNode()?.GetSection().GetSectionData().hidden
    )
      return "hidden-paragraph";
    return "none";
  }
  return "none";
}

/** Native cursor stack deletion modes from crsrsh.hxx. */
export enum PopMode {
  DeleteCurrent,
  DeleteStack,
}

/** Core cursor shell precedes editing/frame shells and owns actual table movement. */
export abstract class SwCursorShell extends SwViewShell {
  /** Queries this view's cursor-shell role. @returns The same cursor shell. */
  public override AsCursorShell(): SwCursorShell {
    return this;
  }

  /** Creates a cursor shell using actual view options or standalone defaults. @param viewOptions - Existing view-option identity. @param cursorLayout - Shared native view layout, absent for standalone shells. @returns Nothing. */
  public constructor(
    private readonly viewOptions = new SwViewOption(
      /** Retains standalone options without a frame invalidation owner. @returns Nothing. */ () => {},
    ),
    private cursorLayout?: SwRootFrame,
  ) {
    super();
  }
  private m_sMarkedListId = "";
  private m_nMarkedListLevel = 0;
  /** Returns the native cursor's persistent layout owner. @returns Current document layout. */
  public override GetLayout(): SwRootFrame {
    return (this.cursorLayout ??= new SwRootFrame(
      /** Resolves the actual cursor-shell document. @returns Native document. */ () =>
        this.GetDoc(),
    ));
  }
  /** Reads the ordinary native cursor's label affinity. @returns Label position state. */
  public IsInFrontOfLabel(): boolean {
    return this.cursor.IsInFrontOfLabel();
  }
  /** Updates label affinity only when changed. @param value - New label state. @returns Whether changed. */
  public SetInFrontOfLabel(value: boolean): boolean {
    if (value === this.IsInFrontOfLabel()) return false;
    this.cursor.SetInFrontOfLabel_(value);
    this.UpdateMarkedListLevel();
    return true;
  }
  /** Returns the existing native view-option owner. @returns Shared view options. */
  public GetViewOptions(): SwViewOption {
    return this.viewOptions;
  }
  /** Reconciles marked-list ownership only when the native identity/depth pair changes. @param listId - Existing list identity or empty. @param level - Native depth. @returns Nothing. */
  public MarkListLevel(listId: string, level: number): void {
    if (listId === this.m_sMarkedListId && level === this.m_nMarkedListLevel) return;
    if (this.GetViewOptions().IsFieldShadings()) {
      if (this.m_sMarkedListId.length !== 0)
        this.GetDoc().MarkListLevel(this.m_sMarkedListId, this.m_nMarkedListLevel, false);
      if (listId.length !== 0) this.GetDoc().MarkListLevel(listId, level, true);
    }
    this.m_sMarkedListId = listId;
    this.m_nMarkedListLevel = level;
  }
  /** Reads actual paragraph numbering and label affinity to update native marked depth. @returns Nothing. */
  public UpdateMarkedListLevel(): void {
    const node = this.cursor.GetPoint().GetNode();
    if (!(node instanceof SwTextNode)) return;
    if (!node.IsNumbered()) {
      this.cursor.SetInFrontOfLabel_(false);
      this.MarkListLevel("", 0);
    } else if (this.cursor.IsInFrontOfLabel()) {
      if (node.IsInList()) this.MarkListLevel(node.GetListId(), node.GetActualListLevel());
    } else this.MarkListLevel("", 0);
  }
  /** Executes native LRMargin including repeated Home label entry. @param left - Beginning direction. @param api - API end includes spaces. @returns Frame or label admission. */
  public LRMargin(left: boolean, api = false): boolean {
    const cursor = this.getShellCursor(),
      layout = this.GetLayout(),
      atLeft = this.cursor.IsAtLeftRightMargin(layout, true, api);
    let moved = cursor.LeftRightMargin(layout, left, api);
    if (left && !this.IsTableMode() && moved && atLeft && !this.cursor.HasMark()) {
      const node = this.cursor.GetPoint().GetNode() as SwTextNode;
      if (node.HasVisibleNumberingOrBullet()) this.SetInFrontOfLabel(true);
    } else if (!left) moved = this.SetInFrontOfLabel(false) || moved;
    if (moved) this.UpdateTableCursor();
    return moved;
  }
  protected cursor!: SwCursor;
  protected tableCursor: SwTableCursor | undefined;
  private stackCursor: SwCursor | undefined;
  private tableBoxContent: SwTableBox | undefined;
  private autoUpdateCells = true;
  private repeatedHeadlineBox: SwTableBox | undefined;

  /** Identifies a caret in a physical repeat of its canonical table headline. @returns Whether the current cursor is in a repeated headline. */
  public IsInRepeatedHeadline(): boolean {
    return (
      !this.IsTableMode() &&
      this.repeatedHeadlineBox !== undefined &&
      this.cursor.GetPoint().GetNode().GetTableBox() === this.repeatedHeadlineBox
    );
  }

  /** Records the current physical occurrence supplied by the layout interaction. @param repeated - Whether the point is in a follow headline. @returns Nothing. */
  protected SetInRepeatedHeadline(repeated: boolean): void {
    this.repeatedHeadlineBox = repeated
      ? (this.cursor.GetPoint().GetNode().GetTableBox() ?? undefined)
      : undefined;
  }

  /** Enables the native shell's cell-content update mode independently of recognition settings. @param enabled - Whether leaving an edited cell checks its contents. @returns Nothing. */
  public SetAutoUpdateCells(enabled: boolean): void {
    this.autoUpdateCells = enabled;
  }

  /** Records the edited cell without interpreting incomplete input at the caret. @param position - Position after a text edit. @returns Nothing. */
  public SaveTableBoxContent(position = this.cursor.GetPoint()): void {
    if (this.IsTableMode() || !this.autoUpdateCells) return;
    const box = position.GetNode().GetTableBox() ?? undefined;
    const previous = this.tableBoxContent?.GetSttNd();
    if (box !== this.tableBoxContent && previous) {
      const pending = new SwPosition(previous);
      try {
        this.CheckTableBoxContent(pending);
      } finally {
        pending.Dispose();
      }
    }
    this.tableBoxContent = box;
  }

  /** Clears the pending cell before restoring history or applying a new formula. @returns Nothing. */
  public ClearTableBoxContent(): void {
    this.tableBoxContent = undefined;
  }

  /** Commits the pending cell at an explicit document-shell action boundary. @returns Whether a cell was checked. */
  public EndAllTableBoxEdit(): boolean {
    return this.CheckTableBoxContent(this.cursor.GetPoint());
  }

  /** Reconciles a dirty cell once the cursor leaves it. @param position - Optional forced box position. @returns Whether a cell was checked. */
  public CheckTableBoxContent(position?: SwPosition): boolean {
    const tracked = this.tableBoxContent;
    if (!tracked || !this.autoUpdateCells || this.IsTableMode()) return false;
    const box = position ? position.GetNode().GetTableBox() : tracked;
    const start = box?.GetSttNd();
    if (!start || !box || start.GetTableBox() !== box) {
      this.ClearTableBoxContent();
      return false;
    }
    const nodes = box.GetContentNodes();
    if (
      !position &&
      nodes.length === 1 &&
      (this.cursor.HasMark() ||
        this.cursor.IsMultiSelection() ||
        this.cursor.GetPoint().GetNode().GetTableBox() === box)
    )
      return false;
    const paragraph = nodes[0]?.GetTextNode();
    if (this.GetViewOptions().IsReadonly() || !paragraph || IsProtectedContent(paragraph)) {
      this.ClearTableBoxContent();
      return false;
    }
    if (
      paragraph.GetText() === "** Expression is faulty **" &&
      box.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false)
    )
      return false;
    this.ClearTableBoxContent();
    const doc = this.GetDoc();
    return doc.RunModelTransaction(
      /** Runs the original document format check as a cursor-associated edit. @returns Whether checked. */ () => {
        const cursor = this.CaptureCursorState();
        try {
          ChkBoxNumFormat(box, cursor);
          return true;
        } finally {
          cursor.pendingCharacterItems.Dispose();
        }
      },
    );
  }

  /** Clears all native saved cursor positions before a user movement. @returns Nothing. */
  public ResetCursorStack(): void {
    while (this.stackCursor !== undefined) this.Pop(PopMode.DeleteStack);
  }
  /** Returns the actual saved native cursor head. @returns Registered stack cursor or no saved cursor. */
  public GetStackCursor(): SwCursor | undefined {
    return this.stackCursor;
  }
  /** Saves actual displayed endpoints on a registered native cursor ring. @returns Nothing. */
  public Push(): void {
    const current = this.getShellCursor();
    this.stackCursor = new SwCursor(
      current.GetPoint(),
      current.HasMark() ? current.GetMark() : undefined,
      this.stackCursor,
    );
  }
  /** Deletes the top saved cursor or restores its endpoints into the persistent current owner. @param mode - Native deletion mode. @returns Whether a saved cursor existed. */
  public Pop(mode: PopMode): boolean {
    const saved = this.stackCursor;
    if (saved === undefined) return false;
    this.stackCursor = saved.IsMultiSelection() ? (saved.GetNext() as SwCursor) : undefined;
    if (mode === PopMode.DeleteCurrent) {
      this.cursor.Assign(saved.GetPoint(), saved.HasMark() ? saved.GetMark() : undefined);
      if (this.tableCursor !== undefined) {
        if (saved.HasMark()) {
          this.tableCursor.Assign(saved.GetPoint(), saved.GetMark());
          this.tableCursor.NewTableSelection();
        } else this.ClearTableCursor();
      }
    }
    saved.Dispose();
    if (mode === PopMode.DeleteCurrent) this.UpdateTableCursor(true);
    return true;
  }
  /** Clears native table-cell rings and marks while retaining the displayed point. @returns Nothing. */
  public ClearMark(): void {
    if (this.tableCursor !== undefined)
      this.cursor
        .GetPoint()
        .Assign(
          this.tableCursor.GetPoint().GetNode(),
          this.tableCursor.GetPoint().GetContentIndex(),
        );
    this.ClearTableCursor();
    this.cursor.DeleteMark();
    this.UpdateTableCursor();
  }
  /** Tests the native current and selected cell content for read-only editing. @returns Whether the cursor touches protected cell content. */
  public HasReadonlyTableSelection(): boolean {
    if (this.tableCursor)
      return this.tableCursor.GetSelectedBoxes().some(
        /** Checks actual boxes in the rectangular selection. @param box - Selected cell. @returns Whether this cell is protected. */
        (box) => isInProtectedTable(box.GetStartNode(), this.tableCursor),
      );
    for (const member of this.cursor.GetRingContainer()) {
      const start = member.Start(),
        end = member.End();
      const nodes = start.GetNode().GetNodes();
      for (let index = start.GetNodeIndex(); index <= end.GetNodeIndex(); index++)
        if (isInProtectedTable(nodes.at(index), member)) return true;
    }
    return false;
  }
  /** Tests the represented native protection of the table or text cursor. @returns Whether editing is disallowed by its active range. */
  public HasReadonlySel(): boolean {
    if (this.HasReadonlyTableSelection()) return true;
    for (const range of (this.tableCursor ?? this.cursor).GetRingContainer())
      if (IsProtectedRange(range)) return true;
    return false;
  }

  /** Resolves the current table context from actual cursor owners. @returns Native table node. */
  public abstract IsCursorInTable(): SwTableNode | undefined;
  /** Expands actual selected boxes by native row or column search. @param search - Native selection search. @returns Original boxes. */
  public abstract GetTableSel(search?: 0 | 1 | 2): readonly SwTableBox[];
  /** Returns the owning document. @returns Native document. */
  public abstract override GetDoc(): SwDoc;
  /** Captures pending attributes with the actual current cursor. @returns Command boundary. */
  public abstract CaptureCursorState(): SwUndoCursorState;
  /** Reconciles shell input and bindings after native movement or saved-position restoration. @param restored - Preserve caret input after a temporary selection. @returns Nothing. */
  protected abstract UpdateTableCursor(restored?: boolean): void;

  /** Finds the common represented XText owner, retaining cells and skipping table sections. @returns Containing text section. */
  private FindParentText(): SwStartNode {
    const cursor = this.getShellCursor();
    let parent = FindTextStart(cursor.Start().GetNode());
    const end = FindTextStart(cursor.End().GetNode()).EndOfSectionIndex();
    while (parent.EndOfSectionIndex() < end) parent = parent.StartOfSectionNode();
    return parent instanceof SwTableNode || parent.GetSectionNode()
      ? FindTextStart(parent)
      : parent;
  }
  /** Moves to current text start, leaving leading tables for the first outer paragraph. @returns Whether the actual point changed. */
  protected MoveStartText(): boolean {
    const cursor = this.getShellCursor(),
      point = cursor.GetPoint(),
      oldNode = point.GetNode(),
      oldOffset = point.GetContentIndex(),
      parent = this.FindParentText(),
      nodes = parent.GetNodes(),
      ownTable = parent instanceof SwTableBoxStartNode ? parent.StartOfSectionNode() : undefined;
    let index = parent.GetIndex() + 1;
    while (!nodes.at(index).IsTextNode()) index++;
    point.Assign(nodes.at(index), 0);
    while (point.GetNode().StartOfSectionNode() instanceof SwTableBoxStartNode) {
      if (
        point.GetNode().StartOfSectionNode().StartOfSectionNode() === ownTable ||
        !this.MoveOutOfTable()
      )
        break;
    }
    this.UpdateTableCursor();
    return oldNode !== point.GetNode() || oldOffset !== point.GetContentIndex();
  }
  /** Reports the first special edge of the current text, excluding ranges spanning extras. @returns Native boundary kind. */
  public StartsWith_(): StartsWith {
    const cursor = this.getShellCursor(),
      extras = this.GetDoc().nodes.GetEndOfExtras().GetIndex();
    if (cursor.Start().GetNodeIndex() <= extras && extras < cursor.End().GetNodeIndex())
      return "none";
    const parent = this.FindParentText();
    const leading = GetTextEdge(parent, true);
    return leading === "none" ? GetTextEdge(parent, false) : leading;
  }
  /** Selects real content boundaries of the current text, optionally including native extra sections. @param footnotes - Include extras by native default. @returns Nothing. */
  public ExtendedSelectAll(footnotes = true): void {
    const parent = this.FindParentText(),
      nodes = this.GetDoc().nodes,
      start = footnotes ? nodes.GetEndOfPostIts().GetIndex() : parent.GetIndex(),
      end = footnotes ? nodes.GetEndOfContent().GetIndex() : parent.EndOfSectionNode().GetIndex(),
      contents = nodes
        .entries()
        .slice(start + 1, end)
        .filter(
          /** Keeps native content owners. @param node - Native node. @returns Whether text. */
          (node): node is SwTextNode => node instanceof SwTextNode,
        ),
      first = contents[0] as SwTextNode,
      last = contents.at(-1) as SwTextNode;
    this.ClearTableCursor();
    this.cursor.GetPoint().Assign(first, 0);
    this.cursor.SetMark();
    this.cursor.GetMark().Assign(last, last.Len());
    this.UpdateTableCursor();
  }
  /** Recognizes a full extended ordinary range and retains structural boundary owners. @returns Native extended selection or undefined. */
  public ExtendedSelectedAll(): ExtendedSelection | undefined {
    if (this.HasBoxSelection()) return undefined;
    const parent = this.FindParentText(),
      nodes = parent.GetNodes(),
      contents = nodes
        .entries()
        .slice(parent.GetIndex() + 1, parent.EndOfSectionNode().GetIndex())
        .filter(
          /** Keeps actual content endpoints. @param node - Native node. @returns Whether text. */
          (node): node is SwTextNode => node instanceof SwTextNode,
        ),
      first = contents[0] as SwTextNode,
      last = contents.at(-1) as SwTextNode,
      cursor = this.getShellCursor();
    if (
      cursor.Start().GetNode() !== first ||
      cursor.Start().GetContentIndex() !== 0 ||
      cursor.End().GetNode() !== last ||
      cursor.End().GetContentIndex() !== last.Len() ||
      this.StartsWith_() === "none"
    )
      return undefined;
    const tables: SwTableNode[] = [];
    if (GetTextEdge(parent, false) === "table") {
      let node = nodes.at(parent.EndOfSectionIndex() - 1);
      while (node.IsEndNode() && parent.GetIndex() < node.GetIndex()) {
        const start = node.StartOfSectionNode();
        if (start instanceof SwTableNode) {
          tables.push(start);
          node = nodes.at(start.GetIndex() - 1);
        } else if (start.GetSectionNode()) node = nodes.at(node.GetIndex() - 1);
        else break;
      }
    }
    let owner = parent;
    while (owner.GetSectionNode()) {
      const outer = owner.StartOfSectionNode();
      if (
        owner.GetIndex() !== outer.GetIndex() + 1 ||
        owner.EndOfSectionIndex() + 1 !== outer.EndOfSectionIndex()
      )
        break;
      owner = outer;
    }
    return [nodes.at(owner.GetIndex() + 1), tables];
  }
  /** Leaves a flat table toward previous outer text, then tries following text, preserving failed selection. @returns Whether outer text exists. */
  public MoveOutOfTable(): boolean {
    const cursor = this.getShellCursor();
    for (const direction of [-1, 1]) {
      const bound = direction < 0 ? cursor.Start() : cursor.End();
      const table = this.tableCursor ? this.IsCursorInTable() : bound.GetNode().FindTableNode();
      if (!table) continue;
      const parent = FindTextStart(table);
      const nodes = parent.GetNodes();
      let index = direction < 0 ? table.GetIndex() - 1 : table.EndOfSectionNode().GetIndex() + 1;
      while (parent.GetIndex() < index && index < parent.EndOfSectionNode().GetIndex()) {
        const node = nodes.at(index);
        if (
          node instanceof SwTextNode &&
          FindTextStart(node) === parent &&
          !node.IsInHiddenSection()
        ) {
          cursor.DeleteMark();
          cursor.GetPoint().Assign(node, direction < 0 ? node.Len() : 0);
          return true;
        }
        index += direction;
      }
    }
    return false;
  }
  /** Resolves a field at a collapsed caret or a selection covering its single marker. @returns Current field hint or absence. */
  public GetTextFieldAtCursor(): SwTextField<SwTextFieldValue> | undefined {
    const cursor = this.GetCursor();
    if (cursor.IsMultiSelection() || cursor instanceof SwTableCursor) return undefined;
    const start = cursor.Start(),
      end = cursor.End(),
      node = start.GetNode().GetTextNode();
    if (!node || end.GetNode() !== node || end.GetContentIndex() - start.GetContentIndex() > 1)
      return undefined;
    return GetTextFieldAtPos(node, start.GetContentIndex());
  }

  /** Returns native editing cursors, materializing selected full-cell rings by default. @param makeTableCursor - Refresh boxes after displayed endpoint movement. @returns Current ordinary editing cursor. */
  public GetCursor(makeTableCursor = true): SwCursor {
    if (this.tableCursor !== undefined) {
      if (makeTableCursor && this.tableCursor.IsCursorMovedUpdate())
        this.tableCursor.NewTableSelection();
      if (this.tableCursor.IsChgd()) this.cursor = this.tableCursor.MakeBoxSels(this.cursor);
    }
    return this.cursor;
  }
  /** Original raw current cursor borrow bypasses table-selection materialization. @returns Actual ordinary ring head. */
  public GetCursor_(): SwCursor {
    return this.cursor;
  }
  /** Native GetSelText for a selection in one model paragraph. @returns Selected visible text. */
  public GetSelText(): string {
    const start = this.cursor.Start(),
      end = this.cursor.End();
    const node = start.GetNode().GetTextNode();
    return node && node === end.GetNode()
      ? GetTextNodeExpandedText(node, start.GetContentIndex(), end.GetContentIndex())
      : "";
  }
  /** Original table cursor borrow does not synthesize an ordinary ring. @returns Actual table cursor or null binding. */
  public GetTableCrs(): SwTableCursor | undefined {
    return this.tableCursor;
  }
  /** Returns the native cursor used to display point and mark. @returns Table or ordinary display owner. */
  public getShellCursor(): SwCursor {
    return this.tableCursor ?? this.cursor;
  }

  /** Finds the native outline entry at or before the cursor within its outline level limit. @param level - Highest zero-based outline level to admit. @param range - Optional cursor override. @returns An outline index, if found. */
  public GetOutlinePos(level = 0xff, range: SwPaM = this.getShellCursor()): number | undefined {
    const point = range.GetPoint().GetNode();
    const nodes = this.GetDoc().GetNodes();
    const index = nodes.GetOutLineNds();
    const { found, position } = index.Seek_Entry(point);
    const outlines = index.entries();
    const extras = nodes.GetEndOfExtras().GetIndex();
    for (let candidate = found ? position : position - 1; candidate >= 0; candidate--) {
      const heading = outlines[candidate];
      if (!heading || heading.GetAttrOutlineLevel() - 1 > level) continue;
      return heading.GetIndex() < extras && point.GetIndex() > extras ? undefined : candidate;
    }
    return undefined;
  }

  /** Reports the bounded shell table-selection mode. @returns Whether a native table cursor is active. */
  public HasBoxSelection(): boolean {
    return this.tableCursor !== undefined;
  }
  /** Reports native table mode from the actual table cursor. @returns Whether a table cursor exists. */
  public IsTableMode(): boolean {
    return this.tableCursor !== undefined;
  }
  /** Tests a device-resolved original model position against current native selections. Native pixel-to-model resolution and complete cell/follow geometry remain device-owned. @param position - Current document position from actual view hit testing. @returns Whether an original selection contains the hit, with native exclusive text end. */
  public TestCurrPam(position: SwPosition): boolean {
    if (position.GetNode().GetDoc() !== this.GetDoc()) return false;
    if (this.tableCursor !== undefined)
      return this.tableCursor.GetSelectedBoxes().some(
        /** Matches the actual selected cell section, including its interior padding hit. @param box - Original selected box. @returns Whether it owns the device-resolved node. */
        (box) => box.GetStartNode() === position.GetNode().StartOfSectionNode(),
      );
    for (const cursor of this.cursor.GetRingContainer())
      if (
        cursor.HasMark() &&
        cursor.Start().compare(position) <= 0 &&
        cursor.End().compare(position) > 0
      )
        return true;
    return false;
  }
  /** Releases the table cursor without changing the persistent ordinary cursor. @returns Nothing. */
  protected ClearTableCursor(): void {
    while (this.cursor.IsMultiSelection()) this.cursor.GetNext().Dispose();
    this.tableCursor?.Dispose();
    this.tableCursor = undefined;
  }
  /** Selects native rows. @returns Whether selected. */
  public SelTableRow(): boolean {
    return this.SelTableRowOrCol(true);
  }
  /** Selects native columns. @returns Whether selected. */
  public SelTableCol(): boolean {
    return this.SelTableRowOrCol(false);
  }
  /** Expands native flat row/column endpoints and actual table cursor owners. @param row - Native row search. @param simple - New-model graph selection instead of layout selection. @returns Whether selected. */
  public SelTableRowOrCol(row: boolean, simple = false): boolean {
    const node = this.IsCursorInTable();
    if (node === undefined) return false;
    const current = this.getShellCursor(),
      point = current.GetPoint().GetNode().StartOfSectionNode(),
      mark = current.GetMark().GetNode().StartOfSectionNode();
    if (!(point instanceof SwTableBoxStartNode) || !(mark instanceof SwTableBoxStartNode))
      return false;
    if (point.StartOfSectionNode() !== node || mark.StartOfSectionNode() !== node) return false;
    const search = row ? SwTable.SEARCH_ROW : SwTable.SEARCH_COL,
      boxes: SwTableBox[] = [];
    if (simple) node.GetTable().CreateSelection(point, mark, boxes, search);
    else boxes.push(...this.GetTableSel(search));
    if (boxes.length === 0) return false;
    const cursor = this.CreateTableCursor(),
      first = (boxes[0] as SwTableBox).GetParagraphs().at(-1) as SwTextNode,
      last = (boxes.at(-1) as SwTableBox).GetParagraphs().at(-1) as SwTextNode;
    cursor.DeleteMark();
    cursor.GetPoint().Assign(last, last.Len());
    cursor.SetMark();
    cursor.GetPoint().Assign(first, first.Len());
    cursor.ActualizeSelection(boxes);
    // Preserve the edge gesture's SEARCH_ROW / SEARCH_COL result until the
    // endpoints actually move. SEARCH_NONE would reintroduce covered cells.
    if (simple) cursor.IsCursorMovedUpdate();
    cursor.enhancedSelection = simple ? search : undefined;
    this.UpdateTableCursor();
    return true;
  }
  /** Selects all native table contents from first to last content node. @returns Whether selected. */
  public SelTable(): boolean {
    const table = this.IsCursorInTable()?.GetTable();
    return table !== undefined && this.SelectTableContents(table, false);
  }
  /** Selects the containing table when the enclosing cell has no paragraph of its own. @returns Whether a parent table exists. */
  protected TrySelectOuterTable(): boolean {
    const outer = this.IsCursorInTable()?.GetTableBox()?.GetStartNode().FindTableNode();
    if (!outer) return false;
    return this.SelectTableContents(outer.GetTable(), true);
  }
  /** Keeps the selected boxes independent of nested content at either edge. @param table - Selection owner. @param outer - Use the enclosing table cursor from SwCursorShell::TrySelectOuterTable. @returns Whether boxes were selected. */
  private SelectTableContents(table: SwTable, outer: boolean): boolean {
    const boxes = table
      .GetTabLines()
      .flatMap(
        /** Returns actual row boxes. @param line - Native row. @returns Original owners. */ (
          line,
        ) => line.GetTabBoxes(),
      );
    if (boxes.length === 0) return false;
    const cursor = this.CreateTableCursor(),
      first = (boxes[0] as SwTableBox).GetParagraphs()[0] as SwTextNode,
      last = (boxes.at(-1) as SwTableBox).GetParagraphs().at(-1) as SwTextNode;
    cursor.enhancedSelection = undefined;
    cursor.DeleteMark();
    cursor.GetPoint().Assign(outer ? last : first, 0);
    cursor.SetMark();
    cursor.GetPoint().Assign(outer ? first : last, outer ? 0 : last.Len());
    cursor.ActualizeSelection(boxes);
    cursor.IsCursorMovedUpdate();
    this.UpdateTableCursor();
    return true;
  }
  /** Selects the complete cell containing the ordinary native point. @returns Whether selected. */
  public SelTableBox(): boolean {
    const section = this.cursor.GetPoint().GetNode().StartOfSectionNode();
    if (!(section instanceof SwTableBoxStartNode)) return false;
    const table = (section.StartOfSectionNode() as SwTableNode).GetTable(),
      boxes: SwTableBox[] = [];
    table.CreateSelection(section, section, boxes, SwTable.SEARCH_NONE);
    if (boxes.length === 0) return false;
    const box = boxes[0] as SwTableBox,
      first = box.GetParagraphs()[0] as SwTextNode,
      last = box.GetParagraphs().at(-1) as SwTextNode,
      cursor = this.CreateTableCursor();
    cursor.enhancedSelection = undefined;
    cursor.DeleteMark();
    cursor.GetPoint().Assign(first, 0);
    cursor.SetMark();
    cursor.GetPoint().Assign(last, last.Len());
    cursor.Exchange();
    cursor.ActualizeSelection(boxes);
    this.UpdateTableCursor();
    return true;
  }
  /** Creates the source-owned table cursor only on first entry. @returns Actual table cursor. */
  private CreateTableCursor(): SwTableCursor {
    if (this.tableCursor === undefined) {
      this.tableCursor = new SwTableCursor(this.cursor.GetPoint());
      this.cursor.DeleteMark();
    }
    return this.tableCursor;
  }

  /** Keeps the physical follow frame when Tab moves between repeated header cells. @param repeated - Whether the move began on a follow headline. @returns Nothing. */
  private UpdateCellTravel(repeated: boolean): void {
    if (repeated) {
      const cursor = this.getShellCursor();
      // SwCursorShell::UpdateCursor rejects a table selection anchored in a repeated headline.
      if (cursor.HasMark()) cursor.Assign(cursor.GetMark());
      const node = cursor.GetPoint().GetNode();
      const table = node.FindTableNode()?.GetTable();
      const line = node.GetTableBox()?.GetUpper();
      const index = table && line ? table.GetTabLines().indexOf(line) : -1;
      this.SetInRepeatedHeadline(index >= 0 && index < (table?.GetRowsToRepeat() ?? 0));
    }
    this.UpdateTableCursor();
  }

  /** Traverses native cells, asking the document to insert a row at an unmarked final boundary. @param appendLine - Native append permission. @returns Whether cursor moved. */
  public GoNextCell(appendLine = true): boolean {
    return this.RunNotificationTransaction(
      /** Publishes row insertion and cursor movement together. @returns Whether moved. */ () => {
        const cursor = this.getShellCursor(),
          section = cursor.GetTraversalCell();
        if (!(section instanceof SwTableBoxStartNode)) return false;
        const following = this.GetDoc().nodes.at(section.EndOfSectionNode().GetIndex() + 1);
        if (!(following instanceof SwTableBoxStartNode)) {
          if (cursor.HasMark() || !appendLine) return false;
          const table = (section.StartOfSectionNode() as SwTableNode).GetTable(),
            boxes = (table.GetTabLines().at(-1) as SwTableLine).GetTabBoxes();
          if (!this.GetDoc().InsertRow(boxes, 1, true, true, this.CaptureCursorState()))
            return false;
        }
        const repeated = this.IsInRepeatedHeadline();
        const moved = cursor.GoNextCell();
        if (moved) this.UpdateCellTravel(repeated);
        return moved;
      },
    );
  }

  /** Traverses backward without inserting content. @returns Whether cursor moved. */
  public GoPrevCell(): boolean {
    const repeated = this.IsInRepeatedHeadline();
    if (!this.getShellCursor().GoPrevCell()) return false;
    this.UpdateCellTravel(repeated);
    return true;
  }
}
