/** @fileoverview Native Calc clipboard behavior for matrix selections. */
import { act, fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress } from "../../inc/address";
import { CellType, ScEnterMode, ScInputMode } from "../../inc/global";
import type { CalcViewController } from "../controller/calc-view-controller";

const { mount, transfer, grid, select, browserClipboard, openPasteSpecial } =
  createCalcClipboardFixture();

/** Enters a matrix with the ordinary worksheet input handler. @param controller - Workbook controller. @param selection - Original matrix range. @param formula - Formula source. @returns Nothing. */
function enterMatrix(controller: CalcViewController, selection: string, formula: string): void {
  select(selection);
  act(
    /** Enters the selected matrix range. @returns Nothing. */ () => {
      expect(controller.StartInput(ScInputMode.SC_INPUT_TABLE, formula)).toBe(true);
      expect(controller.Commit(undefined, ScEnterMode.MATRIX)).toBe(true);
    },
  );
}

/** Copies through the worksheet's local transfer. @param source - Original selection. @returns Clipboard payload. */
function copy(source: string) {
  select(source);
  const clipboard = transfer();
  fireEvent.copy(grid(), { clipboardData: clipboard });
  return clipboard;
}

/** Pastes the copied clipboard through the native grid event. @param clipboard - Clipboard. @param destination - Cursor or selection. @returns Completion. */
async function paste(clipboard: ReturnType<typeof transfer>, destination: string): Promise<void> {
  select(destination);
  await act(
    /** Applies the owned browser clipboard. @returns Whether the event was accepted. */ async () =>
      fireEvent.paste(grid(), { clipboardData: clipboard }),
  );
}

it("ports testTdf166791_PasteArrayOriginCellRefShifting", /** Covers the source expanded matrix paste and token-based redo. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const d1 = new ScAddress(3, 0, 0);
  const d3 = new ScAddress(3, 2, 0);
  for (let row = 0; row < 3; row++) {
    doc.SetValue(new ScAddress(1, row, 0), 10 + row);
    doc.SetValue(new ScAddress(4, row, 0), 40 + row);
  }
  enterMatrix(controller, "A1:A3", "=B1:B3");
  const clipboard = copy("A1");
  expect(clipboard.getData("text/plain")).toBe("10");
  const count = controller.shell.GetUndoManager().GetUndoActionCount();
  await paste(clipboard, "D1");
  expect(doc.GetFormulaCell(d1)?.GetMatColsRows()).toEqual([1, 3]);
  expect(doc.GetFormulaCell(d3)?.GetMatrixOrigin()?.equals(d1)).toBe(true);
  expect(doc.GetValue(d3)).toBe(42);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(count + 1);
  act(
    /** Reverts the entire paste. @returns Whether undo ran. */ () =>
      expect(controller.Undo()).toBe(true),
  );
  expect(doc.GetFormulaCell(d3)).toBeNull();
  act(
    /** Restores the entire paste. @returns Whether redo ran. */ () =>
      expect(controller.Redo()).toBe(true),
  );
  expect(doc.GetValue(d3)).toBe(42);
});

it("ports the non-origin cases of testTdf166791_PasteArrayOriginCell", /** Preserves source shape and forbids ordinary paste of a pure fragment. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(1, 1, 0), 77);
  enterMatrix(controller, "A1:A3", "=1+2");
  const fragment = copy("A2");
  await paste(fragment, "D1");
  expect(doc.GetCellType(new ScAddress(3, 0, 0))).toBe(CellType.CELLTYPE_NONE);
  const mixed = copy("A2:B2");
  expect(mixed.getData("text/plain")).toBe("77");
  await paste(mixed, "D1");
  expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(77);
  expect(doc.GetFormulaCell(new ScAddress(3, 0, 0))).toBeNull();
});

it("ports testTdf166791_PasteSpecialArrayOriginCell for a cached member", /** Covers the source scalar temporary clipboard and the Paste Special dialog. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const source = new ScAddress(1, 1, 0);
  const target = new ScAddress(3, 0, 0);
  doc.SetValue(new ScAddress(1, 0, 0), 10);
  doc.SetValue(source, 20);
  enterMatrix(controller, "A1:A2", "=B1:B2");
  const clip = copy("A2");
  expect(clip.getData("text/plain")).toBe("20");
  doc.SetValue(source, 99);
  browserClipboard(clip);
  select("D1");
  const dialog = await openPasteSpecial();
  await act(
    /** Applies the dialog's original default paste options. @returns Whether the event was accepted. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
  expect(doc.GetValue(target)).toBe(20);
  expect(doc.GetFormulaCell(target)).toBeNull();
});

it("rejects partial destination matrices and prompts for occupied expanded members", /** Verifies source preflight and the user-controlled overwrite warning. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const d3 = new ScAddress(3, 2, 0);
  enterMatrix(controller, "A1:A3", "=1+2");
  enterMatrix(controller, "D3:D4", "=4+5");
  const clipboard = copy("A1");
  await paste(clipboard, "D1");
  expect(doc.GetFormulaCell(new ScAddress(3, 0, 0))).toBeNull();
  expect(doc.GetValue(d3)).toBe(9);

  doc.SetValue(new ScAddress(5, 2, 0), 77);
  await paste(clipboard, "F1");
  expect(screen.getByRole("alertdialog", { name: "Paste" })).toBeTruthy();
  await act(
    /** Cancels the expanded-area overwrite. @returns Whether the event was accepted. */ async () =>
      fireEvent.click(screen.getByRole("button", { name: "No" })),
  );
  expect(doc.GetValue(new ScAddress(5, 2, 0))).toBe(77);
});

it("retains non-matrix cells in a mixed origin copy and copies complete matrices normally", /** Ports the mixed origin scenario and the existing full-matrix clipboard route. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 77);
  enterMatrix(controller, "B1:C2", "=1+2");
  const mixed = copy("A1:B2");
  await paste(mixed, "E1");
  expect(doc.GetValue(new ScAddress(4, 0, 0))).toBe(77);
  expect(doc.GetFormulaCell(new ScAddress(5, 0, 0))?.GetMatColsRows()).toEqual([2, 2]);
  expect(doc.GetValue(new ScAddress(6, 1, 0))).toBe(3);

  const complete = copy("B1:C2");
  await paste(complete, "I1");
  const corner = new ScAddress(9, 1, 0);
  expect(
    doc
      .GetFormulaCell(corner)
      ?.GetMatrixOrigin()
      ?.equals(new ScAddress(8, 0, 0)),
  ).toBe(true);
  expect(doc.GetValue(corner)).toBe(3);
});
