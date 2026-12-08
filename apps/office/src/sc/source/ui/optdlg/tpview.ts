/** @fileoverview The represented Display controls of the native Calc View tab page. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { ScTpViewItem, ScViewOptions, ViewOption } from "../../../inc/viewopti";

export const SID_SC_OPT_SYNCZOOM = 26098;

/** Native boolean option item for colored references in the input page. */
export const SID_SC_INPUT_RANGEFINDER = 26077;

/** View flags edited by the represented native Display group. */
export const viewDisplayOptions = [
  [ViewOption.FORMULAS, "Formulas"],
  [ViewOption.NULLVALS, "Zero values"],
  [ViewOption.NOTES, "Comment indicator"],
  [ViewOption.FORMULAS_MARKS, "Formula indicator and hint"],
  [ViewOption.SYNTAX, "Value highlighting"],
  [ViewOption.NOTEAUTHOR, "Comment authorship"],
] as const;

/** Native Window group controls backed by the worksheet shell. */
export const viewWindowOptions = [
  [ViewOption.HEADER, "Column/row headers"],
  [ViewOption.HSCROLL, "Horizontal scroll bar"],
  [ViewOption.VSCROLL, "Vertical scroll bar"],
  [ViewOption.TABCONTROLS, "Sheet tabs"],
  [ViewOption.OUTLINER, "Outline symbols"],
] as const;

/** Native grid list entries in the source GridHdl order. */
export const viewGridModes = ["Show", "Show on colored cells", "Hide"] as const;

/** Owns the editable page values and the initial item used by Reset. */
export class ScTpContentOptions {
  readonly options: ScViewOptions;
  private readonly saved: ScViewOptions;
  private columnRowHighlighting: boolean;
  private synchronizeZoom: boolean;
  private showReference: boolean;

  /** Copies the current view item into the page. @param options - Initial native view options. @param savedHighlighting - Application-level cursor-axis preference. @param savedSynchronizeZoom - Application-level zoom synchronization. @param savedShowReference - Native RangeFinder preference. @returns Page model. */
  constructor(
    options: ScViewOptions,
    private readonly savedHighlighting = false,
    private readonly savedSynchronizeZoom = true,
    private readonly savedShowReference = true,
  ) {
    this.saved = new ScViewOptions(options);
    this.options = new ScViewOptions(options);
    this.columnRowHighlighting = savedHighlighting;
    this.synchronizeZoom = savedSynchronizeZoom;
    this.showReference = savedShowReference;
  }

  /** Original InitGridOpt precedence when GRID and GRID_ONTOP differ. @returns Active list index. */
  GetGridMode(): number {
    if (this.options.GetOption(ViewOption.GRID_ONTOP)) return 1;
    return this.options.GetOption(ViewOption.GRID) ? 0 : 2;
  }

  /** Original GridHdl writes both native flags. @param mode - Selected list index. @returns Nothing. */
  SetGridMode(mode: number): void {
    this.options.SetOption(ViewOption.GRID, mode <= 1);
    this.options.SetOption(ViewOption.GRID_ONTOP, mode === 1);
  }

  /** Restores the values loaded when the page opened. @returns Nothing. */
  Reset(): void {
    this.options.copy_assign(this.saved);
    this.columnRowHighlighting = this.savedHighlighting;
    this.synchronizeZoom = this.savedSynchronizeZoom;
    this.showReference = this.savedShowReference;
  }

  /** Reads the staged application highlight checkbox. @returns Draft checkbox value. */
  GetColumnRowHighlighting(): boolean {
    return this.columnRowHighlighting;
  }

  /** Updates the application checkbox in the dialog draft. @param value - Draft flag. @returns Nothing. */
  SetColumnRowHighlighting(value: boolean): void {
    this.columnRowHighlighting = value;
  }

  /** Reports an accepted application display setting independently of the workbook item. @returns Changed emphasis setting or undefined. */
  GetChangedColumnRowHighlighting(): boolean | undefined {
    return this.columnRowHighlighting === this.savedHighlighting
      ? undefined
      : this.columnRowHighlighting;
  }

  /** Reads the staged source sheet synchronization checkbox. @returns Draft checkbox value. */
  GetSynchronizeZoom(): boolean {
    return this.synchronizeZoom;
  }

  /** Changes the source synchronization checkbox draft. @param value - New checked state. @returns Nothing. */
  SetSynchronizeZoom(value: boolean): void {
    this.synchronizeZoom = value;
  }

  /** Emits the original sheet zoom option item when the checkbox changed. @returns Changed zoom preference, if any. */
  FillSynchronizeZoomItem(): SfxBoolItem | undefined {
    return this.synchronizeZoom === this.savedSynchronizeZoom
      ? undefined
      : new SfxBoolItem(SID_SC_OPT_SYNCZOOM, this.synchronizeZoom);
  }

  /** Reads the staged formula-reference checkbox. @returns Whether to display source reference colors. */
  GetRangeFinder(): boolean {
    return this.showReference;
  }

  /** Updates the native checkbox on the current View page. @param value - Draft checked state. @returns Nothing. */
  SetRangeFinder(value: boolean): void {
    this.showReference = value;
  }

  /** Returns the original distinct Input option item when accepted. @returns Changed option, if present. */
  FillRangeFinderItem(): SfxBoolItem | undefined {
    return this.showReference === this.savedShowReference
      ? undefined
      : new SfxBoolItem(SID_SC_INPUT_RANGEFINDER, this.showReference);
  }

  /** Emits the changed view options for application to the active view. @returns Changed options, if any. */
  FillItemSet(): ScTpViewItem | undefined {
    return this.options.equals(this.saved) ? undefined : new ScTpViewItem(this.options);
  }
}
