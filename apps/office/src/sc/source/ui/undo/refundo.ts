/** @fileoverview Reference state retained by the native cut-paste operation. */
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { ScTabRefUndoData } from "./refundo.tables";
import { ScDetOpList } from "../../core/tool/detdata";

/** Owns the sparse changed formula documents and the represented native reference owners. */
export class ScRefUndoData {
  readonly original: ScDocument;
  private readonly moved: ScDocument;
  private oldDetective: ScDetOpList | undefined;
  private newDetective: ScDetOpList | undefined;
  private tabState: ScTabRefUndoData | undefined;

  /** Creates old/new reference documents without copying unrelated workbook cells. @param doc - Live destination workbook. @returns Reference action payload. */
  constructor(doc: ScDocument) {
    this.original = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    this.moved = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    this.original.InitUndo(doc, 0, doc.GetTableCount() - 1);
    this.moved.InitUndo(doc, 0, doc.GetTableCount() - 1);
    this.CaptureFormats(doc, this.original);
    const detective = doc.GetDetOpList();
    if (detective?.Count()) this.oldDetective = new ScDetOpList(detective);
  }

  /** Captures the original name, database, label and validation owners. @param doc - Live workbook. @returns Nothing. */
  CaptureReferenceOwners(doc: ScDocument): void {
    this.tabState = new ScTabRefUndoData(doc);
  }

  /** Captures original reference owners and surviving sparse formulas before sheet deletion. @param doc - Live workbook. @param removed - Sheets saved in the separate contents document. @returns Nothing. */
  CaptureDeleteReferences(doc: ScDocument, removed: ReadonlySet<number>): void {
    this.CaptureReferenceOwners(doc);
    for (let tab = 0; tab < doc.GetTableCount(); tab++) {
      if (removed.has(tab)) continue;
      const area = new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab);
      doc.CopyToDocument(area, InsertDeleteFlags.FORMULA, false, this.original, null, false);
    }
  }

  /** Captures post-move references only at positions saved by UpdateReference. @param doc - Live workbook. @returns Nothing. */
  CaptureMovedReferences(doc: ScDocument): void {
    for (const address of this.UpdatedPositions())
      doc.CopyToDocument(new ScRange(address), InsertDeleteFlags.FORMULA, false, this.moved);
    this.CaptureFormats(doc, this.moved);
    const detective = doc.GetDetOpList();
    if (detective && this.oldDetective?.equals(detective)) this.oldDetective = undefined;
    else if (detective?.Count()) this.newDetective = new ScDetOpList(detective);
  }

  /** Restores formula code outside the paste destination and the original Detective operation anchors. @param doc - Live workbook. @param undo - Whether to restore the original state. @returns Nothing. */
  Restore(doc: ScDocument, undo: boolean): void {
    if (undo) this.tabState?.Restore(doc);
    const source = undo ? this.original : this.moved;
    for (const address of this.UpdatedPositions())
      source.CopyToDocument(new ScRange(address), InsertDeleteFlags.FORMULA, false, doc);
    for (let tab = 0; tab < source.GetTableCount(); tab++) {
      const sheet = doc.FetchTable(tab);
      const list = source.FetchTable(tab)?.GetCondFormList();
      if (sheet && list && (!list.empty() || !sheet.GetCondFormList().empty()))
        sheet.SetCondFormList(list.Clone(doc));
    }
    const detective = undo ? this.oldDetective : this.newDetective;
    if (detective) doc.SetDetOpList(new ScDetOpList(detective));
  }

  /** Preserves sheet-owned format metadata changed by paste and reference updates. @param doc - Live workbook. @param snapshot - Target undo document. @returns Nothing. */
  private CaptureFormats(doc: ScDocument, snapshot: ScDocument): void {
    for (let tab = 0; tab < doc.GetTableCount(); tab++) {
      const list = doc.FetchTable(tab)?.GetCondFormList();
      if (list && !list.empty()) snapshot.FetchTable(tab)?.SetCondFormList(list.Clone(snapshot));
    }
  }

  /** Walks the sparse original reference undo cells in sheet order. @returns Modified formula positions. */
  private *UpdatedPositions(): IterableIterator<ScAddress> {
    for (let tab = 0; tab < this.original.GetTableCount(); tab++) {
      const iter = new ScHorizontalCellIterator(
        this.original,
        tab,
        0,
        0,
        this.original.MaxCol(),
        this.original.MaxRow(),
      );
      const col: [number] = [0],
        row: [number] = [0];
      for (let cell = iter.GetNext(col, row); cell; cell = iter.GetNext(col, row))
        if (cell.getFormula()) yield new ScAddress(col[0], row[0], tab);
    }
  }

  /** Releases the owned formula snapshots. @returns Nothing. */
  Dispose(): void {
    this.tabState?.Dispose();
    this.original.Dispose();
    this.moved.Dispose();
  }
}
