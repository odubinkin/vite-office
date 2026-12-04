/** @fileoverview Original Calc Fill Series menu, dialog, sequence and history acceptance. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { FN_PARAM_1, FN_PARAM_2 } from "../../../sfx2/source/doc/objserv";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { Date } from "../../../tools/source/datetime/tdate";
import { ScAddress, ScRange } from "../../inc/address";
import { CellType } from "../../inc/global";
import { FID_FILL_SERIES } from "../../source/ui/view/cellsh1.fill-series";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases mounted views, history and snapshots. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the actual worksheet and native dispatcher. @returns Active workbook handles. */
function fixture() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  const { controller, frame } = session;
  return { controller, dispatch: frame.GetDispatcher(), doc: controller.shell.GetDocument() };
}

/** Selects the original range by its native mark operation. @param controller - Active controller. @param range - Marked cells. @returns Nothing. */
function select(controller: ReturnType<typeof fixture>["controller"], range: ScRange): void {
  act(
    /** Applies the range and publishes native slot state. @returns Nothing. */ () => {
      controller.GetViewShell().MarkRange(range, false);
      controller.SyncSheetView();
    },
  );
}

/** Opens a Fill Series request through the original dispatcher. @param dispatch - Active dispatcher. @returns Source dialog query. */
function series(dispatch: ReturnType<typeof fixture>["dispatch"]) {
  act(
    /** Dispatches Fill Series from the current sheet. @returns Nothing. */ () => {
      dispatch.Execute(".uno:FillSeries");
    },
  );
  return within(screen.getByRole("dialog", { name: "Fill Series" }));
}

/** Updates a native source input field. @param dialog - Current modal. @param name - Source label. @param value - Typed value. @returns Nothing. */
function input(dialog: ReturnType<typeof series>, name: string, value: string): void {
  fireEvent.change(dialog.getByRole("textbox", { name }), { target: { value } });
}

