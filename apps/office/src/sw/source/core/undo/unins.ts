/** @fileoverview Implements the bounded SwUndoInsert and normal SwUndoReplace actions from pinned LibreOffice unins.cxx. */

import { SwUndoArg } from "../../../inc/SwRewriter";
import { SwRewriter } from "./SwRewriter";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RES_KEEP } from "../../../inc/hintids";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { InsertLabel, MakeFlySection, type SwLabelOptions } from "../doc/doclay";
import { GetCaptionFlyMarker, InsertGraphicLabel, type SwCaptionFly } from "../doc/doclay-caption";
import type { Graphic } from "../../../../vcl/source/gdi/graph";
import { MirrorGraph, SwMirrorGrf } from "../graphic/grfatr";
import type { SwGrfNode } from "../graphic/ndgrf";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import { GetFlyDeletionSource, SwUndoDelLayFormat } from "./undobj1";
import { SwInsertRedline } from "./unredln-insert";
import { SwNodeRange } from "../../../inc/ndindex";
import type { SwNode, SwTableNode } from "../docnode/node";
import { SwNodeIndex, SwPaM, SwPosition } from "../crsr/pam";
import { SwHistory } from "./rolbck";
import { createWriterUndoCursorState } from "./undobj";
import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import type { SfxUndoAction } from "../../../../svl/source/undo/undo";
import type { SwTextFragment, SwTextNode } from "../txtnode/ndtxt";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { SwDoc } from "../doc/doc";
import {
  shortenUndoString,
  textUndoRewriter,
  CopyUndoFragment,
  DeleteUndoRange,
  GetFragmentPayloadSize,
  GetUndoFragmentLength,
  GetUndoTextNode,
  ReplaceUndoRange,
  SwUndo,
  SwUndoSaveContent,
  DelContentType,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Native reread history swaps only the embedded graphic payload at its original node position. */
export class SwUndoReRead extends SwUndo {
  private readonly position: number;
  private graphic: Graphic;
  private mirror: MirrorGraph;

  /** Saves original graphic data before rereading it. @param range - Native selected graphic range. @param node - Actual original graphic node. @returns Nothing. */
  public constructor(range: SwPaM, node: SwGrfNode) {
    super("Replace Image");
    this.position = range.GetPoint().GetNodeIndex();
    this.graphic = node.GetGraphic();
    this.mirror = node.GetMirrorGrf().GetValue();
  }

  /** Exchanges the saved and current embedded image and restores its native fly selection. @param context - Writer history context. @returns Nothing. */
  private SetAndSave(context: SwUndoRedoContext): void {
    const nodes = context.GetDoc().GetNodes();
    if (this.position >= nodes.Count()) return;
    const node = nodes.at(this.position).GetGrfNode();
    if (!node) return;
    const previous = this.graphic;
    const oldMirror = this.mirror;
    this.graphic = node.GetGraphic();
    this.mirror = node.GetMirrorGrf().GetValue();
    node.ReRead(previous);
    if (oldMirror !== MirrorGraph.Dont) node.SetAttr(new SwMirrorGrf());
    const fly = node.GetFlyFormat();
    if (fly instanceof SwFlyFrameFormat) context.RestoreFlySelection?.(fly);
  }

  /** Restores the original embedded image. @param context - Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.SetAndSave(context);
  }

  /** Restores the replacement embedded image. @param context - Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.SetAndSave(context);
  }
}

/** Character class retained by Writer's insert grouping policy. */
export type SwUndoInsertGroup = "delimiter" | "word";

/** Reversible insertion retaining only inserted formatted text and stable range coordinates. */
export class SwUndoInsert extends SwUndo {
  private readonly m_nNode: number;
  private readonly m_rDoc: SwDoc;
  private insertedFragment: SwTextFragment;
  private readonly insertionItems: SfxItemSet | undefined;
  private readonly redline: SwInsertRedline | undefined;

  /** Creates one insert action before it is first redone. @param paragraph - Target node. @param offset - Insertion start. @param insertedFragment - Inserted native fragment. @param group - Optional grouping class. @param before - Cursor before insertion. @param after - Cursor after insertion. @param m_nInsertFlags - Native insertion mode retained for redo. @param insertionItems - Pending character items for native text insertion;omitted for explicit fragment adapters. @returns Nothing. */
  public constructor(
    paragraph: SwTextNode,
    private readonly offset: number,
    insertedFragment: SwTextFragment,
    private readonly group: SwUndoInsertGroup | undefined,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
    private readonly m_nInsertFlags: SwInsertFlags,
    insertionItems?: SfxItemSet,
  ) {
    super("Typing: $1", before, after);
    this.m_bCacheComment = false;
    this.m_nNode = paragraph.GetIndex();
    this.m_rDoc = paragraph.GetDoc();
    this.insertedFragment = CopyUndoFragment(insertedFragment);
    this.insertionItems = insertionItems?.Clone();
    this.redline = SwInsertRedline.Create(paragraph, offset);
    if (GetUndoFragmentLength(this.insertedFragment) === 0)
      throw new Error("SwUndoInsert requires non-empty text.");
  }

  /** Reads the current fragment after any grouping. @returns Writer resource substitutions. */
  protected override GetRewriter() {
    return textUndoRewriter(this.insertedFragment.text);
  }
  /** Absorbs adjacent same-class text like SwUndoInsert::CanGrouping. @param nextAction - Newer action candidate. @returns True when grouped. */
  public override Merge(nextAction: SfxUndoAction<SwUndoRedoContext>): boolean {
    if (
      !(nextAction instanceof SwUndoInsert) ||
      this.redline !== undefined ||
      nextAction.redline !== undefined ||
      (nextAction.m_nInsertFlags & SwInsertFlags.FORCEHINTEXPAND) !== 0 ||
      this.group === undefined ||
      nextAction.group !== this.group ||
      nextAction.m_rDoc !== this.m_rDoc ||
      nextAction.m_nNode !== this.m_nNode ||
      nextAction.offset !== this.offset + GetUndoFragmentLength(this.insertedFragment) ||
      (this.insertionItems === undefined) !== (nextAction.insertionItems === undefined) ||
      !haveEqualBoundaryHints(this.insertedFragment, nextAction.insertedFragment)
    )
      return false;
    const left = this.insertedFragment;
    const right = nextAction.insertedFragment;
    this.insertedFragment = {
      text: left.text + right.text,
      hints: left.hints.concat(right.hints, left.text.length),
    };
    left.hints.Dispose();
    const state = nextAction.GetAfterCursorState(this.m_rDoc);
    try {
      this.SetAfterCursor(state);
    } finally {
      state.pendingCharacterItems.Dispose();
    }
    return true;
  }

  /** Releases owned fragment and pending-item copies when insertion history is discarded. @returns Nothing. */
  public override Dispose(): void {
    this.insertedFragment.hints.Dispose();
    this.insertionItems?.Dispose();
    this.redline?.Dispose();
    super.Dispose();
  }

  /** Reports retained inserted text rather than document size. @returns Approximate payload units. */
  public override GetPayloadSize(): number {
    return GetFragmentPayloadSize(this.insertedFragment);
  }

  /** Removes the exact inserted range. @param context - Active Writer context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const node = this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode;
    this.redline?.BeforeUndo(node);
    DeleteUndoRange(
      context.GetDoc(),
      node,
      this.offset,
      this.offset + GetUndoFragmentLength(this.insertedFragment),
    );
    this.redline?.AfterUndo(node);
  }

  /** Reinserts native text and appends its original change after updating the live text node. @param context - Active Writer context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const node = GetUndoTextNode(
      context.GetDoc(),
      this.m_rDoc.GetNodes().at(this.m_nNode) as SwTextNode,
    );
    this.redline?.BeforeInsert(node, this.offset);
    const length = GetUndoFragmentLength(this.insertedFragment);
    if (this.insertionItems !== undefined) {
      const text = this.insertedFragment.text;
      node.InsertText(text, this.offset, this.m_nInsertFlags, this.insertionItems);
      const previous = this.insertedFragment;
      this.insertedFragment = node.CaptureTextFragment(this.offset, this.offset + text.length);
      previous.hints.Dispose();
    } else {
      ReplaceUndoRange(context.GetDoc(), node, this.offset, this.offset, this.insertedFragment);
    }
    this.redline?.AfterInsert(node, this.offset, node, this.offset + length);
  }
}

/** Native replacement undo wrapper; the SaveContent-derived implementation owns source strings, ranges and partitioned history. */
export class SwUndoReplace extends SwUndo {
  private readonly m_pImpl: SwUndoReplaceImpl;
  /** Creates the original marked text or paragraph-boundary replacement payload. @param range - Original range. @param inserted - Requested string. @param regExp - Native regex mode. @returns Undo action. */
  public constructor(range: SwPaM, inserted: string, regExp = false) {
    super("Replace $1 $2 $3");
    this.m_pImpl = new SwUndoReplaceImpl(range, inserted, regExp);
  }
  /** Describes a single replacement as in MakeUndoReplaceRewriter. @returns Resource substitutions. */
  protected override GetRewriter(): SwRewriter {
    const result = new SwRewriter();
    result.AddRule(SwUndoArg.UndoArg1, "“" + shortenUndoString(this.m_pImpl.m_sOld) + "”");
    result.AddRule(SwUndoArg.UndoArg2, "→");
    result.AddRule(SwUndoArg.UndoArg3, "“" + shortenUndoString(this.m_pImpl.m_sIns) + "”");
    return result;
  }
  /** Native unique implementation destruction. @returns Nothing. */
  public override Dispose(): void {
    this.m_pImpl.Dispose();
    super.Dispose();
  }
  /** Records completed insertion coordinates. @param range - Completed range. @returns Nothing. */
  public SetEnd(range: SwPaM): void {
    this.m_pImpl.SetEnd(range);
  }
  /** Logical represented payload units, without native ABI allocations. @returns Payload units. */
  public override GetPayloadSize(): number {
    return this.m_pImpl.GetPayloadSize();
  }
  /** Delegates source text/history restoration and adapts the completed PaM to the current shell context. @param context - Current context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const range = this.m_pImpl.UndoImpl(context.GetDoc());
    try {
      this.RestoreCursor(context, range);
    } finally {
      range.Dispose();
    }
  }
  /** Delegates original redo recollection and replacement. @param context - Current context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const range = this.m_pImpl.RedoImpl(context.GetDoc());
    try {
      this.RestoreCursor(context, range);
    } finally {
      range.Dispose();
    }
  }
  /** Native undo/redo normalizes a nonempty replacement selection forward and collapses equal endpoints. @param context - Active context. @param range - Completed range. @returns Nothing. */
  private RestoreCursor(context: SwUndoRedoContext, range: SwPaM): void {
    if (range.GetPoint().compare(range.GetMark()) === 0) range.DeleteMark();
    else range.Normalize(false);
    const point = range.GetPoint(),
      mark = range.HasMark() ? range.GetMark() : undefined,
      node = point.GetNode() as SwTextNode;
    context.RestoreCursor(
      createWriterUndoCursorState(
        node,
        point.GetContentIndex(),
        mark?.GetNode() as SwTextNode | undefined,
        mark?.GetContentIndex(),
        node,
        node.GetCharacterItemsAt(point.GetContentIndex()),
      ),
    );
  }
}

/** Original SwUndoReplace::Impl responsibility on SwUndoSaveContent. Text, adjacent paragraph boundaries and the represented bookmark model are supported. */
class SwUndoReplaceImpl extends SwUndoSaveContent {
  private readonly m_rDoc: SwDoc;
  private readonly m_nSttNd: number;
  private readonly m_nSttCnt: number;
  private readonly m_nSelEnd: number;
  private readonly m_bSplitNext: boolean;
  private readonly m_nOffset: number;
  private m_nEndNd: number;
  private m_nEndCnt: number;
  readonly m_sOld: string;
  private m_nSetPos: number;
  /** Captures original coordinates, deletes/stores affected content indices, then copies complete node hint history. @param range - Native source range. @param m_sIns - Requested string. @param m_bRegExp - Native regex mode. @returns Payload. */
  public constructor(
    range: SwPaM,
    readonly m_sIns: string,
    private readonly m_bRegExp: boolean,
  ) {
    super();
    if (!range.HasMark()) throw new Error("Writer replacement undo requires a marked range.");
    const node = range.Start().GetNode() as SwTextNode;
    const last = range.End().GetNode() as SwTextNode;
    this.m_bSplitNext = node !== last;
    this.m_rDoc = node.GetDoc();
    this.m_nSttNd = this.m_nEndNd = node.GetIndex();
    this.m_nSttCnt = range.Start().GetContentIndex();
    this.m_nSelEnd = this.m_nEndCnt = range.End().GetContentIndex();
    this.m_pHistory = new SwHistory();
    this.DelContentIndex(
      range.GetMark(),
      range.GetPoint(),
      DelContentType.AllMask | DelContentType.Replace,
    );
    this.m_nSetPos = this.m_pHistory.Count();
    this.m_nOffset = this.m_nSttNd - node.GetIndex();
    for (const paragraph of this.m_bSplitNext ? [node, last] : [node]) {
      const index = paragraph.GetIndex();
      this.m_pHistory.CopyAttr(paragraph.GetpSwpHints(), index, 0, paragraph.Len(), true);
      if (this.m_bSplitNext) {
        const direct = paragraph.GetpSwAttrSet();
        if (direct !== undefined) this.m_pHistory.CopyFormatAttr(direct, index);
        this.m_pHistory.AddColl(paragraph.GetTextFormatColl(), index, paragraph.GetNodeType());
      }
    }
    if (this.m_pHistory.Count() === 0) this.m_pHistory = undefined;
    this.m_sOld = node
      .GetText()
      .slice(this.m_nSttCnt, this.m_bSplitNext ? undefined : range.End().GetContentIndex());
  }
  /** Native SaveContent-base member destruction uses this implementation's actual document. @returns Nothing. */
  public override Dispose(): void {
    super.Dispose(this.m_rDoc);
  }
  /** Stores actual completed end. @param range - Completed range. @returns Nothing. */
  public SetEnd(range: SwPaM): void {
    this.m_nEndNd = this.m_nOffset + range.End().GetNodeIndex();
    this.m_nEndCnt = range.End().GetContentIndex();
  }
  /** Reports represented payload units. @returns Logical units. */
  public override GetPayloadSize(): number {
    return this.m_sOld.length + this.m_sIns.length + (this.m_pHistory?.Count() ?? 0) * 4;
  }
  /** Original hint suffix temporary restoration precedes destructive bookmark prefix rollback and ownership moves. @param doc - Owning graph. @returns Owned completed range for wrapper adaptation. */
  public UndoImpl(doc: SwDoc): SwPaM {
    const operations = doc.GetDocumentContentOperationsManager();
    const startNode = this.m_nSttNd - this.m_nOffset;
    const node = doc.GetNodes().at(startNode) as SwTextNode;
    const split = this.m_nSttNd !== this.m_nEndNd;
    const range = this.MakeRange(split ? node.Len() : this.m_nEndCnt, startNode, startNode);
    try {
      operations.ReplaceRange(range, this.m_sOld, false);
      if (split) {
        range.GetMark().Assign(node, node.Len());
        range.GetPoint().Assign(doc.GetNodes().at(this.m_nEndNd - this.m_nOffset), this.m_nEndCnt);
        operations.DeleteAndJoin(range);
      }
      const first = doc.GetNodes().at(startNode) as SwTextNode;
      if (this.m_bSplitNext) {
        if (range.GetPoint().compare(range.GetMark()) === 0) range.DeleteMark();
        const boundary = new SwPosition(first, this.m_nSttCnt + this.m_sOld.length);
        try {
          operations.SplitNode(boundary);
        } finally {
          boundary.Dispose();
        }
      }
      if (this.m_pHistory !== undefined) {
        first.ClearSwpHintsArr(true);
        this.m_pHistory.TmpRollback(doc, this.m_nSetPos, false);
        if (this.m_nSetPos !== 0) {
          if (this.m_nSetPos < this.m_pHistory.Count()) {
            const history = new SwHistory();
            history.Move(0, this.m_pHistory, this.m_nSetPos);
            this.m_pHistory.Rollback(doc);
            this.m_pHistory.Move(0, history);
          } else {
            this.m_pHistory.Rollback(doc);
            this.m_pHistory = undefined;
          }
        }
      }
      return range;
    } catch (error) {
      range.Dispose();
      throw error;
    }
  }
  /** Recollects fresh content-index history before reusing source strings; Move does not reset consumed hint ends. @param doc - Owning graph. @returns Owned completed range. */
  public RedoImpl(doc: SwDoc): SwPaM {
    const range = this.MakeRange(this.m_nSelEnd, this.m_nSttNd + Number(this.m_bSplitNext));
    try {
      if (this.m_pHistory !== undefined) {
        const saved = this.m_pHistory;
        this.m_pHistory = new SwHistory();
        this.DelContentIndex(
          range.GetMark(),
          range.GetPoint(),
          DelContentType.AllMask | DelContentType.Replace,
        );
        this.m_nSetPos = this.m_pHistory.Count();
        const fresh = this.m_pHistory;
        this.m_pHistory = saved;
        this.m_pHistory.Move(0, fresh);
      } else {
        this.m_pHistory = new SwHistory();
        this.DelContentIndex(
          range.GetMark(),
          range.GetPoint(),
          DelContentType.AllMask | DelContentType.Replace,
        );
        this.m_nSetPos = this.m_pHistory.Count();
        if (this.m_nSetPos === 0) this.m_pHistory = undefined;
      }
      doc.GetDocumentContentOperationsManager().ReplaceRange(range, this.m_sIns, this.m_bRegExp);
      return range;
    } catch (error) {
      range.Dispose();
      throw error;
    }
  }
  /** Reconstructs native numeric source coordinates against current node slots. @param end - Saved content end. @param endNode - Saved end node coordinate. @param startNode - Saved start node coordinate. @returns Actual range. */
  private MakeRange(end: number, endNode = this.m_nSttNd, startNode = this.m_nSttNd): SwPaM {
    const nodes = this.m_rDoc.GetNodes(),
      start = new SwPosition(nodes.at(startNode), this.m_nSttCnt),
      stop = new SwPosition(nodes.at(endNode), end);
    try {
      return new SwPaM(stop, start);
    } finally {
      start.Dispose();
      stop.Dispose();
    }
  }
}

/** Compares the two fragments that become adjacent after grouping. @param left - Earlier inserted fragment. @param right - Later inserted fragment. @returns Whether native hint state agrees. */
function haveEqualBoundaryHints(left: SwTextFragment, right: SwTextFragment): boolean {
  return left.hints.equals(right.hints);
}

/** SwUndoInsLayFormat keeps the new fly and its moved content in one history entry. */
export class SwUndoInsLayFormat extends SwUndo {
  private format: SwFlyFrameFormat | undefined;
  private removed: SwUndoDelLayFormat | undefined;
  private readonly tableSuccessor: SwNode | undefined;
  private tableAnchor: SwTextNode | undefined;
  private addedAnchorId: number | undefined;

  /** Records a new frame and the original source range. @param node - Source text node. @param start - Selection start or insertion offset. @param length - Count of selected text units. @param type - Native anchor. @param before - Original cursor and selection. @param table - Complete selected table, if any. @returns Nothing. */
  constructor(
    private readonly node: SwTextNode,
    private readonly start: number,
    private readonly length: number,
    private readonly type: RndStdIds,
    before: SwUndoCursorState,
    private readonly table?: SwTableNode,
  ) {
    super("Insert Frame", before, table ? { ...before, tableSelection: false } : before);
    this.tableSuccessor = table?.GetNodes().at(table.EndOfSectionIndex() + 1);
  }

  /** Creates the original fly before committing history. @param context - Active Writer history context. @param items - Borrowed frame items. @returns Nothing. */
  public Insert(context: SwUndoRedoContext, items: SfxItemSet): void {
    this.PrepareTableAnchor();
    const point = new SwPosition(this.tableAnchor ?? this.node, this.start);
    try {
      this.format = MakeFlySection(context.GetDoc(), this.type, point, items);
    } finally {
      point.Dispose();
    }
    if (this.table) {
      const seed = this.GetFrameText();
      this.MoveTable(seed);
      const seedIndex = new SwNodeIndex(seed);
      try {
        seed.GetNodes().DelNodes(seedIndex);
      } finally {
        seedIndex.Dispose();
      }
    }
    this.MoveIntoFrame();
    context.RestoreCursor(this.GetAfterCursorState(context.GetDoc()));
    context.RestoreFlySelection?.(this.GetInsertedFormat());
  }

  /** Restores the same layout object and re-enters frame selection mode. @param context - Active Writer history context. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    super.RedoWithContext(context);
    context.RestoreFlySelection?.(this.GetInsertedFormat());
  }

  /** Leaves frame selection before detaching the fly. @param context - Active Writer history context. @returns Nothing. */
  public override UndoWithContext(context: SwUndoRedoContext): void {
    context.RestoreFlySelection?.();
    super.UndoWithContext(context);
  }

  /** Releases the retained section when undone history is discarded. @returns Nothing. */
  public override Dispose(): void {
    this.removed?.Dispose();
    if (this.addedAnchorId !== undefined)
      this.node.GetDoc().GetUndoManager().GetUndoNodes().Release(this.addedAnchorId);
    super.Dispose();
  }

  /** Returns transferred content to the source before detaching the now-empty fly. @returns Nothing. */
  protected override UndoImpl(): void {
    const format = this.GetInsertedFormat();
    if (this.tableSuccessor) this.MoveTable(this.tableSuccessor);
    if (this.length) this.MoveText(this.GetFrameText(), 0, this.node, this.GetSourceOffset());
    const source = GetFlyDeletionSource(format);
    if (!source) throw new Error("Writer insertion history requires its original fly.");
    this.removed = new SwUndoDelLayFormat(source);
    if (this.addedAnchorId !== undefined && this.tableAnchor)
      this.tableAnchor.GetNodes().RemoveNode(this.tableAnchor.GetIndex(), 1, false);
  }

  /** Reconnects the original frame for ordinary Writer Redo. @returns Nothing. */
  protected override RedoImpl(): void {
    this.PrepareTableAnchor();
    this.removed?.Restore();
    this.removed = undefined;
    if (this.table) this.MoveTable(this.GetFrameStart().EndOfSectionNode());
    this.MoveIntoFrame();
  }

  /** Moves the selected text and records the collapsed source caret. @returns Nothing. */
  private MoveIntoFrame(): void {
    if (this.length) this.MoveText(this.node, this.GetSourceOffset(), this.GetFrameText(), 0);
    const position = new SwPosition(this.tableAnchor ?? this.node, this.start);
    try {
      this.SetAfterCursorPosition(position);
    } finally {
      position.Dispose();
    }
  }

  /** Accounts for the owning inline text hint inserted before the original range. @returns Live offset. */
  private GetSourceOffset(): number {
    return this.start + (this.type === RndStdIds.FLY_AS_CHAR ? 1 : 0);
  }

  /** Resolves the owned format. @returns Original frame. */
  private GetInsertedFormat(): SwFlyFrameFormat {
    if (!this.format) throw new Error("Writer insertion history has no fly.");
    return this.format;
  }

  /** Keeps the table's anchor in the original story while the table is moved to the fly. @returns Nothing. */
  private PrepareTableAnchor(): void {
    const table = this.table;
    if (!table) return;
    const nodes = table.GetNodes();
    if (this.addedAnchorId !== undefined && this.tableAnchor) {
      nodes.insertTextNodeAfter(nodes.at(table.GetIndex() - 1), this.tableAnchor);
      return;
    }
    const successor = this.tableSuccessor?.GetTextNode();
    if (successor?.StartOfSectionNode() === table.StartOfSectionNode()) {
      this.tableAnchor = successor;
      return;
    }
    const anchor = nodes.MakeTextNode(table, table.GetDoc().GetDfltTextFormatColl());
    this.tableAnchor = anchor;
    this.addedAnchorId = table.GetDoc().GetUndoManager().GetUndoNodes().RetainNode(anchor);
  }

  /** Moves the original table section, keeping its table, rows, boxes and cell nodes intact. @param destination - Connected insertion boundary outside the table. @returns Nothing. */
  private MoveTable(destination: SwNode): void {
    const table = this.table;
    if (!table) throw new Error("Writer frame history requires its original table.");
    const nodes = table.GetNodes();
    const range = new SwNodeRange(table, nodes.at(table.EndOfSectionIndex() + 1));
    try {
      if (!table.GetDoc().GetDocumentContentOperationsManager().MoveNodeRange(range, destination))
        throw new Error("Writer could not move the complete table section.");
    } finally {
      range.Dispose();
    }
  }

  /** Finds the current live section of the retained fly. @returns Native fly start node. */
  private GetFrameStart() {
    const start = this.GetInsertedFormat().GetContent().GetContentIdx()?.GetNode();
    if (!start?.IsStartNode()) throw new Error("Writer insertion history requires a fly section.");
    return start;
  }

  /** Resolves the original frame's native text node. @returns The frame paragraph. */
  private GetFrameText(): SwTextNode {
    const start = this.GetInsertedFormat().GetContent().GetContentIdx()?.GetNode();
    const text = start
      ?.GetNodes()
      .at(start.GetIndex() + 1)
      .GetTextNode();
    if (!text) throw new Error("Writer insertion history requires a text fly.");
    return text;
  }

  /** Transfers the native fragment and its hints between the source and fly. @param source - Origin node. @param start - First transferred unit. @param target - Destination node. @param offset - Destination offset. @returns Nothing. */
  private MoveText(source: SwTextNode, start: number, target: SwTextNode, offset: number): void {
    const first = new SwPosition(source, start);
    const end = new SwPosition(source, start + this.length);
    const destination = new SwPosition(target, offset);
    const range = new SwPaM(first, end);
    try {
      source.GetDoc().GetDocumentContentOperationsManager().MoveRange(range, destination).Dispose();
    } finally {
      range.Dispose();
      destination.Dispose();
      end.Dispose();
      first.Dispose();
    }
  }
}

/** Retains a table or text frame's original caption paragraph through native history. */
export class SwUndoInsertLabel extends SwUndo {
  private detached = false;

  private readonly node: SwTextNode;

  /** Captures cursor indices before inserting the label and retains the old keep item. @param doc - Document owner. @param boundary - Original insertion boundary. @param options - Accepted label. @param keepWithTable - Keep a leading label with its table. @param before - Displayed cursor. @param table - Table with a following caption. @param keep - Prior explicit table keep item. @returns Nothing. */
  public constructor(
    doc: SwDoc,
    private readonly boundary: SwNode,
    options: SwLabelOptions,
    keepWithTable: boolean,
    before: SwUndoCursorState,
    private readonly table?: SwTableNode,
    private readonly keep?: SfxPoolItem,
  ) {
    super("Insert Caption", before);
    this.node = InsertLabel(doc, boundary, options, keepWithTable);
    this.SetAfterCursor(before);
  }

  /** Removes the label and restores original table formatting. @param context - Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const index = this.node.GetIndex();
    doc.GetNodes().DetachNodeRange(index, index + 1);
    this.detached = true;
    if (this.keep) this.table?.GetTable().GetFrameFormat().SetFormatAttr(this.keep);
    else this.table?.GetTable().GetFrameFormat().ResetFormatAttr(RES_KEEP);
    doc.getIDocumentFieldsAccess().UpdateRefFields();
  }

  /** Restores the native label and recalculates connected fields. @param context - Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    doc.GetNodes().RestoreSection(this.boundary.GetIndex(), [this.node]);
    this.detached = false;
    this.table?.GetTable().GetFrameFormat().SetFormatAttr(new SfxBoolItem(RES_KEEP, true));
    doc.getIDocumentFieldsAccess().UpdateRefFields();
  }

  /** Releases detached paragraph ownership and its saved item. @returns Nothing. */
  public override Dispose(): void {
    if (this.detached) this.node.GetNodes().DestroyDetachedSection([this.node]);
    this.keep?.Dispose();
    super.Dispose();
  }
}

/** Retains the caption fly and the original graphic's attributes as one Insert Label action. */
export class SwUndoInsertObjectLabel extends SwUndo {
  private removed: SwUndoDelLayFormat | undefined;

  private readonly label: SwCaptionFly;

  /** Inserts the wrapper between the original and final numeric cursor snapshots. @param graphic - Original graphic. @param options - Accepted label options. @param cursor - Native text cursor. @returns Nothing. */
  public constructor(
    graphic: SwFlyFrameFormat,
    options: SwLabelOptions,
    cursor: SwUndoCursorState,
  ) {
    super("Insert Caption", cursor);
    this.label = InsertGraphicLabel(graphic, options);
    this.SetAfterCursor(cursor);
  }

  /** Returns the frame selected after graphic caption insertion. @returns New wrapper. */
  public GetFormat(): SwFlyFrameFormat {
    return this.label.format;
  }

  /** Restores the original graphic selection after its wrapper is detached. @param context - Active history context. @returns Nothing. */
  public override UndoWithContext(context: SwUndoRedoContext): void {
    super.UndoWithContext(context);
    context.RestoreFlySelection?.(this.label.graphic);
  }

  /** Reselects the restored caption wrapper. @param context - Active history context. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    super.RedoWithContext(context);
    context.RestoreFlySelection?.(this.label.format);
  }

  /** Returns the original anchor and attributes before moving the wrapper into history. @param context - Active history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const { graphic, format, newItems, oldItems } = this.label;
    const marker = GetCaptionFlyMarker(format);
    for (const item of newItems.entries())
      if (!oldItems.GetItemIfSet(item.Which(), false)) graphic.ResetFormatAttr(item.Which());
    graphic.SetFormatAttrSet(oldItems);
    marker?.SetFlyFormat(graphic);
    this.removed = new SwUndoDelLayFormat(format);
    context.GetDoc().getIDocumentFieldsAccess().UpdateRefFields();
  }

  /** Restores the caption fly before reapplying the nested graphic's settings. @param context - Active history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const { graphic, label, newItems } = this.label;
    this.removed?.Restore(GetCaptionFlyMarker(graphic));
    this.removed = undefined;
    const position = new SwPosition(label);
    const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_PARA);
    try {
      anchor.SetAnchor(position);
      graphic.SetFormatAttr(anchor);
      graphic.SetFormatAttrSet(newItems);
    } finally {
      anchor.Dispose();
      position.Dispose();
    }
    context.GetDoc().getIDocumentFieldsAccess().UpdateRefFields();
  }

  /** Releases retained formats and the copied graphic items. @returns Nothing. */
  public override Dispose(): void {
    this.removed?.Dispose();
    this.label.oldItems.Dispose();
    this.label.newItems.Dispose();
    super.Dispose();
  }
}

/** Retains a newly inserted native graphic fly independently of its optional caption. */
export class SwUndoInsGraphic extends SwUndo {
  private readonly format: SwFlyFrameFormat;
  private readonly anchor: SwUndoCursorState["point"];
  private removed: SwUndoDelLayFormat | undefined;
  private readonly redline: SwInsertRedline | undefined;

  /** Captures original cursor indices before the graphic allocates its native section. @param cursor - Current Writer selection. @param inline - Whether the image occupies an as-character marker. @param insert - Native document insertion at the captured position. @returns Nothing. */
  public constructor(
    cursor: SwUndoCursorState,
    inline: boolean,
    insert: (range: SwPaM) => SwFlyFrameFormat,
  ) {
    super("Insert Image", cursor);
    this.anchor = cursor.point;
    const { node, offset } = this.anchor;
    const point = new SwPosition(node, offset);
    this.redline = inline ? SwInsertRedline.Create(node, offset) : undefined;
    const range = new SwPaM(point);
    try {
      this.redline?.BeforeInsert(node, offset);
      this.format = insert(range);
      this.redline?.AfterInsert(node, offset, node, offset + 1);
      this.SetAfterCursor(cursor);
    } finally {
      range.Dispose();
      point.Dispose();
    }
  }

  /** Borrows the actual inserted graphic format. @returns Connected fly. */
  public GetFormat(): SwFlyFrameFormat {
    return this.format;
  }

  /** Leaves graphic selection and retains its native nodes for redo. @param context - Active history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    context.RestoreFlySelection?.();
    const source = GetFlyDeletionSource(this.format);
    if (!source) throw new Error("Writer image history requires its original fly.");
    this.redline?.BeforeUndo(this.anchor.node);
    this.removed = new SwUndoDelLayFormat(source);
    this.redline?.AfterUndo(this.anchor.node);
  }

  /** Restores the object selection after the original text cursor has been restored. @param context - Active history context. @returns Nothing. */
  public override RedoWithContext(context: SwUndoRedoContext): void {
    super.RedoWithContext(context);
    context.RestoreFlySelection?.(this.format);
  }

  /** Reconnects the graphic and its original anchor. @returns Nothing. */
  protected override RedoImpl(): void {
    const { node, offset } = this.anchor;
    this.redline?.BeforeInsert(node, offset);
    this.removed?.Restore();
    this.removed = undefined;
    this.redline?.AfterInsert(node, offset, node, offset + 1);
  }

  /** Destroys the detached fly if the redo history is discarded. @returns Nothing. */
  public override Dispose(): void {
    this.removed?.Dispose();
    this.redline?.Dispose();
    super.Dispose();
  }
}
