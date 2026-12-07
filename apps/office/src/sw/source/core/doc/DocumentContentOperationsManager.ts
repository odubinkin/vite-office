/**
 * @fileoverview Implements the supported IDocumentContentOperations subset at the pinned
 * LibreOffice `sw/source/core/doc/DocumentContentOperationsManager.cxx` ownership boundary.
 */

import { MirrorGraph, SwMirrorGrf } from "../graphic/grfatr";
import { SwUndoDelete } from "../undo/undel";
import { SwUndoDeleteTable } from "../undo/undel-table";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwUndoReviewOverlaps } from "../undo/unredln-overlap";
import type { SwUndoCursorState } from "../undo/undobj";
import type { SwRangeRedline } from "./docredln";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { SwChapterField } from "../fields/chpfld";
import { SwPageNumberField } from "../fields/docufld.pagenumber";
import { SwGetExpField, SwSetExpField } from "../fields/expfld";
import type { SwRootFrame } from "../layout/newfrm";
import { InsertItemSet } from "./DocumentContentOperationsManager.attr";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwUndoInsert, SwUndoReRead, SwUndoReplace } from "../undo/unins";
import { SwInsertFlags, SwMoveFlags } from "../../../inc/IDocumentContentOperations";
import { PaMCorrAbs } from "./doccorr";
import {
  GetBalancedDeletionRanges,
  GetSectionDeletionRanges,
  type SwDeletedNodeRange,
} from "../docnode/nodes.section";
import { DelBookmarks } from "./docbm";
import { SwNodeIndex } from "../crsr/pam";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatField } from "../../../inc/fmtfld";
import { SwTextField, isOrdinaryTextField, type SwTextFieldValue } from "../../../inc/txtfld";
import { SwTextAnnotationField } from "../../../inc/txtannotationfld";
import { SwTextFlyCnt } from "../../../inc/txtflcnt";
import type { SwPostItField } from "../fields/docufld";
import { SwNodeRange } from "../../../inc/ndindex";
import { SwPaM, SwPosition } from "../crsr/pam";
import { SwContentNode, type SwNode, type SwTableNode } from "../docnode/node";
import { SwTextNode, type SwTextFragment } from "../txtnode/ndtxt";
import type { SwDoc } from "./doc";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  GetDeleteAndJoinNodes,
  GetDeleteFromTableNodes,
  GetStructuralDeleteNodes,
  PrepareJoinNext,
  sw_GetJoinFlags,
  sw_JoinText,
} from "./docedt";
import type { Graphic } from "../../../../vcl/source/gdi/graph";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { MakeFlySection_ } from "./doclay";
import type { SwFlyFrameFormat } from "../layout/atrfrm";
import {
  CH_TXTATR_BREAKWORD,
  RES_ANCHOR,
  RES_PARATR_LIST_ID,
  RES_PARATR_LIST_ISCOUNTED,
  WRITER_CHARACTER_WHICH_RANGES,
  WRITER_TEXT_NODE_WHICH_RANGES,
  RES_PAGEDESC,
  RES_BREAK,
  RES_KEEP,
  RES_PARATR_SPLIT,
  RES_PARATR_NUMRULE,
  RES_PARATR_LIST_ISRESTART,
  RES_PARATR_LIST_RESTARTVALUE,
  RES_PARATR_LIST_LEVEL,
} from "../../../inc/hintids";

/** Applies every supported canonical content mutation through SwPosition and SwPaM. */
export class DocumentContentOperationsManager {
  /** Binds the operation manager to exactly one canonical document graph. @param document - Owning SwDoc. @returns Nothing. */
  public constructor(private readonly document: SwDoc) {}

  /** Inserts embedded graphic content in its native fly section. @param range - Native attachment position. @param graphic - Embedded data. @param flyItems - Optional floating frame items. @param graphicItems - Optional direct graphic items. @param mode - Native hint insertion mode for an inline anchor. @returns Registered graphic fly format. */
  public InsertGraphic(
    range: SwPaM,
    graphic: Graphic,
    flyItems?: SfxItemSet,
    graphicItems?: SfxItemSet,
    mode = SetAttrMode.DEFAULT,
  ): SwFlyFrameFormat {
    const doc = this.document;
    const position = range.GetPoint();
    const anchor = flyItems?.GetItemIfSet(RES_ANCHOR, false);
    const target = position.GetNode();
    const atFly =
      anchor instanceof SwFormatAnchor &&
      anchor.GetAnchorId() === RndStdIds.FLY_AT_FLY &&
      target.FindFlyStartNode() === target &&
      anchor.GetAnchorNode() === target;
    const atPage =
      anchor instanceof SwFormatAnchor &&
      anchor.GetAnchorId() === RndStdIds.FLY_AT_PAGE &&
      anchor.GetPageNum() > 0;
    if (target.GetDoc() !== doc || (!target.IsTextNode() && !atFly && !atPage))
      throw new Error("Writer graphic insertion requires a valid anchor in its document.");
    const parent = doc
      .getIDocumentStylePoolAccess()
      .GetFrameFormatFromPool(SwPoolFormatId.FRM_GRAPHIC);
    if (!parent) throw new Error("assert(Writer pooled Graphic style)");
    const nodes = doc.GetNodes();
    const node = nodes.MakeGrfNode(nodes.GetEndOfAutotext(), graphic, doc.GetDfltGrfFormatColl());
    const format = MakeFlySection_(position, node, RndStdIds.FLY_AT_PARA, flyItems, parent, mode);
    if (!format) throw new Error("Writer could not insert the graphic frame.");
    if (graphicItems) node.SetAttr(graphicItems);
    return format;
  }

