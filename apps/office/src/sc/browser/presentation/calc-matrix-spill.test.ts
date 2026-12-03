/** @fileoverview Worksheet matrix spill reconciliation and native history. */
import { expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { ScAddress, ScRange } from "../../inc/address";
import { ScEnterMode, ScInputMode } from "../../inc/global";
import { createCalcSession } from "../composition/calc-module";

const a1 = new ScAddress(0, 0, 0);
const a2 = new ScAddress(0, 1, 0);
const a3 = new ScAddress(0, 2, 0);

/** Seeds a supported array result and enters it through the worksheet input handler. @param session - Actual worksheet. @param blocker - Optional occupied spill member. @returns Nothing. */
function enterArray(session: ReturnType<typeof createCalcSession>, blocker?: number): void {
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(1, 0, 0), 10);
  doc.SetValue(new ScAddress(1, 1, 0), 20);
  doc.SetValue(new ScAddress(1, 2, 0), 30);
  if (blocker !== undefined) doc.SetValue(a2, blocker);
  expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "=B1:B3")).toBe(true);
  expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
}

it("ports testSpillMatrixResolveAfterBlockerDelete and testSpillMatrixUndoRedoBlockerDelete", /** Retries the result when Delete releases a member and reconciles each history direction. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const doc = controller.shell.GetDocument();
  try {
    enterArray(session, 99);
    expect(doc.GetFormulaCell(a1)?.GetErrCode()).toBe(FormulaError.Spill);
    controller.Select(0, 1);
    const deletion = frame.GetDispatcher().Execute(".uno:ClearContents");
    expect(deletion.status).toBe("executed");
    if (deletion.status === "executed") await deletion.value;
    expect(doc.GetFormulaCell(a1)?.GetMatColsRows()).toEqual([1, 3]);
    expect(doc.GetValue(a2)).toBe(20);
    expect(doc.GetValue(a3)).toBe(30);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetFormulaCell(a1)?.GetErrCode()).toBe(FormulaError.Spill);
    expect(doc.GetFormulaCell(a1)?.GetMatColsRows()).toEqual([1, 1]);
    expect(doc.GetValue(a2)).toBe(99);
    expect(doc.GetFormulaCell(a3)).toBeNull();
    expect(controller.Redo()).toBe(true);
    expect(doc.GetFormulaCell(a3)?.GetMatrixOrigin()?.equals(a1)).toBe(true);
    expect(doc.GetValue(a2)).toBe(20);
  } finally {
    session.Close();
  }
});

it("ports testSpillMatrixCollapsesOnRefCellEdit", /** Types into an unmarked member and keeps range-marked writes protected. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    enterArray(session);
    controller.Select(0, 1);
    const marks = controller.viewData.GetMarkData();
    marks.SetMarkArea(new ScRange(a2, a3));
    expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "88")).toBe(false);
    controller.DeselectCells();
    expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "88")).toBe(true);
    expect(controller.Commit()).toBe(true);
    expect(doc.GetFormulaCell(a1)?.GetErrCode()).toBe(FormulaError.Spill);
    expect(doc.GetValue(a2)).toBe(88);
    expect(doc.GetFormulaCell(a3)).toBeNull();
    expect(controller.Undo()).toBe(true);
    expect(doc.GetValue(a2)).toBe(20);
    expect(doc.GetValue(a3)).toBe(30);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetFormulaCell(a1)?.GetErrCode()).toBe(FormulaError.Spill);
    expect(doc.GetValue(a2)).toBe(88);
  } finally {
    session.Close();
  }
});

it("ports testWriteToMasterReplacesWholeMatrix for normal input", /** Replaces the master and restores the entire matrix in one worksheet undo. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    enterArray(session);
    controller.Select(1, 0);
    controller.Select(0, 0);
    expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "88")).toBe(true);
    expect(controller.Commit()).toBe(true);
    expect(doc.GetValue(a1)).toBe(88);
    expect(doc.GetFormulaCell(a2)).toBeNull();
    expect(doc.GetFormulaCell(a3)).toBeNull();
    expect(controller.Undo()).toBe(true);
    expect(doc.GetFormulaCell(a1)?.GetMatColsRows()).toEqual([1, 3]);
    expect(doc.GetValue(a3)).toBe(30);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetValue(a1)).toBe(88);
    expect(doc.GetFormulaCell(a3)).toBeNull();
  } finally {
    session.Close();
  }
});
