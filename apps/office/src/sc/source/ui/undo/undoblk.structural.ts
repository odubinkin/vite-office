/** @fileoverview Native insertion and deletion undo for whole worksheet rows and columns. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { ScOutlineTable } from "../../core/data/olinetab";
import { ScAreaLink } from "../docshell/arealink";
import type { ScDocShell } from "../docshell/docsh";
import {
  IsColumnCommand,
  IsInsertCommand,
  ShiftCells,
  type StructuralCellCommand,
} from "../operation/StructuralEdit";
import type { ScTabViewShell } from "../inc/tabvwsh";
import {
  ApplyShiftMerges,
  RemoveShiftMerges,
  type CellMergeChange,
} from "../operation/CellShiftMerges";
import { ScRefUndoData } from "./refundo";
import { RegisterAreaLink } from "./undoblk.arealink";
import { ScSimpleUndo, ShowBlockRanges } from "./undobase";

const copyFlags = (InsertDeleteFlags.ALL | InsertDeleteFlags.NOCAPTIONS) as InsertDeleteFlags;

/** Owns deleted cell contents and structural reference state for one contiguous edit. */
export class ScUndoStructuralEdit {
  readonly refs: ScRefUndoData;
  private readonly columns: boolean;
  private readonly insert: boolean;
  private readonly content: ScDocument | undefined;
  private readonly print: ReturnType<ScDocument["CreatePrintRangeSaver"]>;
  private readonly links = new Map<ScAreaLink, ScRange>();
  private readonly outlines = new Map<number, ScOutlineTable>();
  private readonly protections = new Map<
    number,
    NonNullable<ReturnType<ScDocument["GetTabProtection"]>>
  >();

  /** Captures deleted cells and structural reference state before the structural edit. @param doc - Live workbook. @param range - Whole rows or columns. @param marks - Affected sheets. @param command - Native structural mode. @param merges - Boundary merge spans. @returns History payload. */
  constructor(
    doc: ScDocument,
    readonly range: ScRange,
    private readonly marks: ScMarkData,
    command: StructuralCellCommand,
    private readonly merges: CellMergeChange[],
  ) {
    this.columns = IsColumnCommand(command);
    this.insert = IsInsertCommand(command);
    this.refs = new ScRefUndoData(doc);
    this.refs.CaptureReferenceOwners(doc);
    this.print = doc.CreatePrintRangeSaver();
    for (const link of doc.GetDocLinkManager().getExistingLinkManager()?.GetLinks() ?? [])
      if (link instanceof ScAreaLink) this.links.set(link, new ScRange(link.GetDestArea()));
    if (!this.insert) {
      this.content = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
      this.content.InitUndoSelected(
        doc,
        marks,
        range.aStart.Row() === 0 && range.aEnd.Row() === doc.MaxRow(),
        range.aStart.Col() === 0 && range.aEnd.Col() === doc.MaxCol(),
      );
    }
    for (const tab of marks.GetSelectedTabs()) {
      const outline = doc.FetchTable(tab)?.GetOutlineTable();
      if (outline) this.outlines.set(tab, new ScOutlineTable(outline));
      const protection = doc.GetTabProtection(tab);
      if (protection) this.protections.set(tab, protection.Clone());
      if (this.content) doc.CopyToDocument(this.OnTab(tab), copyFlags, false, this.content);
    }
  }

  /** Projects the structural bounds onto one of the original sheets. @param tab - Sheet index. @returns Whole rows or columns on that sheet. */
  private OnTab(tab: number): ScRange {
    const range = new ScRange(this.range);
    range.aStart.SetTab(tab);
    range.aEnd.SetTab(tab);
    return range;
  }

  /** Replays the original operation or its inverse and restores the appropriate merge spans. @param doc - Target workbook. @param redo - Direction. @returns Nothing. */
  Apply(doc: ScDocument, redo: boolean): void {
    RemoveShiftMerges(doc, this.merges, redo);
    const shifted = ShiftCells(
      doc,
      this.range,
      this.columns,
      this.marks,
      redo ? this.insert : !this.insert,
    );
    // The native all-column undo restores the snapshot even when the inverse insertion is rejected.
    const wholeSheet =
      this.columns &&
      !redo &&
      !this.insert &&
      this.range.aStart.Row() === 0 &&
      this.range.aEnd.Row() === doc.MaxRow() &&
      this.range.aStart.Col() === 0 &&
      this.range.aEnd.Col() === doc.MaxCol();
    if (!shifted && !wholeSheet) {
      ApplyShiftMerges(doc, this.merges, redo);
      throw new Error("Unable to restore the Calc structural operation");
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
    ApplyShiftMerges(doc, this.merges, !redo);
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

/** Replays native contiguous or disjoint structural edits as one user action. */
export class ScUndoStructuralCells extends ScSimpleUndo {
  /** Takes ownership of the structural snapshots in execution order. @param edits - Applied structural operations. @param selection - Selection on the active sheet. @param command - Original whole-cell command. @param multi - Original disjoint editing path. @returns Undo action. */
  constructor(
    private readonly edits: ScUndoStructuralEdit[],
    private readonly selection: ScRange,
    readonly command: StructuralCellCommand,
    private readonly multi: boolean,
  ) {
    super();
  }

  /** Applies inverse shifts in the reverse execution order. @param shell - Workbook shell. @returns Nothing. */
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
    if (IsInsertCommand(this.command)) return;
    const tab = this.selection.aStart.Tab();
    const current = view.GetViewData().GetTabNumber();
    if (tab !== current) view.SetTabNo(tab);
    if (this.multi) return;
    if (!redo) ShowBlockRanges(view, [this.selection]);
    else view.Unmark();
  }

  /** Returns the native undo menu label. @returns Original undo caption. */
  override GetComment(): string {
    return IsInsertCommand(this.command) ? "Insert" : "Delete";
  }

  /** Releases cell and formula snapshots. @returns Nothing. */
  override Dispose(): void {
    for (const edit of this.edits) edit.Dispose();
  }
}