  /** Rereads the embedded graphic in a single-node range through native graphic history. @param range - Native graphic selection. @param graphic - Replacement raster. @returns Whether the range admitted replacement. */
  public ReRead(range: SwPaM, graphic: Graphic): boolean {
    const point = range.GetPoint();
    const node = point.GetNode().GetGrfNode();
    if (
      !node ||
      node.GetNodes() !== this.document.GetNodes() ||
      (range.HasMark() && range.GetMark().GetNode() !== node)
    )
      return false;
    const undo = this.document.GetUndoManager();
    if (undo.DoesUndo()) undo.AddUndoAction(new SwUndoReRead(range, node));
    if (node.GetMirrorGrf().GetValue() !== MirrorGraph.Dont) node.SetAttr(new SwMirrorGrf());
    node.ReRead(graphic);
    this.document.GetDocumentStateManager().SetModified();
    return true;
  }

  /** Moves a represented native interval with its complete named and table sections. @param range - Actual half-open source interval. @param destination - Actual insertion boundary. @returns Whether the native move occurred. */
  public MoveNodeRange(range: SwNodeRange, destination: SwNode): boolean {
    return this.document.GetNodes().MoveNodes(range, destination);
  }

  /** Original full-section deletion orders native bookmark deletion, global cursor correction and node destruction. Fly/redline objects are not represented by this current document model; no stand-in managers are called. @param node - Any actual node in the designated section. @returns Nothing. */
  public DeleteSection(node: SwNode): void {
    const first = node.IsStartNode() ? node : node.StartOfSectionNode(),
      start = new SwNodeIndex(first),
      end = new SwNodeIndex(node.EndOfSectionNode());
    try {
      DelBookmarks(start.GetNode(), end.GetNode());
      const begin = new SwPosition(start.GetNode()),
        finish = new SwPosition(end.GetNode()),
        range = new SwPaM(finish, begin);
      try {
        const target = GetCorrPosition(range);
        try {
          PaMCorrAbs(range, target);
        } finally {
          target.Dispose();
        }
      } finally {
        range.Dispose();
        begin.Dispose();
        finish.Dispose();
      }
      this.document.GetNodes().DelNodes(start, end.GetIndex() - start.GetIndex() + 1);
    } finally {
      start.Dispose();
      end.Dispose();
    }
  }

  /** Native InsertItemSet boundary for selected character formatting and the HTML filter. @param range - Actual model range. @param set - Native target items. @param mode - Native flags. @param layout - Optional Writer layout. @returns Nothing. */
  public InsertItemSet(
    range: SwPaM,
    set: SfxItemSet,
    mode = SetAttrMode.DEFAULT,
    layout?: SwRootFrame,
  ): void {
    InsertItemSet(this.document, range, set, mode, layout);
  }
  /** Replaces a native marked string range, or applies an already formatted fragment through the existing fragment adapter. Supports regex paragraph breaks and selected boundaries between adjacent text nodes. @param range - Original native range. @param replacement - Literal string or formatted fragment. @param regExp - Native regex replacement policy. @returns Native success for strings, content-change result for fragment adaptation. */
  public ReplaceRange(range: SwPaM, replacement: string | SwTextFragment, regExp = false): boolean {
    if (typeof replacement !== "string") {
      const { end, node, start } = this.GetSameTextNodeRange(range, "replacement");
      const current = node.CaptureTextFragment(start, end);
      if (current.text === replacement.text && current.hints.equals(replacement.hints))
        return false;
      node.ReplaceRange(start, end, replacement);
      return true;
    }
    if (!range.HasMark()) return false;
    const node = this.GetTextNode(range.Start(), "replacement");
    const last = this.GetTextNode(range.End(), "replacement");
    const crossesBreak = node !== last;
    const start = range.Start().GetContentIndex();
    const end = crossesBreak ? node.Len() : range.End().GetContentIndex();
    if (
      crossesBreak &&
      (last.GetIndex() !== node.GetIndex() + 1 ||
        last.StartOfSectionNode() !== node.StartOfSectionNode() ||
        range.End().GetContentIndex() !== 0)
    )
      throw new Error(
        "Writer replacement requires a text range or an adjacent paragraph boundary.",
      );
    for (const paragraph of crossesBreak ? [node, last] : [node]) {
      const hints = paragraph.GetpSwpHints();
      for (let index = 0; hints && index < hints.Count(); index++) {
        const hint = hints.Get(index);
        if (!hint.HasDummyChar() || hint instanceof SwTextField) continue;
        if (hint instanceof SwTextFlyCnt) {
          const offset = hint.GetStart();
          if (paragraph !== node || offset < start || offset >= end || hint.GetGraphicSection())
            continue;
        }
        throw new Error("Writer structured replacement is not implemented.");
      }
    }
    const parts = regExp ? tokenizeReplacement(replacement) : [replacement];
    return this.document.RunModelTransaction(
      /** Runs native replacement/history/modified publication in one model action. @returns Native success. */ () => {
        const { joinPrev } = sw_GetJoinFlags(range);
        const undo = this.document.GetUndoManager();
        const action = undo.DoesUndo() ? new SwUndoReplace(range, replacement, regExp) : undefined;
        if (action !== undefined) undo.AddUndoAction(action);
        const enabled = undo.DoesUndo(),
          oldLength = node.Len(),
          replaceEnd = crossesBreak ? oldLength : range.End().GetContentIndex();
        undo.DoUndo(false);
        try {
          const position = new SwPosition(node, start);
          const first = new SwPosition(node, start);
          try {
            const initial = parts[0] ?? "";
            if (start === oldLength) this.InsertString(position, initial);
            else if (start < replaceEnd || initial.length !== 0)
              node.ReplaceText(position, replaceEnd - start, initial);
            position.SetContent(node.Len() - oldLength + replaceEnd);
            for (const text of parts.slice(1)) {
              const trailing = this.SplitNode(position);
              const tailLength = trailing.Len();
              this.InsertString(position, text);
              position.SetContent(trailing.Len() - tailLength);
            }
            // The original start remains on the first node even when the split is at offset zero.
            first.Assign(node, start);
            if (crossesBreak) {
              const trailing = position.GetNode() as SwTextNode;
              const offset = position.GetContentIndex();
              range.Assign(position, first);
              if (!sw_JoinText(range, joinPrev))
                throw new Error("Writer replacement could not join its paragraph boundary.");
              position.Assign(joinPrev ? last : trailing, offset);
              range.Assign(position, first);
            } else range.Assign(first, position);
          } finally {
            first.Dispose();
            position.Dispose();
          }
          action?.SetEnd(range);
        } finally {
          undo.DoUndo(enabled);
        }
        this.document.NotifyModelChange({ kind: "document-modified", modified: true });
        return true;
      },
    );
  }

