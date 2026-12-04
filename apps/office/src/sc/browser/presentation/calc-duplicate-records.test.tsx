/** @fileoverview Pinned Calc Duplicate Records acceptance and original range command contracts. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { FN_PARAM_2 } from "../../../sfx2/source/doc/objserv";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxInt32Item } from "../../../svl/source/items/intitem";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScMarkData } from "../../inc/markdata";
import { ScDBData } from "../../source/core/tool/dbdata";
import { FID_HANDLEDUPLICATERECORDS } from "../../source/ui/view/tabvwsh3.duplicates";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

/** Calc sheet session hosting the original dialog. */
type Session = ReturnType<typeof createCalcSession>;
let session: Session | undefined;
const prefix = "org.openoffice.Office.Calc/Misc/HandleDuplicateRecords/";
const keys = ["DataIncludesHeaders", "RemoveDuplicateRows", "RemoveRecords"];

afterEach(
  /** Disposes the active session and clears the test profile properties. @returns Nothing. */ async () => {
    cleanup();
    await act(
      /** Finishes cancelled modal continuations. @returns Completion. */ async () => {
        session?.Close();
      },
    );
    session = undefined;
    for (const key of keys) globalThis.localStorage.removeItem(prefix + key);
  },
);

/** Mounts a new worksheet or the pinned original workbook. @param workbook - Original input. @returns Active native Calc session. */
function mount(workbook?: ScDocument): Session {
  session = createCalcSession();
  if (workbook)
    session.controller.shell.ReplaceDocument(
      workbook,
      createDocument({ id: "duplicate-records", suiteId: "calc", title: "Duplicates" }),
      { kind: "input", name: "duplicate-records.ods", source: { kind: "external", reference: {} } },
    );
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Populates the native worksheet through the original input contract. @param doc - Workbook. @param data - Input rows. @returns Nothing. */
function enter(doc: ScDocument, data: readonly (readonly string[])[]): void {
  for (const [row, cells] of data.entries())
    for (const [col, value] of cells.entries()) {
      if (!value) continue;
      const input = unicode(value);
      try {
        doc.SetString(col, row, 0, input);
      } finally {
        input.dispose();
      }
    }
}

/** Marks the worksheet data as one original selected rectangle. @param active - Current Calc session. @param range - Selected cells. @returns Nothing. */
function mark(active: Session, range: ScRange): void {
  act(
    /** Publishes the original sheet marks. @returns Nothing. */ () => {
      active.controller.GetViewShell().MarkRange(range, false);
      active.controller.SyncSheetView();
    },
  );
}

/** Runs the command including the original Data menu placement. @param active - Current Calc session. @param menu - Whether to use the menu. @returns Nothing. */
function dispatch(active: Session, menu = false): void {
  if (menu) {
    fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Duplicates…" }));
  } else
    act(
      /** Opens one native duplicate request. @returns Nothing. */ () => {
        active.frame.GetDispatcher().Execute(".uno:HandleDuplicateRecords");
      },
    );
}

/** Opens the native comparison modal. @param active - Current Calc session. @param menu - Whether to use the menu. @returns Scope of comparison controls. */
function open(active: Session, menu = false) {
  dispatch(active, menu);
  return within(screen.getByRole("dialog", { name: "Handle Duplicate Records" }));
}

/** Completes the original modal. @param dialog - Scoped modal queries. @param button - Response button. @returns Completion. */
async function answer(dialog: ReturnType<typeof open>, button: string): Promise<void> {
  await act(
    /** Waits for the native slot to process the response. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: button }));
    },
  );
}

it("ports tdf85976 with the original Iris worksheet and Species-only removal", /** Verifies the pinned labels, toggles and retained first record of each species. @returns Completion. */ async () => {
  const doc = await readOdsDocument(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/tdf85976.ods"),
    ),
  );
  const active = mount(doc);
  const dialog = open(active, true);
  expect(dialog.getByRole("radio", { name: "Rows" })).toBeChecked();
  expect(dialog.getByRole("radio", { name: "Columns" })).not.toBeChecked();
  expect(dialog.getByRole("radio", { name: "Remove" })).toBeChecked();
  expect(dialog.getByRole("radio", { name: "Select" })).not.toBeChecked();
  const headers = dialog.getByRole("checkbox", { name: "Data contains column headers" });
  expect(headers).not.toBeChecked();
  const all = dialog.getByRole("checkbox", { name: "All" });
  expect(all).toBeChecked();
  for (const name of ["A", "B", "C", "D", "E", "F"])
    expect(dialog.getByRole("checkbox", { name, exact: true })).toBeChecked();
  fireEvent.click(headers);
  const labels = [
    "Id",
    "SepalLengthCm",
    "SepalWidthCm",
    "PetalLengthCm",
    "PetalWidthCm",
    "Species",
  ];
  for (const name of labels) expect(dialog.getByRole("checkbox", { name })).toBeChecked();
  fireEvent.click(all);
  for (const name of labels) expect(dialog.getByRole("checkbox", { name })).not.toBeChecked();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Species" }));
  expect(all).toBePartiallyChecked();
  await answer(dialog, "OK");
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(51);
  expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(101);
  expect(active.controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  act(
    /** Restores all duplicate bands as one original history action. @returns Nothing. */ () => {
      expect(active.controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(2);
  expect(doc.GetValue(new ScAddress(0, 150, 0))).toBe(150);
  act(
    /** Reapplies every band from the original history group. @returns Nothing. */ () => {
      expect(active.controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(101);
});

it("compares original mixed values and marks only duplicate records", /** Distinguishes numeric, literal string, empty string and void formula errors. @returns Completion. */ async () => {
  const active = mount();
  const doc = active.controller.shell.GetDocument();
  enter(doc, [
    ["Key", "Label"],
    ["1", "First number"],
    ["'1", "Literal text"],
    ["=1/0", "First error"],
    ["", "First blank"],
    ["=NA()", "Second error"],
    ["=1", "Second number"],
    ["", "Second blank"],
  ]);
  expect(
    doc
      .GetRefCellValue(new ScAddress(0, 3, 0))
      .getFormula()
      ?.GetErrCode(),
  ).toBe(FormulaError.DivisionByZero);
  expect(
    doc
      .GetRefCellValue(new ScAddress(0, 5, 0))
      .getFormula()
      ?.GetErrCode(),
  ).toBe(FormulaError.NotAvailable);
  mark(active, new ScRange(0, 0, 0, 1, 7, 0));
  const dialog = open(active);
  fireEvent.click(dialog.getByRole("checkbox", { name: "Data contains column headers" }));
  fireEvent.click(dialog.getByRole("radio", { name: "Select" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Label" }));
  const generation = active.controller.shell.GetContentGeneration();
  await answer(dialog, "OK");
  const marks = new ScMarkData(active.controller.viewData.GetMarkData());
  marks.MarkToMulti();
  expect(
    [0, 1, 2, 3, 4, 5, 6, 7].map(
      /** Checks whether the original comparison marked both cells in a repeated record. @param row - Worksheet row. @returns Both columns marked. */
      (row) => marks.IsCellMarked(0, row) && marks.IsCellMarked(1, row),
    ),
  ).toEqual([false, false, false, false, false, true, true, true]);
  expect(active.controller.shell.GetContentGeneration()).toBe(generation);
});

it("removes duplicate columns through the original typed command and shifts only selected rows", /** Drives the native UNO argument names directly and preserves cells outside the row span. @returns Completion. */ async () => {
  const active = mount();
  const doc = active.controller.shell.GetDocument();
  enter(doc, [
    ["Name", "Tree", "Tree", "Pear"],
    ["Value", "5", "5", "8"],
    ["Outside", "1", "2", "3"],
  ]);
  await act(
    /** Dispatches the typed comparison command without opening the modal. @returns Completion. */ async () => {
      const result = active.frame
        .GetDispatcher()
        .Execute(
          ".uno:HandleDuplicateRecords?Remove:bool=true&IncludesHeaders:bool=true&DuplicateRows:bool=false&StartColumn:long=0&StartRow:long=0&EndColumn:long=3&EndRow:long=1&TabNo:long=0",
        );
      if (result.status === "executed") await result.value;
    },
  );
  expect(screen.queryByRole("dialog", { name: "Handle Duplicate Records" })).toBeNull();
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(8);
  expect(doc.GetValue(new ScAddress(2, 2, 0))).toBe(2);
  expect(doc.GetValue(new ScAddress(3, 2, 0))).toBe(3);
});

it("uses the database header flag and saves comparison choices even after Cancel", /** Exercises native defaults, header override and office-wide option persistence. @returns Completion. */ async () => {
  const active = mount();
  const doc = active.controller.shell.GetDocument();
  enter(doc, [
    ["Code", "Value"],
    ["A", "A"],
    ["B", "B"],
  ]);
  const range = new ScRange(0, 0, 0, 1, 2, 0);
  doc
    .GetDBCollection()
    .getNamedDBs()
    .insert(new ScDBData("Inventory", range, true, true));
  mark(active, range);
  const dialog = open(active);
  expect(dialog.getByRole("checkbox", { name: "Data contains column headers" })).toBeChecked();
  fireEvent.click(dialog.getByRole("radio", { name: "Columns" }));
  fireEvent.click(dialog.getByRole("radio", { name: "Select" }));
  expect(dialog.getByRole("checkbox", { name: "Code" })).toBeChecked();
  await answer(dialog, "Cancel");
  expect(globalThis.localStorage.getItem(prefix + "RemoveDuplicateRows")).toBe("false");
  expect(globalThis.localStorage.getItem(prefix + "DataIncludesHeaders")).toBe("true");
  expect(globalThis.localStorage.getItem(prefix + "RemoveRecords")).toBe("false");
  const again = open(active);
  expect(again.getByRole("radio", { name: "Columns" })).toBeChecked();
  expect(again.getByRole("radio", { name: "Select" })).toBeChecked();
  await answer(again, "Cancel");
});

it("shows the original warning for a selection outside the data extent", /** Verifies absence of source records before presenting comparison controls. @returns Completion. */ async () => {
  const active = mount();
  enter(active.controller.shell.GetDocument(), [["Here"]]);
  mark(active, new ScRange(3, 4, 0, 3, 5, 0));
  dispatch(active);
  const warning = within(screen.getByRole("alertdialog", { name: "Warning!" }));
  expect(warning.getByText("No data found to operate on.")).toBeVisible();
  await answer(warning, "OK");
  expect(screen.queryByRole("alertdialog", { name: "Warning!" })).toBeNull();
  dispatch(active);
  const reopened = screen.getByRole("alertdialog", { name: "Warning!" });
  await act(
    /** Dismisses the original warning from its native keyboard path. @returns Completion. */ async () => {
      fireEvent.keyDown(reopened, { key: "Escape" });
    },
  );
  expect(screen.queryByRole("alertdialog", { name: "Warning!" })).toBeNull();
});

it("retains the original All indicator when header mode rebuilds the selected fields", /** Keeps the source checklist and All state independent during a rebuild. @returns Completion. */ async () => {
  const active = mount();
  enter(active.controller.shell.GetDocument(), [
    ["Name", "Score"],
    ["Ada", "1"],
  ]);
  mark(active, new ScRange(0, 0, 0, 1, 1, 0));
  const dialog = open(active);
  const all = dialog.getByRole("checkbox", { name: "All" });
  fireEvent.click(all);
  expect(dialog.getByRole("checkbox", { name: "A", exact: true })).not.toBeChecked();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Data contains column headers" }));
  expect(dialog.getByRole("checkbox", { name: "Name" })).toBeChecked();
  expect(dialog.getByRole("checkbox", { name: "Score" })).toBeChecked();
  expect(all).not.toBeChecked();
  await answer(dialog, "Cancel");
});

it("reads duplicate values from the active sheet for an original pooled request targeting another sheet", /** Preserves the native command's separate range and active worksheet owners. @returns Completion. */ async () => {
  const active = mount();
  const { controller } = active;
  const doc = controller.shell.GetDocument();
  act(
    /** Creates an inactive worksheet with independent values. @returns Nothing. */ () => {
      controller.InsertSheet();
      controller.SelectTab(0);
    },
  );
  enter(doc, [["Same"], ["Same"], ["Other"]]);
  for (const [row, value] of [10, 20, 30].entries()) doc.SetValue(new ScAddress(0, row, 1), value);
  await act(
    /** Runs the original command with typed numeric Sfx parameters. @returns Completion. */ async () => {
      const output = active.frame
        .GetDispatcher()
        .ExecuteRequest(
          new SfxRequest(FID_HANDLEDUPLICATERECORDS, [
            new SfxBoolItem(FID_HANDLEDUPLICATERECORDS, true),
            new SfxBoolItem(FN_PARAM_2, true),
            new SfxInt32Item(FN_PARAM_2 + 4, 2),
            new SfxInt32Item(FN_PARAM_2 + 5, 1),
          ]),
        );
      if (output.status === "executed") await output.value;
    },
  );
  expect(doc.GetValue(new ScAddress(0, 1, 1))).toBe(30);
  expect(doc.GetRefCellValue(new ScAddress(0, 1, 0)).hasString()).toBe(true);
});
