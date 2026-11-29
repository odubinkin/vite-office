/** @fileoverview Native Cut and same-workbook move paste through the Calc grid and menus. */
import { act, fireEvent, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress, ScRange } from "../../inc/address";
import { ScCondDateFormatEntry, ScConditionalFormat } from "../../inc/conditio";
import { ScRangeList } from "../../inc/rangelst";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import type { ScDocument } from "../../inc/document";

const { mount, transfer, grid, select, browserClipboard } = createCalcClipboardFixture();

/** Reads a native stored formula in the document's syntax. @param doc - Workbook. @param at - Formula cell. @returns Formula text. */
function formula(doc: ScDocument, at: ScAddress): string | undefined {
  const value = doc.GetFormulaCell(at)?.GetFormula(doc.GetGrammar());
  try {
    return value ? text(value) : undefined;
  } finally {
    value?.dispose();
  }
}

/** Enters a worksheet value or formula at an address. @param controller - Active view. @param at - Address. @param value - Input. @returns Nothing. */
function enter(controller: ReturnType<typeof mount>, at: string, value: string): void {
  select(at);
  act(
    /** Commits the input through the native controller. @returns Nothing. */ () => {
      expect(controller.EnterString(value)).toBe(true);
    },
  );
}

/** Sends an actual cut clipboard event and returns its payload. @returns Clipboard data. */
function cut() {
  const clipboardData = transfer();
  fireEvent.cut(grid(), { clipboardData });
  return clipboardData;
}

/** Pastes clipboard data through the original grid event. @param clipboardData - Captured clipboard. @returns Completion. */
async function paste(clipboardData: ReturnType<typeof transfer>): Promise<void> {
  await act(
    /** Dispatches native clipboard data at the current address. @returns Whether the default event is admitted. */ async () =>
      fireEvent.paste(grid(), { clipboardData }),
  );
}