  /** Inserts plain text at the point of one Writer range. @param range - Collapsed or selected model range. @param text - Inserted plain text. @param mode - Native flags,default EMPTYEXPAND. @returns Whether content changed. */
  public InsertString(
    range: SwPaM | SwPosition,
    text: string,
    mode = SwInsertFlags.EMPTYEXPAND,
  ): boolean {
    if (text.length === 0) return false;
    const position = range instanceof SwPaM ? range.GetPoint() : range;
    const node = this.GetTextNode(position, "insertion");
    node.InsertText(text, position.GetContentIndex(), mode);
    return true;
  }

  /** Implements SwDoc::ConvertFieldToText with the registered field marker and native content undo. @param hint - Attached text field. @param captureCursor - Snapshot of the active shell boundaries. @returns Whether content changed. */
  public ConvertFieldToText(
    hint: SwTextField<SwTextFieldValue>,
    captureCursor: () => SwUndoCursorState,
  ): boolean {
    if (!isOrdinaryTextField(hint)) return false;
    const node = hint.GetTextNode();
    if (!node || node.GetDoc() !== this.document) return false;
    const field = hint.GetAttr().GetField();
    const inHeaderFooter =
      node.FindStartNodeByType(SwStartNodeType.SwHeaderStartNode) !== null ||
      node.FindStartNodeByType(SwStartNodeType.SwFooterStartNode) !== null;
    if (
      inHeaderFooter &&
      (field instanceof SwPageNumberField ||
        field instanceof SwChapterField ||
        field instanceof SwGetExpField ||
        field instanceof SwSetExpField)
    )
      return false;

    const offset = hint.GetStart();
    const fields = this.document.getIDocumentFieldsAccess();
    const undo = this.document.GetUndoManager();
    const record = undo.DoesUndo();
    return this.document.RunModelTransaction(
      /** Keeps expansion insertion and marker deletion in one document action. @returns Whether converted. */ () => {
        fields.LockExpFields();
        if (record) undo.StartUndo("Convert field to text");
        const end = new SwPosition(node, offset + 1);
        try {
          const expansion = field.Expand();
          if (expansion.length !== 0) {
            const before = record ? captureCursor() : undefined;
            try {
              this.InsertString(end, expansion);
              if (before) {
                const after = captureCursor();
                const items = new SfxItemSet(
                  this.document.GetAttrPool(),
                  WRITER_CHARACTER_WHICH_RANGES,
                );
                const fragment = node.CaptureTextFragment(
                  offset + 1,
                  offset + 1 + expansion.length,
                );
                try {
                  undo.AddUndoAction(
                    new SwUndoInsert(
                      node,
                      offset + 1,
                      fragment,
                      undefined,
                      before,
                      after,
                      SwInsertFlags.EMPTYEXPAND,
                      items,
                    ),
                  );
                } finally {
                  fragment.hints.Dispose();
                  items.Dispose();
                  after.pendingCharacterItems.Dispose();
                }
              }
            } finally {
              before?.pendingCharacterItems.Dispose();
            }
          }

          const start = new SwPosition(node, offset);
          const markerEnd = new SwPosition(node, offset + 1);
          const marker = new SwPaM(markerEnd, start);
          const before = record ? captureCursor() : undefined;
          const deletion =
            before &&
            new SwUndoDelete(
              node,
              offset,
              CH_TXTATR_BREAKWORD,
              "delete",
              undefined,
              before,
              before,
            );
          try {
            if (!this.DeleteAndJoin(marker)) {
              deletion?.Dispose();
              return false;
            }
            if (deletion) {
              const after = captureCursor();
              try {
                deletion.SetAfterDelete(after);
                undo.AddUndoAction(deletion);
              } finally {
                after.pendingCharacterItems.Dispose();
              }
            }
            this.document.GetDocumentStateManager().SetModified();
            return true;
          } finally {
            before?.pendingCharacterItems.Dispose();
            marker.Dispose();
            markerEnd.Dispose();
            start.Dispose();
          }
        } finally {
          end.Dispose();
          if (record) undo.EndUndo();
          fields.UnlockExpFields();
        }
      },
    );
  }

