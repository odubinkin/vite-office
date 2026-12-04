/** @fileoverview Native insertion and deletion undo for whole worksheet rows. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { ScOutlineTable } from "../../core/data/olinetab";
import { ScAreaLink } from "../docshell/arealink";
import type { ScDocShell } from "../docshell/docsh";
import type { RowCellCommand } from "../operation/RowCellsOperation";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ApplyRowMerges, RemoveRowMerges, type RowMergeChange } from "../operation/RowMerges";
import { ScRefUndoData } from "./refundo";
import { RegisterAreaLink } from "./undoblk.arealink";
import { ScSimpleUndo, ShowBlockRanges } from "./undobase";

const copyFlags = (InsertDeleteFlags.ALL | InsertDeleteFlags.NOCAPTIONS) as InsertDeleteFlags;

/** Applies the document's structural row entry points with the operation's exact sheet mask. @param doc - Workbook. @param range - Row interval. @param marks - Affected sheets. @param insert - Structural direction. @param refs - Sparse original formula owner. @returns Whether the operation could complete. */
export function ShiftRows(
  doc: ScDocument,
  range: ScRange,
  marks: ScMarkData,
  insert: boolean,
  refs?: ScDocument,
): boolean {
  const first = range.aStart.Row();
  const count = range.aEnd.Row() - first + 1;
  if (insert) return doc.InsertRow(0, 0, doc.MaxCol(), 0, first, count, refs, marks);
  doc.DeleteRow(0, 0, doc.MaxCol(), 0, first, count, refs, null, marks);
  return true;
}

/** Owns native row contents and structural reference state for one contiguous edit. */
export class ScUndoRowEdit {
  readonly refs: ScRefUndoData;
  private readonly content: ScDocument | undefined;
  private readonly print: ReturnType<ScDocument["CreatePrintRangeSaver"]>;
  private readonly links = new Map<ScAreaLink, ScRange>();
  private readonly outlines = new Map<number, ScOutlineTable>();
  private readonly protections = new Map<
    number,
    NonNullable<ReturnType<ScDocument["GetTabProtection"]>>
  >();

  /** Captures the transient row and reference state before the structural edit. @param doc - Live workbook. @param range - Whole rows. @param marks - Affected sheets. @param insert - Whether inserting. @param merges - Boundary merge spans. @returns History payload. */
  constructor(
    doc: ScDocument,
    readonly range: ScRange,
    private readonly marks: ScMarkData,
    private readonly insert: boolean,
    private readonly merges: RowMergeChange[],
  ) {
    this.refs = new ScRefUndoData(doc);
    this.refs.CaptureReferenceOwners(doc);
    this.print = doc.CreatePrintRangeSaver();
    for (const link of doc.GetDocLinkManager().getExistingLinkManager()?.GetLinks() ?? [])
      if (link instanceof ScAreaLink) this.links.set(link, new ScRange(link.GetDestArea()));
    if (!insert) {
      this.content = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
      this.content.InitUndoSelected(doc, marks, false, true);
    }
    for (const tab of marks.GetSelectedTabs()) {
      const outline = doc.FetchTable(tab)?.GetOutlineTable();
      if (outline) this.outlines.set(tab, new ScOutlineTable(outline));
      const protection = doc.GetTabProtection(tab);
      if (protection) this.protections.set(tab, protection.Clone());
      if (this.content) doc.CopyToDocument(this.OnTab(tab), copyFlags, false, this.content);
    }
  }

  /** Projects the row bounds onto one of the original sheets. @param tab - Sheet index. @returns Whole rows on that sheet. */
  private OnTab(tab: number): ScRange {
    const range = new ScRange(this.range);
    range.aStart.SetTab(tab);
    range.aEnd.SetTab(tab);
    return range;
  }

