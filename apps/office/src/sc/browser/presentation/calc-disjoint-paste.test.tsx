/** @fileoverview Single-source clipboard paste over native disjoint worksheet marks. */
import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress, ScRange } from "../../inc/address";
import { ScEnterMode, ScInputMode } from "../../inc/global";
import {
  calcCellClipboardFlags,
  CopyToClipSingleRange,
} from "../../source/ui/view/viewfun3.transfer";

const { mount, transfer, grid, select, browserClipboard, openPasteSpecial } =
  createCalcClipboardFixture();

/** Creates the same ScMarkData blocks used by Calc's adding selection mode. @param controller - Mounted Calc view. @param ranges - Independent target blocks. @returns Nothing. */
function markAreas(controller: ReturnType<typeof mount>, ...ranges: ScRange[]): void {
  const first = ranges[0]?.aStart;
  if (!first) throw Error("The test requires at least one target block.");
  act(
    /** Installs disjoint marks and puts the cursor at their first cell. @returns Nothing. */ () => {
      controller.Select(first.Col(), first.Row());
      const marks = controller.viewData.GetMarkData();
      marks.ResetMark();
      for (const range of ranges) marks.SetMultiMarkArea(range);
      controller.SyncSheetView();
    },
  );
}

/** Captures the selected workbook rectangle using the browser clipboard event. @param range - Source selection. @returns Owned transfer. */
function copy(range: string) {
  select(range);
  const clipboard = transfer();
  fireEvent.copy(grid(), { clipboardData: clipboard });
  return clipboard;
}

/** Triggers the original worksheet Paste command with the captured transfer. @param clipboardData - Transfer to paste. @returns Completion. */
async function paste(clipboardData: ReturnType<typeof transfer>): Promise<void> {
  await act(
    /** Pastes through the live grid. @returns Whether the event was accepted. */ async () =>
      fireEvent.paste(grid(), { clipboardData }),
  );
}

/** Accepts a single overwrite dialog after every destination has been checked. @returns Completion. */
async function replace(): Promise<void> {
  const dialog = within(screen.getByRole("alertdialog", { name: "Paste" }));
  await act(
    /** Approves the native Replace warning. @returns Whether the event was accepted. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "Yes" })),
  );
}

it("tiles one clipboard rectangle over disjoint blocks and restores them together", /** Verifies relative references, one confirmation and one native history entry. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 4);
  select("B1");
  act(
    /** Enters the relative source formula. @returns Whether accepted. */ () =>
      expect(controller.EnterString("=A1*2")).toBe(true),
  );
  const first = new ScRange(3, 0, 0, 4, 0, 0);
  const second = new ScRange(3, 2, 0, 6, 2, 0);
  const untouched = new ScAddress(5, 0);
  doc.SetValue(first.aEnd, 77);
  doc.SetValue(untouched, 55);
  const clipboard = copy("A1:B1");
  const manager = controller.shell.GetUndoManager();
  const count = manager.GetUndoActionCount();
  markAreas(controller, first, second);
  await paste(clipboard);
  expect(doc.GetValue(first.aEnd)).toBe(77);
  expect(doc.GetRefCellValue(second.aEnd).isEmpty()).toBe(true);
  await replace();
  expect(doc.GetValue(first.aEnd)).toBe(8);
  expect(doc.GetValue(second.aEnd)).toBe(8);
  expect(doc.GetValue(untouched)).toBe(55);
  expect(manager.GetUndoActionCount()).toBe(count + 1);
  expect(controller.viewData.GetMarkData().IsMultiMarked()).toBe(true);
  act(
    /** Restores all overwritten blocks, then reapplies the whole transfer. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(first.aEnd)).toBe(77);
      expect(doc.GetRefCellValue(second.aEnd).isEmpty()).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(second.aEnd)).toBe(8);
  expect(doc.GetValue(untouched)).toBe(55);
  expect(controller.viewData.GetMarkData().IsMultiMarked()).toBe(true);
});

it("rejects shapes that cannot tile the clipboard before altering either block", /** Covers the source divisibility check and preserves selection and history. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 8);
  doc.SetValue(new ScAddress(1, 0), 9);
  const clipboard = copy("A1:B1");
  const first = new ScRange(3, 0, 0, 4, 0, 0);
  const invalid = new ScRange(new ScAddress(6, 0));
  const count = controller.shell.GetUndoManager().GetUndoActionCount();
  markAreas(controller, first, invalid);
  await paste(clipboard);
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Insert into multiple selection not possible",
  );
  expect(doc.GetRefCellValue(first.aStart).isEmpty()).toBe(true);
  expect(doc.GetRefCellValue(invalid.aStart).isEmpty()).toBe(true);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(count);
});

it("keeps empty source cells from overwriting disjoint Paste Special targets", /** Uses the original dialog option and applies one shared overwrite warning. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 2);
  const clipboard = copy("A1:B1");
  browserClipboard(clipboard);
  const first = new ScRange(3, 0, 0, 4, 0, 0);
  const second = new ScRange(3, 2, 0, 4, 2, 0);
  doc.SetValue(first.aEnd, 41);
  doc.SetValue(second.aEnd, 42);
  markAreas(controller, first, second);
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Skip empty cells" }));
  await act(
    /** Accepts the native Paste Special draft. @returns Whether the event was accepted. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  await replace();
  expect(doc.GetValue(first.aStart)).toBe(2);
  expect(doc.GetValue(second.aStart)).toBe(2);
  expect(doc.GetValue(first.aEnd)).toBe(41);
  expect(doc.GetValue(second.aEnd)).toBe(42);
});

it("reconciles an array after disjoint paste while retaining the native false return", /** Exercises PostPasteFromClip with a cleared blocker outside the formula references. @returns Nothing. */ () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const master = new ScAddress(0, 0);
  const blocker = new ScAddress(0, 1);
  doc.SetValue(new ScAddress(1, 0), 10);
  doc.SetValue(new ScAddress(1, 1), 20);
  doc.SetValue(new ScAddress(1, 2), 30);
  doc.SetValue(blocker, 99);
  act(
    /** Enters a blocked matrix from an unmarked cursor. @returns Nothing. */ () => {
      controller.Select(0, 0);
      expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "=B1:B3")).toBe(true);
      expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
    },
  );
  expect(doc.GetFormulaCell(master)?.GetErrCode()).toBe(FormulaError.Spill);
  select("D1");
  const clip = CopyToClipSingleRange(controller.viewData);
  if (!clip) throw Error("Could not copy the empty source cell.");
  try {
    markAreas(controller, new ScRange(blocker), new ScRange(new ScAddress(5, 0)));
    const generation = controller.shell.GetContentGeneration();
    act(
      /** Preserves the original status while changing the workbook. @returns Nothing. */ () => {
        expect(controller.GetViewShell().PasteFromClip(calcCellClipboardFlags, clip)).toBe(false);
      },
    );
    expect(controller.shell.GetContentGeneration()).toBeGreaterThan(generation);
    expect(doc.GetFormulaCell(master)?.GetMatColsRows()).toEqual([1, 3]);
    expect(doc.GetValue(new ScAddress(0, 2))).toBe(30);
  } finally {
    clip.Dispose();
  }
});

