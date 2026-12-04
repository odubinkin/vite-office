/** @fileoverview Native out-of-place ScDBDocFunc query operation for fixed result ranges. */
import { ScAddress, ScRange } from "../../../inc/address";
import { ScMF } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import { STR_DB_LOCAL_NONAME } from "../../../inc/globalnames";
import { CellAttributeHolder } from "../../core/data/patattr";
import { CopyData } from "../../core/data/table2.copydata";
import { CanQuery, CreateQueryPredicate } from "../../core/data/table3.query";
import { ScDBData, ScDBDataPortion } from "../../core/tool/dbdata";
import type { ScQueryParam } from "../../core/tool/queryparam";
import type { ScDocShell } from "../docshell/docsh";
import { DeleteQueryArea, ScUndoCopyQuery } from "../undo/undodat.copyquery";
import { ApplyFilterQuery, HasColHeader } from "../view/dbfunc.autofilter";

/** Runs the original fixed destination query and its workbook history. */
export class QueryOperation {
  private readonly source: ScRange;
  private readonly destination: ScRange;
  private readonly sameOrigin: boolean;

  /** Captures the native source and maximum destination rectangle. @param shell - Owning Calc shell. @param query - Original typed query. @param advancedSource - Original criteria reference, if any. @returns Query operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly query: ScQueryParam,
    private readonly advancedSource: ScRange | null = null,
  ) {
    const { nCol1, nRow1, nCol2, nRow2, nTab, nDestCol, nDestRow, nDestTab } = query;
    this.source = new ScRange(nCol1, nRow1, nTab, nCol2, nRow2, nTab);
    this.destination = new ScRange(
      nDestCol,
      nDestRow,
      nDestTab,
      nDestCol + nCol2 - nCol1,
      nDestRow + nRow2 - nRow1,
      nDestTab,
    );
    this.sameOrigin = this.source.aStart.equals(this.destination.aStart);
  }

  /** Validates the fixed output sheet and block before touching the workbook. @returns Whether it can be used. */
  CanCopy(): boolean {
    const doc = this.shell.GetDocument();
    const { aStart, aEnd } = this.destination;
    if (
      !CanQuery(this.query) ||
      !doc.IsBlockEditable(aStart.Tab(), aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row())
    ) {
      this.shell.ErrorMessage("The filter results cannot be copied to that range");
      return false;
    }
    if (this.GetDestination()?.IsDoSize()) {
      this.shell.ErrorMessage(
        "The destination database range requires inserting or deleting cells",
      );
      return false;
    }
    return true;
  }

  /** Finds the original destination database that starts at the copied cell. @returns Existing target when applicable. */
  private GetDestination(): ScDBData | undefined {
    if (this.sameOrigin) return;
    return (
      this.shell
        .GetDocument()
        .GetDBCollection()
        .GetDBAtCursor(this.destination.aStart, ScDBDataPortion.TOP_LEFT) ?? undefined
    );
  }

  /** Captures native Undo and executes the out-of-place filter. @param database - Live source database. @param record - Whether to add the original copy query action. @returns Copied output rectangle. */
  Run(database: ScDBData, record = true): ScRange {
    const doc = this.shell.GetDocument();
    const previous = database.GetQueryParam();
    if (this.query.bDestPers && previous.bInplace && previous.entries.length)
      ApplyFilterQuery(this.shell, database);
    const { aStart, aEnd } = this.destination;
    const old = this.GetDestination()?.GetArea();
    const affected = new ScRange(
      aStart.Col(),
      aStart.Row(),
      aStart.Tab(),
      Math.max(aEnd.Col(), old?.aEnd.Col() ?? 0),
      Math.max(aEnd.Row(), old?.aEnd.Row() ?? 0),
      aEnd.Tab(),
    );
    const undo = new ScUndoCopyQuery(
      doc,
      affected,
      this.query.nTab,
      !this.sameOrigin,
      /** Replays the source query at the original destination. @returns Copied rectangle, if the source exists. */ () => {
        const { aStart: start, aEnd: end } = this.source;
        const source = doc
          .GetDBCollection()
          .GetDBAtArea(start.Tab(), start.Col(), start.Row(), end.Col(), end.Row());
        if (source) return this.Copy(source);
      },
    );
    try {
      const output = this.Copy(database);
      if (record) {
        this.shell.GetUndoManager().AddUndoAction(undo);
        undo.Commit();
      } else undo.Dispose();
      this.shell.SetDocumentModified();
      return output;
    } catch (error) {
      undo.Rollback(this.shell);
      undo.Dispose();
      throw error;
    }
  }

