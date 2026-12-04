/** @fileoverview Source-backed native token adjustment for row and column edits. */
import { assert, expect, it } from "vitest";
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaIndexToken } from "../../../../formula/inc/token";
import { ScDBData } from "./dbdata";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScFormulaCell } from "../../../inc/formulacell";
import { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ScSingleRefData, ScComplexRefData } from "../../../inc/refdata";
import { ScTokenArray } from "../../../inc/tokenarray";
import type { ScDoubleRefToken, ScSingleRefToken } from "./token.references";

const grammar = FormulaGrammar.Grammar.GRAM_NATIVE;

/** Creates the workbook with the original single-sheet test fixture. @returns Workbook. */
function workbook(): ScDocument {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Sheet1"));
  return doc;
}

/** Binds a document operation to the native survivor rectangle. @param doc - Workbook. @param range - Displaced cells. @param dx - Number of moved columns. @param dy - Number of moved rows. @returns Reference context. */
function shift(doc: ScDocument, range: ScRange, dx: number, dy: number): RefUpdateContext {
  const context = new RefUpdateContext(doc);
  context.maRange.assign(range);
  context.mnColDelta = dx;
  context.mnRowDelta = dy;
  return context;
}

/** Compiles with the real Calc compiler, shifts the cloned tokens, and prints them at the new anchor. @param context - Native operation. @param formula - Original formula. @param before - Old position. @param after - New position. @returns Native formula string. */
function shiftedFormula(
  context: RefUpdateContext,
  formula: string,
  before: ScAddress,
  after: ScAddress,
): string {
  const doc = context.mrDoc;
  const source = unicode(formula);
  const cell = new ScFormulaCell(doc, before, source, grammar);
  const code = cell.GetCode().Clone();
  try {
    code.AdjustReferenceOnShift(context, before);
    const shifted = new ScFormulaCell(doc, after, code, grammar);
    const output = shifted.GetFormula(grammar);
    try {
      return text(output);
    } finally {
      output.dispose();
      shifted.Dispose();
    }
  } finally {
    source.dispose();
    cell.Dispose();
  }
}

it("ports the native insert-rows formula relocation", /** Uses the upstream B5 and A3 source and destination formulas. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    const first = shift(doc, new ScRange(0, 0, 0, doc.MaxCol(), doc.MaxRow(), 0), 0, 2);
    expect(
      shiftedFormula(first, "=SUM(B2:B4)", new ScAddress(1, 4, 0), new ScAddress(1, 6, 0)),
    ).toBe("=SUM(B4:B6)");
    const second = shift(doc, new ScRange(0, 1, 0, doc.MaxCol(), doc.MaxRow(), 0), 0, 3);
    expect(
      shiftedFormula(second, "=MAX(A4:A6)", new ScAddress(0, 2, 0), new ScAddress(0, 5, 0)),
    ).toBe("=MAX(A7:A9)");
  } finally {
    doc.Dispose();
  }
});

it.each([
  [3, 4, "=SUM(C1:E1)", 2, 3, "=SUM(A3:A5)"],
  [2, 3, "=SUM(C1:E1)", 2, 2, "=SUM(A3:A5)"],
  [1, 4, "=SUM(B1:C1)", 4, 1, "=SUM(A2:A3)"],
] as const)(
  "ports the native deleted interval %s:%s on both axes",
  /** Ports source witnesses for deletion in the middle and truncation at the leading edge. @param left - Deleted column start. @param right - Deleted column end. @param expected - Expected horizontal formula. @param count - Deleted row count. @param top - Deleted row start. @param vertical - Expected vertical formula. @returns Nothing. */ (
    left,
    right,
    expected,
    count,
    top,
    vertical,
  ) => {
    const doc = workbook();
    try {
      const dx = left - right - 1;
      const horizontal = shift(
        doc,
        new ScRange(right + 1, 0, 0, doc.MaxCol(), doc.MaxRow(), 0),
        dx,
        0,
      );
      expect(
        shiftedFormula(
          horizontal,
          "=SUM(C1:G1)",
          new ScAddress(7, 0, 0),
          new ScAddress(7 + dx, 0, 0),
        ),
      ).toBe(expected);
      const up = shift(
        doc,
        new ScRange(0, top + count, 0, doc.MaxCol(), doc.MaxRow(), 0),
        0,
        -count,
      );
      expect(
        shiftedFormula(up, "=SUM(A3:A7)", new ScAddress(0, 7, 0), new ScAddress(0, 7 - count, 0)),
      ).toBe(vertical);
    } finally {
      doc.Dispose();
    }
  },
);

