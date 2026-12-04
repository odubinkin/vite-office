/** @fileoverview Native Autofill history for the simple directional fill branch. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import {
  FillCmd,
  type FillDir,
  type FillSeriesOptions,
  InsertDeleteFlags,
} from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { Fill, SetFillStart } from "../../core/data/documen3";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../view/tabvwsh4";
import { ScSimpleUndo, ShowBlockRanges } from "./undobase";

/** Retains the native affected block and its original source strip. */
export class ScUndoAutoFill extends ScSimpleUndo {
  /** Stores the argument values and owns the snapshot. @param area - Whole filled block. @param source - Original source edge. @param marks - Captured worksheet selection. @param count - Extent outside source. @param direction - Native fill direction. @param undo - Owned undo document. @param series - Additional sequence options if set. @returns History action. */
  constructor(
    private readonly area: ScRange,
    private readonly source: ScRange,
    private readonly marks: ScMarkData,
    private readonly count: number,
    private readonly direction: FillDir,
    private readonly undo: ScDocument,
    private readonly series?: FillSeriesOptions,
  ) {
    super();
  }

  /** Restores each marked sheet and broadcasts the restored block. @param shell - Workbook owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    for (const tab of this.marks) {
      if (tab >= doc.GetTableCount()) break;
      const range = new ScRange(this.area);
      range.aStart.SetTab(tab);
      range.aEnd.SetTab(tab);
      doc
        .FetchTable(tab)
        ?.DeleteArea(
          range.aStart.Col(),
          range.aStart.Row(),
          range.aEnd.Col(),
          range.aEnd.Row(),
          InsertDeleteFlags.AUTOFILL,
        );
      this.undo.CopyToDocument(range, InsertDeleteFlags.AUTOFILL, false, doc);
      doc.BroadcastCells(range, SfxHintId.ScDataChanged);
      doc.ExtendMerge(
        range.aStart.Col(),
        range.aStart.Row(),
        [range.aEnd.Col()],
        [range.aEnd.Row()],
        tab,
        true,
      );
    }
    shell.GetDocFunc().AdjustRowHeight(this.area, true, true);
  }

  /** Replays the source directional fill with the captured marks. @param shell - Workbook owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    if (this.series) SetFillStart(doc, this.source, this.series);
    const lists =
      this.series?.command === FillCmd.FILL_AUTO ? shell.GetAppOptions().GetUserList() : undefined;
    Fill.call(doc, this.source, this.marks, this.count, this.direction, this.series, lists);
    shell.GetDocFunc().AdjustRowHeight(this.area, true, true);
  }

  /** Restores the native block selection for Autofill history. @param view - Active worksheet view. @returns Nothing. */
  RestoreView(view: ScTabViewShell): void {
    ShowBlockRanges(view, [this.area]);
  }

  /** Fills the current block in the recorded direction. @param view - Active worksheet view. @returns Whether filled. */
  Repeat(view: ScTabViewShell): boolean {
    return this.series && this.series.command !== FillCmd.FILL_SIMPLE
      ? view.FillSeries(this.series)
      : view.FillSimple(this.direction);
  }

  /** Original simple/series fill history caption. @returns Undo text. */
  override GetComment(): string {
    return "Fill";
  }

  /** Releases the owned snapshot. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
  }
}
