/** @fileoverview Pinned Calc Sampling UI, source row methods and compound history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScSamplingDialog } from "../../source/ui/StatisticsDialogs/SamplingDialog";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the original worksheet and optional source RNG controls. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    vi.restoreAllMocks();
  },
);

/** Makes the original Calc worksheet and selects an input range. @param area - Selected workbook input. @param ui - Whether to show the native sheet UI. @returns Workbook. */
function mount(area: ScRange, ui = true): ScDocument {
  session = createCalcSession();
  if (ui) render(<CalcWorkbench {...session} />);
  act(
    /** Marks the original input range and syncs the dispatcher. @returns Nothing. */ () => {
      session?.controller.GetViewShell().MarkRange(area, false);
      session?.controller.SyncSheetView();
    },
  );
  return session.controller.shell.GetDocument();
}

/** Dispatches the original source slot from the active frame. @param command - UNO command. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Flushes the native view and modeless request. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(".uno:" + command);
    },
  );
}

/** Opens the native modeless Sampling window. @returns Scoped controls. */
async function open() {
  await dispatch("SamplingDialog");
  return within(screen.getByRole("dialog", { name: "Sampling" }));
}

/** Reads one native worksheet output column. @param doc - Workbook. @param col - First output column. @param first - First output row. @param count - Number of original rows. @returns Numeric values. */
function values(doc: ScDocument, col: number, first: number, count: number): number[] {
  return Array.from(
    { length: count },
    /** Reads actual worksheet values, including empty cells as zero. @param _value - Slot value. @param row - Relative index. @returns Numeric cell value. */
    (_value, row) => doc.GetValue(new ScAddress(col, first + row, 0)),
  );
}

/** Enters the original numerical test columns. @param doc - Workbook. @param columns - Input column count. @param rows - Input row count. @returns Nothing. */
function populate(doc: ScDocument, columns: number, rows: number): void {
  for (let col = 0; col < columns; col++)
    for (let row = 0; row < rows; row++)
      doc.SetValue(new ScAddress(col, row, 0), (col + 1) * 10 + row + 1);
}

/** Sets one original reference field. @param dialog - Sampling window. @param field - Reference caption. @param value - Native worksheet spelling. @returns Nothing. */
function reference(dialog: Awaited<ReturnType<typeof open>>, field: string, value: string): void {
  fireEvent.change(dialog.getByRole("textbox", { name: field }), { target: { value } });
}

/** Enters the original spin value. @param dialog - Sampling window. @param field - Spin caption. @param value - Numeric value. @returns Nothing. */
function spin(dialog: Awaited<ReturnType<typeof open>>, field: string, value: number): void {
  fireEvent.change(dialog.getByRole("spinbutton", { name: field }), {
    target: { value: String(value) },
  });
}

it("ports the original three-column periodic sample and grouped history", /** Repeats test_statistic_sampling with a two-row period starting at F1. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 2, 8, 0));
  populate(doc, 3, 9);
  const dialog = await open();
  expect(dialog.getByRole("textbox", { name: "Input range:" })).toHaveValue("$Sheet1.$A$1:$C$9");
  expect(dialog.getByRole("textbox", { name: "Results to:" })).toHaveFocus();
  expect(dialog.getByRole("radio", { name: "Periodic" })).toBeChecked();
  expect(dialog.getByRole("checkbox", { name: "Keep order" })).toBeChecked();
  expect(dialog.getByRole("checkbox", { name: "With replacement" })).toBeDisabled();
  expect(dialog.getByRole("spinbutton", { name: "Sample size:" })).toBeDisabled();
  expect(dialog.getByRole("button", { name: "OK" })).toBeDisabled();

  reference(dialog, "Input range:", "$Sheet1.$A$1:$C$9");
  reference(dialog, "Results to:", "$Sheet1.$F$1");
  spin(dialog, "Period:", 2);
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(values(doc, 5, 0, 4)).toEqual([12, 14, 16, 18]);
  expect(values(doc, 6, 0, 4)).toEqual([22, 24, 26, 28]);
  expect(values(doc, 7, 0, 4)).toEqual([32, 34, 36, 38]);
  expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Sampling");

  await dispatch("Undo");
  for (const column of [5, 6, 7]) expect(values(doc, column, 0, 4)).toEqual([0, 0, 0, 0]);
  await dispatch("Redo");
  expect(values(doc, 5, 0, 4)).toEqual([12, 14, 16, 18]);
  fireEvent.click((await open()).getByRole("button", { name: "Cancel" }));
  expect(values(doc, 7, 0, 4)).toEqual([32, 34, 36, 38]);
});

it("ports tdf142986 sampling all 200 Fill Series values without a zero result", /** Replays both original Calc commands with live reference fields. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 0, 199, 0));
  await dispatch("FillSeries");
  const fill = within(screen.getByRole("dialog", { name: "Fill Series" }));
  fireEvent.change(fill.getByRole("textbox", { name: "Start value" }), { target: { value: "1" } });
  fireEvent.change(fill.getByRole("textbox", { name: "Increment" }), { target: { value: "1" } });
  await act(
    /** Waits for the original Fill Series request to finish. @returns Completion. */
    async () => {
      fireEvent.click(fill.getByRole("button", { name: "OK" }));
    },
  );
  expect(doc.GetValue(new ScAddress(0, 199, 0))).toBe(200);

  const dialog = await open();
  expect(dialog.getByRole("textbox", { name: "Input range:" })).toHaveValue("$Sheet1.$A$1:$A$200");
  reference(dialog, "Results to:", "$B$1");
  fireEvent.click(dialog.getByRole("radio", { name: "Random" }));
  spin(dialog, "Sample size:", 200);
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(values(doc, 1, 0, 200)).toEqual(values(doc, 0, 0, 200));

  await dispatch("Undo");
  expect(doc.GetValue(new ScAddress(1, 199, 0))).toBe(0);
  expect(doc.GetValue(new ScAddress(0, 199, 0))).toBe(200);
});

