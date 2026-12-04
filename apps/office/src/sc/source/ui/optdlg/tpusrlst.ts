/** @fileoverview Original ScTpUserLists draft controls and copying lists from worksheet text. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { ScRangeUtil } from "../../../inc/rangeutl";
import { ScUserList } from "../../../inc/userlist";
import { ScCellFormat } from "../../core/tool/cellform";
import { ScUserListItem } from "../app/uiitems.userlist";

/** Copies a rectangle into one list per selected axis. */
export type SortListOrientation = "columns" | "rows";

/** Parsed source area and the normalized reference used by the original Copy button. */
export interface SortListCopy {
  readonly range: ScRange;
  readonly text: string;
}

/** Native draft mode determines the visible New/Discard and Add/Modify commands. */
type Mode = "idle" | "new" | "modify";

/** Turns editing or copied text into the original comma-delimited list string. @param entries - Multiline source text. @returns Canonical list. */
function MakeListStr(entries: string): string {
  return entries
    .split("\n")
    .map(
      /** Trims original U+0020 spaces from either end of each line. @param entry - Source entry. @returns Trimmed line. */
      (entry) => entry.replace(/^ +| +$/gu, ""),
    )
    .join(",")
    .replace(/^,+|,+$/gu, "")
    .replace(/,{2,}/gu, ",");
}

/** Owns the native temporary list copy while the Options tree is open. */
export class ScTpUserLists {
  private lists: ScUserList;
  private copyDone = false;
  private copyBlocked = false;
  private readonly selectedSource: string;
  mode: Mode = "idle";
  selected = -1;
  entries = "";
  copyFrom: string;

  /** Takes the source values and captures the original worksheet selection. @param initial - Native typed option item. @param doc - Reference workbook. @param current - Active sheet. @param area - Captured initial range. @returns Sort Lists draft. */
  constructor(
    private readonly initial: ScUserListItem,
    private readonly doc: ScDocument,
    private readonly current: number,
    area: ScRange,
  ) {
    this.lists = new ScUserList(initial.GetUserList() ?? true);
    const source = area.Format(
      doc,
      ScRefFlags.RANGE_ABS_3D,
      new ScAddress.Details(doc.GetAddressConvention()),
    );
    try {
      this.selectedSource = this.copyFrom = text(source);
    } finally {
      source.dispose();
    }
    this.Select(0);
  }

  /** Enumerates the original list-box values. @returns Ordered entries. */
  GetLists(): readonly string[] {
    return Array.from(
      this.lists,
      /** Formats the original stored string in the list box. @param row - Native list. @returns List label. */
      (row) => row.GetString(),
    );
  }

  /** Selects the native entry and updates its multiline display. @param index - Positional list index. @returns Nothing. */
  Select(index: number): void {
    const row = this.lists.At(index);
    this.selected = row ? index : -1;
    this.entries = "";
    if (row)
      for (let token = 0; token < row.GetSubCount(); ++token)
        this.entries += (token ? "\n" : "") + row.GetSubStr(token);
  }

  /** Begins original New mode while retaining the previous selection for Discard. @returns Nothing. */
  New(): void {
    this.mode = "new";
    this.entries = "";
  }

  /** Updates the entries widget and activates original Modify mode, when applicable. @param value - Browser text widget. @returns Nothing. */
  SetEntries(value: string): void {
    this.entries = value;
    this.copyBlocked = true;
    if (value && this.mode === "idle") this.mode = "modify";
  }

  /** Returns the Copy control's original sensitivity. @returns Whether copying is available. */
  CanCopy(): boolean {
    return !this.copyDone && !this.copyBlocked && this.mode === "idle";
  }

  /** Reverts the active New or Modify draft. @returns Nothing. */
  Discard(): void {
    this.mode = "idle";
    this.copyBlocked = false;
    this.Select(this.selected);
  }

  /** Applies the original Add/Modify button, including when leaving the page. @returns Nothing. */
  ApplyDraft(): void {
    if (this.mode === "idle") return;
    let index = this.selected;
    if (this.entries) {
      const normalized = MakeListStr(this.entries);
      if (this.mode === "new") {
        this.lists.Append(normalized);
        index = this.lists.GetCount() - 1;
      } else this.lists.At(index)?.SetString(normalized);
    } else if (this.mode === "modify") index = 0;
    this.mode = "idle";
    this.copyBlocked = false;
    this.Select(index);
  }

  /** Removes the confirmed native selection and clamps the next selected row. @returns Nothing. */
  Remove(): void {
    if (this.selected < 0 || this.mode !== "idle") return;
    this.lists.Erase(this.selected);
    this.copyBlocked = false;
    this.Select(Math.min(this.selected, this.lists.GetCount() - 1));
  }

  /** Updates the original Copy list from field. @param value - Browser text widget. @returns Nothing. */
  SetCopyFrom(value: string): void {
    this.copyFrom = value;
  }

  /** Reads the original Copy list from input using native cell and range references. @returns Resolved range or invalid input. */
  GetCopyRange(): SortListCopy | undefined {
    if (!this.CanCopy() || !this.copyFrom) return;
    return (
      ScRangeUtil.IsAbsArea(this.copyFrom, this.doc, this.current) ??
      ScRangeUtil.IsAbsPos(this.copyFrom, this.doc, this.current)
    );
  }

  /** Copies the original string-result cells and skips nontext or blank cells. @param request - Parsed range and normalized address. @param orientation - Original dialog answer, absent on Cancel. @returns Whether any cells without text were ignored. */
  CopyListFromArea(request: SortListCopy, orientation?: SortListOrientation): boolean {
    if (!this.CanCopy()) return false;
    const [left, top, tab, right, bottom] = request.range.GetVars();
    this.copyFrom = request.text;
    this.copyDone = true;
    if (!orientation) return false;
    const cells = new ScHorizontalCellIterator(this.doc, tab, left, top, right, bottom);
    const col: [number] = [left];
    const row: [number] = [top];
    const lines = new Map<number, string[]>();
    let ignored = (right - left + 1) * (bottom - top + 1);
    for (let cell = cells.GetNext(col, row); cell; cell = cells.GetNext(col, row)) {
      if (!cell.hasString()) continue;
      --ignored;
      const address = new ScAddress(col[0], row[0], tab);
      const value = ScCellFormat.GetOutputString(this.doc, address, cell);
      try {
        const contents = text(value);
        if (!contents) continue;
        const index = orientation === "columns" ? col[0] : row[0];
        let line = lines.get(index);
        if (!line) {
          line = [];
          lines.set(index, line);
        }
        line.push(contents);
      } finally {
        value.dispose();
      }
    }
    for (
      let index = orientation === "columns" ? left : top;
      index <= (orientation === "columns" ? right : bottom);
      ++index
    ) {
      const line = lines.get(index);
      if (line?.length) this.lists.Append(MakeListStr(line.join("\n")));
    }
    this.Select(this.lists.GetCount() - 1);
    return ignored > 0;
  }

  /** Resets the page options to the original accepted values. @returns Nothing. */
  Reset(): void {
    this.lists = new ScUserList(this.initial.GetUserList() ?? true);
    this.mode = "idle";
    this.copyBlocked = false;
    this.copyFrom = this.selectedSource;
    this.Select(0);
  }

  /** Commits any pending draft and builds the source list item only on change. @returns Changed item if present. */
  FillItemSet(): ScUserListItem | undefined {
    this.ApplyDraft();
    const saved = this.initial.GetUserList();
    return saved?.Equals(this.lists) ? undefined : new ScUserListItem(this.lists);
  }
}
