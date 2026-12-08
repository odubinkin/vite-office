/** @fileoverview Pinned testMultipleOperations through the original live Calc reference graph. */
import { expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScTabOpMode, ScTabOpParam } from "../../../inc/paramisc";
import { ScDocShell } from "../../ui/docshell/docsh";
import { readOdsDocument, writeOdsDocument, writeOdsXml } from "../../filter/xml/xmlwrap";

/** Inserts a native Calc formula. @param doc - Workbook. @param col - Column. @param row - Row. @param source - Source formula. @returns Nothing. */
function setFormula(doc: ScDocument, col: number, row: number, source: string): void {
  const value = unicode(source);
  try {
    doc.SetString(col, row, 0, value);
  } finally {
    value.dispose();
  }
}

it("evaluates original direct and indirect table formulas and restores the originals", /** Ports TestFormula::testMultipleOperations in both native modes of dependency traversal. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetValue(new ScAddress(0, 0, 0), 1);
    setFormula(doc, 1, 0, "=A1*10");
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(10);

    const input = new ScTabOpParam();
    input.aRefFormulaCell = new ScRefAddress(1, 0, 0);
    input.aRefFormulaEnd = input.aRefFormulaCell;
    input.aRefColCell = new ScRefAddress(0, 0, 0);
    const mark = new ScMarkData(doc.GetSheetLimits());
    mark.SetMarkArea(new ScRange(0, 2, 0, 1, 4, 0));
    for (const row of [2, 3, 4]) doc.SetValue(new ScAddress(0, row, 0), row);
    doc.InsertTableOp(input, 0, 2, 1, 4, mark);
    expect(
      [2, 3, 4].map(
        /** Reads native output. @param row - Selected input row. @returns Calculation result. */ (
          row,
        ) => doc.GetValue(new ScAddress(1, row, 0)),
      ),
    ).toEqual([20, 30, 40]);
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(10);

    doc.DeleteArea(0, 2, 1, 4, mark, InsertDeleteFlags.ALL);
    setFormula(doc, 2, 0, "=B1");
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(10);
    for (const row of [2, 3, 4]) doc.SetValue(new ScAddress(0, row, 0), row + 1);
    input.aRefFormulaCell = new ScRefAddress(2, 0, 0);
    input.aRefFormulaEnd = input.aRefFormulaCell;
    doc.InsertTableOp(input, 0, 2, 1, 4, mark);
    expect(
      [2, 3, 4].map(
        /** Reads native output. @param row - Selected input row. @returns Calculation result. */ (
          row,
        ) => doc.GetValue(new ScAddress(1, row, 0)),
      ),
    ).toEqual([30, 40, 50]);
    expect([
      doc.GetValue(new ScAddress(0, 0, 0)),
      doc.GetValue(new ScAddress(1, 0, 0)),
      doc.GetValue(new ScAddress(2, 0, 0)),
    ]).toEqual([1, 10, 10]);

    doc.SetValue(new ScAddress(0, 3, 0), 8);
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(80);
    setFormula(doc, 1, 0, "=A1*2");
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(16);
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(2);
  } finally {
    shell.Close();
  }
});

