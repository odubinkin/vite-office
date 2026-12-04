/** @fileoverview Core sorting, preserved row state and native formula reference relocation. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScUserList } from "../../../inc/userlist";
import { ScDocument } from "./document";
import { ScSortNumberBehavior, ScSortParam } from "./sortparam";

/** Installs the normal worksheet and its first enabled original key. @param rows - Number of sorted data rows. @param cols - Number of participating columns. @returns Workbook, range and descriptor. */
function create(rows: number, cols: number) {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const range = new ScRange(0, 0, 0, cols - 1, rows - 1, 0);
  const param = new ScSortParam();
  const key = param.maKeyState[0];
  assert(key);
  key.bDoSort = true;
  return { doc, param, range, key };
}

/** Sets a native worksheet value, text or formula. @param doc - Workbook. @param col - Column. @param row - Row. @param value - Original input. @returns Nothing. */
function enter(doc: ScDocument, col: number, row: number, value: string): void {
  const input = unicode(value);
  try {
    doc.SetString(col, row, 0, input);
  } finally {
    input.dispose();
  }
}

/** Reads the native display value. @param doc - Workbook. @param col - Column. @param row - Row. @returns Display string. */
function display(doc: ScDocument, col: number, row: number): string {
  const value = doc.GetString(col, row, 0);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

it.each([true, false])(
  "sorts numbers, strings, formula errors and empty cells with bAscending=%s",
  /** Verifies that empty cells stay last and the errors compare equal. @param ascending - Original sort direction. @returns Nothing. */
  (ascending) => {
    const { doc, range, param, key } = create(8, 2);
    try {
      for (const [row, value] of ["=1/0", "z", "3", "a", "", "=NA()", "-4", "A"].entries()) {
        if (value) enter(doc, 0, row, value);
        doc.SetValue(new ScAddress(1, row, 0), row);
      }
      key.bAscending = ascending;
      const order = doc.Sort(range, param, false);
      expect(order.maOrderIndices).toEqual(
        ascending ? [6, 2, 3, 7, 1, 0, 5, 4] : [0, 5, 1, 3, 7, 2, 6, 4],
      );
      const errorRow = ascending ? 5 : 0;
      expect(doc.GetErrCode(new ScAddress(0, errorRow, 0))).toBe(FormulaError.DivisionByZero);
      expect(doc.GetErrCode(new ScAddress(0, errorRow + 1, 0))).toBe(FormulaError.NotAvailable);
      expect(doc.GetRefCellValue(new ScAddress(0, 7, 0)).isEmpty()).toBe(true);
      doc.Reorder(order.reverse());
      expect(display(doc, 0, 1)).toBe("z");
    } finally {
      param.Dispose();
      doc.Dispose();
    }
  },
);

it("uses the original custom-list matching and preserves order for a missing list index", /** Checks locale fallback for unknown values and native missing-index comparison. @returns Nothing. */ () => {
  const { doc, range, param } = create(5, 1);
  try {
    for (const [row, value] of ["Beta", "Low", "HIGH", "Alpha", "Medium"].entries())
      enter(doc, 0, row, value);
    const lists = new ScUserList(false);
    lists.Append("High,Medium,Low");
    param.bUserDef = true;
    const order = doc.Sort(range, param, false, lists);
    expect(order.maOrderIndices).toEqual([2, 4, 1, 3, 0]);
    doc.Reorder(order.reverse());
    param.nUserIndex = 1;
    expect(doc.Sort(range, param, false, lists).maOrderIndices).toEqual([0, 1, 2, 3, 4]);
  } finally {
    param.Dispose();
    doc.Dispose();
  }
});

it("moves note identity, formats and hidden row flags with the native inverse permutation", /** Exercises cell ownership and row metadata in both history directions. @returns Nothing. */ () => {
  const { doc, range, param } = create(3, 2);
  try {
    for (const [row, number] of [2, 3, 1].entries()) doc.SetValue(new ScAddress(0, row, 0), number);
    const original = new ScAddress(1, 2, 0);
    const target = new ScAddress(1, 0, 0);
    doc.SetNumberFormat(original, 2);
    const note = doc.GetOrCreateNote(original);
    assert(note);
    note.SetText(original, "Attached");
    doc.SetRowHidden(2, 2, 0, true);
    doc.SetRowFiltered(2, 2, 0, true);
    const order = doc.Sort(range, param, true);
    expect(doc.GetNote(target)).toBe(note);
    expect(doc.GetNote(original)).toBeNull();
    expect(doc.GetPattern(target)?.GetNumberFormat(doc.GetFormatTable())).toBe(2);
    expect(doc.RowHidden(0, 0)).toBe(true);
    expect(doc.RowFiltered(0, 0)).toBe(true);
    expect(doc.RowHidden(2, 0)).toBe(false);
    doc.Reorder(order.reverse());
    expect(doc.GetNote(original)).toBe(note);
    expect(doc.GetPattern(original)?.GetNumberFormat(doc.GetFormatTable())).toBe(2);
    expect(doc.RowFiltered(2, 0)).toBe(true);
    doc.Reorder(order);
    expect(doc.GetNote(target)).toBe(note);
    expect(note.GetText()).toBe("Attached");
  } finally {
    param.Dispose();
    doc.Dispose();
  }
});

it("rebases moved same-sheet formulas while keeping other sheets and external dependents anchored", /** Checks formulas and listeners across in-place reorder and undo. @returns Nothing. */ () => {
  const { doc, range, param } = create(3, 2);
  try {
    doc.InsertTab(1, unicode("Rates"));
    for (const [row, number] of [2, 3, 1].entries()) {
      doc.SetValue(new ScAddress(0, row, 0), number);
      doc.SetValue(new ScAddress(0, row, 1), (row + 1) * 100);
      enter(doc, 1, row, "=A" + (row + 1) + "+Rates.A" + (row + 1));
    }
    enter(doc, 3, 0, "=B1*2");
    const top = new ScAddress(1, 0, 0);
    const dependent = new ScAddress(3, 0, 0);
    expect(doc.GetValue(top)).toBe(102);
    expect(doc.GetValue(dependent)).toBe(204);

    const order = doc.Sort(range, param, false);
    expect(doc.GetValue(top)).toBe(301);
    expect(doc.GetValue(dependent)).toBe(602);

    doc.SetValue(new ScAddress(0, 2, 1), 400);
    expect(doc.GetValue(top)).toBe(401);
    expect(doc.GetValue(dependent)).toBe(802);
    doc.Reorder(order.reverse());
    expect(doc.GetValue(top)).toBe(102);
    expect(doc.GetValue(dependent)).toBe(204);
    doc.SetValue(new ScAddress(0, 0, 0), 4);
    expect(doc.GetValue(top)).toBe(104);
    expect(doc.GetValue(dependent)).toBe(208);
  } finally {
    param.Dispose();
    doc.Dispose();
  }
});

it("sorts by the two original numeric modes with shared locale parsing", /** Verifies native decimal tokens, integer tokens and unsigned embedded numbers. @returns Nothing. */ () => {
  const { doc, range, param } = create(5, 1);
  try {
    for (const [row, value] of ["D1.17", "D1.2", "D1.004", "D1.3", "D1.07"].entries())
      enter(doc, 0, row, value);
    param.eSortNumberBehavior = ScSortNumberBehavior.DOUBLE;
    const order = doc.Sort(range, param, false);
    expect(order.maOrderIndices).toEqual([2, 4, 0, 1, 3]);
    doc.Reorder(order.reverse());
    param.eSortNumberBehavior = ScSortNumberBehavior.INTEGER;
    expect(doc.Sort(range, param, false).maOrderIndices).toEqual([1, 3, 2, 4, 0]);
  } finally {
    param.Dispose();
    doc.Dispose();
  }
});

it("sorts columns in opposite order and replays notes, formats and formula dependents", /** Processes the native column fragments without moving cells outside the selected rows. @returns Nothing. */ () => {
  const { doc, range, param } = create(2, 3);
  try {
    param.bByRow = false;
    for (const [col, value] of [20, 30, 10].entries()) {
      doc.SetValue(new ScAddress(col, 0, 0), value);
      doc.SetValue(new ScAddress(col, 2, 0), value + 1);
      enter(doc, col, 1, "=" + String.fromCharCode(65 + col) + "1*2");
    }
    const source = new ScAddress(2, 1, 0);
    const target = new ScAddress(0, 1, 0);
    doc.SetNumberFormat(source, 2);
    const note = doc.GetOrCreateNote(source);
    assert(note);
    note.SetText(source, "Move");
    const dependent = new ScAddress(4, 2, 0);
    enter(doc, dependent.Col(), dependent.Row(), "=A2+1");
    expect(doc.GetValue(dependent)).toBe(41);
    const order = doc.Sort(range, param, false);
    expect(order.maOrderIndices).toEqual([2, 0, 1]);
    expect(doc.GetValue(dependent)).toBe(21);
    expect(doc.GetNote(target)).toBe(note);
    expect(doc.GetPattern(target)?.GetNumberFormat(doc.GetFormatTable())).toBe(2);
    expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(21);
    doc.Reorder(order.reverse());
    expect(doc.GetValue(dependent)).toBe(41);
    expect(doc.GetNote(source)).toBe(note);
  } finally {
    param.Dispose();
    doc.Dispose();
  }
});