  /** Appends an empty paragraph with the source AppendNode successor policy; import callers retain the same style and no text hints. @param position - Current text position, updated to the new paragraph. @returns Success. */
  public AppendTextNode(position: SwPosition): boolean {
    const node = position.GetNode();
    const source = node.GetTextNode();
    if (source === null) {
      const nodes = this.document.GetNodes();
      const index = nodes.indexOfOrUndefined(node);
      if (node.GetDoc() !== this.document || index === undefined || index + 1 >= nodes.Count())
        throw new Error("Writer paragraph append requires a connected position.");
      const next = nodes.MakeTextNode(nodes.at(index + 1), this.document.GetDfltTextFormatColl());
      position.Assign(next, 0);
      this.document.NotifyModelChange({ kind: "document-modified", modified: true });
      return true;
    }
    this.AssertConnectedTextNode(source, "paragraph append");
    const next = new SwTextNode(
      source.GetNodes(),
      source.StartOfSectionNode(),
      source.GetTextFormatColl(),
    );
    const direct = source.GetpSwAttrSet();
    if (direct !== undefined) {
      const copied = direct.Clone();
      for (const which of [RES_PAGEDESC, RES_BREAK, RES_KEEP, RES_PARATR_SPLIT])
        copied.ClearItem(which);
      if (source.GetNumRule() !== undefined && source.IsOutline())
        copied.ClearItem(RES_PARATR_NUMRULE);
      next.SetAttr(copied);
    }
    source.GetNodes().insertTextNodeAfter(source, next);
    for (const which of [
      RES_PARATR_LIST_ISRESTART,
      RES_PARATR_LIST_RESTARTVALUE,
      RES_PARATR_LIST_ISCOUNTED,
    ])
      next.ResetAttr(which);
    if (next.GetNumRule() === undefined) {
      next.ResetAttr(RES_PARATR_LIST_ID);
      next.ResetAttr(RES_PARATR_LIST_LEVEL);
    }
    if (!source.IsInList() && source.GetNumRule() !== undefined && source.GetListId() !== "")
      source.AddToList();
    position.Assign(next, 0);
    this.document.NotifyModelChange({ kind: "document-modified", modified: true });
    return true;
  }

  /** Inserts the native annotation point and its optional selected range. @param range - Insertion position or selected text. @param field - Borrowed annotation value. @returns Attached format. */
  public InsertPostItField(range: SwPaM, field: SwPostItField): SwFormatField {
    const start = range.Start();
    const end = range.End();
    const node = this.GetTextNode(end, "annotation insertion");
    this.GetTextNode(start, "annotation insertion");
    const expanded = start.compare(end) !== 0;
    const first = start.clone("mark");
    first.nContent.SetAffinity("before");
    try {
      const format = new SwFormatField(field);
      const hint = new SwTextAnnotationField(format, end.GetContentIndex());
      if (!node.InsertHint(hint)) throw new Error("Writer annotation has no text space.");
      if (expanded) {
        const last = new SwPosition(node, hint.GetStart() + 1);
        const mark = new SwPaM(first, last);
        try {
          const value = format.GetField();
          if (!value.GetName()) value.SetName(`__Annotation__${value.GetData().id}`);
          this.document.GetIDocumentMarkAccess().MakeAnnotationMark(mark, format);
        } finally {
          mark.Dispose();
          last.Dispose();
        }
      }
      return format;
    } finally {
      first.Dispose();
    }
  }

  /** Inserts a native Writer fragment at one canonical position. @param position - Insertion position. @param fragment - Text plus canonical hints. @returns Whether content changed. */
  public InsertTextFragment(position: SwPosition, fragment: SwTextFragment): boolean {
    if (fragment.text.length === 0 && fragment.hints.Count() === 0) return false;
    const node = this.GetTextNode(position, "fragment insertion");
    node.ReplaceRange(position.GetContentIndex(), position.GetContentIndex(), fragment);
    return true;
  }

  /** Deletes a same-node range without joining paragraphs. @param range - Model range to delete. @returns Whether content changed. */
  public DeleteRange(range: SwPaM): boolean {
    const { end, node, start } = this.GetSameTextNodeRange(range, "deletion");
    if (start === end) return false;
    node.EraseText(start, end - start);
    return true;
  }

  /** Deletes the represented single full paragraph without joining or transferring neighboring attributes. @param range - Paragraph cursor. @returns Whether a paragraph could be removed while retaining section content. */
  public DelFullPara(range: SwPaM): boolean {
    const node = this.GetTextNode(range.GetPoint(), "full paragraph deletion");
    const section = node.StartOfSectionNode();
    const paragraphs = this.document
      .GetNodes()
      .entries()
      .filter(
        /** Selects the actual content owners of this text section. @param candidate - Document node. @returns Whether in the section. */
        (candidate) =>
          candidate instanceof SwTextNode && candidate.StartOfSectionNode() === section,
      );
    if (paragraphs.length <= 1) return false;
    this.document.GetNodes().removeTextNode(node);
    return true;
  }