it("moves a range and updates references from formulas inside and outside the source", /** Covers independent Cut and Move undo and redo using real reference owners. @returns Completion. */ async () => {
  const controller = mount();
  const { shell } = controller;
  const doc = shell.GetDocument();
  enter(controller, "A1", "5");
  enter(controller, "B1", "=A1+$A$1");
  enter(controller, "C1", "=SUM(A1:B1)");
  enter(controller, "D1", "=SUM(A1:B2)");
  const source = new ScAddress();
  const destination = new ScAddress(0, 2);
  doc.GetOrCreateNote(source)?.SetText(source, "Source note");
  select("A1:B1");
  const clipboard = cut();
  expect(clipboard.getData("text/plain")).toBe("5\t10");
  expect(doc.GetRefCellValue(new ScAddress()).isEmpty()).toBe(true);
  expect(doc.GetFormulaCell(new ScAddress(1, 0))).toBeNull();
  expect(doc.GetNote(source)).toBeNull();
  expect(shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Cut");

  select("A3");
  await paste(clipboard);
  expect(formula(doc, new ScAddress(1, 2))).toBe("=A3+$A$3");
  expect(formula(doc, new ScAddress(2, 0))).toBe("=SUM(A3:B3)");
  expect(formula(doc, new ScAddress(3, 0))).toBe("=SUM(A1:B2)");
  expect(doc.GetValue(new ScAddress(2, 0))).toBe(15);
  expect(doc.GetNote(destination)?.GetText()).toBe("Source note");
  expect(shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Move");
  act(
    /** Walks back through the two native history actions. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(formula(doc, new ScAddress(2, 0))).toBe("=SUM(A1:B1)");
      expect(doc.GetRefCellValue(new ScAddress(0, 2)).isEmpty()).toBe(true);
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(new ScAddress(2, 0))).toBe(15);
      expect(doc.GetNote(source)?.GetText()).toBe("Source note");
    },
  );
  act(
    /** Replays cut followed by move with its saved reference changes. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(formula(doc, new ScAddress(2, 0))).toBe("=SUM(A3:B3)");
  expect(doc.GetValue(new ScAddress(2, 0))).toBe(15);
  expect(doc.GetNote(destination)?.GetText()).toBe("Source note");
});

it("keeps the original range and implicit end-sheet syntax when moving a formula", /** Ports the Copy/Cut distinction from tdf153790. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  enter(controller, "A1", "=SUM($Sheet1.B1:C1)");
  select("A1");
  const copy = transfer();
  fireEvent.copy(grid(), { clipboardData: copy });
  select("A2");
  await paste(copy);
  expect(formula(doc, new ScAddress(0, 1))).toBe("=SUM($Sheet1.B2:C2)");
  select("A1");
  const clipboard = cut();
  select("A3");
  await paste(clipboard);
  expect(formula(doc, new ScAddress(0, 2))).toBe("=SUM($Sheet1.B1:C1)");
});

it("restores the conditional format list around paste undo and redo", /** Covers a copied format's range owner as well as the destination cell. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const sheet = doc.FetchTable(0);
  assert(sheet);
  enter(controller, "A1", "5");
  const source = new ScRange(new ScAddress());
  const destination = new ScRange(new ScAddress(0, 2));
  const format = new ScConditionalFormat(1, doc);
  format.AddEntry(new ScCondDateFormatEntry(doc));
  format.SetRange(new ScRangeList(source));
  sheet.GetCondFormList().InsertNew(format);
  doc.AddCondFormatData(format.GetRange(), 0, format.GetKey());
  select("A1");
  const clipboard = cut();
  select("A3");
  await paste(clipboard);
  expect(sheet.GetCondFormList().GetCombinedRange().Contains(destination)).toBe(true);
  act(
    /** Checks the active sheet list immediately after undo. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(sheet.GetCondFormList().GetCombinedRange().Contains(destination)).toBe(false);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(sheet.GetCondFormList().GetCombinedRange().Contains(destination)).toBe(true);
});

it("cuts and moves a formula with a cross-sheet Detective arrow", /** Ports the actual Cut command from tdf150219 and checks the cross-sheet destination. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  act(
    /** Adds a separate worksheet. @returns Nothing. */ () => {
      controller.InsertSheet();
    },
  );
  act(
    /** Selects the first sheet for a stationary formula referencing the cut source. @returns Nothing. */ () =>
      controller.SelectTab(0),
  );
  enter(controller, "C1", "=$Sheet2.A1");
  act(/** Returns to the source sheet. @returns Nothing. */ () => controller.SelectTab(1));
  enter(controller, "A1", "=$Sheet1.A1");
  act(
    /** Displays the incoming marker on the active sheet. @returns Nothing. */ () => {
      controller.shell.GetDocFunc().DetectiveTrace(new ScAddress(0, 0, 1), "precedents", false);
    },
  );
  const page = doc.FetchTable(1)?.drawPage;
  expect(page?.GetDetectiveArrows()).toHaveLength(1);
  const clipboard = cut();
  expect(clipboard.getData("text/plain")).toBe("0");
  expect(doc.GetFormulaCell(new ScAddress(0, 0, 1))).toBeNull();
  act(
    /** Goes to the other sheet before using the native move clipboard. @returns Nothing. */ () => {
      controller.SelectTab(0);
    },
  );
  select("B1");
  await paste(clipboard);
  expect(formula(doc, new ScAddress(1, 0))).toBe("=$Sheet1.A1");
  expect(formula(doc, new ScAddress(2, 0))).toBe("=$Sheet1.B1");
  act(
    /** Restores stationary references across both sheets. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(formula(doc, new ScAddress(2, 0))).toBe("=$Sheet2.A1");
});

it("leaves the source unchanged if the asynchronous Cut no longer owns the selection", /** Holds the native clipboard write across a cursor change. @returns Completion. */ async () => {
  const clipboard = browserClipboard();
  let complete: (() => void) | undefined;
  clipboard.writeText.mockImplementationOnce(
    /** Holds the OS clipboard write until the cursor has changed. @returns Pending write. */ () =>
      new Promise<void>(
        /** Stores the browser completion. @param resolve - Completes write. @returns Nothing. */ (
          resolve,
        ) => {
          complete = resolve;
        },
      ),
  );
  const controller = mount();
  const doc = controller.shell.GetDocument();
  enter(controller, "A1", "5");
  const count = controller.shell.GetUndoManager().GetUndoActionCount();
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Cut" }));
  expect(clipboard.writeText).toHaveBeenCalledWith("5");
  select("B1");
  await act(
    /** Completes the work owned by the old selection. @returns Completion. */ async () =>
      complete?.(),
  );
  expect(doc.GetValue(new ScAddress())).toBe(5);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(count);
});

it("keeps the source when both the platform write or sheet admission refuse Cut", /** Covers clipboard rejection, protected cells, and grouped worksheets without changing any cells. @returns Completion. */ async () => {
  const system = browserClipboard();
  system.writeText.mockRejectedValueOnce(new Error("Clipboard unavailable"));
  const controller = mount();
  const doc = controller.shell.GetDocument();
  enter(controller, "A1", "5");
  const initial = controller.shell.GetUndoManager().GetUndoActionCount();
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  await act(
    /** Dispatches Cut with a denied system clipboard. @returns Dispatch completion. */ async () =>
      fireEvent.click(screen.getByRole("menuitem", { name: "Cut" })),
  );
  expect(doc.GetValue(new ScAddress())).toBe(5);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(initial);
  act(
    /** Keeps the initially selected cell locked. @returns Nothing. */ () => {
      const protection = new ScTableProtection();
      protection.setProtected(true);
      doc.SetTabProtection(0, protection);
    },
  );
  expect(cut().types).toEqual([]);
  expect(doc.GetValue(new ScAddress())).toBe(5);
  act(
    /** Groups two editable sheets, outside this cut clipboard lane. @returns Nothing. */ () => {
      doc.SetTabProtection(0, undefined);
      controller.InsertSheet();
      controller.SelectAllTables();
    },
  );
  expect(cut().types).toEqual([]);
  expect(doc.GetValue(new ScAddress())).toBe(5);
});
