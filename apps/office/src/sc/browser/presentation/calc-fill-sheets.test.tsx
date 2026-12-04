/** @fileoverview Fill Sheets dispatch, modal options and original per-sheet history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScAddress, ScRange } from "../../inc/address";
import { CellType } from "../../inc/global";
import { ScPostIt } from "../../inc/postit";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { FID_FILL_TAB } from "../workflows/calc-fill-sheets-workflow";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the mounted view, modal and history. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Creates a workbook with two target sheets. @returns Active authorities for the workbook. */
function fixture() {
  session = createCalcSession();
  const { controller, frame } = session;
  controller.InsertSheet();
  controller.InsertSheet();
  controller.SelectTab(0);
  render(<CalcWorkbench {...session} />);
  return { controller, dispatch: frame.GetDispatcher(), doc: controller.shell.GetDocument() };
}

/** Selects the original tab group and a source rectangle. @param controller - Active controller. @param tabs - Selected sheet indices. @param range - Optional cell rectangle. @returns Nothing. */
function select(
  controller: ReturnType<typeof fixture>["controller"],
  tabs: number[],
  range?: ScRange,
): void {
  act(
    /** Applies native sheet and cell marks. @returns Nothing. */ () => {
      const view = controller.GetViewShell();
      view.SelectTables(tabs);
      if (range) view.MarkRange(range, false);
      controller.SyncSheetView();
    },
  );
}