  /** Deletes a registered body-text selection and joins its boundaries in native order. Moves the consumed paragraph across any surviving section boundaries. @param range - Actual selected range. @param retain - Undo storage for original node intervals when enabled. @returns Whether deleted. */
  public DeleteAndJoin(
    range: SwPaM,
    retain?: (ranges: readonly SwDeletedNodeRange[]) => void,
  ): boolean {
    if (!range.HasMark()) return false;
    const { joinText, joinPrev } = sw_GetJoinFlags(range);
    if (!joinText) return this.DeleteRange(range);
    const start = range.Start(),
      end = range.End();
    const first = this.GetTextNode(start, "deletion"),
      last = this.GetTextNode(end, "deletion");
    const startOffset = start.GetContentIndex(),
      endOffset = end.GetContentIndex();
    const selected = GetDeleteAndJoinNodes(first, last);
    if (!selected)
      throw new Error(
        "Writer DeleteAndJoin requires text nodes in one section or across named sections in a common story.",
      );
    const nodes = this.document.GetNodes();
    const survivor = joinPrev ? last : first;
    const removedNode = joinPrev ? first : last;
    const oldParent = removedNode.StartOfSectionNode();
    const hasSectionBoundaries = selected.some(
      /** Detects a splice that must retain or release complete structural nodes. @param node - Original node. @returns Whether structure is present. */
      (node) => !node.IsTextNode(),
    );
    const apply =
      /** Deletes the selected contents and joins the surviving paragraph. @returns Whether deleted. */
      () => {
        let removed: readonly SwDeletedNodeRange[] | undefined;
        if (hasSectionBoundaries) removed = this.DeleteSectionNodes(range, first, last, joinPrev);
        first.EraseText(startOffset);
        last.EraseText(0, endOffset);
        if (!hasSectionBoundaries)
          for (const node of selected.slice(1, -1)) nodes.removeTextNode(node as SwTextNode);
        range.GetPoint().Assign(first, startOffset);
        sw_JoinText(range, joinPrev);
        if (removed) {
          removedNode.SetStartOfSection(oldParent);
          if (retain) retain(removed);
          else for (const entry of removed) nodes.DestroyDetachedSection(entry.nodes);
        }
        range.GetPoint().Assign(survivor, startOffset);
        range.GetMark().Assign(survivor, startOffset);
        return true;
      };
    if (!hasSectionBoundaries || retain) return apply();
    this.document.GetIDocumentMarkAccess().DeleteMarks(first, last, startOffset, endOffset);
    const manager = this.document.GetIDocumentRedlineAccess();
    const table = manager.GetRedlineTable();
    if (manager.GetRedlineFlags() & RedlineFlags.Ignore || !table.entries().length) return apply();
    const changes = new SwUndoReviewOverlaps();
    const crosses = oldParent !== survivor.StartOfSectionNode();
    try {
      return changes.Delete(
        table,
        undefined,
        start,
        end,
        apply,
        crosses,
        crosses ? removedNode : undefined,
      );
    } finally {
      changes.Dispose();
    }
  }

  /** Deletes from a leading structural node to a trailing text position without joining. @param range - Native structural selection. @param sectionEnd - Last enclosing section boundary consumed by forward deletion. @param retain - Optional original node retention for undo. @returns Removed trailing paragraph fragment, or absence for an invalid range. */
  public DeleteStructuralRange(
    range: SwPaM,
    sectionEnd: SwNode | undefined,
    retain?: (ranges: readonly SwDeletedNodeRange[]) => void,
  ): SwTextFragment | undefined {
    const start = range.Start();
    const end = range.End();
    const first = start.GetNode();
    const last = this.GetTextNode(end, "deletion");
    if (!GetStructuralDeleteNodes(first, last)) return undefined;
    const nodes = this.document.GetNodes();
    const count = end.GetContentIndex();
    if (sectionEnd) this.MoveDeleteBoundary(last, nodes.at(sectionEnd.GetIndex() + 1));
    const target = new SwPosition(last);
    try {
      const removedText = last.CutTextFragment(0, count, true);
      PaMCorrAbs(range, target);
      const removals = GetBalancedDeletionRanges(nodes, first.GetIndex(), last.GetIndex());
      for (const entry of removals.slice().reverse()) {
        const removed = nodes.DetachNodeRange(entry.index, entry.index + entry.nodes.length, last);
        if (!retain) nodes.DestroyDetachedSection(removed);
      }
      retain?.(removals);
      range.GetPoint().Assign(target);
      range.DeleteMark();
      return removedText;
    } finally {
      target.Dispose();
    }
  }

  /** Moves the surviving text boundary across section sentinels for deletion and its inverse. @param paragraph - Surviving native text node. @param destination - Node following its new position. @returns Nothing. */
  public MoveDeleteBoundary(paragraph: SwTextNode, destination: SwNode): void {
    const move = new SwNodeRange(paragraph, 0, paragraph, 1);
    try {
      if (!this.document.GetNodes().MoveNodes(move, destination))
        throw new Error("Writer could not move the deletion boundary.");
    } finally {
      move.Dispose();
    }
  }

