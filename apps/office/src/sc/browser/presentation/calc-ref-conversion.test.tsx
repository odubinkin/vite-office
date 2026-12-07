/** @fileoverview Native Calc reference cycling in the worksheet and both editor surfaces. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScMatrixMode } from "../../inc/formulacell";
import { ScDocumentImport } from "../../source/core/data/documentimport";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { readSelection, setCellInputSelection } from "./cell-input-selection";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Disposes the mounted workbook and its view. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Opens the real Calc workbench. @returns Active Calc owners. */
function mount() {
  session = createCalcSession();
  const { controller } = session;
  render(<CalcWorkbench {...session} />);
  return { ...session, doc: controller.shell.GetDocument() };
}

/** Sets an actual formula without an input undo action. @param doc - Workbook. @param address - Cell. @param formula - Source formula. @returns Nothing. */
function setFormula(doc: ScDocument, address: ScAddress, formula: string): void {
  const source = unicode(formula);
  try {
    doc.SetFormula(address, source, doc.GetGrammar());
  } finally {
    source.dispose();
  }
}

/** Reads the actual stored formula. @param doc - Workbook. @param address - Cell. @returns Native formula. */
function getFormula(doc: ScDocument, address: ScAddress): string | undefined {
  const value = doc.GetFormulaCell(address)?.GetFormula(doc.GetGrammar());
  try {
    return value ? text(value) : undefined;
  } finally {
    value?.dispose();
  }
}

