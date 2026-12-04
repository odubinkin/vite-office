/** @fileoverview Original consolidation snapshot and replay from Calc undodat.cxx. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags as F } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { ScConsolidateParam } from "../../core/data/global2";
import { ScOutlineTable } from "../../core/data/olinetab";
import type { ScDBData } from "../../core/tool/dbdata";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ScSimpleUndo } from "./undobase";

/** Retains original output cells and, for linked data, whole-row and formula state. */
export class ScUndoConsolidate extends ScSimpleUndo {
  private readonly snapshot = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  private readonly param: ScConsolidateParam;
  private readonly previousOutline: ScOutlineTable | undefined;
  private readonly previousData: ScDBData | undefined;
  private readonly restoreArea: ScRange;

  /** Captures the original ranges before consolidating. @param doc - Live document. @param area - Native undo bounds. @param param - Consolidation request. @param insertCount - Number of linked detail rows. @param previous - Existing destination database range. @returns Undo action. */
  constructor(
    doc: ScDocument,
    area: ScRange,
    param: Readonly<ScConsolidateParam>,
    private readonly insertCount: number,
    previous: ScDBData | null,
  ) {
    super();
    this.param = new ScConsolidateParam(param);
    this.previousData = previous?.Clone();
    const tab = param.nTab;
    const outline = doc.FetchTable(tab)?.GetOutlineTable();
    this.restoreArea = new ScRange(area);
    if (param.bReferenceData) {
      this.previousOutline = outline && new ScOutlineTable(outline);
      this.snapshot.InitUndo(doc, 0, doc.GetTableCount() - 1, false, true);
      doc.CopyToDocument(
        new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab),
        F.NONE,
        false,
        this.snapshot,
      );
      doc.CopyToDocument(
        new ScRange(0, 0, 0, doc.MaxCol(), doc.MaxRow(), doc.GetTableCount() - 1),
        F.FORMULA,
        false,
        this.snapshot,
      );
      this.restoreArea.aStart.SetCol(0);
      this.restoreArea.aEnd.SetCol(doc.MaxCol());
    } else this.snapshot.InitUndo(doc, tab, tab);
    doc.CopyToDocument(this.restoreArea, F.ALL, false, this.snapshot);
    if (previous) doc.CopyToDocument(previous.GetArea(), F.ALL, false, this.snapshot);
  }

  /** Restores original cells, row outline, formula references and the named output definition. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const tab = this.param.nTab;
    const sheet = doc.FetchTable(tab);
    if (!sheet) return;
    const calc = new AutoCalcSwitch(doc, false);
    try {
      if (this.param.bReferenceData) {
        if (this.insertCount)
          doc.DeleteRow(0, tab, doc.MaxCol(), tab, this.restoreArea.aStart.Row(), this.insertCount);
        sheet.SetOutlineTable(this.previousOutline && new ScOutlineTable(this.previousOutline));
        this.snapshot.CopyToDocument(
          new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab),
          F.NONE,
          false,
          doc,
        );
      }
      this.RestoreCells(doc, this.restoreArea, this.param.bReferenceData);
      if (this.previousData) {
        this.RestoreCells(doc, this.previousData.GetArea(), false);
        const named = doc.GetDBCollection().getNamedDBs();
        const current = named.findByUpperName(this.previousData.GetUpperName());
        if (current) {
          named.erase(current);
          named.insert(this.previousData.Clone());
        }
      }
    } finally {
      calc.Dispose();
    }
    shell.ResolveSpilledOutputs();
  }

  /** Restores the original area with or without off-sheet formula references. @param doc - Live workbook. @param area - Original output region. @param linked - Linked output path. @returns Nothing. */
  private RestoreCells(doc: ScDocument, area: ScRange, linked: boolean): void {
    const [left, top, tab, right, bottom] = area.GetVars();
    doc.FetchTable(tab)?.DeleteArea(left, top, right, bottom, F.ALL);
    if (linked) this.snapshot.UndoToDocument(left, top, tab, right, bottom, tab, F.ALL, false, doc);
    else this.snapshot.CopyToDocument(area, F.ALL, false, doc);
    doc.BroadcastCells(area, SfxHintId.ScDataChanged);
  }

  /** Replays the request against the current source data. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    shell.DoConsolidate(this.param, false);
  }

  /** Brings the destination sheet into view after Undo and Redo. @param view - Active view. @returns Nothing. */
  RestoreView(view: ScTabViewShell): void {
    if (view.GetViewData().GetTabNumber() !== this.param.nTab) view.SetTabNo(this.param.nTab);
  }

  /** Returns the original history label. @returns Consolidation action label. */
  override GetComment(): string {
    return "Consolidate";
  }

  /** Releases original copied cell and formula state. @returns Nothing. */
  override Dispose(): void {
    this.snapshot.Dispose();
  }
}
