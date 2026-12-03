/** @fileoverview Native Calc Paste Special Operations, formula tokens and history. */
import { act, fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";

const { mount, transfer, browserClipboard, grid, select, openPasteSpecial } =
  createCalcClipboardFixture();

/** Copies the active marks through the browser's native copy event. @returns Nothing. */
function copy(): void {
  const clip = transfer();
  fireEvent.copy(grid(), { clipboardData: clip });
  browserClipboard(clip);
}

/** Runs a real Paste Special operation. @param name - Native arithmetic name. @param formulas - Whether to paste formula tokens. @param skipEmpty - Whether to check the dialog option. @returns Completion. */
async function applyOperation(name: string, formulas = false, skipEmpty = false): Promise<void> {
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("radio", { name }));
  if (formulas) fireEvent.click(dialog.getByRole("checkbox", { name: "Formulas" }));
  if (skipEmpty) fireEvent.click(dialog.getByRole("checkbox", { name: "Skip empty cells" }));
  await act(
    /** Applies the native arithmetic options. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(screen.queryByRole("alertdialog")).toBeNull();
}

/** Reads native formula text with correct string lifetime. @param doc - Program document. @param position - Formula position. @returns Original formula text. */
function formulaText(doc: ScDocument, position: ScAddress): string | undefined {
  const value = doc.GetFormulaCell(position)?.GetFormula(doc.GetGrammar());
  try {
    return value && text(value);
  } finally {
    value?.dispose();
  }
}

for (const [operation, value] of [
  ["Add", 15],
  ["Subtract", 9],
  ["Multiply", 36],
  ["Divide", 4],
] as const) {
  it(`applies ${operation} with destination as the left operand and a single history action`, /** Verifies the original numeric order and grouped history from the dialog. @returns Completion. */ async () => {
    const controller = mount();
    const doc = controller.shell.GetDocument();
    const destination = new ScAddress(1, 0);
    doc.SetValue(new ScAddress(), 3);
    doc.SetValue(destination, 12);
    select("A1");
    copy();
    select("B1");
    await applyOperation(operation);
    expect(doc.GetValue(destination)).toBe(value);
    expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** History restores the original scalar and then the computed scalar. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
        expect(doc.GetValue(destination)).toBe(12);
        expect(controller.Redo()).toBe(true);
      },
    );
    expect(doc.GetValue(destination)).toBe(value);
  });
}

it("ports testMixData with both partially empty Add and Subtract cases", /** Exercises the pinned ordinary rectangular cell fixtures through the dialog. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(1, 0), 2);
  doc.SetValue(new ScAddress(0, 1), 3);
  select("A1:B1");
  copy();
  select("A2");
  await applyOperation("Add");
  expect(doc.GetValue(new ScAddress(0, 1))).toBe(3);
  expect(doc.GetValue(new ScAddress(1, 1))).toBe(2);

  doc.SetValue(new ScAddress(3, 0), 15);
  doc.SetValue(new ScAddress(3, 1), 16);
  doc.SetValue(new ScAddress(4, 0), 12);
  select("D1:D2");
  copy();
  select("E1");
  await applyOperation("Subtract", false, true);
  expect(doc.GetValue(new ScAddress(4, 0))).toBe(-3);
  expect(doc.GetValue(new ScAddress(4, 1))).toBe(-16);
});

it("ports tdf116413 by preserving relative formula code and listeners", /** Exercises the original token combination followed by recalculation. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const target = new ScAddress(0, 2);
  doc.SetValue(new ScAddress(), 100);
  doc.SetValue(new ScAddress(0, 1), 1);
  select("A3");
  act(
    /** Commits the original destination formula. @returns Input result. */ () =>
      controller.EnterString("=A2"),
  );
  select("A1");
  copy();
  select("A3");
  await applyOperation("Add");
  expect(formulaText(doc, target)).toBe("=(A2)+100");
  expect(doc.GetValue(target)).toBe(101);
  doc.SetValue(new ScAddress(0, 1), 2);
  expect(doc.GetValue(target)).toBe(102);
});

it("places the pasted formula before zero when the original operand is empty", /** Preserves the native asymmetric formula and numeric handling. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 3);
  doc.SetValue(new ScAddress(2, 1), 99);
  select("B1");
  act(
    /** Commits a source formula with an absolute reference. @returns Input result. */ () =>
      controller.EnterString("=$A$1"),
  );
  select("B1");
  copy();
  select("C1");
  await applyOperation("Subtract", true);
  expect(formulaText(doc, new ScAddress(2, 0))).toBe("=($A$1)-0");
  expect(doc.GetValue(new ScAddress(2, 0))).toBe(3);
});