/** Answers the current original dialog. @param dialog - Fill Sheets modal. @param label - Button label. @returns Completion. */
async function respond(dialog: HTMLElement, label: string): Promise<void> {
  await act(
    /** Resolves the async source dialog. @returns Nothing. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name: label }));
    },
  );
}

/** Opens the native slot through Sfx. @param dispatch - Active dispatcher. @returns Visible modal. */
function open(dispatch: ReturnType<typeof fixture>["dispatch"]): HTMLElement {
  act(
    /** Invokes the real command. @returns Nothing. */ () => {
      dispatch.Execute(".uno:FillTable");
    },
  );
  return screen.getByRole("dialog", { name: "Fill Sheets" });
}

/** Executes a typed native Fill Table command. @param dispatch - Active dispatcher. @param flags - Recorded slot argument. @returns Completion. */
async function fill(
  dispatch: ReturnType<typeof fixture>["dispatch"],
  flags: string,
): Promise<void> {
  await act(
    /** Drains a typed Sfx request. @returns Completion. */ async () => {
      const result = dispatch.ExecuteRequest(
        new SfxRequest(FID_FILL_TAB, [new SfxStringItem(FID_FILL_TAB, flags)]),
      );
      if (result.status !== "executed") throw new Error("Fill Sheets did not execute");
      await result.value;
    },
  );
}

it("opens from the Sheet menu only for a group, cancels cleanly, and copies All with undo and redo", /** Exercises native menu admission and independent target snapshots. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  const source = new ScAddress(0, 0, 0);
  const destination = new ScAddress(0, 0, 1);
  const unselected = new ScAddress(0, 0, 2);
  const destinationFormula = new ScAddress(0, 1, 1);
  doc.SetValue(source, 7);
  doc.SetValue(destination, 4);
  doc.SetValue(unselected, 9);
  const formula = unicode("=A1+1");
  doc.SetString(new ScAddress(0, 1, 0), formula);
  formula.dispose();
  const note = new ScPostIt(false, "Source note");
  note.SetAuthor("Author");
  doc.SetNote(source, note);
  doc.SetNote(destination, new ScPostIt(false, "Target note"));

  expect(dispatch.QueryState(".uno:FillTable").enabled).toBe(false);
  select(controller, [0, 1], new ScRange(0, 0, 0, 0, 1, 0));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Sheet$/ }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Fill Cells$/ }));
  fireEvent.click(screen.getByRole("menuitem", { name: /Fill Sheets/u }));
  const modal = screen.getByRole("dialog", { name: "Fill Sheets" });
  const dialog = within(modal);
  expect(dialog.getByRole("checkbox", { name: "Transpose" })).toBeDisabled();
  for (const name of ["Don't shift", "Down", "Right"])
    expect(dialog.getByRole("radio", { name })).toBeDisabled();
  expect(dialog.getByRole("radio", { name: "Don't shift" })).toBeChecked();
  await respond(modal, "Cancel");
  expect(doc.GetValue(destination)).toBe(4);
  const all = open(dispatch);
  fireEvent.click(within(all).getByRole("checkbox", { name: "All" }));
  await respond(all, "OK");
  expect(doc.GetValue(destination)).toBe(7);
  expect(doc.GetValue(unselected)).toBe(9);
  expect(doc.GetValue(source)).toBe(7);
  expect(doc.GetValue(destinationFormula)).toBe(8);
  const cloned = doc.GetNote(destination);
  expect(cloned?.GetText()).toBe("Source note");
  expect(cloned?.GetAuthor()).toBe("Author");
  expect(cloned).not.toBe(note);

  act(
    /** Traverses the original snapshot and replay. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(destination)).toBe(4);
      expect(doc.GetNote(destination)?.GetText()).toBe("Target note");
      expect(doc.GetCellType(destinationFormula)).toBe(CellType.CELLTYPE_NONE);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect([...controller.viewData.GetMarkData()]).toEqual([0, 1]);
  expect(doc.GetValue(destinationFormula)).toBe(8);
  expect(doc.GetNote(destination)?.GetText()).toBe("Source note");
});

it("links two selected destinations to the absolute source and repeats with current cell marks", /** Verifies references and the original type-specific listeners. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  const a1 = new ScAddress(0, 0, 0);
  doc.SetValue(a1, 13);
  const a2 = new ScAddress(0, 1, 0);
  const original = unicode("Original");
  doc.SetString(a2, original);
  original.dispose();
  doc.SetValue(new ScAddress(1, 0, 0), 21);
  select(controller, [0, 1, 2], new ScRange(0, 0, 0, 0, 2, 0));
  const modal = open(dispatch);
  fireEvent.click(within(modal).getByRole("checkbox", { name: "As Link" }));
  await respond(modal, "OK");
  for (const tab of [1, 2]) {
    const address = new ScAddress(0, 0, tab);
    expect(doc.GetValue(address)).toBe(13);
    const formula = doc.GetFormulaCell(address)?.GetFormula(doc.GetGrammar());
    expect(formula && text(formula)).toMatch(/\$Sheet1\.\$A\$1/u);
    expect(doc.GetCellType(new ScAddress(0, 2, tab))).toBe(CellType.CELLTYPE_NONE);
  }
  expect(doc.GetBroadcaster(a1)).toBeNull();
  expect(doc.GetBroadcaster(a2)).not.toBeNull();
  const changedText = unicode("Updated");
  doc.SetString(a2, changedText);
  changedText.dispose();
  const linkedText = doc.GetFormulaCell(new ScAddress(0, 1, 2))?.GetString();
  expect(linkedText && text(linkedText.getString())).toBe("Updated");
  select(controller, [0, 2], new ScRange(1, 0, 0, 1, 1, 0));
  act(
    /** Repeats the native Fill Table action with the current marks. @returns Nothing. */ () => {
      expect(dispatch.QueryState(".uno:Repeat").enabled).toBe(true);
      dispatch.Execute(".uno:Repeat");
    },
  );
  expect(doc.GetValue(new ScAddress(1, 0, 2))).toBe(21);
  expect(doc.GetCellType(new ScAddress(1, 0, 1))).toBe(CellType.CELLTYPE_NONE);
});

