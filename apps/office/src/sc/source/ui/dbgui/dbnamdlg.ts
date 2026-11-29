/** @fileoverview Native Define Database Range child dialog state. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import { STR_DB_LOCAL_NONAME } from "../../../inc/globalnames";
import type { ScDocument } from "../../../inc/document";
import { ScDBData, type ScDBCollection } from "../../core/tool/dbdata";
import { ScRangeData } from "../../core/tool/rangenam";
import type { ScViewData } from "../inc/viewdata";
import { FormatNameReference } from "../namedlg/namedefdlg";

/** Values retained by the original Options group. */
export interface ScDBNameOptions {
  header: boolean;
  totals: boolean;
  resize: boolean;
  keepFormatting: boolean;
  stripData: boolean;
}

/** Original option order and column-label default. */
const firstOptions = {
  header: true,
  totals: false,
  resize: true,
  keepFormatting: true,
  stripData: false,
};
const emptyOptions = { ...firstOptions, resize: false, keepFormatting: false };

/** Owns the original private database draft until OK. */
export class ScDbNameDlg {
  readonly document: ScDocument;
  readonly collection: ScDBCollection;
  readonly removed: ScRange[] = [];
  name = "";
  assignment: string;
  options = { ...firstOptions };
  private savedAssignment: string;
  private savedOptions = { ...firstOptions };
  private selected: ScDBData | undefined;

  /** Seeds the assignment with the current selection or edits an exact existing definition. @param view - Current sheet marks. @returns Dialog model. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.collection = this.document.GetDBCollection().Clone();
    const area = new ScRange();
    view.GetSimpleArea(area);
    this.assignment = this.savedAssignment = FormatNameReference(this.document, area);
    const match = [...this.collection.getNamedDBs()].find(
      /** Matches the whole marked area before preselecting the name. @param entry - Owned definition. @returns Whether it matches. */ (
        entry,
      ) => entry.GetArea().equals(area),
    );
    if (match) this.SetName(match.GetName());
  }

  /** Returns the source sorted name list. @returns Named ranges. */
  Names(): string[] {
    return Array.from(
      this.collection.getNamedDBs(),
      /** Reads the original name. @param entry - Named definition. @returns Display name. */ (
        entry,
      ) => entry.GetName(),
    );
  }

  /** Updates the name entry and switches between the saved new definition and an existing definition. @param name - Editor text. @returns Nothing. */
  SetName(name: string): void {
    if (this.name === name) return;
    const next = this.collection.getNamedDBs().findByUpperName(name.toUpperCase());
    const exact = next?.GetName() === name ? next : undefined;
    if (exact && !this.selected) {
      this.savedAssignment = this.assignment;
      this.savedOptions = { ...this.options };
    }
    if (exact) {
      this.assignment = FormatNameReference(this.document, exact.GetArea());
      const query = exact.GetQueryParam();
      this.options = {
        header: query.bHasHeader,
        totals: query.bHasTotals,
        resize: exact.IsDoSize(),
        keepFormatting: exact.IsKeepFmt(),
        stripData: exact.IsStripData(),
      };
    } else if (this.selected) {
      this.assignment = this.savedAssignment;
      this.options = { ...this.savedOptions };
    }
    this.selected = exact;
    this.name = name;
  }

  /** Checks whether the draft currently edits an existing range. @returns Existing definition or undefined. */
  GetSelected(): ScDBData | undefined {
    return this.selected;
  }

  /** Stores the reference field's edited text in the draft. @param value - Reference expression. @returns Nothing. */
  SetAssignment(value: string): void {
    this.assignment = value;
  }

  /** Edits one native database range flag. @param option - Options checkbox. @param value - Checked state. @returns Nothing. */
  SetOption(option: keyof ScDBNameOptions, value: boolean): void {
    this.options[option] = value;
  }

  /** Uses the sheet-picked reference with native absolute 3D syntax. @param range - Grid selection. @returns Nothing. */
  SetReference(range: ScRange): void {
    this.assignment = FormatNameReference(this.document, range);
  }

  /** Adds or updates the active definition and resets the controls. @returns The original invalid field, if any. */
  Add(): "name" | "assignment" | undefined {
    const name = this.name.replace(/^ +| +$/g, "");
    if (!name || !this.assignment) return;
    if (ScRangeData.IsNameValid(name, this.document) !== "valid" || name === STR_DB_LOCAL_NONAME)
      return "name";
    const range = new ScRange();
    const value = unicode(this.assignment);
    try {
      const details = new ScAddress.Details(this.document.GetAddressConvention());
      if (!(range.ParseAny(value, this.document, details) & ScRefFlags.VALID)) return "assignment";
    } finally {
      value.dispose();
    }
    const named = this.collection.getNamedDBs();
    let entry = named.findByUpperName(name.toUpperCase());
    if (entry) {
      entry.MoveTo(range);
      entry.SetByRow(true);
      entry.SetHeader(this.options.header);
      entry.SetTotals(this.options.totals);
    } else {
      entry = new ScDBData(name, range, true, this.options.header, this.options.totals);
      if (!named.insert(entry)) {
        entry.Dispose();
        return "name";
      }
    }
    entry.SetDoSize(this.options.resize);
    entry.SetKeepFmt(this.options.keepFormatting);
    entry.SetStripData(this.options.stripData);
    this.Reset();
  }

  /** Removes the confirmed entry and remembers its previous header area. @returns Nothing. */
  Remove(): void {
    if (!this.selected) return;
    this.removed.push(this.selected.GetArea());
    this.collection.getNamedDBs().erase(this.selected);
    this.Reset();
  }

  /** Resets the dialog after Add or Remove. @returns Nothing. */
  private Reset(): void {
    this.name = "";
    this.assignment = this.savedAssignment = "";
    this.options = { ...emptyOptions };
    this.savedOptions = { ...emptyOptions };
    this.selected = undefined;
  }

  /** Releases the uncommitted draft after the child closes. @returns Nothing. */
  Dispose(): void {
    this.collection.clear();
  }
}