it("stores NoValue for a nonfinite numeric result", /** Arithmetic failure creates the source error cell and supplies normal Undo. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const target = new ScAddress(1, 0);
  doc.SetValue(new ScAddress(), 0);
  doc.SetValue(target, 12);
  select("A1");
  copy();
  select("B1");
  await applyOperation("Divide");
  expect(doc.GetErrCode(target)).toBe(FormulaError.NoValue);
  act(
    /** Restores the numeric target. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(target)).toBe(12);
});

it("mixes the clipboard across disjoint destination areas in one history action", /** Applies original selected-block arithmetic without altering the gap. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 3);
  doc.SetValue(new ScAddress(2, 0), 9);
  doc.SetValue(new ScAddress(2, 1), 20);
  doc.SetValue(new ScAddress(2, 2), 12);
  select("A1");
  copy();
  act(
    /** Installs real disconnected selection marks. @returns Nothing. */ () => {
      controller.Select(2, 0);
      const marks = controller.viewData.GetMarkData();
      marks.ResetMark();
      marks.SetMultiMarkArea(new ScRange(new ScAddress(2, 0)));
      marks.SetMultiMarkArea(new ScRange(new ScAddress(2, 2)));
      controller.SyncSheetView();
    },
  );
  await applyOperation("Add");
  expect(doc.GetValue(new ScAddress(2, 0))).toBe(12);
  expect(doc.GetValue(new ScAddress(2, 1))).toBe(20);
  expect(doc.GetValue(new ScAddress(2, 2))).toBe(15);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
});

it("retains filtered destination arithmetic over the display rectangle", /** The native overlay combines the unchanged filtered row with its original snapshot. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 3);
  doc.SetValue(new ScAddress(0, 1), 4);
  doc.SetValue(new ScAddress(2, 4), 10);
  doc.SetValue(new ScAddress(2, 5), 20);
  doc.SetValue(new ScAddress(2, 6), 30);
  doc.SetRowFiltered(5, 5, 0, true);
  select("A1:A2");
  copy();
  select("C5:C7");
  await applyOperation("Add");
  expect(doc.GetValue(new ScAddress(2, 4))).toBe(13);
  expect(doc.GetValue(new ScAddress(2, 5))).toBe(40);
  expect(doc.GetValue(new ScAddress(2, 6))).toBe(34);
});

it("mixes disjoint clipboard source blocks after compacting", /** Exercises the original compact source rectangle arithmetic. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 3);
  doc.SetValue(new ScAddress(0, 2), 8);
  doc.SetValue(new ScAddress(2, 4), 10);
  doc.SetValue(new ScAddress(2, 5), 10);
  act(
    /** Installs the actual two source marks. @returns Nothing. */ () => {
      controller.Select(0, 0);
      const marks = controller.viewData.GetMarkData();
      marks.ResetMark();
      marks.SetMultiMarkArea(new ScRange(new ScAddress()));
      marks.SetMultiMarkArea(new ScRange(new ScAddress(0, 2)));
      controller.SyncSheetView();
    },
  );
  copy();
  select("C5");
  await applyOperation("Subtract");
  expect(doc.GetValue(new ScAddress(2, 4))).toBe(7);
  expect(doc.GetValue(new ScAddress(2, 5))).toBe(2);
});

it("transposes source values before arithmetic and keeps the last accepted operation", /** Applies the native clipboard order and dialog session state. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 3);
  doc.SetValue(new ScAddress(0, 1), 4);
  doc.SetValue(new ScAddress(2, 4), 10);
  doc.SetValue(new ScAddress(3, 4), 20);
  select("A1:A2");
  copy();
  select("C5");
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("radio", { name: "Multiply" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Transpose" }));
  await act(
    /** Accepts the combined transpose and arithmetic selection. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(doc.GetValue(new ScAddress(2, 4))).toBe(30);
  expect(doc.GetValue(new ScAddress(3, 4))).toBe(80);
  const reopened = await openPasteSpecial();
  expect(reopened.getByRole("radio", { name: "Multiply" })).toBeChecked();
  fireEvent.click(reopened.getByRole("button", { name: "Cancel" }));
});
