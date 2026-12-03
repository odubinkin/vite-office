/** @fileoverview Native validated data selection for the grid window. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScAddress } from "../../../inc/address";
import { GetCellValidation } from "../../core/data/documen3";
import { ScCellFormat } from "../../core/tool/cellform";
import type { ScViewData } from "../inc/viewdata";

/** Gathers the active validation list and matches the current cell by native typed identity. @param data - Active view. @param pos - Cursor address. @returns Rows and initially selected index. */
export function LaunchDataSelectMenu(data: ScViewData, pos: ScAddress) {
  const doc = data.GetDocument();
  const rule = GetCellValidation(doc, pos);
  const entries = doc.GetDataEntries(pos, true);
  const choices =
    rule && !rule.IsIgnoreBlank()
      ? entries.filter(
          /** Omits blanks only when the rule disallows empty cells. @param entry - List entry. @returns Whether to retain it. */ (
            entry,
          ) => !!entry.input,
        )
      : entries;
  if (!choices.length) return undefined;
  if (!rule) return { choices, selected: -1 };
  const cell = doc.GetRefCellValue(pos);
  const number = cell.hasNumeric()
    ? (cell.getFormula()?.GetValue() ?? cell.getDouble())
    : undefined;
  const str = ScCellFormat.GetInputString(cell, doc.GetNumberFormat(...pos.GetVars()), null, doc);
  try {
    const selected = choices.findIndex(
      /** Matches numbers by value and text by case-sensitive identity. @param entry - List candidate. @returns Match. */
      (entry) =>
        number === undefined
          ? entry.value === undefined && entry.input === text(str)
          : entry.value === number,
    );
    return { choices, selected };
  } finally {
    str.dispose();
  }
}

/** Enters a selected label through native Calc input. @param data - Active view. @param pos - Cursor address. @param value - Choice input. @returns Whether the cell accepted it. */
export function ExecDataSelect(data: ScViewData, pos: ScAddress, value: string): boolean {
  const view = data.GetViewShell();
  if (!view) return false;
  const input = unicode(value);
  try {
    return view.EnterData(...pos.GetVars(), input);
  } finally {
    input.dispose();
  }
}

/** Owns one grid data selection popup for the active view. */
export class ScDataSelectPopup {
  private current:
    (NonNullable<ReturnType<typeof LaunchDataSelectMenu>> & { pos: ScAddress }) | undefined;
  private readonly listeners = new Set<() => void>();

  /** Reads the open native selection list. @returns Popup or absence. */
  GetSnapshot = () => this.current;

  /** Binds browser invalidation to popup lifetime. @param listener - Subscriber. @returns Cleanup. */
  Subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return /** Releases the subscriber. @returns Nothing. */ () => {
      this.listeners.delete(listener);
    };
  };

  /** Opens a new list for the cursor cell. @param data - Active view. @param pos - Native cursor. @returns Nothing. */
  Open(data: ScViewData, pos: ScAddress): void {
    const list = LaunchDataSelectMenu(data, pos);
    this.current = list ? { ...list, pos } : undefined;
    for (const listener of this.listeners) listener();
  }

  /** Ends the active list. @returns Nothing. */
  Close(): void {
    if (!this.current) return;
    this.current = undefined;
    for (const listener of this.listeners) listener();
  }
}
