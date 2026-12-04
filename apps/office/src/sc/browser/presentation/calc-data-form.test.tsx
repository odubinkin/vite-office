/** @fileoverview Calc Data Form command, record editor and native history scenarios. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

/** Mounted Calc worksheet and frame. */
type Session = ReturnType<typeof createCalcSession>;
let session: Session | undefined;

afterEach(
  /** Releases the original dialog owner and worksheet. @returns Nothing. */
  () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the native worksheet session. @returns Active Calc session. */
function mount(): Session {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Enters original cell input data. @param doc - Workbook. @param column - Data column. @param row - Worksheet row. @param value - Source string. @returns Nothing. */
function enter(doc: ScDocument, column: number, row: number, value: string): void {
  const input = unicode(value);
  try {
    doc.SetString(column, row, 0, input);
  } finally {
    input.dispose();
  }
}

/** Reads a native worksheet string, including displayed formula output. @param doc - Workbook. @param column - Data column. @param row - Worksheet row. @returns Displayed worksheet value. */
function read(doc: ScDocument, column: number, row: number): string {
  const value = doc.GetString(column, row, 0);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Selects an explicit Calc range. @param active - Native worksheet session. @param range - Selection. @returns Nothing. */
function mark(active: Session, range: ScRange): void {
  act(
    /** Publishes the native selected rectangle. @returns Nothing. */ () => {
      active.controller.GetViewShell().MarkRange(range, false);
      active.controller.SyncSheetView();
    },
  );
}

/** Opens the original Data Form command on the configured native sheet. @param active - Calc session. @param menu - Whether to use the Data menu. @returns Scoped modal. */
function open(active: Session, menu = false) {
  if (menu) {
    fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Form…" }));
  } else
    act(
      /** Dispatches the original Form slot without awaiting Close. @returns Nothing. */ () => {
        active.frame.GetDispatcher().Execute(".uno:DataForm");
      },
    );
  return within(screen.getByRole("dialog", { name: "Data Form" }));
}

/** Clicks one original record action. @param dialog - Active form. @param name - Button label. @returns Nothing. */
function button(dialog: ReturnType<typeof open>, name: string): void {
  fireEvent.click(dialog.getByRole("button", { name }));
}

/** Edits one record value through the native form field. @param dialog - Active form. @param field - Header label. @param value - New draft value. @returns Nothing. */
function edit(dialog: ReturnType<typeof open>, field: string, value: string): void {
  fireEvent.change(dialog.getByRole("textbox", { name: field }), { target: { value } });
}

it("ports the original A1:A10 blank worksheet Data Form command and Close", /** Drives the original Data menu on a marked empty range. @returns Nothing. */ () => {
  const active = mount();
  mark(active, new ScRange(0, 0, 0, 0, 9, 0));
  const generation = active.controller.shell.GetContentGeneration();
  const dialog = open(active, true);
  expect(dialog.getAllByRole("textbox")).toHaveLength(1);
  expect(dialog.getByText("1 / 9")).toBeVisible();
  expect(dialog.getByRole("button", { name: "Previous Record" })).toBeDisabled();
  expect(dialog.getByRole("button", { name: "Restore" })).toBeDisabled();
  fireEvent.click(dialog.getByText("Close", { selector: "button" }));
  expect(screen.queryByRole("dialog", { name: "Data Form" })).toBeNull();
  expect(active.controller.shell.GetContentGeneration()).toBe(generation);
});

it("discovers the header from the cursor, skips hidden columns and edits or restores record values", /** Uses original field names and record navigation over a contiguous native data range. @returns Nothing. */ () => {
  const active = mount();
  const { controller } = active;
  const doc = controller.shell.GetDocument();
  for (const [row, values] of [
    ["Name", "Hidden", "Score"],
    ["Ada", "secret 1", "5"],
    ["Grace", "secret 2", "=1+8"],
  ].entries())
    for (const [col, value] of values.entries()) enter(doc, col, row, value);
  const sheet = doc.FetchTable(0);
  assert(sheet);
  sheet.SetColHidden(1, 1, true);
  act(
    /** Places the cursor inside the data rather than on its header. @returns Nothing. */ () => {
      controller.Select(2, 2);
    },
  );
  const dialog = open(active);
  expect(dialog.queryByRole("textbox", { name: "Hidden" })).toBeNull();
  expect(dialog.getByRole("textbox", { name: "Name" })).toHaveValue("Ada");
  expect(dialog.getByRole("textbox", { name: "Score" })).toHaveValue("5");
  button(dialog, "Next Record");
  expect(dialog.getByText("2 / 2")).toBeVisible();
  expect(dialog.getByRole("textbox", { name: "Score" })).toHaveValue("9");
  edit(dialog, "Name", "Draft");
  expect(read(doc, 0, 2)).toBe("Grace");
  button(dialog, "Restore");
  expect(dialog.getByRole("textbox", { name: "Name" })).toHaveValue("Grace");
  button(dialog, "Previous Record");
  edit(dialog, "Score", "7");
  button(dialog, "New");
  expect(read(doc, 1, 1)).toBe("secret 1");
  expect(read(doc, 2, 1)).toBe("7");
  expect(dialog.getByText("2 / 2")).toBeVisible();
  fireEvent.change(dialog.getByRole("slider", { name: "Record position" }), {
    target: { value: "2" },
  });
  expect(dialog.getByText("New Record")).toBeVisible();
  expect(dialog.getByRole("button", { name: "Delete" })).toBeDisabled();
  button(dialog, "New");
  expect(read(doc, 0, 3)).toBe("");
  edit(dialog, "Name", "Katherine");
  edit(dialog, "Score", "11");
  button(dialog, "New");
  expect(read(doc, 0, 3)).toBe("Katherine");
  expect(doc.GetValue(new ScAddress(2, 3, 0))).toBe(11);
  expect(dialog.getByRole("slider", { name: "Record position" })).toHaveAttribute("max", "3");
  expect(dialog.getByText("New Record")).toBeVisible();
});

it("deletes through the original row shift and clears native history while retaining the slider bound", /** Keeps adjacent columns outside the data form and the original undo-clearing behavior. @returns Nothing. */ () => {
  const active = mount();
  const { controller } = active;
  const doc = controller.shell.GetDocument();
  enter(doc, 0, 0, "Record");
  enter(doc, 0, 1, "First");
  enter(doc, 0, 2, "Second");
  enter(doc, 1, 1, "Outside");
  mark(active, new ScRange(0, 0, 0, 0, 2, 0));
  const dialog = open(active);
  edit(dialog, "Record", "Updated");
  button(dialog, "New");
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  button(dialog, "Previous Record");
  button(dialog, "Delete");
  expect(read(doc, 0, 1)).toBe("Second");
  expect(read(doc, 0, 2)).toBe("");
  expect(read(doc, 1, 1)).toBe("Outside");
  expect(dialog.getByText("1 / 1")).toBeVisible();
  expect(dialog.getByRole("slider", { name: "Record position" })).toHaveAttribute("max", "2");
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
});

it("preserves the native Data Form numeric-only Undo and replay of the old values on Redo", /** Covers source history behavior independently for text and numbers. @returns Nothing. */ () => {
  const active = mount();
  const { controller } = active;
  const doc = controller.shell.GetDocument();
  enter(doc, 0, 0, "Name");
  enter(doc, 1, 0, "Amount");
  enter(doc, 0, 1, "Original");
  enter(doc, 1, 1, "10");
  mark(active, new ScRange(0, 0, 0, 1, 1, 0));
  const dialog = open(active);
  edit(dialog, "Name", "Changed");
  edit(dialog, "Amount", "30");
  button(dialog, "New");
  fireEvent.click(dialog.getByText("Close", { selector: "button" }));
  expect(read(doc, 0, 1)).toBe("Changed");
  expect(read(doc, 1, 1)).toBe("30");
  expect(controller.CanRepeat()).toBe(true);
  act(
    /** Invokes the original no-op Repeat. @returns Nothing. */ () => {
      controller.Repeat();
    },
  );
  expect(read(doc, 0, 1)).toBe("Changed");
  act(
    /** Applies the stored value-only snapshot. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(read(doc, 0, 1)).toBe("");
  expect(read(doc, 1, 1)).toBe("10");
  act(
    /** Replays the original pre-edit state on Redo. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(read(doc, 0, 1)).toBe("");
  expect(read(doc, 1, 1)).toBe("10");
});

it("rejects a marked rectangle wider than the original 32-column form limit", /** Verifies the native command's limit before it mounts a dialog. @returns Nothing. */ () => {
  const active = mount();
  mark(active, new ScRange(0, 0, 0, 32, 1, 0));
  act(
    /** Sends the original Form command. @returns Nothing. */ () => {
      active.frame.GetDispatcher().Execute(".uno:DataForm");
    },
  );
  expect(screen.queryByRole("dialog", { name: "Data Form" })).toBeNull();
  expect(screen.getByRole("alert")).toHaveTextContent("Too many columns in the data form.");
});

it("uses the native independent left and right searches for a cursor-discovered form", /** Preserves the wider inferred region despite the explicit width check on marked ranges. @returns Nothing. */ () => {
  const active = mount();
  const { controller } = active;
  const doc = controller.shell.GetDocument();
  for (let col = 0; col <= 40; ++col) enter(doc, col, 0, "Header " + (col + 1));
  act(
    /** Opens from the middle of the row of headings. @returns Nothing. */ () => {
      controller.Select(20, 0);
    },
  );
  const dialog = open(active);
  expect(dialog.getByText("New Record")).toBeVisible();
  expect(dialog.getAllByRole("textbox")).toHaveLength(41);
  expect(dialog.getByRole("textbox", { name: "Header 41" })).toBeVisible();
});
