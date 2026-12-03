/** @fileoverview Native Calc worksheet clipboard behavior in the presence of filtered rows. */
import { act, fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress } from "../../inc/address";

const { mount, transfer, grid, select, browserClipboard, openPasteSpecial } =
  createCalcClipboardFixture();

/** Copies the active worksheet selection through the normal grid event. @returns Clipboard data. */
function copy() {
  const clipboardData = transfer();
  fireEvent.copy(grid(), { clipboardData });
  return clipboardData;
}

/** Pastes the owned clipboard from the grid. @param clipboardData - Worksheet clipboard. @returns Completed React update. */
async function paste(clipboardData: ReturnType<typeof transfer>): Promise<void> {
  await act(
    /** Fires the grid clipboard event. @returns Event result. */ async () =>
      fireEvent.paste(grid(), { clipboardData }),
  );
}

/** Continues the pending paste after its native confirmation. @returns Completed paste. */
async function confirmPaste(): Promise<void> {
  const yes = await screen.findByRole("button", { name: "Yes" });
  await act(
    /** Lets the clipboard request resume after Yes. @returns Event result. */ async () =>
      fireEvent.click(yes),
  );
}

/** Installs an actual worksheet formula through normal cell input. @param controller - Mounted worksheet. @param cell - Cell address. @param value - Formula input. @returns Nothing. */
function formula(controller: ReturnType<typeof mount>, cell: string, value: string): void {
  select(cell);
  act(
    /** Commits the formula before applying the filter. @returns Input result. */ () =>
      controller.EnterString(value),
  );
}

it("ports filtered rectangular copy with relative formulas on the packed rows", /** Adapts testCopyPasteSpecialFiltered to the real worksheet command and history. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  for (const [row, value] of [
    [2, 1],
    [3, 2],
    [4, 3],
    [5, 4],
  ] as const)
    doc.SetValue(new ScAddress(1, row), value);
  formula(controller, "C3", "=B3+10");
  formula(controller, "C4", "=B4+20");
  formula(controller, "C5", "=B5+30");
  formula(controller, "C6", "=B4+40");
  doc.SetRowFiltered(3, 3, 0, true);
  select("B3:C6");
  expect(screen.getByRole("button", { name: "Copy" })).toBeEnabled();
  const clipboard = copy();
  expect(clipboard.getData("text/plain")).toBe("1\t11\n3\t33\n4\t42");
  select("E7");
  const manager = controller.shell.GetUndoManager();
  const before = manager.GetUndoActionCount();
  await paste(clipboard);
  expect(doc.GetValue(new ScAddress(4, 6))).toBe(1);
  expect(doc.GetValue(new ScAddress(4, 7))).toBe(3);
  expect(doc.GetValue(new ScAddress(4, 8))).toBe(4);
  const cell = new ScAddress(5, 8);
  const stored = doc.GetFormulaCell(cell)?.GetFormula(doc.GetGrammar());
  try {
    expect(stored && text(stored)).toBe("=E7+40");
  } finally {
    stored?.dispose();
  }
  expect(doc.GetValue(cell)).toBe(41);
  expect(manager.GetUndoActionCount()).toBe(before + 1);
  act(
    /** The same history action controls the packed result. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetRefCellValue(cell).isEmpty()).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(cell)).toBe(41);
});

it("ports filtered rectangular transpose through the original Paste Transposed slot", /** Adapts testCopyPasteSpecialFilteredTranspose and checks the visible rows turn into columns. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  for (let row = 2; row <= 5; ++row) {
    doc.SetValue(new ScAddress(1, row), row + 10);
    doc.SetValue(new ScAddress(2, row), row + 20);
  }
  doc.SetRowFiltered(3, 3, 0, true);
  select("B3:C6");
  browserClipboard(copy());
  select("E7");
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Paste Special" }));
  await act(
    /** Runs the transpose command. @returns Event result. */ async () =>
      fireEvent.click(screen.getByRole("menuitem", { name: "Paste Transposed" })),
  );
  for (const [col, top, bottom] of [
    [4, 12, 22],
    [5, 14, 24],
    [6, 15, 25],
  ] as const) {
    expect(doc.GetValue(new ScAddress(col, 6))).toBe(top);
    expect(doc.GetValue(new ScAddress(col, 7))).toBe(bottom);
  }
  expect(doc.GetRefCellValue(new ScAddress(7, 7)).isEmpty()).toBe(true);
});

