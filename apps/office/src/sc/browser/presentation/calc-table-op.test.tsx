/** @fileoverview Pinned Calc Multiple Operations UI workflows and native table history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRefAddress } from "../../inc/address";
import { ScTabOpParam } from "../../inc/paramisc";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { ScTabOpItem } from "../../source/ui/app/uiitems.table-op";
import { SID_TABOP } from "../../source/ui/view/cellsh1.table-op";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the mounted source dialogs and workbook. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the native Calc workbench. @returns Active view and dispatcher. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Opens Data > Multiple Operations through the actual menu. @returns Active native dialog. */
function open() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Multiple Operations/u }));
  return within(screen.getByRole("dialog", { name: "Multiple operations" }));
}

/** Changes a native reference edit. @param dialog - Active dialog queries. @param field - Source field. @param value - Entered reference. @returns Nothing. */
function enter(dialog: ReturnType<typeof within>, field: string, value: string): void {
  fireEvent.change(dialog.getByLabelText(field + ":"), { target: { value } });
}

/** Accepts a native dialog and waits for dispatcher delivery. @param dialog - Source dialog. @param answer - Button text. @returns Completion. */
async function respond(dialog: ReturnType<typeof within>, answer: string): Promise<void> {
  await act(
    /** Delivers a browser event to the native dialog. @returns Completion. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: answer })),
  );
}

it.each([false, true])(
  "ports the original one-variable calculation table UI with several formulas=%s",
  /** Ports both multipleOperations.py dialogs and all their source values. @param several - Two formula columns. @returns Completion. */ async (
    several,
  ) => {
    const current = mount();
    const view = current.controller;
    const doc = view.shell.GetDocument();
    const dispatcher = current.frame.GetDispatcher();
    const manager = view.shell.GetUndoManager();
    const cell =
      /** Forms a native cell address. @param col - Column. @param row - Row. @returns Position. */ (
        col: number,
        row: number,
      ) => new ScAddress(col, row, 0);
    expect(dispatcher.QueryState(".uno:TableOperationDialog").enabled).toBe(false);
    act(
      /** Enters the source workbook and marks the original area. @returns Nothing. */ () => {
        doc.SetValue(cell(1, 0), 10);
        doc.SetValue(cell(1, 1), 2);
        doc.SetValue(cell(1, 2), 10000);
        doc.SetValue(cell(1, 3), 2000);
        const first = unicode("=B4*(B1-B2)-B3");
        const second = unicode("=B5/B4");
        try {
          doc.SetString(1, 4, 0, first);
          if (several) doc.SetString(2, 4, 0, second);
        } finally {
          first.dispose();
          second.dispose();
        }
        for (let row = 1; row <= 10; row++) doc.SetValue(cell(3, row), row * 500);
        view.Select(3, 1);
        view.Select(several ? 5 : 4, 10, true);
      },
    );
    expect(dispatcher.QueryDispatch(".uno:TableOperationDialog")?.slot.slotId).toBe(26154);
    expect(dispatcher.QueryDispatch(".uno:TableOperation")?.slot.slotId).toBe(26346);
    const dialog = open();
    expect(dialog.getByLabelText("Formulas:")).toHaveFocus();
    enter(dialog, "Formulas", several ? "$B$5:$C$5" : "$B$5");
    enter(dialog, "Column input cell", "$B$4");
    await respond(dialog, "OK");
    expect(screen.queryByRole("dialog", { name: "Multiple operations" })).toBeNull();
    const expected = [-6000, -2000, 2000, 6000, 10000, 14000, 18000, 22000, 26000, 30000];
    const ratios = [-12, -2, 1.33, 3, 4, 4.67, 5.14, 5.5, 5.78, 6];
    for (let row = 1; row <= 10; row++) {
      expect(doc.GetValue(cell(4, row))).toBe(expected[row - 1]);
      if (several) expect(doc.GetValue(cell(5, row))).toBeCloseTo(ratios[row - 1] as number, 2);
    }
    expect(doc.GetValue(cell(1, 3))).toBe(2000);
    expect(doc.GetValue(cell(1, 4))).toBe(6000);
    expect(manager.GetUndoActionCount()).toBe(1);
    expect(manager.GetUndoAction()?.GetComment()).toBe("Multiple operations");
    act(
      /** Runs native undo and redo through the source dispatcher. @returns Nothing. */ () => {
        dispatcher.Execute(".uno:Undo");
        expect(doc.GetFormulaCell(cell(4, 1))).toBeNull();
        expect(doc.GetValue(cell(3, 1))).toBe(500);
        dispatcher.Execute(".uno:Redo");
      },
    );
    expect(doc.GetValue(cell(4, 1))).toBe(-6000);
    expect(view.viewData.GetMarkData().GetMarkArea().aStart.equals(cell(3, 1))).toBe(true);
  },
);

it("picks a formula range and single input, validates in source order and protects the original block", /** Exercises RefEdit focus, native picker and slot protection. @returns Completion. */ async () => {
  const current = mount();
  const view = current.controller;
  const doc = view.shell.GetDocument();
  const dispatcher = current.frame.GetDispatcher();
  act(
    /** Gives the original dialog a simple two-cell mark. @returns Nothing. */ () => {
      view.Select(3, 1);
      view.Select(4, 1, true);
    },
  );
  const dialog = open();
  await respond(dialog, "OK");
  let warning = within(screen.getByRole("alertdialog", { name: "Multiple operations" }));
  expect(warning.getByRole("button", { name: "Cancel" })).toHaveFocus();
  expect(warning.getByText("No formula specified.")).toBeInTheDocument();
  await respond(warning, "OK");
  expect(dialog.getByLabelText("Formulas:")).toHaveFocus();

  fireEvent.click(dialog.getByRole("button", { name: "Select formulas" }));
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^B5(?:\s|$)/u }), {
    button: 0,
    pointerId: 31,
  });
  fireEvent.pointerMove(screen.getByRole("gridcell", { name: /^C5(?:\s|$)/u }), { pointerId: 31 });
  fireEvent.pointerUp(window, { pointerId: 31 });
  expect(dialog.getByLabelText("Formulas:")).toHaveValue("$B$5:$C$5");
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  expect(view.viewData.GetMarkData().GetMarkArea().aStart.GetVars()).toEqual([3, 1, 0]);
  await respond(dialog, "OK");
  warning = within(screen.getByRole("alertdialog", { name: "Multiple operations" }));
  expect(warning.getByText("Neither row or column specified.")).toBeInTheDocument();
  await respond(warning, "Cancel");
  expect(dialog.getByLabelText("Row input cell:")).toHaveFocus();
  fireEvent.click(dialog.getByRole("button", { name: "Select row input cell" }));
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^B4(?:\s|$)/u }), {
    button: 0,
    pointerId: 32,
  });
  fireEvent.pointerUp(window, { pointerId: 32 });
  expect(dialog.getByLabelText("Row input cell:")).toHaveValue("$B$4");
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  await respond(dialog, "OK");
  warning = within(screen.getByRole("alertdialog", { name: "Multiple operations" }));
  expect(warning.getByText("Formulas don't form a column.")).toBeInTheDocument();
  await respond(warning, "OK");
  await respond(dialog, "Cancel");

  const input = new ScTabOpParam();
  input.aRefFormulaCell = new ScRefAddress(1, 4, 0);
  input.aRefFormulaEnd = new ScRefAddress(input.aRefFormulaCell);
  input.aRefColCell = new ScRefAddress(1, 3, 0);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  act(
    /** Protects the target and sends the original typed execution slot. @returns Nothing. */ () => {
      doc.SetTabProtection(0, protection);
      view.SyncSheetView();
      dispatcher.ExecuteRequest(new SfxRequest(SID_TABOP, [new ScTabOpItem(SID_TABOP, input)]));
    },
  );
  expect(dispatcher.QueryState(".uno:TableOperationDialog").enabled).toBe(false);
  expect(doc.GetFormulaCell(new ScAddress(4, 1, 0))).toBeNull();
  expect(view.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
});
