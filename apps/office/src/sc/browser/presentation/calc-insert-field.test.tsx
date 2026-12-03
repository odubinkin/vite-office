/** @fileoverview Calc clock shortcuts, native field commands and existing ODS and undo owners. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";
import {
  SvxDateField,
  SvxDateType,
  SvxFileField,
  SvxTableField,
} from "../../../editeng/inc/flditem";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { initializeLibXml2 } from "../../../external/libxml2/libxml2";
import { LANGUAGE_ENGLISH_US } from "../../../i18nlangtag/inc/lang";
import * as FieldType from "../../../offapi/com/sun/star/text/textfield/Type";
import { SvNumFormatType as T } from "../../../svl/inc/zforlist";
import { Date as NativeDate } from "../../../tools/source/datetime/tdate";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { ScPasteFlags } from "../../source/ui/inc/viewdata";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";

import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";
import { setCellInputSelection } from "./cell-input-selection";

const dateCommand = ".uno:InsertCurrentDate";
const timeCommand = ".uno:InsertCurrentTime";
const sheetCommand = ".uno:InsertFieldSheet";
const titleCommand = ".uno:InsertFieldDocTitle";
const variableDate = ".uno:InsertFieldDateVariable";
const a1 = new ScAddress();
const time = 14.5 / 24;
let session: ReturnType<typeof createCalcSession> | undefined;

beforeAll(initializeLibXml2);

beforeEach(
  /** Pins the local platform clock while leaving async UI timers real. @returns Nothing. */ () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2025, 6, 12, 14, 30));
  },
);