  /** Moves complete selected structural nodes and places the losing paragraph next to its survivor. @param range - Live selected text. @param first - Leading paragraph. @param last - Trailing paragraph. @param joinPrev - Whether the trailing paragraph survives. @returns Detached original ranges, including the paragraph still waiting to be joined. */
  private DeleteSectionNodes(
    range: SwPaM,
    first: SwTextNode,
    last: SwTextNode,
    joinPrev: boolean,
  ): SwDeletedNodeRange[] {
    const nodes = this.document.GetNodes();
    const removals = GetSectionDeletionRanges(first, last, joinPrev);
    const removed = joinPrev ? first : last;
    const survivor = joinPrev ? last : first;
    const target = joinPrev ? range.End() : range.Start();
    if (removed.StartOfSectionNode() !== survivor.StartOfSectionNode()) {
      const move = new SwNodeRange(removed, 0, removed, 1);
      try {
        const destination = joinPrev ? survivor : nodes.at(survivor.GetIndex() + 1);
        if (!nodes.MoveNodes(move, destination))
          throw new Error("Writer could not move the joined paragraph into its surviving section.");
      } finally {
        move.Dispose();
      }
    }
    for (const entry of removals) {
      const selected = entry.nodes.filter(
        /** Leaves the losing paragraph connected until the native join consumes it. @param node - Removed graph node. @returns Whether this node can be detached immediately. */
        (node) => node !== removed,
      );
      const firstRemoved = selected[0];
      const lastRemoved = selected.at(-1);
      if (!firstRemoved || !lastRemoved) continue;
      const lower = new SwPosition(firstRemoved);
      const upper = new SwPosition(lastRemoved, lastRemoved.GetTextNode()?.Len() ?? 0);
      const selection = new SwPaM(upper, lower);
      try {
        PaMCorrAbs(selection, target);
        nodes.DetachNodeRange(
          lower.GetNodeIndex(),
          upper.GetNodeIndex() + 1,
          survivor,
          target.GetContentIndex(),
        );
      } finally {
        selection.Dispose();
        upper.Dispose();
        lower.Dispose();
      }
    }
    return removals;
  }

  /** Splits a text node at one canonical position and inserts the trailing node. @param position - Split position. @returns Inserted trailing text node. */
  public SplitNode(position: SwPosition): SwTextNode {
    const source = this.GetTextNode(position, "split");
    const trailing = source.SplitContent(position.GetContentIndex());
    source.GetNodes().insertTextNodeAfter(source, trailing);
    position.Assign(trailing, 0);
    return trailing;
  }

  /** Joins an adjacent trailing paragraph into its predecessor. @param preceding - Surviving text node. @param trailing - Removed adjacent text node. @returns Join offset in the surviving node. */
  public JoinTextNodes(preceding: SwTextNode, trailing: SwTextNode): number {
    this.AssertConnectedTextNode(preceding, "join predecessor");
    this.AssertConnectedTextNode(trailing, "join successor");
    if (
      preceding.GetNodes() !== trailing.GetNodes() ||
      trailing.GetIndex() !== preceding.GetIndex() + 1
    )
      throw new Error("Writer join requires adjacent SwTextNodes in one document.");
    const offset = preceding.Len();
    PrepareJoinNext(preceding, trailing);
    preceding.AppendTextNode(trailing);
    preceding.GetNodes().removeTextNode(trailing);
    return offset;
  }

  /** Restores a detached trailing node after splitting the surviving prefix. @param preceding - Current joined node. @param offset - Original join offset. @param trailing - Detached node retained by undo. @returns Nothing. */
  public RestoreJoinedTextNode(preceding: SwTextNode, offset: number, trailing: SwTextNode): void {
    this.AssertConnectedTextNode(preceding, "join undo");
    if (trailing.GetDoc() !== this.document)
      throw new Error("Writer join undo node belongs to another document.");
    if (trailing.GetNodes().indexOfOrUndefined(trailing) !== undefined)
      throw new Error("Writer join undo requires a detached trailing SwTextNode.");
    if (!Number.isInteger(offset) || offset < 0 || offset > preceding.Len())
      throw new Error("Writer join undo offset is outside its SwTextNode.");
    preceding.EraseText(offset);
    preceding.GetNodes().insertTextNodeAfter(preceding, trailing);
  }

  /** Applies the freshly reconstructed native split state before retaining the identity needed by existing undo callers. @param provisional - Newly connected split node. @param retained - Detached node retained by undo. @returns Nothing. */
  public RestoreSplitTextNode(provisional: SwTextNode, retained: SwTextNode): void {
    this.AssertConnectedTextNode(provisional, "split redo");
    if (retained.GetDoc() !== this.document)
      throw new Error("Writer split redo node belongs to another document.");
    if (retained.GetNodes().indexOfOrUndefined(retained) !== undefined)
      throw new Error("Writer split redo requires a detached retained SwTextNode.");
    if (provisional.GetText() !== retained.GetText())
      throw new Error("Writer split redo retained node does not match the provisional split.");
    retained.ResetAllAttr();
    retained.ChgFormatColl(provisional.GetTextFormatColl(), false);
    const direct = provisional.GetpSwAttrSet();
    if (direct !== undefined) retained.SetAttr(direct);
    retained.SetTextHints(provisional.GetOrCreateSwpHints());
    provisional.GetNodes().replaceTextNode(provisional, retained);
  }

  /** Copies a supported same-node range to one canonical insertion position. @param source - Source range. @param target - Destination position. @returns Inserted UTF-16 length. */
  public CopyRange(source: SwPaM, target: SwPosition): number {
    const { end, node, start } = this.GetSameTextNodeRange(source, "copy");
    const targetNode = this.GetTextNode(target, "copy destination");
    const fragment = node.CaptureTextFragment(start, end);
    targetNode.ReplaceRange(target.GetContentIndex(), target.GetContentIndex(), {
      text: fragment.text,
      hints: fragment.hints.CopyTo(this.document.GetAttrPool()),
    });
    return fragment.text.length;
  }

