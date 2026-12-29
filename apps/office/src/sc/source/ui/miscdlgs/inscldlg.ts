/** @fileoverview Native ScInsertCellDlg selections, independent counts and confirmation defaults. */

/** Choice codes stored by the original Insert Cell and Delete Cell requests. */
export type ScCellShiftFlag = "V" | ">" | "U" | "L" | "R" | "C";

/** One source radio button for structural editing. */
export interface ScCellShiftChoice {
  readonly flag: ScCellShiftFlag;
  readonly label: string;
  readonly mnemonic?: string | undefined;
  readonly enabled: boolean;
}

/** Native command flags and the additional insertion count. */
export interface ScCellShiftAnswer {
  readonly flag: ScCellShiftFlag;
  readonly additional: number;
}

/** Original spin limit of both Insert Cells count owners. */
export const MAX_INS_CELLS = 4000;

let lastInsert: ScCellShiftFlag = "V";

/** Owns the native insert direction and count widgets. */
export class ScInsertCellDlg {
  readonly title = "Insert Cells";
  readonly choices: readonly ScCellShiftChoice[];
  private selection: ScCellShiftFlag;
  private rowCount = 1;
  private colCount = 1;
  private countAllowed: boolean;

  /** Initializes native remembered choice, direction sensitivity and counts. @param marked - Whether a simple mark exists. @param disallowShift - Whether bounded shifts are unavailable. @param rtl - Sheet direction. @returns Dialog model. */
  constructor(marked: boolean, disallowShift: boolean, rtl: boolean) {
    this.selection = disallowShift && lastInsert !== "C" ? "R" : lastInsert;
    this.countAllowed = !marked;
    this.choices = [
      { flag: "V", mnemonic: "D", label: "Shift cells down", enabled: !disallowShift },
      {
        flag: ">",
        mnemonic: rtl ? undefined : "R",
        label: rtl ? "Shift cells left" : "Shift cells right",
        enabled: !disallowShift,
      },
      { flag: "R", mnemonic: "W", label: "Entire row", enabled: true },
      { flag: "C", mnemonic: "C", label: "Entire column", enabled: true },
    ];
  }

  /** Reads the selected radio button. @returns Native choice. */
  GetSelection(): ScCellShiftFlag {
    return this.selection;
  }

  /** Routes the original row and column toggle signals. @param flag - User choice. @returns Nothing. */
  Select(flag: ScCellShiftFlag): void {
    if (
      !this.choices.some(
        /** Finds the selectable option. @param option - Source choice. @returns Whether selectable. */
        (option) => option.flag === flag && option.enabled,
      ) ||
      this.selection === flag
    )
      return;
    if (flag === "R" || flag === "C" || this.selection === "R" || this.selection === "C")
      this.countAllowed = true;
    this.selection = flag;
  }

  /** Returns original spin sensitivity after toggle processing. @param flag - Row or column radio. @returns Whether this count accepts input. */
  IsCountEnabled(flag: "R" | "C"): boolean {
    return this.countAllowed && this.selection === flag;
  }

  /** Updates one bounded count without modifying the other axis. @param flag - Row or column count. @param value - Native count. @returns Nothing. */
  SetCount(flag: "R" | "C", value: number): void {
    const count = Math.max(1, Math.min(MAX_INS_CELLS, Math.trunc(value)));
    if (flag === "R") this.rowCount = count;
    else this.colCount = count;
  }

  /** Stores the accepted native direction and emits the extra positions beyond the initial count of one. @returns Original request arguments. */
  Accept(): ScCellShiftAnswer {
    lastInsert = this.selection;
    const additional =
      lastInsert === "R" ? this.rowCount - 1 : lastInsert === "C" ? this.colCount - 1 : 0;
    return { flag: lastInsert, additional };
  }
}
