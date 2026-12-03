/** @fileoverview Native array formula entry through Calc input and worksheet history. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { ScMatrixMode } from "../../inc/formulacell";
import { ScEnterMode, ScInputMode } from "../../inc/global";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

afterEach(cleanup);

it("commits a formula-line array and restores the previous selected block with undo", /** Ports the explicit array entry through the browser input bar. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const marks = controller.viewData.GetMarkData();
  const range = new ScRange(3, 0, 0, 3, 2, 0);
  const master = range.aStart;
  const finalMember = range.aEnd;
  try {
    doc.SetValue(new ScAddress(1, 0, 0), 10);
    doc.SetValue(new ScAddress(1, 1, 0), 20);
    doc.SetValue(new ScAddress(1, 2, 0), 30);
    doc.SetValue(new ScAddress(3, 1, 0), 99);
    controller.Select(3, 0);
    marks.SetMarkArea(range);
    render(<CalcWorkbench {...session} />);
    const input = screen.getByRole("textbox", { name: "Input line" });
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "=B1:B3" } });
    fireEvent.keyDown(input, { key: "Enter", ctrlKey: true, shiftKey: true });
    expect(doc.GetFormulaCell(master)?.GetMatColsRows()).toEqual([1, 3]);
    expect(doc.GetFormulaCell(finalMember)?.GetMatrixOrigin()?.equals(master)).toBe(true);
    expect(doc.GetValue(finalMember)).toBe(30);
    expect(controller.mode).toBe(ScInputMode.SC_INPUT_NONE);
    act(
      /** Restores values and removes old array members. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(doc.GetFormulaCell(master)).toBeNull();
    expect(doc.GetFormulaCell(finalMember)).toBeNull();
    expect(doc.GetValue(new ScAddress(3, 1, 0))).toBe(99);
    act(
      /** Reapplies the recorded block matrix operation. @returns Nothing. */ () => {
        expect(controller.Redo()).toBe(true);
      },
    );
    expect(doc.GetValue(finalMember)).toBe(30);
    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      expect(reopened.GetFormulaCell(master)?.GetMatColsRows()).toEqual([1, 3]);
      expect(reopened.GetValue(finalMember)).toBe(30);
    } finally {
      reopened.Dispose();
    }
  } finally {
    session.Close();
  }
});

it("ports testSpillErrorAutoExpandEmpty and testSpillErrorAutoExpand", /** Checks actual inferred dimensions and leaves the blocker in place. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const a1 = new ScAddress(0, 0, 0);
  const a2 = new ScAddress(0, 1, 0);
  const a3 = new ScAddress(0, 2, 0);
  try {
    doc.SetValue(new ScAddress(1, 0, 0), 10);
    doc.SetValue(new ScAddress(1, 1, 0), 20);
    doc.SetValue(new ScAddress(1, 2, 0), 30);
    expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "=B1:B3")).toBe(true);
    expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
    expect(doc.GetValue(a1)).toBe(10);
    expect(doc.GetValue(a2)).toBe(20);
    expect(doc.GetValue(a3)).toBe(30);
    expect(doc.GetFormulaCell(a3)?.GetMatrixFlag()).toBe(ScMatrixMode.Reference);
    expect(controller.Undo()).toBe(true);
    controller.Select(1, 0);
    controller.Select(0, 0);
    doc.SetValue(a2, 77);
    expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "=B1:B3")).toBe(true);
    expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
    expect(doc.GetFormulaCell(a1)?.GetErrCode()).toBe(FormulaError.Spill);
    expect(doc.GetFormulaCell(a1)?.GetMatColsRows()).toEqual([1, 1]);
    expect(doc.GetValue(a2)).toBe(77);
    expect(doc.GetFormulaCell(a3)).toBeNull();
    expect(controller.Undo()).toBe(true);
    expect(doc.GetValue(a2)).toBe(77);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetValue(a2)).toBe(20);
  } finally {
    session.Close();
  }
});

it("converts an unchanged ordinary formula through the grid matrix key", /** Ports the tdf104888 input-mode change through Calc's update and Enter path. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const position = new ScAddress(0, 0, 0);
  const source = unicode("=1+2");
  try {
    doc.SetFormula(position, source, doc.GetGrammar());
    render(<CalcWorkbench {...session} />);
    act(
      /** Starts editing the existing draft without altering the formula. @returns Nothing. */ () => {
        expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE)).toBe(true);
      },
    );
    expect(controller.inputHandler.IsModified()).toBe(false);
    const input = screen.getByRole("textbox", { name: "Edit cell A1" });
    fireEvent.keyDown(input, { key: "Enter", ctrlKey: true, shiftKey: true });
    expect(doc.GetFormulaCell(position)?.GetMatrixFlag()).toBe(ScMatrixMode.Formula);
    expect(doc.GetValue(position)).toBe(3);
  } finally {
    source.dispose();
    session.Close();
  }
});

it("retains the source active-tab history after inserting into grouped sheets", /** Covers the original history asymmetry with a grouped entry. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const origin = new ScAddress(3, 0, 0);
  const otherOrigin = new ScAddress(3, 0, 1);
  const tabName = unicode("Other");
  try {
    doc.InsertTab(1, tabName);
    const marks = controller.viewData.GetMarkData();
    marks.SelectTable(1, true);
    controller.Select(3, 0);
    marks.SetMarkArea(new ScRange(3, 0, 0, 3, 1, 0));
    expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "=1+2")).toBe(true);
    expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
    expect(doc.GetFormulaCell(origin)?.GetMatColsRows()).toEqual([1, 2]);
    expect(doc.GetFormulaCell(otherOrigin)?.GetMatColsRows()).toEqual([1, 2]);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetFormulaCell(origin)).toBeNull();
    expect(doc.GetFormulaCell(otherOrigin)?.GetMatColsRows()).toEqual([1, 2]);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetValue(origin)).toBe(3);
  } finally {
    tabName.dispose();
    session.Close();
  }
});