it("rejects a filtered target row even when all destination shapes tile", /** Validates each destination rather than applying the first admissible block. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 8);
  const clipboard = copy("A1");
  const first = new ScRange(new ScAddress(3, 0));
  const filtered = new ScRange(new ScAddress(3, 2));
  doc.SetRowFiltered(2, 2, 0, true);
  markAreas(controller, first, filtered);
  await paste(clipboard);
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Insert into multiple selection not possible",
  );
  expect(doc.GetRefCellValue(first.aStart).isEmpty()).toBe(true);
  expect(doc.GetRefCellValue(filtered.aStart).isEmpty()).toBe(true);
});

it("preserves the original active-sheet snapshot for grouped disjoint paste", /** Copies across the selected sheets and retains the native grouped undo asymmetry. @returns Nothing. */ () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 8);
  act(
    /** Adds the second worksheet and returns to the source group. @returns Nothing. */ () => {
      controller.InsertSheet();
      controller.SelectTab(0);
    },
  );
  const first = new ScRange(new ScAddress(3, 0));
  const second = new ScRange(new ScAddress(4, 2));
  const otherFirst = new ScAddress(3, 0, 1);
  doc.SetValue(first.aStart, 90);
  doc.SetValue(otherFirst, 91);
  select("A1");
  const clip = CopyToClipSingleRange(controller.viewData);
  if (!clip) throw Error("Could not copy the source cell.");
  try {
    markAreas(controller, first, second);
    controller.viewData.GetMarkData().SelectTable(1, true);
    act(
      /** Fills the disjoint target blocks on both grouped sheets. @returns Nothing. */ () => {
        expect(controller.GetViewShell().PasteFromClip(calcCellClipboardFlags, clip)).toBe(false);
      },
    );
    expect(doc.GetValue(first.aStart)).toBe(8);
    expect(doc.GetValue(otherFirst)).toBe(8);
    act(
      /** Restores snapshots from the native multi-range paste. @returns Whether undo ran. */ () =>
        expect(controller.Undo()).toBe(true),
    );
    expect(doc.GetValue(first.aStart)).toBe(90);
    expect(doc.GetRefCellValue(otherFirst).isEmpty()).toBe(true);
  } finally {
    clip.Dispose();
  }
});