it("crops the output area, couples the random checkboxes and applies their original limits", /** Checks two reference edits, output range picking and sample size state. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 0, 3, 0));
  populate(doc, 1, 4);
  const dialog = await open();
  reference(dialog, "Input range:", "A1:A2;A3:A4");
  reference(dialog, "Results to:", "E2:E4");
  expect(dialog.getByRole("textbox", { name: "Results to:" })).toHaveValue("$E$2");
  expect(dialog.getByRole("button", { name: "OK" })).toBeDisabled();
  reference(dialog, "Input range:", "A1:A4");
  fireEvent.click(dialog.getByRole("radio", { name: "Random" }));
  expect(dialog.getByRole("spinbutton", { name: "Sample size:" })).toHaveValue(1);
  reference(dialog, "Results to:", "E2:E4");
  expect(dialog.getByRole("spinbutton", { name: "Sample size:" })).toHaveValue(3);

  fireEvent.click(dialog.getByRole("checkbox", { name: "With replacement" }));
  expect(dialog.getByRole("checkbox", { name: "Keep order" })).not.toBeChecked();
  spin(dialog, "Sample size:", 6);
  expect(dialog.getByRole("spinbutton", { name: "Sample size:" })).toHaveValue(6);
  fireEvent.click(dialog.getByRole("checkbox", { name: "Keep order" }));
  expect(dialog.getByRole("checkbox", { name: "With replacement" })).not.toBeChecked();
  expect(dialog.getByRole("spinbutton", { name: "Sample size:" })).toHaveValue(4);

  fireEvent.click(dialog.getByRole("button", { name: "Select output range" }));
  const target = screen.getByRole("gridcell", { name: /^C2(?: |$)/u });
  fireEvent.pointerDown(target, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(target, { pointerId: 1, button: 0 });
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  expect(dialog.getByRole("textbox", { name: "Results to:" })).toHaveValue("$C$2");
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(values(doc, 2, 1, 4)).toEqual([11, 12, 13, 14]);
});

it("uses fresh per-column draws and preserves the native nearest-unused selection", /** Replays random draws with and without replacement against live numerical columns. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 1, 3, 0), false);
  populate(doc, 2, 4);
  const controller = session?.controller;
  if (!controller) throw new Error("Expected the active worksheet");
  const model = new ScSamplingDialog(controller.viewData);
  model.SetText("output", "$E$1");
  model.SetMethod("random");
  model.SetKeepOrder(false);
  model.SetSampleSize(3);

  vi.spyOn(Math, "random").mockReturnValue(0.4);
  expect(model.PerformSampling(controller.shell)?.written).toBe(true);
  expect(values(doc, 4, 0, 3)).toEqual([12, 13, 11]);
  expect(values(doc, 5, 0, 3)).toEqual([22, 23, 21]);
  await dispatch("Undo");
  expect(values(doc, 4, 0, 3)).toEqual([0, 0, 0]);

  model.SetWithReplacement(true);
  model.SetSampleSize(5);
  expect(model.PerformSampling(controller.shell)?.written).toBe(true);
  expect(values(doc, 4, 0, 5)).toEqual([12, 12, 12, 12, 12]);
  expect(values(doc, 5, 0, 5)).toEqual([22, 22, 22, 22, 22]);
});

it("reads overlapping input live and preserves the original repaint endpoint", /** Checks the native interleaved read/write order and reported range. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 0, 3, 0), false);
  populate(doc, 1, 4);
  const controller = session?.controller;
  if (!controller) throw new Error("Expected the active worksheet");
  const model = new ScSamplingDialog(controller.viewData);
  model.SetText("output", "$A$2");
  const output = model.PerformSampling(controller.shell);
  expect(output?.modifiedRange.aStart.GetVars()).toEqual([0, 1, 0]);
  expect(output?.modifiedRange.aEnd.GetVars()).toEqual([1, 5, 1]);
  expect(values(doc, 0, 0, 5)).toEqual([11, 11, 11, 11, 11]);
  await dispatch("Undo");
  expect(values(doc, 0, 0, 5)).toEqual([11, 12, 13, 14, 0]);
});