afterEach(
  /** Releases the native session and restores the local clock. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    vi.useRealTimers();
  },
);

/** Creates an actual Calc command frame. @param surface - Whether to mount the browser surface. @returns Session. */
function mount(surface = true) {
  session = createCalcSession();
  if (surface) render(<CalcWorkbench {...session} />);
  return session;
}

/** Test serial for the pinned local date in the document's null-date system. @param view - Calc session. @returns Date serial. */
function today(view: ReturnType<typeof mount>): number {
  return (
    new NativeDate(12, 7, 2025).GetAsNormalizedDays() -
    view.controller.shell.GetDocument().GetFormatTable().GetNullDate().GetAsNormalizedDays()
  );
}

it("uses the native date and time shortcuts and groups value and number format into one undo", /** Exercises initial date, time on today's date, and repeated date/time forcing. @returns Nothing. */ () => {
  const view = mount();
  const { controller } = view;
  const doc = controller.shell.GetDocument();
  const formatter = doc.GetFormatTable();
  const grid = screen.getByRole("grid", { name: "Spreadsheet" });
  controller.viewData.SetPasteMode(ScPasteFlags.Mode | ScPasteFlags.Border);
  fireEvent.keyDown(grid, { key: ";", code: "Semicolon", ctrlKey: true });
  const day = today(view);
  expect(doc.GetValue(a1)).toBe(day);
  expect(formatter.GetType(doc.GetNumberFormat(0, 0, 0))).toBe(T.DATE);
  expect(controller.viewData.IsPasteMode()).toBe(false);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);

  fireEvent.keyDown(grid, { key: ":", code: "Semicolon", ctrlKey: true, shiftKey: true });
  expect(doc.GetValue(a1)).toBeCloseTo(day + time, 11);
  expect(formatter.GetType(doc.GetNumberFormat(0, 0, 0))).toBe(T.DATETIME);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(2);
  act(
    /** Restores the previous date value and category in a single undo. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(a1)).toBe(day);
  expect(formatter.GetType(doc.GetNumberFormat(0, 0, 0))).toBe(T.DATE);
  act(
    /** Replays the date-time stamp. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  fireEvent.keyDown(grid, { key: ";", code: "Semicolon", metaKey: true });
  expect(doc.GetValue(a1)).toBe(day);
  expect(formatter.GetType(doc.GetNumberFormat(0, 0, 0))).toBe(T.DATE);
});

it("follows the source combinations for blank, midnight and existing date-time cells", /** Exercises the complete represented numeric current-clock branch table. @returns Nothing. */ () => {
  const view = mount(false);
  const doc = view.controller.shell.GetDocument();
  const formatter = doc.GetFormatTable();
  const day = today(view);
  const d = view.frame.GetDispatcher();
  const cases = [
    [dateCommand, T.TIME, 0, day, T.DATE],
    [dateCommand, T.TIME, 0.25, day + 0.25, T.DATETIME],
    [dateCommand, T.DATETIME, day - 5 + 0.25, day, T.DATETIME],
    [dateCommand, T.DATETIME, day + 0.25, day, T.DATE],
    [timeCommand, T.DATE, 0, time, T.TIME],
    [timeCommand, T.DATE, day - 5, day - 5 + time, T.DATETIME],
    [timeCommand, T.DATETIME, 0, day + time, T.DATETIME],
    [timeCommand, T.DATETIME, day, day + time, T.DATETIME],
    [timeCommand, T.DATETIME, day + 0.25, time, T.TIME],
    [timeCommand, T.DATETIME, day - 5, time, T.TIME],
  ] as const;
  for (const [command, beforeFormat, beforeValue, afterValue, afterFormat] of cases) {
    doc.SetValue(a1, beforeValue);
    const key = formatter.GetStandardFormat(beforeFormat, LANGUAGE_ENGLISH_US);
    doc.SetNumberFormat(a1, key);
    const effective = doc.GetNumberFormat(0, 0, 0);
    expect(d.Execute(command).status).toBe("executed");
    expect(doc.GetValue(a1)).toBeCloseTo(afterValue, 11);
    const actual = doc.GetNumberFormat(0, 0, 0);
    expect(formatter.GetType(actual)).toBe(afterFormat);
    if (beforeFormat === afterFormat) expect(actual).toBe(effective);
  }
});

it("uses the workbook null date and the edit-cell format without evaluating literal input", /** Verifies source date serials, formula-line selection and exact localized clock text. @returns Nothing. */ () => {
  const view = mount();
  const { controller } = view;
  const doc = controller.shell.GetDocument();
  const formatter = doc.GetFormatTable();
  formatter.ChangeNullDate(1, 1, 2000);
  const dispatcher = view.frame.GetDispatcher();
  act(
    /** Runs worksheet stamping against the active formatter. @returns Nothing. */ () => {
      dispatcher.Execute(dateCommand);
    },
  );
  expect(doc.GetValue(a1)).toBe(today(view));
  const custom = unicode("HH:MM:SS");
  const key: [number] = [0];
  try {
    const check: [number] = [0];
    formatter.PutEntry(custom, check, [T.ALL], key, LANGUAGE_ENGLISH_US);
    expect(check[0]).toBe(0);
  } finally {
    custom.dispose();
  }
  doc.SetNumberFormat(a1, key[0]);

  act(
    /** Starts literal input in the actual formula line. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TOP, "left replace right");
    },
  );
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Input line" });
  input.focus();
  input.setSelectionRange(5, 12);
  fireEvent.keyDown(input, { key: ":", code: "Semicolon", ctrlKey: true, shiftKey: true });
  expect(input.value).toBe("left 14:30:00 right");
  expect(controller.inputSelection).toEqual([13, 13]);
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_TOP);
  expect(doc.GetValue(a1)).toBe(today(view));
});

it("uses the original Insert Field popup and persists native sheet, title and variable-date fields", /** Verifies original field state, popup, metadata precedence, native ODS fields and rich undo restoration. @returns Completion. */ async () => {
  const view = mount();
  const { controller, frame } = view;
  const d = frame.GetDispatcher();
  const doc = controller.shell.GetDocument();
  expect(d.QueryState(sheetCommand).enabled).toBe(false);
  const title = unicode("Quarterly metadata");
  try {
    doc.documentProperties.GetDocumentProperties().setTitle(title);
  } finally {
    title.dispose();
  }
  act(
    /** Opens an edit in the second sheet so the dynamic field binds its actual index. @returns Nothing. */ () => {
      controller.InsertSheet();
      controller.SelectTab(1);
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "left replace right");
    },
  );
  const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
  setCellInputSelection(editor, [5, 12]);
  fireEvent.contextMenu(editor);
  const popup = within(screen.getByRole("menu", { name: "Calc cell edit context menu" }));
  fireEvent.mouseDown(popup.getByRole("menuitem", { name: "Insert Field" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet Name" }));
  const pos = controller.Position();
  const name = unicode("");
  expect(doc.GetName(pos.Tab(), name)).toBe(true);
  const sheet = text(name);
  name.dispose();
  expect(pos.Tab()).toBe(1);
  expect(controller.Input()).toBe("left " + sheet + " right");

  act(
    /** Inserts the remaining source field types after the existing text. @returns Nothing. */ () => {
      controller.SetInputSelection(controller.Input().length, controller.Input().length);
      d.Execute(titleCommand);
      d.Execute(variableDate);
      expect(controller.Commit()).toBe(true);
    },
  );
  const todayText = cellPresentation(doc, pos).text;
  expect(cellPresentation(doc, pos).text).toContain("Quarterly metadata");
  const stored = doc.GetRefCellValue(pos).getEditText();
  expect(stored?.GetFieldData(0, 0, FieldType.TABLE)).toBeInstanceOf(SvxTableField);
  expect((stored?.GetFieldData(0, 0, FieldType.TABLE) as SvxTableField).GetTab()).toBe(1);
  expect(stored?.GetFieldData(0, 0, FieldType.DOCINFO_TITLE)).toBeInstanceOf(SvxFileField);
  expect((stored?.GetFieldData(0, 0, FieldType.DATE) as SvxDateField).GetType()).toBe(
    SvxDateType.Var,
  );
  const loaded = await readOdsDocument(await writeOdsDocument(doc));
  try {
    const reopened = loaded.GetRefCellValue(pos).getEditText();
    expect((reopened?.GetFieldData(0, 0, FieldType.TABLE) as SvxTableField).GetTab()).toBe(1);
    expect(reopened?.GetFieldData(0, 0, FieldType.DOCINFO_TITLE)).toBeInstanceOf(SvxFileField);
    expect((reopened?.GetFieldData(0, 0, FieldType.DATE) as SvxDateField).GetType()).toBe(
      SvxDateType.Var,
    );
    expect(cellPresentation(loaded, pos).text).toContain("Quarterly metadata");
  } finally {
    loaded.Dispose();
  }

  vi.setSystemTime(new Date(2025, 6, 13, 14, 30));
  const tomorrowText = cellPresentation(doc, pos).text;
  expect(tomorrowText).not.toBe(todayText);
  expect(tomorrowText.startsWith("left " + sheet + " rightQuarterly metadata")).toBe(true);

  act(
    /** Overwrites the rich cell with a source clock value then undoes the typed operation. @returns Nothing. */ () => {
      d.Execute(dateCommand);
      expect(doc.GetRefCellValue(pos).getEditText()).toBeFalsy();
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(
    doc.GetRefCellValue(pos).getEditText()?.GetFieldData(0, 0, FieldType.TABLE),
  ).toBeInstanceOf(SvxTableField);
});

it("disables the sheet clock commands when the cursor cell is protected", /** Verifies native clock state and protected-cell admission. @returns Nothing. */ () => {
  const { controller, frame } = mount(false);
  const doc = controller.shell.GetDocument();
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.SetTabProtection(0, protection);
  const d = frame.GetDispatcher();
  expect(d.QueryState(dateCommand).enabled).toBe(false);
  expect(d.QueryState(timeCommand).enabled).toBe(false);
  expect(d.Execute(dateCommand).status).toBe("disabled");
  expect(doc.GetRefCellValue(a1).isEmpty()).toBe(true);
});

it("inserts the live document title while the metadata owner is still absent", /** Verifies the normal unsaved Calc frame title and the source title-field fallback. @returns Nothing. */ () => {
  const { controller, frame } = mount(false);
  const doc = controller.shell.GetDocument();
  expect(doc.documentProperties.HasDocumentProperties()).toBe(false);
  controller.shell.Rename("Working sheet");
  controller.StartInput(ScInputMode.SC_INPUT_TABLE, "");
  frame.GetDispatcher().Execute(titleCommand);
  expect(controller.Input()).toBe("Working sheet");
  expect(doc.documentProperties.HasDocumentProperties()).toBe(false);
  expect(controller.Commit()).toBe(true);
  controller.shell.Rename("Renamed sheet");
  expect(cellPresentation(doc, a1).text).toBe("Renamed sheet");
});