/** Dispatches and flushes an original command. @param url - UNO command. @returns Completion. */
async function dispatch(url: string): Promise<void> {
  await act(
    /** Reconciles the native worksheet and event state. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(url);
    },
  );
}

/** Sends the original default accelerator through a real input surface. @param target - Workbench or editor. @returns Nothing. */
function toggle(target: HTMLElement): void {
  fireEvent.keyDown(target, { key: "F4", code: "F4" });
}

it("cycles marked worksheet formulas through Sheet and F4 with grouped undo and redo", /** Checks original formulas and independent non-selected cells. @returns Completion. */ async () => {
  const { doc, controller, frame } = mount();
  const first = new ScAddress(1, 0, 0);
  const second = new ScAddress(1, 1, 0);
  const untouched = new ScAddress(2, 1, 0);
  doc.SetValue(new ScAddress(0, 0, 0), 6);
  setFormula(doc, first, "=A1+1");
  setFormula(doc, second, "=A$1+2");
  setFormula(doc, untouched, "=A1+5");
  act(
    /** Selects the two stored formulas in the native grid. @returns Nothing. */ () => {
      controller.GetViewShell().MarkRange(new ScRange(first, second), false);
      controller.SyncSheetView();
    },
  );
  const slot = frame.GetDispatcher().QueryDispatch(".uno:ToggleRelative")?.slot;
  expect(slot?.slotId).toBe(26609);
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Cycle Cell Reference Types" }));
  expect(getFormula(doc, first)).toBe("=$A$1+1");
  expect(getFormula(doc, second)).toBe("=$A1+2");
  expect(getFormula(doc, untouched)).toBe("=A1+5");
  expect(doc.GetValue(first)).toBe(7);
  expect(doc.GetValue(second)).toBe(8);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  expect(controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Input");
  toggle(screen.getByRole("grid"));
  expect(getFormula(doc, first)).toBe("=A$1+1");
  expect(getFormula(doc, second)).toBe("=A1+2");
  await dispatch(".uno:Undo");
  expect(getFormula(doc, first)).toBe("=$A$1+1");
  expect(getFormula(doc, second)).toBe("=$A1+2");
  await dispatch(".uno:Undo");
  expect(getFormula(doc, first)).toBe("=A1+1");
  expect(getFormula(doc, second)).toBe("=A$1+2");
  await dispatch(".uno:Redo");
  expect(getFormula(doc, first)).toBe("=$A$1+1");
  expect(getFormula(doc, second)).toBe("=$A1+2");
});

it("converts the formula bar selection without committing the cell", /** Exercises multi-line input selection and paired editor state. @returns Nothing. */ () => {
  const { doc, controller } = mount();
  const line = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Input line" });
  fireEvent.focus(line);
  fireEvent.change(line, { target: { value: "=SUM(\nA1:A10\n)" } });
  line.setSelectionRange(6, 6);
  toggle(line);
  expect(line).toHaveValue("=SUM(\n$A$1:A10\n)");
  expect([line.selectionStart, line.selectionEnd]).toEqual([6, 10]);
  expect(controller.Input()).toBe("=SUM(\n$A$1:A10\n)");
  expect(getFormula(doc, new ScAddress())).toBeUndefined();
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  toggle(line);
  expect(line).toHaveValue("=SUM(\nA$1:A10\n)");
  expect(readSelection(line)).toEqual([6, 9]);
});

it("cycles only the reference under the inline editor selection", /** Applies F4 to the uncommitted in-cell formula. @returns Nothing. */ () => {
  const { doc, controller } = mount();
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "F2", code: "F2" });
  const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
  act(
    /** Supplies the inline editor's draft. @returns Nothing. */ () => {
      controller.ChangeInput("=B1+C1", [5, 5]);
    },
  );
  setCellInputSelection(editor, [5, 5]);
  toggle(editor);
  expect(controller.Input()).toBe("=B1+$C$1");
  expect(readSelection(editor)).toEqual([4, 8]);
  expect(getFormula(doc, new ScAddress())).toBeUndefined();
});

it("retains the native Input history entry and warning when the range has no references", /** Checks the original admitted no-reference operation. @returns Completion. */ async () => {
  const { controller, doc } = mount();
  const cell = new ScAddress();
  setFormula(doc, cell, "=1+2");
  const messages: string[] = [];
  controller.shell.SetErrorMessageHandler(
    /** Records the original resource delivered to the host. @param message - Native text. @returns Nothing. */
    (message) => {
      messages.push(message);
    },
  );
  await dispatch(".uno:ToggleRelative");
  expect(messages).toEqual(["No cell references are found in the selected cells."]);
  expect(getFormula(doc, cell)).toBe("=1+2");
  expect(controller.shell.IsModified()).toBe(true);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
});

it("changes the whole matrix through its original anchor and guards partial or protected selections", /** Uses the represented array owner and native editability. @returns Completion. */ async () => {
  const { controller, doc } = mount();
  const start = new ScAddress(1, 0, 0),
    end = new ScAddress(1, 1, 0);
  const matrix = new ScRange(start, end);
  doc.SetValue(new ScAddress(0, 0, 0), 4);
  doc.SetValue(new ScAddress(0, 1, 0), 9);
  const importer = new ScDocumentImport(doc);
  const source = unicode("=A1:A2");
  try {
    importer.setMatrixCells(matrix, source, doc.GetGrammar());
    importer.finalize();
  } finally {
    source.dispose();
  }
  const messages: string[] = [];
  controller.shell.SetErrorMessageHandler(
    /** Reads the applicable native warning. @param message - Native report. @returns Nothing. */
    (message) => {
      messages.push(message);
    },
  );
  act(/** Points at only a matrix member. @returns Nothing. */ () => controller.Select(1, 1));
  await dispatch(".uno:ToggleRelative");
  expect(messages).toEqual(["You cannot change only part of an array."]);
  expect(getFormula(doc, start)).toBe("{=A1:A2}");
  act(
    /** Marks the entire native array. @returns Nothing. */ () => {
      controller.GetViewShell().MarkRange(matrix, false);
      controller.SyncSheetView();
    },
  );
  await dispatch(".uno:ToggleRelative");
  expect(getFormula(doc, start)).toBe("{=$A$1:$A$2}");
  expect(doc.GetFormulaCell(end)?.GetMatrixFlag()).toBe(ScMatrixMode.Reference);
  expect(doc.GetValue(end)).toBe(9);
  const updated = new ScRange();
  expect(doc.GetMatrixFormulaRange(end, updated)).toBe(true);
  expect(updated.GetVars()).toEqual(matrix.GetVars());
  await dispatch(".uno:Undo");
  expect(getFormula(doc, start)).toBe("{=A1:A2}");
  await dispatch(".uno:Redo");
  expect(getFormula(doc, start)).toBe("{=$A$1:$A$2}");

  const table = doc.FetchTable(0);
  assert(table);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  table.SetProtection(protection);
  await dispatch(".uno:ToggleRelative");
  expect(messages.at(-1)).toBe("Protected cells can not be modified.");
  expect(getFormula(doc, start)).toBe("{=$A$1:$A$2}");
});

it("restores disjoint marked formulas across multiple sheets and repeats on the current mark", /** Exercises the original before/after documents and native Repeat slot. @returns Completion. */ async () => {
  const { controller, doc, frame } = mount();
  const name = unicode("Other");
  try {
    assert(doc.InsertTab(1, name));
  } finally {
    name.dispose();
  }
  for (const tab of [0, 1])
    for (const row of [0, 1, 2]) setFormula(doc, new ScAddress(1, row, tab), "=A1");
  const marks = controller.viewData.GetMarkData();
  act(
    /** Selects the two worksheets and leaves a gap in their shared mark. @returns Nothing. */ () => {
      controller.GetViewShell().SelectTables([0, 1]);
      marks.SetMultiMarkArea(new ScRange(1, 0, 0));
      marks.SetMultiMarkArea(new ScRange(1, 2, 0));
      controller.SyncSheetView();
    },
  );
  await dispatch(".uno:ToggleRelative");
  for (const tab of [0, 1]) {
    expect(getFormula(doc, new ScAddress(1, 0, tab))).toBe("=$A$1");
    expect(getFormula(doc, new ScAddress(1, 1, tab))).toBe("=A1");
    expect(getFormula(doc, new ScAddress(1, 2, tab))).toBe("=$A$1");
  }
  await dispatch(".uno:Undo");
  expect(getFormula(doc, new ScAddress(1, 2, 1))).toBe("=A1");
  await dispatch(".uno:Redo");
  expect(getFormula(doc, new ScAddress(1, 2, 1))).toBe("=$A$1");
  expect(marks.GetSelectCount()).toBe(2);
  expect(marks.IsMultiMarked()).toBe(true);
  expect(frame.GetDispatcher().QueryState(".uno:Repeat").enabled).toBe(true);
  await dispatch(".uno:Repeat");
  expect(getFormula(doc, new ScAddress(1, 2, 1))).toBe("=A$1");
  expect(getFormula(doc, new ScAddress(1, 1, 1))).toBe("=A1");
});

it("uses the workbook's Excel R1C1 convention in the worksheet and the input line", /** Uses original row and column offsets through both command paths. @returns Nothing. */ () => {
  const { controller, doc } = mount();
  const position = new ScAddress(3, 5, 0);
  act(
    /** Applies the existing Calc formula grammar option and positions the cursor. @returns Nothing. */ () => {
      doc.SetGrammar(FormulaGrammar.Grammar.GRAM_NATIVE_XL_R1C1);
      setFormula(doc, position, "=R2C1");
      controller.Select(position.Col(), position.Row());
    },
  );
  toggle(screen.getByRole("grid"));
  expect(getFormula(doc, position)).toBe("=R2C[-3]");
  const line = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Input line" });
  fireEvent.focus(line);
  line.setSelectionRange(line.value.length, line.value.length);
  toggle(line);
  expect(line).toHaveValue("=R[-4]C1");
  expect(getFormula(doc, position)).toBe("=R2C[-3]");
});
