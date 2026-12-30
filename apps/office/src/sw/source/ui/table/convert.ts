/** @fileoverview Writer SwConvertTableDlg delimiter memory and native conversion arguments. */
import { SwInsertTableFlags, type SwInsertTableOptions } from "../../../inc/itabenum";

/** Original dialog separator controls in their defined order. */
export type SwTableTextSeparator = "tabs" | "semicolons" | "paragraph" | "other";
/** Persisted dialog control values, stored for the Writer application runtime. */
export interface SwConvertTableSeparatorState {
  readonly separator: SwTableTextSeparator;
  readonly equalColumnWidths: boolean;
  readonly other: string;
}
/** Native accepted dialog output as consumed by the base shell. */
export interface SwConvertTableResult {
  readonly delimiter: string;
  readonly columnPositions?: readonly number[];
  readonly options: SwInsertTableOptions;
}

const defaults: SwConvertTableSeparatorState = {
  separator: "tabs",
  equalColumnWidths: true,
  other: ",",
};

let separatorState = defaults;

/** Loads the original session-wide delimiter controls. @returns Current saved control values. */
export function GetConvertTableSeparatorState(): SwConvertTableSeparatorState {
  return separatorState;
}

/** Saves the accepted control state and maps it to the native delimiter and flags. @param state - Selected delimiter controls. @param header - Original Header checkbox. @param repeats - Native effective repeat count. @param dontSplit - Native layout option. @param border - Native represented border style. @param toTable - Whether the native equal-width control is visible. @returns Original delimiter and insertion options. */
export function GetConvertTableValues(
  state: SwConvertTableSeparatorState,
  header: boolean,
  repeats: number,
  dontSplit: boolean,
  border: boolean,
  toTable = true,
): SwConvertTableResult {
  const other = state.other.charAt(0);
  const equalColumnWidths = !toTable || state.equalColumnWidths;
  // SwConvertTableDlg restores only the controls for the last accepted radio button.
  separatorState = {
    separator: state.separator,
    equalColumnWidths: state.separator === "tabs" ? equalColumnWidths : defaults.equalColumnWidths,
    other: state.separator === "other" && other ? other : defaults.other,
  };
  const delimiters = {
    tabs: equalColumnWidths ? "\t" : "\v",
    semicolons: ";",
    paragraph: "\n",
    other: other || "\n",
  };
  return {
    delimiter: delimiters[state.separator],
    options: {
      mnInsMode:
        (header ? SwInsertTableFlags.Headline : 0) |
        (dontSplit ? 0 : SwInsertTableFlags.SplitLayout) |
        (border ? SwInsertTableFlags.DefaultBorder : 0),
      mnRowsToRepeat: header ? repeats : 0,
    },
  };
}
