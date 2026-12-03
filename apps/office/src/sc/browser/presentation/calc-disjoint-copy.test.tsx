/** @fileoverview Native aligned disjoint clipboard sources, packed paste and history. */
import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress, ScRange } from "../../inc/address";
import { InsertDeleteFlags, ScEnterMode, ScInputMode } from "../../inc/global";
import { CopyToClipMultiRange } from "../../source/ui/view/viewfun3.transfer";

const { mount, transfer, grid, select, browserClipboard, openPasteSpecial } =
  createCalcClipboardFixture();

/** Builds disjoint mouse-equivalent marks on the active worksheet. @param controller - Mounted Calc view. @param ranges - Source ranges. @returns Nothing. */
function selectBlocks(controller: ReturnType<typeof mount>, ...ranges: ScRange[]): void {
  const first = ranges[0]?.aStart;
  if (!first) throw Error("The fixture requires a source block.");
  act(
    /** Installs the real disjoint source selection. @returns Nothing. */ () => {
      controller.Select(first.Col(), first.Row());
      const marks = controller.viewData.GetMarkData();
      marks.ResetMark();
      for (const range of ranges) marks.SetMultiMarkArea(range);
      controller.SyncSheetView();
    },
  );
}

/** Sends the source mark through the browser's workbook clipboard. @returns Captured transfer. */
function copy() {
  const clipboardData = transfer();
  fireEvent.copy(grid(), { clipboardData });
  return clipboardData;
}

/** Applies a native clipboard transfer to the existing cursor or marked rectangle. @param clipboardData - Source transfer data. @returns Completion. */
async function paste(clipboardData: ReturnType<typeof transfer>): Promise<void> {
  await act(
    /** Activates ordinary paste at the cursor. @returns Event result. */ async () =>
      fireEvent.paste(grid(), { clipboardData }),
  );
}

/** Executes the existing transpose action over the system clipboard. @returns Completion. */
async function pasteTransposed(): Promise<void> {
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Paste Special" }));
  await act(
    /** Chooses the original transpose slot. @returns Event result. */ async () =>
      fireEvent.click(screen.getByRole("menuitem", { name: "Paste Transposed" })),
  );
}

it("packs row-wise source blocks at the cursor and retains source gaps in plain text", /** Adapts the native row multi-range paste using actual worksheet Copy and history. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 4);
  doc.SetValue(new ScAddress(0, 2), 7);
  select("B1");
  act(
    /** Writes a first-row source formula. @returns Input result. */ () =>
      controller.EnterString("=A1*2"),
  );
  select("B3");
  act(
    /** Writes a last-row source formula. @returns Input result. */ () =>
      controller.EnterString("=A3*2"),
  );
  doc.SetValue(new ScAddress(0, 1), 999);
  const first = new ScRange(0, 0, 0, 1, 0, 0);
  const other = new ScRange(0, 2, 0, 1, 2, 0);
  const target = new ScAddress(4, 4);
  const end = new ScAddress(5, 5);
  const beyond = new ScAddress(4, 6);
  doc.SetValue(beyond, 55);
  selectBlocks(controller, first, other);
  const clipboard = copy();
  expect(clipboard.getData("text/plain")).toBe("4\t8\n\t\n7\t14");
  const count = controller.shell.GetUndoManager().GetUndoActionCount();
  select("E5:G9");
  await paste(clipboard);
  expect(doc.GetValue(target)).toBe(4);
  expect(doc.GetValue(end)).toBe(14);
  expect(doc.GetFormulaCell(end)).toBeNull();
  expect(doc.GetValue(beyond)).toBe(55);
  expect(controller.viewData.GetMarkData().GetMarkArea().aEnd.equals(end)).toBe(true);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(count + 1);
  act(
    /** Verifies one native action owns the entire packed rectangle. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetRefCellValue(target).isEmpty()).toBe(true);
      expect(doc.GetRefCellValue(end).isEmpty()).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(end)).toBe(14);
  expect(doc.GetValue(beyond)).toBe(55);
});

it("preserves relative formulas when pasting disjoint source columns through Paste Special", /** Uses the original column-oriented offsets for explicit formula copying. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 5);
  select("C1");
  act(
    /** Enters a relative formula before the sparse copy. @returns Input result. */ () =>
      controller.EnterString("=A1+10"),
  );
  doc.SetValue(new ScAddress(3, 2), 40);
  selectBlocks(controller, new ScRange(new ScAddress()), new ScRange(new ScAddress(2, 0)));
  browserClipboard(copy());
  select("E3");
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Formulas" }));
  await act(
    /** Accepts the original Paste Special settings. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  const pasted = doc.GetFormulaCell(new ScAddress(5, 2));
  const source = pasted?.GetFormula(doc.GetGrammar());
  try {
    expect(source && text(source)).toBe("=D3+10");
  } finally {
    source?.dispose();
  }
  expect(doc.GetValue(new ScAddress(5, 2))).toBe(50);
});

it("retains the filtered-tail sentinel and transposes the complete source selection", /** Adapts the original filtered row multirange transpose case. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  for (const [row, number] of [
    [0, 10],
    [1, 20],
    [3, 40],
    [4, 50],
  ] as const) {
    doc.SetValue(new ScAddress(0, row), number);
    doc.SetValue(new ScAddress(1, row), number + 1);
  }
  doc.SetRowFiltered(1, 1, 0, true);
  selectBlocks(controller, new ScRange(0, 0, 0, 1, 1, 0), new ScRange(0, 3, 0, 1, 4, 0));
  const clipboard = copy();
  expect(clipboard.getData("text/plain")).toBe("10\t11\n\t\n40\t41\n50\t51");
  select("E1");
  await paste(clipboard);
  expect(doc.GetRefCellValue(new ScAddress(4, 0)).isEmpty()).toBe(true);
  select("E6");
  await paste(clipboard);
  expect(doc.GetValue(new ScAddress(4, 5))).toBe(10);
  expect(doc.GetRefCellValue(new ScAddress(4, 6)).isEmpty()).toBe(true);
  expect(doc.GetRefCellValue(new ScAddress(5, 7)).isEmpty()).toBe(true);
  expect(doc.GetRefCellValue(new ScAddress(4, 8)).isEmpty()).toBe(true);

  browserClipboard(clipboard);
  select("H5");
  await pasteTransposed();
  expect(doc.GetValue(new ScAddress(7, 4))).toBe(10);
  expect(doc.GetValue(new ScAddress(8, 4))).toBe(40);
  expect(doc.GetValue(new ScAddress(9, 5))).toBe(51);
});

it("rejects unaligned source blocks before changing the clipboard", /** Models the original mixed row and column geometry rejection. @returns Nothing. */ () => {
  const controller = mount();
  selectBlocks(controller, new ScRange(new ScAddress()), new ScRange(new ScAddress(2, 2)));
  expect(copy().getData("text/plain")).toBe("");
  expect(screen.getByRole("alert")).toHaveTextContent(/multiple selection|multiple selections/i);
});

