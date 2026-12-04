/** @fileoverview Original Calc Duplicate Records dialog settings and checklist model. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRefFlags, type ScRange } from "../../../inc/address";
import type { ScAppOptions, ScDuplicateRecordsOptions } from "../../../inc/appoptio";
import type { ScDocument } from "../../../inc/document";

/** Original Duplicate Records request returned by the source dialog. */
export interface DuplicatesResponse extends ScDuplicateRecordsOptions {
  readonly vEntries: readonly number[];
}

/** Owns the native checklist and the three persisted form settings. */
export class ScDuplicateRecordsDlg {
  options: ScDuplicateRecordsOptions;
  entries: string[] = [];
  selected = new Set<number>();
  all: boolean | "mixed" = true;

  /** Initializes the form from office-wide settings and database header metadata. @param doc - Active workbook. @param range - Source range. @param app - Application profile owner. @returns Original dialog model. */
  constructor(
    private readonly doc: ScDocument,
    readonly range: ScRange,
    private readonly app: ScAppOptions,
  ) {
    const [left, top, tab, right, bottom] = range.GetVars();
    const database = doc.GetDBCollection().GetDBAtArea(tab, left, top, right, bottom);
    const options = app.GetDuplicateRecordsOptions();
    this.options = {
      ...options,
      bIncludesHeaders: database?.HasHeader() ?? options.bIncludesHeaders,
    };
    this.SetDialogData(true);
  }

  /** Rebuilds the native labels and their checked state. @param checked - Original checklist initialization. @returns Nothing. */
  private SetDialogData(checked: boolean): void {
    const { bDuplicateRows, bIncludesHeaders } = this.options;
    const [left, top, tab, right, bottom] = this.range.GetVars();
    const count = bDuplicateRows ? right - left + 1 : bottom - top + 1;
    this.entries = [];
    this.selected = new Set();
    for (let i = 0; i < count; ++i) {
      const position = new ScAddress(
        bDuplicateRows ? left + i : left,
        bDuplicateRows ? top : top + i,
        tab,
      );
      if (!bIncludesHeaders && !bDuplicateRows) this.entries.push(String(top + i + 1));
      else {
        const label = bIncludesHeaders
          ? this.doc.GetRefCellValue(position).getString(this.doc)
          : position.Format(ScRefFlags.COL_VALID, this.doc);
        try {
          this.entries.push(text(label));
        } finally {
          label.dispose();
        }
      }
      if (checked) this.selected.add(i);
    }
  }

  /** Sets a source radio or header option and rebuilds affected entries. @param option - Original option field. @param value - Checked state. @returns Nothing. */
  SetOption(option: keyof ScDuplicateRecordsOptions, value: boolean): void {
    this.options = { ...this.options, [option]: value };
    if (option !== "bRemove") this.SetDialogData(true);
  }

  /** Applies the original All checkbox to the checklist. @param checked - New checkbox value. @returns Nothing. */
  CheckAll(checked: boolean): void {
    this.all = checked;
    this.SetDialogData(checked);
  }

  /** Toggles a single field and refreshes the original tri-state indicator. @param index - Original field position. @param checked - New checkbox value. @returns Nothing. */
  Check(index: number, checked: boolean): void {
    if (checked) this.selected.add(index);
    else this.selected.delete(index);
    this.all =
      this.selected.size === this.entries.length
        ? true
        : this.selected.size === 0
          ? false
          : "mixed";
  }

  /** Produces the selected native field indexes in document order. @returns Original command data. */
  Accept(): DuplicatesResponse {
    return {
      ...this.options,
      vEntries: [...this.selected].sort(
        /** Orders field positions as in the original checklist iteration. @param a - Field index. @param b - Other field index. @returns Numeric order. */
        (a, b) => a - b,
      ),
    };
  }

  /** Commits original dialog options on completion or cancellation. @returns Nothing. */
  Dispose(): void {
    this.app.SetDuplicateRecordsOptions(this.options);
  }
}