  /** Copies the native header and matching rows and updates target metadata. @param database - Source owner. @returns Actual result bounds. */
  private Copy(database: ScDBData): ScRange {
    const doc = this.shell.GetDocument();
    const query = this.query;
    const target = this.GetDestination();
    const destinationPatterns = target?.IsKeepFmt() ? this.GetDestinationPatterns(doc, target) : [];
    const { aStart, aEnd } = this.destination;
    const from = new ScAddress(this.source.aStart);
    const to = new ScAddress(aStart);
    const header = Number(query.bHasHeader);
    let out = aStart.Row();
    try {
      if (target) DeleteQueryArea(doc, target.GetArea());
      const matches = CreateQueryPredicate(doc, query);
      for (let row = query.nRow1; row <= query.nRow2; row++) {
        if (row >= query.nRow1 + header && !matches(row)) continue;
        from.SetRow(row);
        to.SetRow(out);
        CopyData(doc, from, query.nCol2, to);
        for (const [offset, patterns] of destinationPatterns.entries()) {
          const pattern = patterns[header && out === aStart.Row() ? 0 : header];
          if (pattern) doc.SetPattern(aStart.Col() + offset, out, aStart.Tab(), pattern);
        }
        out++;
      }
      if (query.bDestPers) {
        database.SetQueryParam(query);
        database.SetAdvancedQuerySource(this.advancedSource);
        database.SetHeader(query.bHasHeader);
      }
      const output = new ScRange(
        aStart.Col(),
        aStart.Row(),
        aStart.Tab(),
        aEnd.Col(),
        Math.max(out - 1, aStart.Row()),
        aStart.Tab(),
      );
      if (!this.sameOrigin) {
        if (target) target.SetArea(output);
        else {
          const result = new ScDBData(STR_DB_LOCAL_NONAME, output, true, HasColHeader(doc, output));
          if (doc.GetAnonymousDBData(aStart.Tab())?.HasAutoFilter())
            doc.GetDBCollection().getAnonDBs().insert(result);
          else doc.SetAnonymousDBData(aStart.Tab(), result);
        }
        doc.RemoveFlagsTab(
          aStart.Col(),
          aStart.Row(),
          aEnd.Col(),
          aStart.Row(),
          aStart.Tab(),
          ScMF.Auto,
        );
      }
      doc.SetSubTotalCellsDirty(output);
      return output;
    } finally {
      for (const row of destinationPatterns) for (const pattern of row) pattern.Dispose();
    }
  }

  /** Retains the destination's first header and data patterns for the Keep Formatting option. @param doc - Workbook. @param target - Existing target. @returns Owned patterns indexed by column. */
  private GetDestinationPatterns(doc: ScDocument, target: ScDBData): CellAttributeHolder[][] {
    const { aStart, aEnd } = target.GetArea();
    const patterns: CellAttributeHolder[][] = [];
    for (let col = aStart.Col(); col <= Math.min(aEnd.Col(), this.destination.aEnd.Col()); col++) {
      const position = new ScAddress(col, aStart.Row(), aStart.Tab());
      const header = new CellAttributeHolder(doc.GetPattern(position));
      if (this.query.bHasHeader) {
        position.SetRow(aStart.Row() + 1);
        patterns.push([header, new CellAttributeHolder(doc.GetPattern(position))]);
      } else patterns.push([header]);
    }
    return patterns;
  }
}
