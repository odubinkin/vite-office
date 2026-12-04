/** @fileoverview Original Calc Subtotals group and Options tab-page data. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRefFlags } from "../../../inc/address";
import { ScSubTotalFunc } from "../../../inc/global";
import type { ScSubtotalGroup, ScSubTotalParam } from "../../core/data/subtotalparam";
import type { ScUserList } from "../../core/tool/userlist";
import type { ScViewData } from "../view/viewdata";

export const subtotalFunctions = [
  [ScSubTotalFunc.SUM, "Sum"],
  [ScSubTotalFunc.CNT2, "Count"],
  [ScSubTotalFunc.AVE, "Average"],
  [ScSubTotalFunc.MAX, "Max"],
  [ScSubTotalFunc.MIN, "Min"],
  [ScSubTotalFunc.PROD, "Product"],
  [ScSubTotalFunc.CNT, "Count (numbers only)"],
  [ScSubTotalFunc.STD, "StDev (Sample)"],
  [ScSubTotalFunc.STDP, "StDevP (Population)"],
  [ScSubTotalFunc.VAR, "Var (Sample)"],
  [ScSubTotalFunc.VARP, "VarP (Population)"],
] as const;

/** Header label, subtotal checkbox and per-column aggregate. */
export interface SubTotalColumn {
  readonly index: number;
  readonly label: string;
  checked: boolean;
  func: ScSubTotalFunc;
}

/** Represents one original Subtotals group tab. */
export class ScTpSubTotalGroup {
  field: number | undefined;
  selected: number | undefined;
  readonly columns: SubTotalColumn[] = [];

  /** Populates the original columns from the native database header. @param view - Source sheet view. @param input - Original subtotal item. @param level - Zero-based group page. @returns Group page. */
  constructor(
    view: ScViewData,
    private readonly input: ScSubTotalParam,
    private readonly level: number,
  ) {
    const doc = view.GetDocument();
    const tab = view.CurrentTabForData();
    for (let index = input.nCol1; index <= Math.min(input.nCol2, doc.MaxCol()); index++) {
      const value = doc.GetString(index, input.nRow1, tab);
      let label = text(value);
      value.dispose();
      if (!label) {
        const address = new ScAddress(index, input.nRow1, tab).Format(ScRefFlags.COL_VALID);
        label = "Column " + text(address);
        address.dispose();
      }
      this.columns.push({ index, label, checked: false, func: ScSubTotalFunc.SUM });
    }
    this.Reset();
  }

  /** Resets the original grouping choice, selected check row and per-column functions. @returns Nothing. */
  Reset(): void {
    const group = this.input.aGroups[this.level];
    const first = this.columns[0]?.index;
    this.field = group?.bActive ? group.nField : this.level === 0 ? first : undefined;
    for (const column of this.columns) {
      const checked = group?.bActive
        ? group.pSubTotals.find(
            /** Finds the original aggregate for this column. @param pair - Native field and function. @returns Whether it matches. */
            ([index]) => index === column.index,
          )
        : undefined;
      column.checked = !!checked;
      column.func = checked?.[1] ?? ScSubTotalFunc.SUM;
    }
    this.selected =
      this.columns.find(
        /** Finds the first source checked item. @param column - Column choice. @returns Whether it is checked. */
        (column) => column.checked,
      )?.index ?? first;
  }

  /** Sets the grouping field used by the original group dropdown. @param field - Absolute column or undefined for None. @returns Nothing. */
  SetField(field: number | undefined): void {
    this.field = field;
  }

  /** Moves function selection to the selected column. @param field - Absolute column. @returns Nothing. */
  SelectColumn(field: number): void {
    this.selected = field;
  }

  /** Changes the calculation checkbox and selects the corresponding column. @param column - Native choice. @param checked - Checkbox state. @returns Nothing. */
  SetChecked(column: SubTotalColumn, checked: boolean): void {
    column.checked = checked;
    this.SelectColumn(column.index);
  }

  /** Checks or clears all original calculation fields. @param checked - Checkbox state. @returns Nothing. */
  SetAll(checked: boolean): void {
    for (const column of this.columns) column.checked = checked;
  }

  /** Returns the current function for the highlighted column. @returns Native function. */
  GetFunction(): ScSubTotalFunc {
    return this.GetSelectedColumn()?.func ?? ScSubTotalFunc.SUM;
  }

  /** Changes the function and activates the corresponding result field. @param func - Chosen calculation. @returns Nothing. */
  SetFunction(func: ScSubTotalFunc): void {
    const column = this.GetSelectedColumn();
    if (!column) return;
    column.func = func;
    column.checked = true;
  }

  /** Finds the checked-list row whose function is being displayed. @returns Active column when present. */
  private GetSelectedColumn(): SubTotalColumn | undefined {
    return this.columns.find(
      /** Looks up the active calculation row. @param column - Native input. @returns Whether it is active. */
      (column) => column.index === this.selected,
    );
  }

  /** Applies the source group page output in original worksheet column order. @param result - Native group in the output item. @returns Nothing. */
  FillItemSet(result: ScSubtotalGroup): void {
    result.bActive = this.field !== undefined;
    result.nField = this.field ?? 0;
    const subtotal: (readonly [number, ScSubTotalFunc])[] = [];
    for (const column of this.columns)
      if (column.checked) subtotal.push([column.index, column.func]);
    if (result.bActive && subtotal.length) result.SetSubtotals(subtotal);
  }
}

/** Checkbox settings represented by the original subtotal Options page. */
export type SubTotalOption =
  | "bPagebreak"
  | "bCaseSens"
  | "bDoSort"
  | "bSummaryBelow"
  | "bAscending"
  | "bIncludePattern"
  | "bUserDef";

/** Holds original Subtotals sort and outline Options. */
export class ScTpSubTotalOptions {
  readonly data;
  readonly lists: string[] = [];

  /** Copies the initial source options for the page. @param view - Native worksheet. @param input - Original subtotal descriptor. @param lists - Original application order lists. @param draft - Dialog-local options. @returns Options page. */
  constructor(
    private readonly view: ScViewData,
    private readonly input: ScSubTotalParam,
    lists: ScUserList | undefined,
    draft: ScSubTotalParam,
  ) {
    this.data = draft;
    for (const list of lists ?? []) this.lists.push(list.GetString());
    this.Reset();
  }

  /** Resets the original option values from the dialog input item. @returns Nothing. */
  Reset(): void {
    const choices: readonly SubTotalOption[] = [
      "bPagebreak",
      "bCaseSens",
      "bDoSort",
      "bSummaryBelow",
      "bAscending",
      "bIncludePattern",
      "bUserDef",
    ];
    for (const field of choices) this.data[field] = this.input[field];
    this.data.nUserIndex = this.input.bUserDef ? this.input.nUserIndex : 0;
  }

  /** Writes a native checkbox or direction radio. @param name - Original option. @param value - Accepted control state. @returns Nothing. */
  SetOption(name: SubTotalOption, value: boolean): void {
    this.data[name] = value;
  }

  /** Chooses the original custom list index. @param index - Application list position. @returns Nothing. */
  SetList(index: number): void {
    this.data.nUserIndex = index;
  }

  /** Applies the original sheet-level summary-direction setting on page commit. @returns Nothing. */
  FillItemSet(): void {
    this.data.bReplace = true;
    if (!this.data.bUserDef) this.data.nUserIndex = 0;
    this.view
      .GetDocument()
      .SetTotalsRowBelow(this.view.CurrentTabForData(), this.data.bSummaryBelow);
  }
}
