/** @fileoverview Original Calc worksheet drag-and-drop undo over the native undo document. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { AdjustBlockHeight } from "../view/viewfun2";
import type { ScRefUndoData } from "./refundo";
import { ScSimpleUndo, ShowBlockRanges } from "./undobase";

/** Native cell and attribute data copied by the represented drag operation. */
export const dragDropFlags = (InsertDeleteFlags.CONTENTS |
  InsertDeleteFlags.ATTRIB) as InsertDeleteFlags;
/** Original native drag block snapshots borrow note captions from the live drawing owner. */
export const dragDropUndoFlags = (dragDropFlags |
  InsertDeleteFlags.NOCAPTIONS) as InsertDeleteFlags;

/** Creates the original selected-table mark and block area. @param doc - Actual workbook. @param range - Native one-sheet rectangle. @returns Independent block marks. */
export function DragDropMark(doc: ScDocument, range: ScRange): ScMarkData {
  const mark = new ScMarkData(doc.GetSheetLimits());
  mark.SelectOneTable(range.aStart.Tab());
  mark.SetMarkArea(range);
  return mark;
}

/** Restores the original source and destination snapshots and replays the move or copy for redo. */
export class ScUndoDragDrop extends ScSimpleUndo {
  /** Takes ownership of the original operation's Undo document and reference state. @param source - Dragged block. @param destination - Original drop block. @param undoSource - Extended source, including merged cells. @param undoDestination - Extended destination snapshot. @param cut - Original move flag. @param undo - Owned native snapshot. @param references - Sparse original reference owner. @returns Undo action. */
  constructor(
    private readonly source: ScRange,
    private readonly destination: ScRange,
    private readonly undoSource: ScRange,
    private readonly undoDestination: ScRange,
    private readonly cut: boolean,
    private readonly undo: ScDocument,
    private readonly references: ScRefUndoData,
  ) {
    super();
  }

  /** Restores a block before publishing its data changes. @param doc - Live workbook. @param area - Snapshot range. @returns Nothing. */
  private DoUndo(doc: ScDocument, area: ScRange): void {
    const [left, top, tab, right, bottom] = area.GetVars();
    const mark = DragDropMark(doc, area);
    doc.DeleteArea(left, top, right, bottom, mark, dragDropUndoFlags);
    this.undo.CopyToDocument(area, dragDropUndoFlags, false, doc);
    doc.ExtendMergeRange(new ScRange(area), true);
    doc.RefreshAutoFilter(left, top, right, bottom, tab);
    AdjustBlockHeight(doc, mark, top, bottom);
    doc.BroadcastCells(area, SfxHintId.ScDataChanged);
  }

  /** Restores native destination then source as in original drag undo. @param shell - Document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const calc = new AutoCalcSwitch(doc, false);
    try {
      this.DoUndo(doc, this.undoDestination);
      if (this.cut) this.DoUndo(doc, this.undoSource);
      this.references.Restore(doc, true);
    } finally {
      calc.Dispose();
    }
    shell.ResolveSpilledOutputs();
  }

  /** Replays the original operation with the restored source. @param shell - Document shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.GetDocFunc().MoveBlock(this.source, this.destination.aStart, this.cut, false, true, true);
  }

  /** Uses the original STR_UNDO_MOVE or STR_UNDO_COPY label. @returns History label. */
  override GetComment(): string {
    return this.cut ? "Move" : "Copy";
  }

  /** Shows the affected native drop block. @param view - Actual worksheet view. @returns Nothing. */
  RestoreView(view: ScTabViewShell): void {
    ShowBlockRanges(view, [this.destination]);
  }

  /** Provides the native destination bounds to the browser history bridge. @returns A copy of the drop range. */
  getAffectedRange(): ScRange {
    return new ScRange(this.destination);
  }

  /** Releases native snapshot resources. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
    this.references.Dispose();
  }
}