it("keeps sticky ranges and expands only fully covered adjacent edges when enabled", /** Tests native user preference and full-axis treatment. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    const operation = shift(doc, new ScRange(1, 4, 0, 2, doc.MaxRow(), 0), 0, 2);
    const formulaPosition = new ScAddress(0, 0, 0);
    expect(shiftedFormula(operation, "=SUM(B2:C4)", formulaPosition, formulaPosition)).toBe(
      "=SUM(B2:C4)",
    );
    doc.SetExpandRefs(true);
    expect(shiftedFormula(operation, "=SUM(B2:C4)", formulaPosition, formulaPosition)).toBe(
      "=SUM(B2:C6)",
    );
    expect(shiftedFormula(operation, "=SUM(B2:D4)", formulaPosition, formulaPosition)).toBe(
      "=SUM(B2:D4)",
    );
    const source = new ScComplexRefData();
    source.InitRange(1, 0, 0, 1, doc.MaxRow(), 0);
    const code = new ScTokenArray(doc);
    const operand = code.AddDoubleReference(source) as ScDoubleRefToken;
    const deletion = shift(doc, new ScRange(1, 5, 0, 2, doc.MaxRow(), 0), 0, -2);
    expect(code.AdjustReferenceOnShift(deletion, formulaPosition)).toMatchObject({
      mbValueChanged: true,
      mbReferenceModified: false,
    });
    expect(operand.GetDoubleRef().Ref2.Row()).toBe(doc.MaxRow());
    code.Clear();
  } finally {
    doc.Dispose();
  }
});

it("marks and restores a deleted axis and reports only the first new reference error", /** Checks deleted flags, original raw coordinates and native first-error state. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    const code = new ScTokenArray(doc);
    const data = new ScSingleRefData();
    data.InitAddress(4, 4, 0);
    const token = code.AddSingleReference(data) as ScSingleRefToken;
    const deletion = shift(doc, new ScRange(0, 5, 0, doc.MaxCol(), doc.MaxRow(), 0), 0, -1);
    const position = new ScAddress(7, 9, 0);
    expect(code.AdjustReferenceOnShift(deletion, position).mbValueChanged).toBe(true);
    expect(token.GetSingleRef().IsRowDeleted()).toBe(true);
    expect(deletion.maRefErrors.mbErrorCreated).toBe(true);
    expect(deletion.maRefErrors.maFormulaCell.GetVars()).toEqual([7, 8, 0]);
    const insertion = shift(doc, new ScRange(0, 4, 0, doc.MaxCol(), doc.MaxRow(), 0), 0, 1);
    expect(code.AdjustReferenceOnShift(insertion, new ScAddress(7, 8, 0)).mbValueChanged).toBe(
      true,
    );
    expect(token.GetSingleRef().Row()).toBe(4);
    code.Clear();
  } finally {
    doc.Dispose();
  }
});

it("ports native column growth and keeps third-party sheet targets stable", /** Checks the original B4 to D4 shift plus local and external references. @returns Nothing. */ () => {
  const doc = workbook();
  doc.InsertTab(1, unicode("Other"));
  try {
    const insertion = shift(doc, new ScRange(0, 0, 0, doc.MaxCol(), doc.MaxRow(), 0), 2, 0);
    const oldPosition = new ScAddress(1, 3, 0);
    const newPosition = new ScAddress(3, 3, 0);
    expect(shiftedFormula(insertion, "=SUM(B1:B3)", oldPosition, newPosition)).toBe("=SUM(D1:D3)");
    expect(shiftedFormula(insertion, "=$Other.B1", oldPosition, newPosition)).toBe("=$Other.B1");
    expect(
      shiftedFormula(insertion, "='file:///Existing.ods'#$Other.B1", oldPosition, newPosition),
    ).toBe("='file:///Existing.ods'#$Other.B1");
  } finally {
    doc.Dispose();
  }
});

it("marks names and structured ranges only when their owning definition is affected", /** Verifies compound owner information in the original shift result. @returns Nothing. */ () => {
  const doc = workbook();
  const code = new ScTokenArray(doc);
  try {
    const context = shift(doc, new ScRange(0, 1, 0, doc.MaxCol(), doc.MaxRow(), 0), 0, 1);
    const data = new ScDBData("Ledger", new ScRange(0, 0, 0, 1, 1, 0));
    assert(doc.GetDBCollection().getNamedDBs().insert(data));
    code.AddToken(new FormulaIndexToken(OpCode.ocDBArea, data.GetIndex()));
    const name = new FormulaIndexToken(OpCode.ocName, 12, -1);
    code.AddToken(name);
    expect(code.AdjustReferenceOnShift(context, new ScAddress()).mbNameModified).toBe(false);
    data.SetModified(true);
    expect(code.AdjustReferenceOnShift(context, new ScAddress()).mbNameModified).toBe(true);
    data.SetModified(false);
    context.maUpdatedNames.setUpdatedName(-1, name.GetIndex());
    expect(code.AdjustReferenceOnShift(context, new ScAddress()).mbNameModified).toBe(true);
  } finally {
    code.Clear();
    doc.Dispose();
  }
});
