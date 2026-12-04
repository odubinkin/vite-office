/** @fileoverview Insert Cells and Delete Cells regressions through the native Calc view. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

/** Runs a source UNO slot through the live Sfx frame and waits for completion. @param session - Calc session. @param url - Native command. @returns Whether the operation changed the workbook. */
async function execute(session: ReturnType<typeof createCalcSession>, url: string) {
  const result = session.frame.GetDispatcher().Execute(url);
  expect(result.status).toBe("executed");
  return result.status === "executed" ? await result.value : undefined;
}

it("opens both original dialogs and cancels without changing cells", /** Ports the source InsertCell and DeleteCell entries from openDialogs.py. @returns Completion. */ async () => {
  const session = createCalcSession();
  const doc = session.controller.shell.GetDocument();
  try {
    doc.SetValue(new ScAddress(0, 0, 0), 10);
    render(<CalcWorkbench {...session} />);
    fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Insert Cells/u }));
    const insert = within(screen.getByRole("dialog", { name: "Insert Cells" }));
    expect(insert.getByRole("group", { name: "Selection" })).toBeTruthy();
    expect(insert.getAllByRole("radio")).toHaveLength(4);
    expect(insert.getByRole("radio", { name: "Shift cells down" })).toHaveProperty("checked", true);
    fireEvent.keyDown(insert.getByRole("radio", { name: "Shift cells down" }), { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Insert Cells" })).toBeNull();

    fireEvent.contextMenu(screen.getByRole("gridcell", { name: /^A1\b/u }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete…" }));
    const del = within(screen.getByRole("dialog", { name: "Delete Cells" }));
    expect(del.getAllByRole("radio")).toHaveLength(4);
    expect(del.getByRole("radio", { name: "Shift cells up" })).toHaveProperty("checked", true);
    await act(
      /** Cancels the original deletion modal. @returns Completion. */ async () => {
        fireEvent.click(del.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(screen.queryByRole("dialog", { name: "Delete Cells" })).toBeNull();
    expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(10);
    expect(session.controller.CanUndo()).toBe(false);
  } finally {
    cleanup();
    session.Close();
  }
});

it("re-enables the native column count after a marked selection changes radio choice (CALC-1011)", /** Exercises the original numeric controls and resulting whole-column count. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    controller.Select(1, 1);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(1, 1, 0, 2, 1, 0));
    doc.SetValue(new ScAddress(1, 2, 0), 18);
    render(<CalcWorkbench {...session} />);
    fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Insert Cells/u }));
    const dialog = within(screen.getByRole("dialog", { name: "Insert Cells" }));
    const count = dialog.getByRole("spinbutton", { name: "Number of columns" });
    expect(count).toHaveProperty("disabled", true);
    expect(count).toHaveProperty("value", "1");
    fireEvent.click(dialog.getByRole("radio", { name: "Entire column" }));
    expect(count).toHaveProperty("disabled", false);
    expect(count).toHaveProperty("max", "4000");
    fireEvent.change(count, { target: { value: "3" } });
    await act(
      /** Accepts the native column insertion. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect(doc.GetValue(new ScAddress(1, 2, 0))).toBe(0);
    expect(doc.GetValue(new ScAddress(5, 2, 0))).toBe(18);
  } finally {
    cleanup();
    session.Close();
  }
});

it("checks the row end even for a counted column insertion (CALC-1012)", /** Keeps the native bound before column normalization. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    controller.Select(1, doc.MaxRow());
    doc.SetValue(new ScAddress(1, 0, 0), 18);
    const pending = execute(session, ".uno:InsertCell");
    const dialogs = session.sheetWorkflows.cellShift.dialogs;
    const dialog = dialogs.GetSnapshot();
    expect(dialog).toBeDefined();
    if (!dialog) return;
    dialogs.Complete(dialog.id, { flag: "C", additional: 1 });
    expect(await pending).toBe(false);
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(18);
    expect(controller.CanUndo()).toBe(false);
  } finally {
    session.Close();
  }
});

it("dispatches typed Flags and updates only the horizontal strip and its references", /** Verifies both operations and reference restoration through native history. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    const edited = new ScAddress(1, 1, 0);
    const shifted = new ScAddress(2, 1, 0);
    const next = new ScAddress(3, 1, 0);
    const independent = new ScAddress(1, 2, 0);
    const formula = new ScAddress(0, 0, 0);
    doc.SetValue(edited, 31);
    doc.SetValue(shifted, 32);
    doc.SetValue(independent, 99);
    doc.SetFormula(formula, unicode("=B2"), doc.GetGrammar());
    controller.Select(1, 1);
    expect(await execute(session, ".uno:InsertCell?Flags:string=%3E")).toBe(true);
    expect(doc.GetValue(edited)).toBe(0);
    expect(doc.GetValue(shifted)).toBe(31);
    expect(doc.GetValue(next)).toBe(32);
    expect(doc.GetValue(formula)).toBe(31);
    expect(doc.GetValue(independent)).toBe(99);
    controller.Select(2, 1);
    expect(await execute(session, ".uno:DeleteCell?Flags:string=L")).toBe(true);
    expect(doc.GetValue(shifted)).toBe(32);
    expect(doc.GetValue(independent)).toBe(99);
    expect(controller.Undo()).toBe(true);
    expect(doc.GetValue(shifted)).toBe(31);
    expect(doc.GetValue(formula)).toBe(31);
    expect(controller.Redo()).toBe(true);
    expect(doc.GetValue(shifted)).toBe(32);
  } finally {
    session.Close();
  }
});

it("dispatches the direct down and right slots and resizes a merge inside the strip", /** Verifies the worksheet slot state and actual merge ownership. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const doc = controller.shell.GetDocument();
  try {
    doc.DoMerge(0, 0, 0, 2, 0);
    doc.SetValue(new ScAddress(0, 0, 0), 11);
    doc.SetValue(new ScAddress(1, 1, 0), 13);
    controller.Select(0, 1);
    controller.viewData.GetMarkData().SetMarkArea(new ScRange(0, 1, 0));
    expect(await execute(session, ".uno:InsertCellsDown")).toBe(true);
    const merge = new ScRange(0, 0, 0);
    doc.ExtendMergeRange(merge);
    expect(merge.aEnd.Row()).toBe(3);
    expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(13);
    expect(controller.Undo()).toBe(true);
    const original = new ScRange(0, 0, 0);
    doc.ExtendMergeRange(original);
    expect(original.aEnd.Row()).toBe(2);

    controller.Select(1, 1);
    expect(await execute(session, ".uno:InsertCellsRight")).toBe(true);
    expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(13);
    controller.Header("column", 1);
    expect(frame.GetDispatcher().Execute(".uno:InsertCellsDown").status).toBe("disabled");
    controller.Header("row", 1);
    expect(frame.GetDispatcher().Execute(".uno:InsertCellsRight").status).toBe("disabled");
  } finally {
    session.Close();
  }
});

it("deletes upward from the original dialog and restores the removed cells", /** Verifies confirmation through the source dialog and exact vertical geometry. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    doc.SetValue(new ScAddress(0, 1, 0), 7);
    doc.SetValue(new ScAddress(0, 2, 0), 8);
    doc.SetValue(new ScAddress(1, 1, 0), 9);
    controller.Select(0, 1);
    render(<CalcWorkbench {...session} />);
    fireEvent.contextMenu(screen.getByRole("gridcell", { name: /^A2\b/u }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete…" }));
    const dialog = within(screen.getByRole("dialog", { name: "Delete Cells" }));
    fireEvent.click(dialog.getByRole("radio", { name: "Shift cells up" }));
    await act(
      /** Confirms the original delete request. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(8);
    expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(9);
    act(
      /** Undoes the bounded deletion. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(7);
    expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(8);
  } finally {
    cleanup();
    session.Close();
  }
});

it("keeps a perpendicular merge intact when it crosses the shifted strip", /** Verifies operation admission before values or undo history change. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  try {
    doc.DoMerge(0, 2, 1, 2, 0);
    doc.SetValue(new ScAddress(0, 2, 0), 14);
    controller.Select(0, 0);
    expect(await execute(session, ".uno:InsertCellsDown")).toBe(false);
    expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(14);
    const original = new ScRange(0, 2, 0);
    doc.ExtendMergeRange(original);
    expect(original.aEnd.Col()).toBe(1);
    expect(controller.CanUndo()).toBe(false);
  } finally {
    session.Close();
  }
});

it("retains whole-axis choices for disjoint deletion", /** Exercises the source multi-mark admission and disabled shift radios. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, sheetWorkflows } = session;
  try {
    const marks = controller.viewData.GetMarkData();
    marks.SetMultiMarkArea(new ScRange(0, 1, 0));
    marks.SetMultiMarkArea(new ScRange(0, 3, 0));
    const pending = execute(session, ".uno:DeleteCell");
    const request = sheetWorkflows.cellShift.dialogs.GetSnapshot();
    expect(
      request?.request.choices.map(
        /** Reads native radio sensitivity. @param choice - Dialog choice. @returns Whether selectable. */ (
          choice,
        ) => choice.enabled,
      ),
    ).toEqual([false, false, true, true]);
    if (request) sheetWorkflows.cellShift.dialogs.Cancel(request.id);
    expect(await pending).toBe(false);
  } finally {
    session.Close();
  }
});
