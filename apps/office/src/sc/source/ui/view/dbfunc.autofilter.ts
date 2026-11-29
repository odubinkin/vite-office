/** @fileoverview Calc AutoFilter command state and source range resolution. */
import { ScAddress, ScRange } from "../../../inc/address";
import { ScMergeFlagAttr, ScMF } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import { CellType, ScQueryConnect, ScQueryOp } from "../../../inc/global";
import { STR_DB_LOCAL_NONAME } from "../../../inc/globalnames";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import { ScTableProtectionOption } from "../../../inc/tabprotection";
import { SearchParam } from "../../../../unotools/source/i18n/textsearch";
import { ScDBData } from "../../core/tool/dbdata";
import { CanQuery } from "../../core/data/table3.query";
import type {
  ScDBQueryColorItem,
  ScQueryParam,
  ScQueryParamEntry,
} from "../../core/tool/queryparam";
import { ScMarkType } from "../inc/viewdata";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoAutoFilter, ScUndoQuery } from "../undo/undodat.filter";
import type { ScViewFunc } from "./viewfunc";

/** Original filter slots and their separate effects on buttons and criteria. */
export type ScAutoFilterCommand = "toggle" | "hide" | "remove" | "clear";

/** Describes the resolved filter range before any changes to document state. */
export interface ScAutoFilterRange {
  readonly area: ScRange;
  readonly database: ScDBData | null;
  readonly header: boolean;
  readonly buttons: boolean;
}

/** Checks whether protected sheets admit AutoFilter commands. @param doc - Workbook. @param tab - Sheet. @returns Whether filter interactions are allowed. */
export function CanUseAutoFilter(doc: ScDocument, tab: number): boolean {
  const protection = doc.GetTabProtection(tab);
  return (
    !protection?.isProtected() || protection.isOptionEnabled(ScTableProtectionOption.AUTOFILTER)
  );
}

/** Checks the actual AutoFilter cell attribute. @param doc - Workbook. @param position - Header cell. @returns Whether it has a button. */
export function HasAutoFilterButton(doc: ScDocument, position: ScAddress): boolean {
  const flags = doc.GetPattern(position)?.GetItem(ATTR_MERGE_FLAG);
  return flags instanceof ScMergeFlagAttr && flags.HasAutoFilter();
}

/** Checks all source header flags for the range. @param doc - Workbook. @param area - Database bounds. @returns Whether every button is shown. */
function HasAutoFilterButtons(doc: ScDocument, { aStart, aEnd }: ScRange): boolean {
  for (let col = aStart.Col(); col <= aEnd.Col(); col++)
    if (!HasAutoFilterButton(doc, new ScAddress(col, aStart.Row(), aStart.Tab()))) return false;
  return true;
}

/** Returns a detected column header, which has text above at least one nontext value. @param doc - Workbook. @param area - Actual data. @returns Whether the first row is a header. */
export function HasColHeader(doc: ScDocument, { aStart, aEnd }: ScRange): boolean {
  if (aStart.Row() === aEnd.Row()) return false;
  let header = false;
  for (let col = aStart.Col(); col <= aEnd.Col(); col++) {
    const first = doc.GetCellType(new ScAddress(col, aStart.Row(), aStart.Tab()));
    if (first !== CellType.CELLTYPE_STRING && first !== CellType.CELLTYPE_EDIT) return false;
    const second = doc.GetCellType(new ScAddress(col, aStart.Row() + 1, aStart.Tab()));
    if (second !== CellType.CELLTYPE_STRING && second !== CellType.CELLTYPE_EDIT) header = true;
  }
  return header;
}

/** Resolves the source named definition or the contiguous sheet-local range. @param view - Active view. @returns Candidate range and whether to replace the anonymous owner. */
export function GetAutoFilterRange(view: ScViewFunc): ScAutoFilterRange | undefined {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const marked = new ScRange();
  const mark = data.GetSimpleArea(marked);
  if (mark !== ScMarkType.SC_MARK_SIMPLE && mark !== ScMarkType.SC_MARK_SIMPLE_FILTERED) return;
  const { aStart, aEnd } = marked;
  const tab = aStart.Tab();
  const firstCol: [number] = [aStart.Col()];
  const firstRow: [number] = [aStart.Row()];
  const lastCol: [number] = [aEnd.Col()];
  const lastRow: [number] = [aEnd.Row()];
  const marks = data.GetMarkData();
  const onlyDown = aStart.Row() === aEnd.Row() && (marks.IsMarked() || marks.IsMultiMarked());
  const selected = aStart.Row() !== aEnd.Row();
  if (selected || onlyDown)
    doc.ShrinkToUsedDataArea(
      [false],
      tab,
      firstCol,
      firstRow,
      lastCol,
      lastRow,
      true,
      false,
      false,
    );
  const collection = doc.GetDBCollection();
  const start = new ScAddress(firstCol[0], firstRow[0], tab);
  const database =
    collection.GetDBAtArea(tab, firstCol[0], firstRow[0], lastCol[0], lastRow[0]) ??
    collection.GetDBNearCursor(start);
  if (!selected && !(database && database.GetName() !== STR_DB_LOCAL_NONAME))
    doc.GetDataArea(tab, firstCol, firstRow, lastCol, lastRow, false, onlyDown);
  const area = new ScRange(firstCol[0], firstRow[0], tab, lastCol[0], lastRow[0], tab);
  const previous = database?.GetArea();
  const use =
    previous &&
    database &&
    (selected
      ? previous.equals(area)
      : database.GetName() !== STR_DB_LOCAL_NONAME ||
        (previous.aStart.equals(area.aStart) && previous.aEnd.Col() === area.aEnd.Col()));
  const target = use ? database : null;
  const bounds = target?.GetName() !== STR_DB_LOCAL_NONAME && previous && use ? previous : area;
  const prior = doc.GetAnonymousDBData(tab);
  const oldArea = prior?.GetArea();
  const header =
    target?.GetQueryParam().bHasHeader ??
    (HasColHeader(doc, bounds) ||
      Boolean(
        prior?.GetQueryParam().bHasHeader &&
        oldArea &&
        oldArea.aStart.Row() === bounds.aStart.Row() &&
        bounds.aStart.Col() <= oldArea.aEnd.Row() &&
        oldArea.aStart.Row() <= bounds.aEnd.Col(),
      ));
  return { area: bounds, database: target, header, buttons: HasAutoFilterButtons(doc, bounds) };
}

