/** @fileoverview Native Calc Data Form bounds, record fields and control transitions. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewData } from "../inc/viewdata";
import { DataFormPutData } from "../view/viewfun3.dataform";

export const MAX_DATAFORM_COLS = 32;
const MAX_DATAFORM_ROWS = 32000;

/** Native field fragment, with the edit's initial saved empty value. */
export interface ScDataFormFragment {
  readonly column: number;
  readonly label: string;
  value: string;
}

/** Resolves the original workbook display string and releases the scalar result. @param doc - Workbook. @param col - Column. @param row - Row. @param tab - Sheet. @returns Form field label or edit value. */
function GetString(doc: ScDocument, col: number, row: number, tab: number): string {
  const value = doc.GetString(col, row, tab);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Owns the original bounds, record navigation and transient field edits. */
export class ScDataFormDlg {
  readonly document: ScDocument;
  readonly entries: readonly (ScDataFormFragment | undefined)[];
  readonly tab: number;
  readonly firstCol: number;
  readonly lastCol: number;
  readonly firstRow: number;
  private current: number;
  private lastRow: number;
  private upper: number;
  private restoreEnabled = false;

  /** Seeds fields from the original explicit marks or a cursor-discovered data region. @param shell - Workbook shell. @param view - Active sheet view. @param range - Native simple area captured by the command. @returns Data Form model. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly view: ScViewData,
    range: ScRange,
  ) {
    const doc = view.GetDocument();
    this.document = doc;
    this.tab = view.CurrentTabForData();
    let [left, top, , right, bottom] = range.GetVars();
    if (left === right && top === bottom) {
      for (let i = 0; i < MAX_DATAFORM_COLS; ++i) {
        ++right;
        if (!GetString(doc, right, top, this.tab) && doc.GetColWidth(right, this.tab)) {
          --right;
          break;
        }
      }
      for (let i = 0; i < MAX_DATAFORM_COLS && left > 0; ++i) {
        --left;
        if (!GetString(doc, left, top, this.tab) && doc.GetColWidth(right, this.tab)) {
          ++left;
          break;
        }
      }
      for (let i = 0; i < MAX_DATAFORM_COLS && !doc.GetColWidth(left, this.tab); ++i) ++left;
      right = Math.max(right, left);
      for (let i = 0; i < MAX_DATAFORM_ROWS; ++i) {
        ++bottom;
        if (!GetString(doc, left, bottom, this.tab)) {
          --bottom;
          break;
        }
      }
      for (let i = 0; i < MAX_DATAFORM_ROWS && top > 0; ++i) {
        --top;
        if (!GetString(doc, left, top, this.tab)) {
          ++top;
          break;
        }
      }
      bottom = Math.max(bottom, top);
    }
    this.firstCol = left;
    this.lastCol = right;
    this.firstRow = top;
    this.lastRow = bottom;
    this.current = top + 1;
    this.upper = bottom - top;
    const entries: (ScDataFormFragment | undefined)[] = [];
    for (let col = left; col <= right; ++col)
      entries.push(
        doc.GetColWidth(col, this.tab)
          ? { column: col, label: GetString(doc, col, top, this.tab), value: "" }
          : undefined,
      );
    this.entries = entries;
    this.FillCtrls();
  }

  /** Returns the original existing-record or new-record caption. @returns Status label. */
  GetLabel(): string {
    return this.CanNext()
      ? this.current - this.firstRow + " / " + (this.lastRow - this.firstRow)
      : "New Record";
  }

  /** Returns the source scrollbar offset. @returns Record offset. */
  GetOffset(): number {
    return this.current - this.firstRow - 1;
  }

  /** Returns the scrollbar's original upper position after the page size. @returns Inclusive maximum position. */
  GetUpper(): number {
    return this.upper;
  }

  /** Checks whether an existing record can advance or be deleted. @returns Next and Delete sensitivity. */
  CanNext(): boolean {
    return this.current <= this.lastRow;
  }

  /** Checks whether the previous record exists. @returns Previous sensitivity. */
  CanPrev(): boolean {
    return this.current !== this.firstRow + 1;
  }

  /** Checks the original restore button latch. @returns Restore sensitivity. */
  CanRestore(): boolean {
    return this.restoreEnabled;
  }

  /** Updates the draft through the original modify callback. @param index - Field position within the source region. @param value - Browser edit text. @returns Nothing. */
  Edit(index: number, value: string): void {
    const entry = this.entries[index];
    if (!entry) return;
    entry.value = value;
    if (value) this.restoreEnabled = true;
  }

  /** Loads the source values without changing the restore button state. @returns Nothing. */
  FillCtrls(): void {
    for (const entry of this.entries)
      if (entry)
        entry.value = this.CanNext()
          ? GetString(this.document, entry.column, this.current, this.tab)
          : "";
  }

  /** Scrolls to a record using the original positional mapping. @param offset - Slider offset. @returns Nothing. */
  Scroll(offset: number): void {
    this.current = this.firstRow + Math.min(Math.max(offset, 0), this.upper) + 1;
    this.UpdateRecord();
  }

  /** Moves to the previous record and restores its stored field values. @returns Nothing. */
  Previous(): void {
    if (this.current > this.firstRow + 1) --this.current;
    this.UpdateRecord();
  }

  /** Moves to the next existing record or the empty new-record position. @returns Nothing. */
  Next(): void {
    if (this.CanNext()) ++this.current;
    this.UpdateRecord();
  }

  /** Writes the current record when any visible field is nonempty and then advances. @returns Whether worksheet data changed. */
  New(): boolean {
    const values = this.entries.map(
      /** Reads the visible field text at its source offset. @param entry - Native fragment. @returns Text or absent hidden field. */
      (entry) => entry?.value,
    );
    if (
      !values.some(Boolean) ||
      !DataFormPutData(this.shell, this.view, this.current, this.firstCol, values)
    )
      return false;
    ++this.current;
    if (this.current >= this.lastRow + 2) {
      ++this.lastRow;
      this.upper = this.lastRow - this.firstRow;
    }
    this.UpdateRecord();
    return true;
  }

  /** Deletes the current record by shifting the original selected columns and clears native history. @returns Whether a row shifted. */
  Delete(): boolean {
    if (!this.CanNext()) return false;
    const range = new ScRange(
      this.firstCol,
      this.current,
      this.tab,
      this.lastCol,
      this.current,
      this.tab,
    );
    this.document.DeleteRow(range);
    --this.lastRow;
    this.shell.GetUndoManager().Clear();
    this.UpdateRecord();
    this.shell.ResolveSpilledOutputs();
    this.shell.SetDocumentModified();
    return true;
  }

  /** Applies the original record-change reset and reloads its controls. @returns Nothing. */
  private UpdateRecord(): void {
    this.restoreEnabled = false;
    this.FillCtrls();
  }
}
