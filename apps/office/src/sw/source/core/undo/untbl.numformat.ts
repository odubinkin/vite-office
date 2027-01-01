/** @fileoverview Native table number-format history from untbl.cxx. */
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RES_BOXATR_FORMAT, RES_BOXATR_FORMULA, RES_BOXATR_VALUE } from "../../../inc/hintids";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import type { Color } from "../../../../tools/inc/color";
import { getSwDefaultTextFormat, SwTableBoxNumFormat, SwTableBoxValue } from "../attr/cellatr";
import type { SwTableBox } from "../table/swtable";
import { FindNumTextNode } from "../table/swtable.numformat";
import { SwContentIndex } from "../bastyp/index";
import { SwHistory } from "./rolbck";
import { SwUndo, type SwUndoCursorState, type SwUndoRedoContext } from "./undobj";

/** Records the original cell attributes and text history before applying a number format. */
export class SwUndoTableNumFormat extends SwUndo {
  private readonly start: number;
  private readonly attrs: SfxItemSet;
  private readonly accepted: SfxItemSet | undefined;
  private recognizedFormat = getSwDefaultTextFormat();
  private recognizedValue = 0;
  private readonly paragraphIndex: number | undefined;
  private readonly oldText: string;
  private readonly history = new SwHistory();
  private readonly numberColor: Color | undefined;
  private readonly userColor: Color | undefined;

  /** Identifies explicit box formatting separately from automatic number recognition. @returns Whether a cell command supplied items. */
  public get explicitFormat(): boolean {
    return this.accepted !== undefined;
  }

  /** Captures cell item and paragraph state using native history. @param box - Original box. @param items - Number format request. @param cursor - Live shell selection. @param afterDeletion - Undo must remove the calculated value before restoring deleted text. @returns Nothing. */
  public constructor(
    box: SwTableBox,
    items: SfxItemSet | undefined,
    cursor: SwUndoCursorState,
    private readonly afterDeletion = false,
  ) {
    super("Number Format", cursor, cursor);
    this.start = box.GetSttIdx();
    this.attrs = box.GetFrameFormat().GetAttrSet().Clone();
    this.accepted = items?.Clone();
    const paragraph = FindNumTextNode(box, items === undefined);
    this.paragraphIndex = paragraph?.GetIndex();
    this.oldText = paragraph?.GetText() ?? "";
    this.numberColor = box.GetSaveNumFormatColor();
    this.userColor = box.GetSaveUserColor();
    if (paragraph) {
      const index = paragraph.GetIndex();
      this.history.CopyAttr(paragraph.GetpSwpHints(), index, 0, this.oldText.length, true);
      const direct = paragraph.GetpSwAttrSet();
      if (direct) this.history.CopyFormatAttr(direct, index);
    }
  }

  /** Retains the detected key and value before the prior cell format is considered. @param format - Detected format key. @param value - Recognized number. @returns Nothing. */
  public SetNumFormat(format: number, value: number): void {
    this.recognizedFormat = format;
    this.recognizedValue = value;
  }

  /** Recreates the original cell format and restores the retained numeric paragraph. @param context - Active document history. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const box = doc.GetNodes().at(this.start).GetTableBox();
    if (!box) return;
    const frame = doc.MakeTableBoxFormat();
    frame.SetFormatAttrSet(this.attrs);
    box.ChgFrameFormat(frame);
    box.SetSaveNumFormatColor(this.numberColor);
    box.SetSaveUserColor(this.userColor);
    const node =
      this.paragraphIndex === undefined
        ? undefined
        : doc.GetNodes().at(this.paragraphIndex).GetTextNode();
    if (!node) return;
    node.ResetAllAttr();
    if (node.GetpSwpHints() && this.oldText) node.ClearSwpHintsArr(true);
    if (node.GetText() !== this.oldText && (this.oldText || this.afterDeletion)) {
      const start = new SwContentIndex(node);
      try {
        node.ReplaceText(start, node.Len(), this.oldText);
      } finally {
        start.Dispose();
      }
    }
    const end = this.history.GetTmpEnd();
    this.history.TmpRollback(doc, 0);
    this.history.SetTmpEnd(end);
  }

  /** Replays the original requested box items and their format notifications. @param context - Active document history. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const box = doc.GetNodes().at(this.start).GetTableBox();
    if (!box) return;
    const frame = box.ClaimFrameFormat();
    if (!this.accepted && this.recognizedFormat === getSwDefaultTextFormat()) {
      frame.SetFormatAttr(new SwTableBoxNumFormat());
      frame.ResetFormatAttr(RES_BOXATR_FORMAT, RES_BOXATR_VALUE);
      return;
    }
    const items =
      this.accepted ?? new SfxItemSet(doc.GetAttrPool(), [[RES_BOXATR_FORMAT, RES_BOXATR_VALUE]]);
    if (!this.accepted) {
      items.Put(new SwTableBoxNumFormat(this.recognizedFormat));
      items.Put(new SwTableBoxValue(this.recognizedValue));
    }
    frame.LockModify();
    try {
      for (const which of [RES_BOXATR_FORMULA, RES_BOXATR_FORMAT, RES_BOXATR_VALUE])
        if (!items.GetItemIfSet(which, false)) frame.ResetFormatAttr(which);
    } finally {
      frame.UnlockModify();
    }
    const redlines = doc.GetIDocumentRedlineAccess();
    const flags = redlines.GetRedlineFlags();
    redlines.SetRedlineFlags(flags & ~RedlineFlags.Ignore);
    try {
      frame.SetFormatAttrSet(items);
    } finally {
      redlines.SetRedlineFlags(flags);
      if (!this.accepted) items.Dispose();
    }
    if (this.accepted?.GetItemIfSet(RES_BOXATR_FORMULA, false))
      doc
        .getIDocumentFieldsAccess()
        .UpdateTableFields(box.GetStartNode()?.FindTableNode()?.GetTable());
  }

  /** Releases the original saved items and text history. @returns Nothing. */
  public override Dispose(): void {
    this.history.Dispose();
    this.attrs.Dispose();
    this.accepted?.Dispose();
    super.Dispose();
  }
}