  /** Replays the original operation or its inverse and restores the appropriate merge spans. @param doc - Target workbook. @param redo - Direction. @returns Nothing. */
  Apply(doc: ScDocument, redo: boolean): void {
    RemoveRowMerges(doc, this.merges, redo);
    if (!ShiftRows(doc, this.range, this.marks, redo ? this.insert : !this.insert)) {
      ApplyRowMerges(doc, this.merges, redo);
      throw new Error("Unable to restore the Calc row operation");
    }
    if (!redo) {
      for (const tab of this.marks.GetSelectedTabs()) {
        this.content?.CopyToDocument(this.OnTab(tab), copyFlags, false, doc);
        const outline = this.outlines.get(tab);
        doc.FetchTable(tab)?.SetOutlineTable(outline && new ScOutlineTable(outline));
        const protection = this.protections.get(tab);
        if (protection) doc.SetTabProtection(tab, protection.Clone());
      }
      this.refs.Restore(doc, true);
      doc.RestorePrintRanges(this.print);
      this.RestoreAreaLinks(doc);
    }
    ApplyRowMerges(doc, this.merges, !redo);
  }

  /** Restores linked destinations and their original collision precedence. @param doc - Live workbook. @returns Nothing. */
  private RestoreAreaLinks(doc: ScDocument): void {
    if (!this.links.size) return;
    const manager = doc.GetLinkManager();
    const current = manager.GetLinks().filter(
      /** Selects only Calc area links. @param link - Registered client. @returns Whether it owns a worksheet destination. */
      (link) => link instanceof ScAreaLink,
    );
    const original = [...this.links.keys()];
    const changed =
      original.length !== current.length ||
      original.some(
        /** Checks original registration order. @param link - Saved client. @param index - Registration position. @returns Whether the registered client differs. */
        (link, index) => current[index] !== link,
      );
    if (changed) for (const link of current) manager.Remove(link);
    for (const [link, range] of this.links) {
      link.SetDestArea(range);
      if (changed) RegisterAreaLink(doc, link);
    }
  }

  /** Releases detached content and formula documents. @returns Nothing. */
  Dispose(): void {
    this.refs.Dispose();
    this.content?.Dispose();
  }
}

/** Replays native contiguous or disjoint row edits as one user action. */
export class ScUndoRows extends ScSimpleUndo {
  /** Takes ownership of the row snapshots in execution order. @param edits - Applied row operations. @param selection - Selection on the active sheet. @param command - Original whole-row command. @param multi - Original disjoint row path. @returns Undo action. */
  constructor(
    private readonly edits: ScUndoRowEdit[],
    private readonly selection: ScRange,
    readonly command: RowCellCommand,
    private readonly multi: boolean,
  ) {
    super();
  }

  /** Applies inverse row shifts in the reverse execution order. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    for (let index = this.edits.length - 1; index >= 0; --index)
      this.edits[index]?.Apply(shell.GetDocument(), false);
    shell.ResolveSpilledOutputs();
  }

  /** Reapplies the structural shifts in their original order. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    for (const edit of this.edits) edit.Apply(shell.GetDocument(), true);
    shell.ResolveSpilledOutputs();
  }

  /** Restores the structural action's affected block. @param view - Active workbook view. @param redo - History direction. @returns Nothing. */
  RestoreView(view: ScTabViewShell, redo: boolean): void {
    if (this.command !== "Rows") return;
    const tab = this.selection.aStart.Tab();
    const current = view.GetViewData().GetTabNumber();
    if (tab !== current) view.SetTabNo(tab);
    if (this.multi) return;
    if (!redo) ShowBlockRanges(view, [this.selection]);
    else {
      view.Unmark();
      view.SetCursor(this.selection.aStart.Col(), this.selection.aStart.Row());
    }
  }

  /** Returns the native undo menu label. @returns Original undo caption. */
  override GetComment(): string {
    return this.command === "Rows" ? "Delete" : "Insert";
  }

  /** Releases row and formula snapshots. @returns Nothing. */
  override Dispose(): void {
    for (const edit of this.edits) edit.Dispose();
  }
}