it("retains the asymmetric matrix-fragment admission of the native copy loop", /** Preserves the first-block exception while rejecting a later partial array. @returns Nothing. */ () => {
  const controller = mount();
  select("A1:A3");
  act(
    /** Enters the source matrix through actual matrix input. @returns Nothing. */ () => {
      expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "=1+2")).toBe(true);
      expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
    },
  );
  selectBlocks(controller, new ScRange(new ScAddress()), new ScRange(new ScAddress(2, 0)));
  const admitted = CopyToClipMultiRange(controller.GetViewShell());
  expect(admitted?.GetClipParam().isMultiRange()).toBe(true);
  admitted?.Dispose();
  select("C1:C3");
  act(
    /** Installs a second matrix that will be the later source block. @returns Nothing. */ () => {
      expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, "=1+2")).toBe(true);
      expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
    },
  );
  selectBlocks(controller, new ScRange(new ScAddress()), new ScRange(new ScAddress(2, 0)));
  act(
    /** Rejects an actual later array fragment. @returns Nothing. */ () => {
      expect(CopyToClipMultiRange(controller.GetViewShell())).toBeUndefined();
    },
  );
  expect(screen.getByRole("alert")).toHaveTextContent("You cannot change only part of an array.");
});

it("retains native content clearing on a formats-only disjoint-source paste", /** Captures the upstream unconditional content deletion before inserting format cells. @returns Nothing. */ () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 1);
  doc.SetValue(new ScAddress(2, 0), 2);
  const first = new ScAddress(4, 1);
  const second = new ScAddress(5, 1);
  doc.SetValue(first, 90);
  doc.SetValue(second, 91);
  selectBlocks(controller, new ScRange(new ScAddress()), new ScRange(new ScAddress(2, 0)));
  const clip = CopyToClipMultiRange(controller.GetViewShell());
  if (!clip) throw Error("Missing disjoint source clipboard.");
  try {
    select("E2");
    act(
      /** Exercises the native format-only insertion mask at the actual destination. @returns Nothing. */ () => {
        expect(controller.GetViewShell().PasteFromClip(InsertDeleteFlags.ATTRIB, clip)).toBe(true);
      },
    );
    expect(doc.GetRefCellValue(first).isEmpty()).toBe(true);
    expect(doc.GetRefCellValue(second).isEmpty()).toBe(true);
    act(
      /** Replays the attribute-only snapshot. @returns Whether undo ran. */ () =>
        expect(controller.Undo()).toBe(true),
    );
    expect(doc.GetRefCellValue(first).isEmpty()).toBe(true);
  } finally {
    clip.Dispose();
  }
});

it("preserves packed destination cells under empty selected source blocks", /** Uses Paste Special skip-empty with the real multi-source rectangle. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 5);
  const first = new ScAddress(4, 4);
  const second = new ScAddress(4, 5);
  doc.SetValue(first, 90);
  doc.SetValue(second, 91);
  selectBlocks(controller, new ScRange(new ScAddress()), new ScRange(new ScAddress(0, 2)));
  browserClipboard(copy());
  select("E5");
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Skip empty cells" }));
  await act(
    /** Accepts the skip-empty option. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  const warning = screen.getByRole("alertdialog", { name: "Paste" });
  await act(
    /** Confirms overwrite for the compact destination. @returns Event result. */ async () =>
      fireEvent.click(within(warning).getByRole("button", { name: "Yes" })),
  );
  expect(doc.GetValue(first)).toBe(5);
  expect(doc.GetValue(second)).toBe(91);
});

it("packs the remaining rows when a source range starts with a filtered row", /** Verifies ordinary packed paste when the filtered-row accumulator remains within the range. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 10);
  doc.SetValue(new ScAddress(0, 1), 20);
  doc.SetValue(new ScAddress(0, 3), 40);
  doc.SetRowFiltered(0, 0, 0, true);
  selectBlocks(controller, new ScRange(0, 0, 0, 0, 1, 0), new ScRange(new ScAddress(0, 3)));
  const clipboard = copy();
  expect(clipboard.getData("text/plain")).toBe("20\n\n40");
  select("E6");
  await paste(clipboard);
  expect(doc.GetValue(new ScAddress(4, 5))).toBe(20);
  expect(doc.GetValue(new ScAddress(4, 6))).toBe(40);
});
