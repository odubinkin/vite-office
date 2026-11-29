/** @fileoverview Native destination cell and database snapshots for out-of-place query undo. */
import { SfxHintId } from "../../../../svl/inc/hint";
import type { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { SetDBCollection } from "../../core/data/document10.dbdata";
import type { ScDBCollection, ScDBData } from "../../core/tool/dbdata";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "../view/viewfunc";
import { ScSimpleUndo } from "./undobase";

const queryFlags = (InsertDeleteFlags.CONTENTS |
  InsertDeleteFlags.ATTRIB |
  InsertDeleteFlags.NOCAPTIONS) as InsertDeleteFlags;

/** Clears the original supported attributes and contents of the fixed query destination. @param document - Workbook. @param range - Destination. @returns Nothing. */
export function DeleteQueryArea(document: ScDocument, { aStart, aEnd }: ScRange): void {
  const marks = new ScMarkData(document.GetSheetLimits());
  marks.SelectOneTable(aStart.Tab());
  document.DeleteArea(aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row(), marks, queryFlags);
}

/** Reverses the copied worksheet results and restores original database descriptors. */
export class ScUndoCopyQuery extends ScSimpleUndo {
  private snapshot: ScDocument | undefined;
  private readonly collection: ScDBCollection;
  private output: ScRange | undefined;
  private readonly anonymous = new Map<number, ScDBData | null>();

  /** Captures the fixed destination and source/destination database owners. @param doc - Live workbook. @param destination - All potentially overwritten cells. @param sourceTab - Source sheet. @param captureContents - Native destination-copy snapshot flag. @param repeat - Original native query action for Redo. @returns Undo action. */
  constructor(
    doc: ScDocument,
    private readonly destination: ScRange,
    private readonly sourceTab: number,
    private readonly captureContents: boolean,
    private readonly repeat: () => ScRange | undefined,
  ) {
    super();
    const tab = destination.aStart.Tab();
    this.collection = doc.GetDBCollection().Clone();
    for (const index of new Set([sourceTab, tab]))
      this.anonymous.set(index, doc.GetAnonymousDBData(index)?.Clone() ?? null);
    const snapshot = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    snapshot.InitUndo(doc, tab, tab, false, false);
    doc.CopyToDocument(destination, queryFlags, false, snapshot, null, false);
    this.snapshot = snapshot;
  }

  /** Drops cell capture for the original same-origin history branch after the write succeeds. @returns Nothing. */
  Commit(): void {
    if (this.captureContents) return;
    this.snapshot?.Dispose();
    this.snapshot = undefined;
  }

  /** Restores cells and descriptors before a failed operation enters user history. @param shell - Live document shell. @returns Nothing. */
  Rollback(shell: ScDocShell): void {
    this.UndoAction(shell);
  }

  /** Restores the original Undo range and database descriptors. @param shell - Live document shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    DeleteQueryArea(doc, this.destination);
    this.snapshot?.UndoToDocument(this.destination, queryFlags, false, doc);
    SetDBCollection(doc, this.collection);
    for (const [tab, data] of this.anonymous) doc.SetAnonymousDBData(tab, data?.Clone() ?? null);
    doc.BroadcastCells(this.destination, SfxHintId.ScDataChanged);
  }

  /** Reapplies the original query to live source rows. @returns Nothing. */
  protected override RedoAction(): void {
    this.output = this.repeat();
  }

  /** Restores the original source sheet on Undo and marks copied output on Redo. @param view - Active worksheet view. @param redo - History direction. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    if (redo && this.output) {
      view.MarkRange(this.output, false);
      view.SetCursor(this.output.aStart.Col(), this.output.aStart.Row());
    } else {
      view.SetTabNo(this.sourceTab);
      view.DoneBlockMode();
    }
  }

  /** Original filter Undo caption. @returns Action label. */
  override GetComment(): string {
    return "Filter";
  }

  /** Releases the destination document and detached descriptors. @returns Nothing. */
  override Dispose(): void {
    this.snapshot?.Dispose();
    this.collection.clear();
    for (const data of this.anonymous.values()) data?.Dispose();
    super.Dispose();
  }
}