it("ports filtered rectangular Skip Empty through Paste Special", /** Adapts testCopyPasteSpecialSkipEmptyFiltered to the real dialog and history. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 7);
  doc.SetValue(new ScAddress(1, 1), 99);
  doc.SetValue(new ScAddress(0, 2), 8);
  doc.SetValue(new ScAddress(1, 2), 9);
  doc.SetRowFiltered(1, 1, 0, true);
  const untouched = new ScAddress(1, 4);
  const cleared = new ScAddress(1, 5);
  doc.SetValue(untouched, 80);
  doc.SetValue(cleared, 81);
  select("A1:B3");
  browserClipboard(copy());
  select("A5");
  const dialog = await openPasteSpecial();
  const skip = dialog.getByRole("checkbox", { name: "Skip empty cells" });
  if (!(skip as HTMLInputElement).checked) fireEvent.click(skip);
  await act(
    /** Accepts the requested paste mask. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  await confirmPaste();
  expect(doc.GetValue(new ScAddress(0, 4))).toBe(7);
  expect(doc.GetValue(untouched)).toBe(80);
  expect(doc.GetValue(cleared)).toBe(9);
});

it("uses visible destination runs, retaining the complete Undo and overwrite rectangle", /** Paste advances the source cursor across separate visible runs and leaves hidden data alone. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 4);
  doc.SetValue(new ScAddress(0, 1), 8);
  const hidden = new ScAddress(3, 4);
  doc.SetValue(hidden, 77);
  doc.SetRowFiltered(4, 4, 0, true);
  select("A1:A2");
  const clipboard = copy();
  select("D4:D6");
  await paste(clipboard);
  await confirmPaste();
  const first = new ScAddress(3, 3),
    last = new ScAddress(3, 5);
  expect(doc.GetValue(first)).toBe(4);
  expect(doc.GetValue(last)).toBe(8);
  expect(doc.GetValue(hidden)).toBe(77);
  act(
    /** Restores the complete rectangle without altering the filter state. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetRefCellValue(last).isEmpty()).toBe(true);
      expect(doc.GetValue(hidden)).toBe(77);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(last)).toBe(8);
  expect(doc.RowFiltered(4, 0)).toBe(true);
});

it("preserves the native whole-tail fitting result for an unmarked filtered destination", /** Covers CALC-283 at the ordinary cursor paste command. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 4);
  doc.SetValue(new ScAddress(0, 1), 8);
  doc.SetRowFiltered(4, 4, 0, true);
  select("A1:A2");
  const clipboard = copy();
  act(
    /** Moves the cursor without explicitly marking the destination. @returns Nothing. */ () => {
      controller.Select(3, 3);
      controller.viewData.GetMarkData().ResetMark();
      controller.SyncSheetView();
    },
  );
  await paste(clipboard);
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Insert into multiple selection not possible",
  );
  expect(doc.GetRefCellValue(new ScAddress(3, 3)).isEmpty()).toBe(true);
});

it("fits an unmarked paste when the remaining visible sheet tail exactly matches the source", /** Exercises successful fit with filtered segments on both sides of the last visible row. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 4);
  doc.SetValue(new ScAddress(0, 1), 8);
  doc.SetRowFiltered(4, 4, 0, true);
  doc.SetRowFiltered(6, doc.MaxRow(), 0, true);
  select("A1:A2");
  const clipboard = copy();
  act(
    /** Clears marks so the native whole-tail fit applies. @returns Nothing. */ () => {
      controller.Select(3, 3);
      controller.viewData.GetMarkData().ResetMark();
      controller.SyncSheetView();
    },
  );
  await paste(clipboard);
  expect(doc.GetValue(new ScAddress(3, 3))).toBe(4);
  expect(doc.GetRefCellValue(new ScAddress(3, 4)).isEmpty()).toBe(true);
  expect(doc.GetValue(new ScAddress(3, 5))).toBe(8);
});

it("keeps the physical destination extent after confirming a larger source than its visible rows", /** Retains the native physical-height guard when the filtered mark has too few visible rows. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 4);
  doc.SetValue(new ScAddress(0, 1), 8);
  doc.SetValue(new ScAddress(0, 2), 12);
  doc.SetRowFiltered(5, 7, 0, true);
  select("A1:A3");
  const clipboard = copy();
  select("D5:D8");
  await paste(clipboard);
  await confirmPaste();
  expect(doc.GetValue(new ScAddress(3, 4))).toBe(4);
  expect(doc.GetRefCellValue(new ScAddress(3, 8)).isEmpty()).toBe(true);
});

it("retains the native uncompressed Skip Empty deletion offsets for a filtered source", /** Filtered rows can still contribute to the pre-paste deletion spans. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 7);
  doc.SetValue(new ScAddress(0, 1), 99);
  doc.SetValue(new ScAddress(1, 2), 9);
  doc.SetRowFiltered(1, 1, 0, true);
  const previous = new ScAddress(0, 5);
  doc.SetValue(previous, 80);
  select("A1:B3");
  browserClipboard(copy());
  select("A5");
  const dialog = await openPasteSpecial();
  const skip = dialog.getByRole("checkbox", { name: "Skip empty cells" });
  if (!(skip as HTMLInputElement).checked) fireEvent.click(skip);
  await act(
    /** Confirms the native Paste Special dialog. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  await confirmPaste();
  expect(doc.GetRefCellValue(previous).isEmpty()).toBe(true);
  expect(doc.GetValue(new ScAddress(1, 5))).toBe(9);
  act(
    /** Undo restores the value removed by the pre-delete stage. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(previous)).toBe(80);
});
