/** @fileoverview Application-scoped Calc Content/Display configuration. */

/** Native column/row highlight profile transport. */
export interface ScDisplayProfile {
  GetColumnRowHighlighting(): boolean | undefined;
  SetColumnRowHighlighting(value: boolean): void;
}

/** Native display preferences shared by grid painting, the View slot, and Options. */
export class ScDisplayCfg {
  private columnRowHighlighting: boolean;

  /** Loads the original Office.Calc/Content/Display preference. @param profile - Active host profile. @returns The display configuration. */
  constructor(private readonly profile?: ScDisplayProfile) {
    this.columnRowHighlighting = profile?.GetColumnRowHighlighting() ?? false;
  }

  /** Returns the current cursor-axis highlight setting. @returns Whether to highlight the active axes. */
  GetColumnRowHighlighting(): boolean {
    return this.columnRowHighlighting;
  }

  /** Commits the application setting without modifying worksheet options. @param value - New preference. @returns Whether the value changed. */
  SetColumnRowHighlighting(value: boolean): boolean {
    if (this.columnRowHighlighting === value) return false;
    this.columnRowHighlighting = value;
    this.profile?.SetColumnRowHighlighting(value);
    return true;
  }
}