  /** Collapses the live change with its native deletion history for export. @param change - Live range. @param paragraphs - Original and saved nodes. @returns Callback restoring the live document after export. */
  public DetachCopyOfTextRange(
    change: SwRangeRedline,
    paragraphs: ReadonlyMap<SwTextNode, SwTextNode>,
  ): () => void {
    return SwUndoDelete.DetachCopyOfTextRange(change, paragraphs);
  }

  /** Collapses a whole table's structural redline for ODT export. @param change - Native deletion range. @param table - Table being removed. @param paragraphs - Original and copied cells. @returns Callback reattaching the original graph. */
  public DetachCopyOfTable(
    change: SwRangeRedline,
    table: SwTableNode,
    paragraphs: ReadonlyMap<SwTextNode, SwTextNode>,
  ): () => void {
    return SwUndoDeleteTable.DetachCopyForExport(change, table, paragraphs);
  }

  /** Moves native text while retaining owned attributes. ALLFLYS also moves complete saved redline paragraphs and their paragraph anchors. @param source - Source range. @param target - Destination before removal. @param flags - Native movement flags. @returns Destination after the move. */
  public MoveRange(source: SwPaM, target: SwPosition, flags = SwMoveFlags.DEFAULT): SwPosition {
    if (flags & SwMoveFlags.ALLFLYS) return this.MoveWholeTextRange(source, target);
    const { end, node, start } = this.GetSameTextNodeRange(source, "move");
    const targetNode = this.GetTextNode(target, "move destination");
    const targetOffset = target.GetContentIndex();
    if (targetNode === node && targetOffset >= start && targetOffset <= end)
      throw new Error("Writer cannot move a range into itself.");
    if (targetNode !== node) {
      const fragment = node.CutTextFragment(start, end);
      targetNode.ReplaceRange(targetOffset, targetOffset, fragment, true);
      return new SwPosition(targetNode, targetOffset + fragment.text.length);
    }
    const fragment = node.CaptureTextFragment(start, end);
    node.EraseText(start, end - start);
    const adjustedOffset =
      targetNode === node && targetOffset > end ? targetOffset - (end - start) : targetOffset;
    targetNode.ReplaceRange(adjustedOffset, adjustedOffset, fragment);
    return new SwPosition(targetNode, adjustedOffset + fragment.text.length);
  }

  /** Moves whole text nodes of a saved range, joining its text endpoints with the split destination. @param range - Complete text interval. @param position - Destination before insertion. @returns End of the inserted range. */
  private MoveWholeTextRange(range: SwPaM, position: SwPosition): SwPosition {
    const start = range.Start(),
      end = range.End();
    const leading = start.GetNode();
    const last = this.GetTextNode(end, "move");
    const first = leading.GetTextNode();
    const target = this.GetTextNode(position, "move destination");
    if (
      start.GetContentIndex() !== 0 ||
      end.GetContentIndex() !== last.Len() ||
      leading.StartOfSectionNode() !== last.StartOfSectionNode() ||
      (leading.GetIndex() <= target.GetIndex() && target.GetIndex() <= last.GetIndex()) ||
      (!GetDeleteAndJoinNodes(leading, last) &&
        (position.GetContentIndex() !== 0 || !GetDeleteFromTableNodes(leading, last)))
    )
      throw new Error(
        "Writer ALLFLYS move requires complete text and structural nodes within one owner.",
      );
    const offset = position.GetContentIndex();
    if (!first) {
      const prefix = new SwNodeRange(leading, last);
      try {
        if (!this.MoveNodeRange(prefix, target))
          throw new Error("Writer could not relocate the saved leading table and paragraphs.");
      } finally {
        prefix.Dispose();
      }
      const lastStyle = last.Len() ? last.GetTextFormatColl() : undefined;
      const inserted = this.MoveTextBoundary(last, target, offset);
      if (lastStyle) target.ChgFormatColl(lastStyle, false);
      return inserted;
    }
    const copyFirstStyle = target.Len() === 0 || (first !== last && offset === 0);
    const firstStyle = copyFirstStyle ? first.GetTextFormatColl() : undefined;
    if (first === last) {
      const inserted = this.MoveTextBoundary(first, target, offset);
      if (firstStyle) target.ChgFormatColl(firstStyle, false);
      return inserted;
    }
    const split = position.clone();
    try {
      const trailing = this.SplitNode(split);
      if (first.GetIndex() + 1 < last.GetIndex()) {
        const interior = new SwNodeRange(first, 1, last);
        try {
          if (!this.MoveNodeRange(interior, trailing))
            throw new Error("Writer could not relocate the saved paragraphs.");
        } finally {
          interior.Dispose();
        }
      }
      this.MoveTextBoundary(first, target, offset).Dispose();
      if (firstStyle) target.ChgFormatColl(firstStyle, false);
      const lastStyle = last.Len() ? last.GetTextFormatColl() : undefined;
      const inserted = this.MoveTextBoundary(last, trailing, 0);
      if (lastStyle) trailing.ChgFormatColl(lastStyle, false);
      return inserted;
    } finally {
      split.Dispose();
    }
  }