it("uses the original destination snapshot for arithmetic and Skip empty cells", /** Captures native operand order and empty handling. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  const position1 = new ScAddress(0, 0, 1);
  const position2 = new ScAddress(0, 1, 1);
  const position3 = new ScAddress(0, 2, 1);
  doc.SetValue(new ScAddress(0, 0, 0), 3);
  doc.SetValue(new ScAddress(0, 2, 0), 8);
  doc.SetValue(position1, 10);
  doc.SetValue(position2, 5);
  select(controller, [0, 1], new ScRange(0, 0, 0, 0, 2, 0));
  const modal = open(dispatch);
  fireEvent.click(within(modal).getByRole("radio", { name: "Subtract" }));
  fireEvent.click(within(modal).getByRole("checkbox", { name: "Skip empty cells" }));
  await respond(modal, "OK");
  expect(doc.GetValue(position1)).toBe(7);
  expect(doc.GetValue(position2)).toBe(5);
  expect(doc.GetCellType(position3)).toBe(CellType.CELLTYPE_NONE);

  act(
    /** Recovers the original numeric destination. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  select(controller, [0, 1], new ScRange(0, 0, 0, 0, 2, 0));
  const skipOnly = open(dispatch);
  fireEvent.click(within(skipOnly).getByRole("radio", { name: "None" }));
  await respond(skipOnly, "OK");
  expect(doc.GetErrCode(position1)).toBe(FormulaError.NoValue);
  expect(doc.GetErrCode(position2)).toBe(FormulaError.NoValue);
});

it("copies only disjoint scalar marks and preserves how the native snapshot omits those marks", /** Captures the original disjoint copy and history behavior. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  for (let row = 0; row < 3; ++row) {
    doc.SetValue(new ScAddress(0, row, 0), row + 1);
    doc.SetValue(new ScAddress(0, row, 1), row + 11);
  }
  select(controller, [0, 1]);
  act(
    /** Creates two disjoint native marks with an intact hole. @returns Nothing. */ () => {
      const marks = controller.viewData.GetMarkData();
      marks.SetMultiMarkArea(new ScRange(0, 0, 0));
      marks.SetMultiMarkArea(new ScRange(0, 2, 0));
      controller.SyncSheetView();
    },
  );
  await fill(dispatch, "V");
  expect(doc.GetValue(new ScAddress(0, 0, 1))).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 1, 1))).toBe(12);
  expect(doc.GetValue(new ScAddress(0, 2, 1))).toBe(3);
  act(
    /** Applies native disjoint Undo. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetCellType(new ScAddress(0, 0, 1))).toBe(CellType.CELLTYPE_NONE);
  expect(doc.GetValue(new ScAddress(0, 1, 1))).toBe(12);
  expect(doc.GetCellType(new ScAddress(0, 2, 1))).toBe(CellType.CELLTYPE_NONE);
  act(
    /** Replays the original disjoint marks. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(0, 2, 1))).toBe(3);
});

it("checks selected destination protection for a marked block and preserves cursor-only replay", /** Captures distinct native marked and cursor editability paths. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  const source = new ScAddress(0, 0, 0);
  const destination = new ScAddress(0, 0, 1);
  doc.SetValue(source, 5);
  doc.SetValue(destination, 9);
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.SetTabProtection(1, protection);
  select(controller, [0, 1], new ScRange(0, 0, 0, 0, 1, 0));
  await respond(open(dispatch), "OK");
  expect(doc.GetValue(destination)).toBe(9);
  expect(dispatch.QueryState(".uno:FillTable").enabled).toBe(true);

  act(
    /** Returns to a cursor-only source. @returns Nothing. */ () => {
      controller.Select(0, 0);
    },
  );
  await fill(dispatch, "V");
  expect(doc.GetValue(destination)).toBe(5);
  act(
    /** Shows that the original marked Redo has no cursor mark. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(destination)).toBe(9);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(destination)).toBe(9);
});

it("uses the native plain Comments flag even when that clears destination scalar contents", /** Checks the typed source flag and undo snapshot. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  const origin = new ScAddress(0, 0, 0);
  const destination = new ScAddress(0, 0, 1);
  doc.SetNote(origin, new ScPostIt(false, "Source comment"));
  doc.SetValue(destination, 8);
  select(controller, [0, 1], new ScRange(0, 0, 0, 0, 1, 0));
  await fill(dispatch, "N");
  expect(doc.GetNote(destination)?.GetText()).toBe("Source comment");
  expect(doc.GetCellType(destination)).toBe(CellType.CELLTYPE_NONE);
  act(
    /** Restores the prior scalar and removes the original comment clone. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(destination)).toBe(8);
  expect(doc.GetNote(destination)).toBeNull();
});