/** Resolves the active range for hide, remove or clear, honoring a matching rectangle for remove. @param view - Current view. @param command - Command type. @returns Borrowed database and active column. */
function GetFilterTarget(view: ScViewFunc, command: ScAutoFilterCommand) {
  const data = view.GetViewData();
  const collection = data.GetDocument().GetDBCollection();
  const cursor = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
  const selection = new ScRange();
  const selected = data.GetSimpleArea(selection) === ScMarkType.SC_MARK_SIMPLE;
  const { aStart, aEnd } = selection;
  const database =
    command !== "clear" && selected && !aStart.equals(aEnd)
      ? collection.GetDBAtArea(aStart.Tab(), aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row())
      : collection.GetDBAtCursor(cursor);
  return { database, column: cursor.Col() };
}

/** Reads the original toggle and supported filtering eligibility. @param view - Active native view. @param command - Requested slot. @returns Enabled and checked state. */
export function GetAutoFilterState(
  view: ScViewFunc,
  command: ScAutoFilterCommand,
): { enabled: boolean; checked?: boolean } {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const cursor = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
  if (command !== "remove" && !CanUseAutoFilter(doc, data.CurrentTabForData()))
    return { enabled: false };
  const owner = doc.GetDBCollection().GetDBAtCursor(cursor);
  const checked = Boolean(
    owner?.GetQueryParam().bHasHeader && HasAutoFilterButtons(doc, owner.GetArea()),
  );
  if (command === "toggle") {
    const marked = data.GetSimpleArea(new ScRange());
    return {
      enabled:
        marked === ScMarkType.SC_MARK_SIMPLE || marked === ScMarkType.SC_MARK_SIMPLE_FILTERED,
      checked,
    };
  }
  const { database, column } = GetFilterTarget(view, command);
  if (!database) return { enabled: false };
  if (command === "hide") return { enabled: checked };
  const query = database.GetQueryParam();
  return {
    enabled:
      command === "remove"
        ? !!query.entries.length
        : checked &&
          query.entries.some(
            /** Checks criteria for the current field. @param entry - Query field. @returns Match. */ (
              entry,
            ) => entry.nField === column,
          ),
  };
}

/** Applies the native descriptor and adds its row-state history. @param shell - Live document shell. @param database - Owned range. @param field - Changed column or undefined for every criterion. @param entry - Replacement criterion or removal. @returns Whether applied. */
export function ApplyFilterQuery(
  shell: ScDocShell,
  database: ScDBData,
  field?: number,
  entry?: ScQueryParamEntry,
): boolean {
  const query = database.GetQueryParam();
  const entries =
    field === undefined
      ? []
      : query.entries.filter(
          /** Retains criteria in other fields. @param criterion - Source entry. @returns Whether to keep it. */ (
            criterion,
          ) => criterion.nField !== field,
        );
  if (entry) entries.push(entry);
  query.entries.splice(0, query.entries.length, ...entries);
  query.bDuplicate = true;
  query.bInplace = true;
  if (field !== undefined) {
    query.eSearchType = SearchParam.SearchType.Normal;
    query.bCaseSens = false;
  } else if (!entries.length) query.eSearchType = SearchParam.SearchType.Normal;
  return ApplyQueryParam(shell, database, query);
}

/** Sets or removes a native AutoFilter color without resetting unrelated options on selection. @param shell - Live workbook shell. @param database - Filter range. @param field - Changed column. @param color - Selected color operand. @returns Whether applied. */
export function ApplyColorFilter(
  shell: ScDocShell,
  database: ScDBData,
  field: number,
  color: ScDBQueryColorItem,
): boolean {
  const query = database.GetQueryParam();
  const index = query.entries.findIndex(
    /** Finds the first active entry for the source column. @param entry - Query field. @returns Whether matched. */ (
      entry,
    ) => entry.nField === field,
  );
  const previous = query.entries[index]?.items[0];
  if (previous?.type === color.type && previous.value.equals(color.value))
    return ApplyFilterQuery(shell, database, field);
  query.entries[index < 0 ? query.entries.length : index] = FilterEntry(field, [color]);
  return ApplyQueryParam(shell, database, query);
}