/** Applies the original confirmation. @param dialog - Current modal. @returns Pending modal completion. */
async function apply(dialog: ReturnType<typeof series>): Promise<void> {
  await act(
    /** Drains the source command callback. @returns Nothing. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
}

/** Seeds a cell through the same source text parser as normal workbook entry. @param doc - Sheet document. @param address - Seed coordinates. @param value - Typed input. @returns Nothing. */
function seed(doc: ReturnType<typeof fixture>["doc"], address: ScAddress, value: string): void {
  const contents = unicode(value);
  try {
    doc.SetString(address, contents);
  } finally {
    contents.dispose();
  }
}

it("ports tdf127113 for a blank increment in both vertical directions", /** Checks the original control groups, menu and inferred arithmetic step. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  expect(dispatch.QueryState(".uno:FillSeries").enabled).toBe(false);
  select(controller, new ScRange(0, 0, 0, 0, 8, 0));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Sheet$/ }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^Fill Cells$/ }));
  fireEvent.click(screen.getByRole("menuitem", { name: /Fill Series/u }));
  const down = within(screen.getByRole("dialog", { name: "Fill Series" }));
  expect(down.getByRole("radio", { name: "Down" })).toBeChecked();
  expect(down.getByRole("radio", { name: "Right" })).toBeDisabled();
  expect(down.getByRole("radio", { name: "Month" })).toBeDisabled();
  input(down, "Start value", "1");
  input(down, "End value", "5");
  input(down, "Increment", "");
  await apply(down);
  for (let row = 0; row < 9; ++row)
    expect(doc.GetValue(new ScAddress(0, row, 0))).toBe(1 + row / 2);

  select(controller, new ScRange(1, 0, 0, 1, 8, 0));
  const up = series(dispatch);
  fireEvent.click(up.getByRole("radio", { name: "Up" }));
  input(up, "Start value", "1");
  input(up, "End value", "5");
  input(up, "Increment", "");
  await apply(up);
  for (let row = 0; row < 9; ++row)
    expect(doc.GetValue(new ScAddress(1, row, 0))).toBe(5 - row / 2);
});

it("infers a missing start and preserves cells beyond the growth limit", /** Uses original input validation and number-sequence boundaries. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  select(controller, new ScRange(0, 0, 0, 4, 0, 0));
  const dialog = series(dispatch);
  expect(dialog.getByRole("radio", { name: "Right" })).toBeChecked();
  input(dialog, "Start value", "");
  input(dialog, "End value", "20");
  input(dialog, "Increment", "3");
  await apply(dialog);
  expect(doc.GetValue(new ScAddress(0, 0, 0))).toBe(8);
  expect(doc.GetValue(new ScAddress(4, 0, 0))).toBe(20);

  const growth = series(dispatch);
  fireEvent.click(growth.getByRole("radio", { name: "Growth" }));
  input(growth, "Start value", "2");
  input(growth, "End value", "8");
  input(growth, "Increment", "2");
  await apply(growth);
  expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(8);
  expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(17);
});

it("fills dates with the original month-day anchor and skips hidden rows", /** Distinguishes month progression and hidden-row treatment. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  seed(doc, new ScAddress(), "1/31/2024");
  doc.FetchTable(0)?.SetRowHidden(2, 2, true);
  select(controller, new ScRange(0, 0, 0, 0, 4, 0));
  const dialog = series(dispatch);
  expect(dialog.getByRole("radio", { name: "Date" })).toBeChecked();
  fireEvent.click(dialog.getByRole("radio", { name: "Month" }));
  input(dialog, "Increment", "1");
  await apply(dialog);
  const epoch = doc.GetFormatTable().GetNullDate().GetAsNormalizedDays();
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(
    new Date(29, 2, 2024).GetAsNormalizedDays() - epoch,
  );
  expect(doc.GetCellType(new ScAddress(0, 2, 0))).toBe(CellType.CELLTYPE_NONE);
  expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(
    new Date(31, 3, 2024).GetAsNormalizedDays() - epoch,
  );
  expect(doc.GetValue(new ScAddress(0, 4, 0))).toBe(
    new Date(30, 4, 2024).GetAsNormalizedDays() - epoch,
  );
});

it("extends native locale lists and keeps the AutoFill controls disabled", /** Uses the number format locale's source names and the actual input route. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  seed(doc, new ScAddress(), "January");
  select(controller, new ScRange(0, 0, 0, 0, 3, 0));
  const dialog = series(dispatch);
  expect(dialog.getByRole("radio", { name: "AutoFill" })).toBeChecked();
  expect(dialog.getByRole("textbox", { name: "Increment" })).toBeDisabled();
  expect(dialog.getByRole("textbox", { name: "End value" })).toBeDisabled();
  await apply(dialog);
  expect(text(doc.GetSharedString(new ScAddress(0, 1, 0)).getString())).toBe("February");
  expect(text(doc.GetSharedString(new ScAddress(0, 3, 0)).getString())).toBe("April");
});

it("executes the original typed Fill Series arguments and repeats with live marks", /** Tests the slot's typed direction, operation, calendar and numeric arguments. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  select(controller, new ScRange(0, 0, 0, 0, 4, 0));
  await act(
    /** Sends native Sfx items using their original identifiers. @returns Completion. */ async () => {
      const args = [
        new SfxStringItem(FID_FILL_SERIES, "B"),
        new SfxStringItem(FN_PARAM_1, "L"),
        new SfxStringItem(FN_PARAM_2 + 1, "2"),
        new SfxStringItem(FN_PARAM_2 + 2, "3"),
      ];
      const result = dispatch.ExecuteRequest(new SfxRequest(FID_FILL_SERIES, args));
      if (result.status !== "executed") throw new Error("Fill Series request was not executed");
      await result.value;
    },
  );
  expect(doc.GetValue(new ScAddress(0, 4, 0))).toBe(11);
  select(controller, new ScRange(1, 0, 0, 1, 2, 0));
  act(
    /** Repeats with a different mark and checks the history result. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Repeat");
      expect(doc.GetValue(new ScAddress(1, 2, 0))).toBe(7);
      expect(controller.Undo()).toBe(true);
      expect(doc.GetCellType(new ScAddress(1, 2, 0))).toBe(CellType.CELLTYPE_NONE);
      expect(controller.Redo()).toBe(true);
      expect(doc.GetValue(new ScAddress(1, 2, 0))).toBe(7);
    },
  );
});

it("ports tdf46138 for Undo after filling one complete column", /** Uses the original full-column selection and Undo with default increment and no end value. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  act(
    /** Selects the original entire-column mark. @returns Nothing. */ () => {
      controller.Select(0, 0);
      dispatch.Execute(".uno:SelectColumn");
    },
  );
  const dialog = series(dispatch);
  input(dialog, "Start value", "1");
  await apply(dialog);
  expect(doc.GetValue(new ScAddress())).toBe(1);
  expect(doc.GetValue(new ScAddress(0, doc.MaxRow(), 0))).toBe(doc.MaxRow() + 1);
  act(
    /** Reverts the complete column block. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetCellType(new ScAddress())).toBe(CellType.CELLTYPE_NONE);
});

it("returns focus to the invalid increment and permits a clean retry", /** Exercises the original invalid value warning and cancellation. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  select(controller, new ScRange(0, 0, 0, 0, 2, 0));
  const dialog = series(dispatch);
  input(dialog, "Increment", "invalid");
  await apply(dialog);
  const warning = screen.getByRole("alertdialog", { name: "Invalid value" });
  fireEvent.click(within(warning).getByRole("button", { name: "OK" }));
  expect(dialog.getByRole("textbox", { name: "Increment" })).toHaveFocus();
  fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
  expect(doc.GetCellType(new ScAddress())).toBe(CellType.CELLTYPE_NONE);
});

it("keeps the original filtered selection admission and simple-area execution check", /** Opens the original dialog without modifying a filtered selection. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  const table = doc.FetchTable(0);
  table?.getFilterData().setRowFiltered(1, 1, true);
  table?.SetRowHidden(1, 1, true);
  select(controller, new ScRange(0, 0, 0, 0, 3, 0));
  expect(dispatch.QueryState(".uno:FillSeries").enabled).toBe(true);
  const dialog = series(dispatch);
  input(dialog, "Start value", "3");
  await apply(dialog);
  expect(doc.GetCellType(new ScAddress())).toBe(CellType.CELLTYPE_NONE);
});

it("reuses the source date series when its first two samples match", /** Captures the original zero-step branch and subsequent values. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  seed(doc, new ScAddress(0, 0, 0), "1/1/2024");
  seed(doc, new ScAddress(0, 1, 0), "1/1/2024");
  seed(doc, new ScAddress(0, 2, 0), "1/3/2024");
  select(controller, new ScRange(0, 0, 0, 0, 4, 0));
  const dialog = series(dispatch);
  fireEvent.click(dialog.getByRole("radio", { name: "AutoFill" }));
  await apply(dialog);
  const first = doc.GetValue(new ScAddress());
  expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(first);
  expect(doc.GetValue(new ScAddress(0, 4, 0))).toBe(first);
});

it("fills each marked worksheet from its own seed and refreshes dependent formulas", /** Uses the original active range on all marked sheets and restores the original history. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = fixture();
  act(
    /** Creates and selects a group of two sheets. @returns Nothing. */ () => {
      controller.InsertSheet();
      controller.InsertSheet();
      controller.SelectTab(0);
      controller.GetViewShell().SelectTables([0, 1]);
      controller.SyncSheetView();
    },
  );
  doc.SetValue(new ScAddress(0, 0, 0), 2);
  doc.SetValue(new ScAddress(0, 0, 1), 10);
  doc.SetValue(new ScAddress(0, 0, 2), 20);
  const formula = new ScAddress(2, 0, 1);
  seed(doc, formula, "=A3+1");
  expect(doc.GetValue(formula)).toBe(1);
  select(controller, new ScRange(0, 0, 0, 0, 2, 0));
  const dialog = series(dispatch);
  await apply(dialog);
  expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(4);
  expect(doc.GetValue(new ScAddress(0, 2, 1))).toBe(12);
  expect(doc.GetCellType(new ScAddress(0, 2, 2))).toBe(CellType.CELLTYPE_NONE);
  expect(doc.GetValue(formula)).toBe(13);
  act(
    /** Reverts the series on both selected sheets. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(formula)).toBe(1);
});
