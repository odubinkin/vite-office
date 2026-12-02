/** @fileoverview Implements paragraph style collection undo from pinned LibreOffice unfmco.cxx. */

import type { SwTextFormatColl, WriterParagraphStyle } from "../doc/fmtcol";
import type { SwRootFrame } from "../layout/newfrm";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwPaM, SwPosition } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { getTextFormatCollNodes, setTextFormatCollAtNode } from "../doc/docfmt";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { WRITER_TEXT_NODE_WHICH_RANGES } from "../../../inc/hintids";
import { SwpHints } from "../txtnode/ndhints";
import {
  GetUndoTextNode,
  SwUndRng,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Captured paragraph collection and direct item history for one native range node. */
interface FormatCollHistory {
  readonly index: number;
  readonly beforeStyle: WriterParagraphStyle;
  readonly beforeItems: SfxItemSet;
  readonly beforeEmptyListStyle: boolean;
  readonly beforeHints: SwpHints | undefined;
}

/** Reversible SwTextFormatColl assignment for the inclusive native paragraph range. */
export class SwUndoFormatColl extends SwUndo {
  private readonly m_rDoc: SwDoc;
  private readonly range: SwUndRng;
  private readonly history: readonly FormatCollHistory[];
  private readonly formatName: string;
  /** Captures one native range and requested collection display name. @param range - Target point/mark. @param collection - Requested collection. @param before - Cursor before formatting. @param after - Cursor after formatting. @param resetListAttrs - Native list-reset eligibility retained for redo. @param resetAllCharAttrs - Whether initial collection processing owns original hints; the flag is not retained for redo. @param layout - Layout used for the initial style targets. @returns Nothing. */
  public constructor(
    range: SwPaM,
    collection: SwTextFormatColl,
    before: SwUndoCursorState,
    after: SwUndoCursorState,
    private readonly resetListAttrs = false,
    resetAllCharAttrs = false,
    layout?: SwRootFrame,
  ) {
    super("Paragraph Style", before, after);
    this.m_rDoc = collection.GetAttrSet().GetDoc();
    this.range = new SwUndRng(range);
    this.formatName = collection.GetName();
    this.history = getTextFormatCollNodes(this.m_rDoc, range, layout).map(
      /** Captures actual per-node style/list ownership before application. @param paragraph - Selected node. @returns Original history. */
      (paragraph) => ({
        index: paragraph.GetIndex(),
        beforeStyle: paragraph.GetParagraphStyle(),
        beforeItems:
          paragraph.GetpSwAttrSet()?.Clone() ??
          new SfxItemSet(paragraph.GetDoc().GetAttrPool(), WRITER_TEXT_NODE_WHICH_RANGES),
        beforeEmptyListStyle: paragraph.IsEmptyListStyleDueToSetOutlineLevelAttr(),
        beforeHints: resetAllCharAttrs
          ? (paragraph.GetpSwpHints()?.clone() ?? new SwpHints(paragraph.GetDoc().GetAttrPool()))
          : undefined,
      }),
    );
  }

  /** Reports collection identities, marker, direct items and initial selective reset hints; exact reset has its own history. @returns Payload units. */
  public override GetPayloadSize(): number {
    return this.history.reduce(
      /** Counts retained paragraph collection/marker and item payloads. @param size - Prior total. @param entry - Captured node. @returns Total payload units. */
      (size, entry) => size + 3 + entry.beforeItems.Count() + (entry.beforeHints?.Count() ?? 0),
      0,
    );
  }

  /** Restores the original paragraph style collection. @param context - Active Writer context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc();
    for (const entry of this.history) {
      const paragraph = GetUndoTextNode(
        document,
        this.m_rDoc.GetNodes().at(entry.index) as SwTextNode,
      );
      paragraph.ChgFormatColl(document.GetTextFormatColl(entry.beforeStyle));
      paragraph.ResetAllAttr();
      if (entry.beforeItems.Count() !== 0) paragraph.SetAttr(entry.beforeItems);
      if (entry.beforeEmptyListStyle) paragraph.SetEmptyListStyleDueToSetOutlineLevelAttr();
      if (entry.beforeHints !== undefined) paragraph.SetTextHints(entry.beforeHints);
    }
  }

  /** Reapplies the paragraph style collection. @param context - Active Writer context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const document = context.GetDoc(),
      node = GetUndoTextNode(
        document,
        this.m_rDoc.GetNodes().at(this.range.m_nSttNode) as SwTextNode,
      ),
      point = new SwPosition(node, 0),
      range = new SwPaM(point);
    try {
      this.range.SetPaM(range);
      const collection = document.FindTextFormatCollByName(this.formatName);
      // SwUndoFormatColl::DoSetFormatColl omits the initial layout (WRITER-822).
      if (collection !== undefined)
        for (const paragraph of getTextFormatCollNodes(document, range))
          setTextFormatCollAtNode(paragraph, collection, this.resetListAttrs);
    } finally {
      range.Dispose();
      point.Dispose();
    }
  }
}