/** Executes an in-place native query and records its original history action. @param shell - Workbook shell. @param database - Bound database range. @param query - Accepted output of the filter dialog. @param advancedSource - Original criteria range, if any. @returns Whether applied. */
export function ApplyQueryParam(
  shell: ScDocShell,
  database: ScDBData,
  query: ScQueryParam,
  advancedSource: ScRange | null = null,
): boolean {
  if (!query.bInplace || !CanQuery(query)) return false;
  const action = new ScUndoQuery(shell.GetDocument(), database, query, advancedSource);
  action.RedoWithContext(shell);
  shell.GetUndoManager().AddUndoAction(action);
  shell.SetDocumentModified();
  return true;
}

/** Adopts a discovered database range, replacing an older anonymous owner when necessary. @param doc - Workbook. @param range - Resolved range. @param header - Initial header flag. @param retainAutoFilter - Uses an anonymous temporary owner outside an existing AutoFilter range. @returns Database descriptor. */
export function AdoptFilterRange(
  doc: ScDocument,
  range: ScAutoFilterRange,
  header: boolean,
  retainAutoFilter = false,
): ScDBData {
  const tab = range.area.aStart.Tab();
  let database = range.database;
  if (!database) {
    const previous = doc.GetAnonymousDBData(tab);
    if (retainAutoFilter && previous?.HasAutoFilter()) {
      const temporary = new ScDBData(STR_DB_LOCAL_NONAME, range.area, true, header);
      doc.GetDBCollection().getAnonDBs().insert(temporary);
      return temporary;
    }
    if (previous) {
      const old = previous.GetArea();
      doc.RemoveFlagsTab(
        old.aStart.Col(),
        old.aStart.Row(),
        old.aEnd.Col(),
        old.aStart.Row(),
        tab,
        ScMF.Auto,
      );
    }
    database = new ScDBData(STR_DB_LOCAL_NONAME, range.area, true, header);
    doc.SetAnonymousDBData(tab, database);
  } else if (database.GetName() === STR_DB_LOCAL_NONAME) database.SetArea(range.area);
  return database;
}

/** Applies the original toggle or Hide action. @param shell - Live shell. @param range - Resolved range. @param header - Whether the first row supplies labels. @returns Whether applied. */
export function ToggleAutoFilter(
  shell: ScDocShell,
  range: ScAutoFilterRange,
  header: boolean,
): boolean {
  const doc = shell.GetDocument();
  const { aStart, aEnd } = range.area;
  const tab = aStart.Tab();
  if (!range.buttons && doc.IsBlockEmpty(aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row(), tab)) {
    shell.ErrorMessage("AutoFilter not possible");
    return false;
  }
  const database = AdoptFilterRange(doc, range, header);
  database.SetByRow(true);
  database.SetHeader(header);
  const manager = shell.GetUndoManager();
  if (range.buttons) manager.EnterListAction("Filter");
  try {
    setAutoFilter(shell, database, !range.buttons);
    if (range.buttons) ApplyFilterQuery(shell, database);
  } finally {
    if (range.buttons) manager.LeaveListAction();
  }
  return true;
}

/** Executes Hide, Remove Filter or Clear Filter through the separate native paths. @param view - Active view. @param shell - Live shell. @param command - Requested action. @returns Whether applied. */
export function ExecuteAutoFilter(
  view: ScViewFunc,
  shell: ScDocShell,
  command: Exclude<ScAutoFilterCommand, "toggle">,
): boolean {
  const { database, column } = GetFilterTarget(view, command);
  if (!database) return false;
  if (command === "hide") {
    setAutoFilter(shell, database, false);
    return true;
  }
  return ApplyFilterQuery(shell, database, command === "clear" ? column : undefined);
}

/** Sets filter flags and attaches the native toolbar history action. @param shell - Live document shell. @param database - Existing range. @param show - New button visibility. @returns Nothing. */
function setAutoFilter(shell: ScDocShell, database: ScDBData, show: boolean): void {
  const action = new ScUndoAutoFilter(database, show);
  action.RedoWithContext(shell);
  shell.GetUndoManager().AddUndoAction(action);
  shell.SetDocumentModified();
}

/** Builds the original first-column set or explicit empty condition. @param column - Worksheet column. @param items - Selected values. @param empty - Optional empty/nonempty criterion. @returns Native query entry. */
export function FilterEntry(
  column: number,
  items: ScQueryParamEntry["items"],
  empty?: boolean,
): ScQueryParamEntry {
  return {
    nField: column,
    eOp: ScQueryOp.SC_EQUAL,
    eConnect: ScQueryConnect.SC_AND,
    items,
    ...(empty === undefined ? {} : { empty }),
  };
}