it("retains the original row-only placement including its trailing formula result", /** Checks the native mixed references and one-axis range bound. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetValue(new ScAddress(0, 0, 0), 2);
    setFormula(doc, 1, 0, "=A1*2");
    setFormula(doc, 1, 1, "=A1*3");
    doc.SetValue(new ScAddress(3, 0, 0), 4);
    doc.SetValue(new ScAddress(4, 0, 0), 7);
    const input = new ScTabOpParam();
    input.aRefFormulaCell = new ScRefAddress(1, 0, 0);
    input.aRefFormulaEnd = new ScRefAddress(input.aRefFormulaCell);
    input.aRefRowCell = new ScRefAddress(0, 0, 0);
    input.meMode = ScTabOpMode.Row;
    const mark = new ScMarkData(doc.GetSheetLimits());
    mark.SetMarkArea(new ScRange(3, 0, 0, 4, 3, 0));
    doc.InsertTableOp(input, 3, 0, 4, 3, mark);
    expect(doc.GetValue(new ScAddress(3, 1, 0))).toBe(8);
    expect(doc.GetValue(new ScAddress(4, 1, 0))).toBe(14);
    expect(doc.GetValue(new ScAddress(3, 2, 0))).toBe(12);
    expect(doc.GetValue(new ScAddress(4, 2, 0))).toBe(21);
    expect(doc.GetFormulaCell(new ScAddress(4, 3, 0))).toBeNull();
  } finally {
    shell.Close();
  }
});

it("keeps both substitutions live through native ODS formula export and import", /** Checks five-reference layout, both input dependencies and real persisted formula code. @returns Completion. */ async () => {
  const shell = new ScDocShell();
  let reopened: ScDocument | undefined;
  try {
    const doc = shell.GetDocument();
    doc.SetValue(new ScAddress(0, 0, 0), 2);
    doc.SetValue(new ScAddress(1, 0, 0), 3);
    setFormula(doc, 2, 0, "=A1*B1");
    doc.SetValue(new ScAddress(4, 1, 0), 4);
    doc.SetValue(new ScAddress(5, 1, 0), 7);
    doc.SetValue(new ScAddress(3, 2, 0), 5);
    doc.SetValue(new ScAddress(3, 3, 0), 11);
    const input = new ScTabOpParam();
    input.aRefFormulaCell = new ScRefAddress(2, 0, 0);
    input.aRefFormulaEnd = new ScRefAddress(input.aRefFormulaCell);
    input.aRefRowCell = new ScRefAddress(0, 0, 0);
    input.aRefColCell = new ScRefAddress(1, 0, 0);
    input.meMode = ScTabOpMode.Both;
    const mark = new ScMarkData(doc.GetSheetLimits());
    mark.SetMarkArea(new ScRange(3, 1, 0, 5, 3, 0));
    doc.InsertTableOp(input, 3, 1, 5, 3, mark);
    const output = [
      new ScAddress(4, 2, 0),
      new ScAddress(5, 2, 0),
      new ScAddress(4, 3, 0),
      new ScAddress(5, 3, 0),
    ];
    /** Reads all trial results in their worksheet order. @param workbook - Live native document. @returns Results. */
    function values(workbook: ScDocument): number[] {
      return output.map(
        /** Reads one native numeric result. @param address - Output cell. @returns Actual calculation result. */
        (address) => workbook.GetValue(address),
      );
    }
    expect(values(doc)).toEqual([20, 35, 44, 77]);
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(6);
    expect((await writeOdsXml(doc)).files["content.xml"]).toContain("of:=MULTIPLE.OPERATIONS(");
    reopened = await readOdsDocument(await writeOdsDocument(doc));
    expect(values(reopened)).toEqual([20, 35, 44, 77]);
    reopened.SetValue(new ScAddress(3, 2, 0), 6);
    reopened.SetValue(new ScAddress(5, 1, 0), 8);
    expect(values(reopened)).toEqual([24, 48, 44, 88]);
    expect(reopened.GetValue(new ScAddress(2, 0, 0))).toBe(6);
  } finally {
    reopened?.Dispose();
    shell.Close();
  }
});

it("preserves the native three-argument check against the default second input A1", /** Captures native IsTableOpInRange behavior with no actual second substitution. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetValue(new ScAddress(0, 0, 0), 2);
    doc.SetValue(new ScAddress(0, 1, 0), 3);
    doc.SetValue(new ScAddress(1, 0, 0), 4);
    doc.SetValue(new ScAddress(1, 1, 0), 7);
    setFormula(doc, 2, 0, "=SUM(A1:A2)+B1");
    setFormula(doc, 2, 1, "=MULTIPLE.OPERATIONS(C1;B1;B2)");
    expect(doc.GetFormulaCell(new ScAddress(2, 1, 0))?.GetErrCode()).toBe(
      FormulaError.IllegalParameter,
    );
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(9);
    expect(doc.tableOp.level).toBe(0);
    expect(doc.tableOp.list).toHaveLength(0);
  } finally {
    shell.Close();
  }
});

it("retains the native empty-cell dependency notification asymmetry", /** A direct trial sees the substitution while the cached indirect source keeps the original. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    setFormula(doc, 1, 0, "=A1*10");
    setFormula(doc, 2, 0, "=B1");
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(0);
    doc.SetValue(new ScAddress(0, 2, 0), 3);
    setFormula(doc, 1, 2, "=MULTIPLE.OPERATIONS(B1;A1;A3)");
    setFormula(doc, 2, 2, "=MULTIPLE.OPERATIONS(C1;A1;A3)");
    expect(doc.GetValue(new ScAddress(1, 2, 0))).toBe(30);
    expect(doc.GetValue(new ScAddress(2, 2, 0))).toBe(0);
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(0);
  } finally {
    shell.Close();
  }
});