  /** Transfers one consumed boundary paragraph and reattaches its node-only anchors. @param source - Saved endpoint paragraph. @param target - Connected destination. @param offset - Insertion offset. @returns Position after inserted text. */
  private MoveTextBoundary(source: SwTextNode, target: SwTextNode, offset: number): SwPosition {
    const length = source.Len();
    if (length) this.TransferCutAttributes(source, target);
    const restore = source.SaveRedlineContentIndices(0, length, true);
    const paragraphAnchors = [...this.document.GetSpzFrameFormats()].filter(
      /** Captures native paragraph anchors which have no registered character index. @param format - Original floating format. @returns Whether it belongs to the consumed node. */
      (format) =>
        format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AT_PARA &&
        format.GetAnchor().GetAnchorNode() === source,
    );
    const fragment = source.CutTextFragment(0, length);
    target.ReplaceRange(offset, offset, fragment, true);
    restore(target, offset);
    const attachment = new SwPosition(target);
    try {
      for (const format of paragraphAnchors) {
        const anchor = format.GetAnchor().Clone();
        try {
          anchor.SetAnchor(attachment);
          format.SetFormatAttr(anchor);
        } finally {
          anchor.Dispose();
        }
      }
    } finally {
      attachment.Dispose();
    }
    return new SwPosition(target, offset + length);
  }

  /** Applies CutImpl's whole-paragraph or character-only hard attribute transfer. @param source - Consumed saved paragraph. @param target - Existing destination paragraph. @returns Nothing. */
  private TransferCutAttributes(source: SwTextNode, target: SwTextNode): void {
    const direct = source.GetpSwAttrSet();
    if (!direct?.Count()) return;

    const targetDirect = target.GetpSwAttrSet();
    const parent = targetDirect?.GetParent();
    const hasDirect = targetDirect?.entries().some(
      /** Checks for a substantive hard attribute other than the page break or page style. @param item - Direct item. @returns Whether it limits the cut to character formatting. */
      (item) =>
        item.Which() !== RES_PAGEDESC &&
        item.Which() !== RES_BREAK &&
        parent?.Get(item.Which(), true) !== item,
    );
    if (target.Len() || hasDirect) {
      // Existing range hints take priority over converted paragraph-wide character items.
      source.FormatToTextAttr(source);
      return;
    }
    const attributes = direct.Clone();
    try {
      attributes.ClearItem(RES_PARATR_LIST_LEVEL);
      target.SetAttr(attributes);
    } finally {
      attributes.Dispose();
    }
  }

  /** Resolves and validates one same-node text range. @param range - Candidate range. @param operation - Error context. @returns Ordered text range. */
  private GetSameTextNodeRange(
    range: SwPaM,
    operation: string,
  ): Readonly<{ end: number; node: SwTextNode; start: number }> {
    const start = range.Start();
    const end = range.End();
    const node = this.GetTextNode(start, operation);
    if (end.GetNode() !== node)
      throw new Error(`Writer ${operation} range must stay inside one SwTextNode.`);
    return { end: end.GetContentIndex(), node, start: start.GetContentIndex() };
  }

  /** Resolves a connected text node from one model position. @param position - Candidate position. @param operation - Error context. @returns Connected node. */
  private GetTextNode(position: SwPosition, operation: string): SwTextNode {
    const node = position.GetNode();
    if (!(node instanceof SwTextNode))
      throw new Error(`Writer ${operation} requires a SwTextNode.`);
    this.AssertConnectedTextNode(node, operation);
    return node;
  }

  /** Rejects detached nodes before a canonical mutation. @param node - Candidate text node. @param operation - Error context. @returns Nothing. */
  private AssertConnectedTextNode(node: SwTextNode, operation: string): void {
    if (node.GetDoc() !== this.document)
      throw new Error(`Writer ${operation} node belongs to another document.`);
    if (node.GetNodes().indexOfOrUndefined(node) === undefined)
      throw new Error(`Writer ${operation} requires a connected SwTextNode.`);
  }
}

/** Splits on the native replacement newline token with the original immediate-escape rule. @param replacement - Expanded replacement string. @returns Paragraph segments. */
function tokenizeReplacement(replacement: string): string[] {
  const parts: string[] = [];
  let start = 0;
  for (
    let index = replacement.indexOf("\\n");
    index !== -1;
    index = replacement.indexOf("\\n", index + 1)
  ) {
    if (index > 0 && replacement.charCodeAt(index - 1) === 92) continue;
    parts.push(replacement.slice(start, index));
    start = index + 2;
  }
  parts.push(replacement.slice(start));
  return parts;
}

/** Builds native reset defaults for registered character/paragraph/frame items, excluding list83..87. Languages, direction and other unregistered native items remain outside this profile. @param document - Owning attribute pool. @returns Independent deletion item set. */
export function createParagraphStyleResetSet(document: SwDoc): SfxItemSet {
  const pool = document.GetAttrPool();
  const result = new SfxItemSet(pool, WRITER_TEXT_NODE_WHICH_RANGES);
  for (const [start, end] of WRITER_TEXT_NODE_WHICH_RANGES)
    for (let which = start; which <= end; which++)
      if (which < RES_PARATR_LIST_ID || which > RES_PARATR_LIST_ISCOUNTED)
        result.Put(pool.GetUserOrPoolDefaultItem(which));
  return result;
}

/** Original GetCorrPosition keeps content boundaries when present; a structural-only range chooses the actual node immediately following End, even when it too is structural. It does not search for a nearest paragraph. @param range - Original native deletion range. @returns Owned correction position. */
export function GetCorrPosition(range: SwPaM): SwPosition {
  return range.GetPoint().GetNode() instanceof SwContentNode
    ? range.GetPoint().clone()
    : range.GetMark().GetNode() instanceof SwContentNode
      ? range.GetMark().clone()
      : new SwPosition(
          range
            .End()
            .GetNode()
            .GetNodes()
            .at(range.End().GetNodeIndex() + 1),
        );
}
