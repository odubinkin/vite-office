/** @fileoverview Native ScDeleteCellDlg radio state and remembered confirmation. */
import type { ScCellShiftAnswer, ScCellShiftChoice, ScCellShiftFlag } from "./inscldlg";

let lastDelete: ScCellShiftFlag = "U";

/** Owns the original delete direction widgets. */
export class ScDeleteCellDlg {
  readonly title = "Delete Cells";
  readonly choices: readonly ScCellShiftChoice[];
  private selection: ScCellShiftFlag;

  /** Initializes the original remembered or whole-axis choice. @param disallowShift - Whether bounded moves are unavailable. @returns Dialog model. */
  constructor(disallowShift: boolean) {
    this.selection = disallowShift && lastDelete !== "C" ? "R" : lastDelete;
    this.choices = [
      { flag: "U", mnemonic: "U", label: "Shift cells up", enabled: !disallowShift },
      { flag: "L", mnemonic: "L", label: "Shift cells left", enabled: !disallowShift },
      { flag: "R", mnemonic: "R", label: "Delete entire row(s)", enabled: true },
      { flag: "C", mnemonic: "C", label: "Delete entire column(s)", enabled: true },
    ];
  }

  /** Reads the selected radio button. @returns Native choice. */
  GetSelection(): ScCellShiftFlag {
    return this.selection;
  }

  /** Selects an enabled native radio button. @param flag - Chosen direction. @returns Nothing. */
  Select(flag: ScCellShiftFlag): void {
    if (
      this.choices.some(
        /** Finds an enabled choice. @param option - Source choice. @returns Whether active. */
        (option) => option.flag === flag && option.enabled,
      )
    )
      this.selection = flag;
  }

  /** Stores the accepted choice and emits the native delete direction. @returns Original request arguments. */
  Accept(): ScCellShiftAnswer {
    lastDelete = this.selection;
    return { flag: lastDelete, additional: 0 };
  }
}
