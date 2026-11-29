/** @fileoverview Native Calc Detective termination and alien dependent removal. */
import { expect, it } from "vitest";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScDetectiveTrace } from "./detfunc.trace";

/** Enters a native formula at a source address. @param doc - Document. @param col - Target column. @param tab - Target tab. @param formula - Formula source. @returns Nothing. */
function setFormula(doc: ScDocument, col: number, tab: number, formula: string): void {
  const source = unicode(formula);
  try {
    doc.SetString(new ScAddress(col, 0, tab), source);
  } finally {
    source.dispose();
  }
}

it("terminates repeated trace expansion through circular references", /** Ensures no repeated arrows are added to an already complete cycle. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  const pos = new ScAddress(0, 0, 0);
  try {
    doc.InsertTab(0, name);
    setFormula(doc, 0, 0, "=B1");
    setFormula(doc, 1, 0, "=A1");
    const page = doc.FetchTable(0)?.drawPage;
    if (!page) throw new Error("Missing draw page.");
    page.SetDetectiveArrows(new ScDetectiveTrace(doc, pos, "precedents").Show() ?? []);
    expect(page.GetDetectiveArrows()).toHaveLength(1);
    page.SetDetectiveArrows(new ScDetectiveTrace(doc, pos, "precedents").Show() ?? []);
    expect(page.GetDetectiveArrows()).toHaveLength(2);
    expect(new ScDetectiveTrace(doc, pos, "precedents").Show()).toBeUndefined();
  } finally {
    name.dispose();
    doc.Dispose();
  }
});

it("preserves an outgoing marker when Remove Dependents has no local formula target", /** Reflects the native same-sheet removal scope while both sheets remain open. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const source = unicode("Sheet1");
  const other = unicode("Other");
  const pos = new ScAddress(0, 0, 0);
  try {
    doc.InsertTab(0, source);
    doc.InsertTab(1, other);
    setFormula(doc, 0, 1, "=$Sheet1.A1");
    const page = doc.FetchTable(0)?.drawPage;
    if (!page) throw new Error("Missing draw page.");
    page.SetDetectiveArrows(new ScDetectiveTrace(doc, pos, "dependents").Show() ?? []);
    expect(page.GetDetectiveArrows()).toEqual([
      { source: [0, 0, 0, 0], destination: null, error: false },
    ]);
    expect(new ScDetectiveTrace(doc, pos, "dependents", true).Delete()).toBeUndefined();
  } finally {
    source.dispose();
    other.dispose();
    doc.Dispose();
  }
});

it("uses the last formula in a range for error lookup and colouring", /** Preserves the range error result used by native HasError and ShowError. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  const target = new ScAddress(2, 0);
  try {
    doc.InsertTab(0, name);
    setFormula(doc, 0, 0, "=1/0");
    setFormula(doc, 1, 0, "=1+1");
    setFormula(doc, 2, 0, "=SUM(A1:B1)");
    const trace = new ScDetectiveTrace(doc, target, "precedents");
    const arrow = { source: [0, 0, 1, 0], destination: [2, 0], error: false };
    expect(trace.Show()).toEqual([arrow]);
    expect(trace.ShowError()).toEqual([arrow]);
    setFormula(doc, 1, 0, "=2/0");
    expect(new ScDetectiveTrace(doc, target, "precedents").ShowError()).toEqual([
      { source: [1, 0, 1, 0], destination: [2, 0], error: true },
    ]);
  } finally {
    name.dispose();
    doc.Dispose();
  }
});
