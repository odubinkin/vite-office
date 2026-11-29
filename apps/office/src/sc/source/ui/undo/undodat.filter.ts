/** @fileoverview Native AutoFilter header and query history actions from undodat.cxx. */
import { ScRange } from "../../../inc/address";
import { ScMF } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import { STR_DB_LOCAL_NONAME } from "../../../inc/globalnames";
import { Query } from "../../core/data/table3.query";
import type { ScDBData } from "../../core/tool/dbdata";
import type { ScQueryParam } from "../../core/tool/queryparam";
import type { ScDocShell } from "../docshell/docsh";
import { ScSimpleUndo } from "./undobase";

/** Finds a history action's current database owner after collection replacement. @param doc - Live document. @param area - Original range. @param name - Stored database name. @returns Current definition. */
function GetDatabase(doc: ScDocument, area: ScRange, name: string): ScDBData | null {
  const { aStart, aEnd } = area;
  const collection = doc.GetDBCollection();
  const atArea = collection.GetDBAtArea(
    aStart.Tab(),
    aStart.Col(),
    aStart.Row(),
    aEnd.Col(),
    aEnd.Row(),
  );
  if (name === STR_DB_LOCAL_NONAME) {
    const local = doc.GetAnonymousDBData(aStart.Tab());
    return local?.GetArea().equals(area) ? local : (atArea ?? local);
  }
  return collection.getNamedDBs().findByUpperName(name.toUpperCase()) ?? atArea;
}

/** Replays the native AutoFilter flag and header cell attributes. */
export class ScUndoAutoFilter extends ScSimpleUndo {
  private readonly area: ScRange;
  private readonly name: string;

  /** Captures the original range and the command's button visibility. @param database - Document-owned database. @param show - Whether the command shows buttons. @returns History action. */
  constructor(
    database: ScDBData,
    private readonly show: boolean,
  ) {
    super();
    this.area = database.GetArea();
    this.name = database.GetName();
  }

  /** Applies original AutoFilter state and merge flags. @param shell - Document shell. @param show - Whether buttons are displayed. @returns Nothing. */
  private DoChange(shell: ScDocShell, show: boolean): void {
    const doc = shell.GetDocument();
    const data = GetDatabase(doc, this.area, this.name);
    if (!data) return;
    const { aStart, aEnd } = data.GetArea();
    const apply = show ? doc.ApplyFlagsTab : doc.RemoveFlagsTab;
    data.SetAutoFilter(show);
    apply.call(doc, aStart.Col(), aStart.Row(), aEnd.Col(), aStart.Row(), aStart.Tab(), ScMF.Auto);
    doc.FetchTable(aStart.Tab())?.SetStreamValid(false);
  }

  /** Restores the prior AutoFilter button state. @param shell - Live document. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, !this.show);
  }

  /** Replays button visibility only. @param shell - Live document. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.show);
  }

  /** Returns the original history label. @returns Action label. */
  override GetComment(): string {
    return "Filter";
  }
}

/** Source worksheet visibility run preserved with the query Undo state. */
type Visibility = readonly [first: number, last: number, hidden: boolean, filtered: boolean];

/** Restores the query descriptor and its original hidden and filtered row spans. */
export class ScUndoQuery extends ScSimpleUndo {
  private readonly area: ScRange;
  private readonly name: string;
  private readonly before: ScQueryParam;
  private readonly source: ScRange | null;
  private readonly previous: Visibility[] = [];

  /** Captures the old filter flags and criteria before querying the sheet. @param doc - Live workbook. @param database - Original range. @param after - Accepted query descriptor. @param advancedSource - New criteria reference. @returns History action. */
  constructor(
    doc: ScDocument,
    database: ScDBData,
    private readonly after: ScQueryParam,
    private readonly advancedSource: ScRange | null = null,
  ) {
    super();
    this.area = database.GetArea();
    this.name = database.GetName();
    this.before = database.GetQueryParam();
    this.source = database.GetAdvancedQuerySource();
    for (let row = after.nRow1 + Number(after.bHasHeader); row <= after.nRow2;) {
      const endHidden: [number] = [row];
      const endFiltered: [number] = [row];
      const hidden = doc.RowHidden(row, after.nTab, undefined, endHidden);
      const filtered = doc.RowFiltered(row, after.nTab, undefined, endFiltered);
      const end = Math.min(after.nRow2, endHidden[0], endFiltered[0]);
      this.previous.push([row, end, hidden, filtered]);
      row = end + 1;
    }
  }

  /** Restores original row state and query parameters. @param shell - Live document. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const database = GetDatabase(doc, this.area, this.name);
    if (!database) return;
    database.SetHeader(this.before.bHasHeader);
    database.SetQueryParam(this.before);
    database.SetAdvancedQuerySource(this.source);
    for (const [first, last, hidden, filtered] of this.previous) {
      doc.SetRowHidden(first, last, this.before.nTab, hidden);
      doc.SetRowFiltered(first, last, this.before.nTab, filtered);
    }
    doc.FetchTable(this.before.nTab)?.SetStreamValid(false);
    doc.FetchTable(this.before.nTab)?.InvalidatePageBreaks();
    doc.SetSubTotalCellsDirty(this.area);
  }

  /** Reapplies the accepted in-place filter with the live worksheet values. @param shell - Live document. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const database = GetDatabase(doc, this.area, this.name);
    if (!database || !Query(doc, this.after)) return;
    database.SetHeader(this.after.bHasHeader);
    database.SetQueryParam(this.after);
    database.SetAdvancedQuerySource(this.advancedSource);
    doc.SetSubTotalCellsDirty(this.area);
  }

  /** Uses the source Filter history caption. @returns Action label. */
  override GetComment(): string {
    return "Filter";
  }
}
