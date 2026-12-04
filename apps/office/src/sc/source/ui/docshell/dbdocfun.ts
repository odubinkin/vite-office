/** @fileoverview Source database-range definition commits. */
import type { ScSortParam } from "../../core/data/sortparam";
import { SortOperation } from "../operation/SortOperation";
import type { ScRange } from "../../../inc/address";
import {
  PreprocessDBDataUpdate,
  RemoveDBHeaderFlags,
  SetDBCollection,
} from "../../core/data/document10.dbdata";
import type { ScDBCollection } from "../../core/tool/dbdata";
import { ScUndoDBData } from "../undo/undodat";
import type { ScDocShell } from "./docsh";

/** Applies modifications to the document's database definitions. */
export class ScDBDocFunc {
  /** Borrows the actual database operation owner. @param shell - Document Shell. @returns Database functions. */
  constructor(private readonly shell: ScDocShell) {}

  /** Runs the original in-place worksheet sort operation. @param param - Native source descriptor. @param record - Whether to record sort history. @returns Whether sorting completed. */
  SortTab(param: ScSortParam, record = true): boolean {
    return new SortOperation(this.shell, param, record).Run();
  }

  /** Installs the dialog collection with a single native database history action. @param names - Accepted private draft. @param removed - Areas whose header flags must be removed. @returns Nothing. */
  ModifyAllDBData(names: ScDBCollection, removed: readonly ScRange[]): void {
    const document = this.shell.GetDocument();
    for (const range of removed) RemoveDBHeaderFlags(document, range);
    const formulas = PreprocessDBDataUpdate(document);
    const action = new ScUndoDBData(document.GetDBCollection().Clone(), names.Clone(), formulas);
    SetDBCollection(document, names, formulas);
    this.shell.GetUndoManager().AddUndoAction(action);
    this.shell.SetDocumentModified();
  }
}
