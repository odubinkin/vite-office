/** @fileoverview Exercises the native Writer table number format command, selection and history. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RES_BOXATR_FORMAT, RES_BOXATR_FORMULA, RES_BOXATR_VALUE } from "../../inc/hintids";
import {
  SwTableBoxFormula,
  SwTableBoxNumFormat,
  SwTableBoxValue,
} from "../../source/core/attr/cellatr";
import { SwPosition } from "../../source/core/crsr/pam";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Inserts the table from the original browser dialog. @returns Mounted Writer session and original table. */
function insertTable() {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const mounted = render(<WriterWorkbench isActive view={session.view} />);
  expect(session.view.QueryState(Commands.tableNumberFormatDialog).enabled).toBe(false);
  act(
    /** Opens the source-owned table command. @returns Nothing. */ () => {
      session.view.Execute(Commands.insertTable);
    },
  );
  const insert = within(screen.getByRole("dialog", { name: "Insert Table" }));
  fireEvent.change(insert.getByLabelText("Name"), { target: { value: "Test3" } });
  fireEvent.change(insert.getByLabelText("Columns"), { target: { value: "2" } });
  fireEvent.change(insert.getByLabelText("Rows", { exact: true }), { target: { value: "2" } });
  fireEvent.click(insert.getByRole("button", { name: "Insert" }));
  const table = doc.GetTables()[0];
  assert(table);
  return { session, shell, doc, table, mounted };
}

it("ports opening the table Numbers dialog after inserting Test3", /** Replays the pinned Writer insertTableDialog.py command sequence. @returns Completion. */ async () => {
  const { session, doc, table, mounted } = insertTable();
  try {
    expect(table.GetName()).toBe("Test3");
    expect(table.GetTabLines()).toHaveLength(2);
    expect(table.GetTabLines()[0]?.GetTabBoxes()).toHaveLength(2);
    const undo = doc.GetUndoManager().GetUndoActionCount();
    act(
      /** Dispatches the original async table slot. @returns Nothing. */ () => {
        expect(session.view.Execute(Commands.tableNumberFormatDialog).status).toBe("executed");
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Format Number" }));
    expect(dialog.getByRole("textbox", { name: "Format Code" })).toHaveValue("");
    expect(dialog.getByRole("combobox", { name: "Locale" })).toBeDisabled();
    await act(
      /** Accepts the unchanged default box state. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect(screen.queryByRole("dialog", { name: "Format Number" })).toBeNull();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(undo);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("uses the Table menu number format on the selected row with one undo and ODT round trip", /** Formats two cells and verifies explicit cell items, display and persistence. @returns Completion. */ async () => {
  const { session, shell, doc, table, mounted } = insertTable();
  try {
    const [first, second] = table.GetTabLines()[0]?.GetTabBoxes() ?? [];
    const other = table.GetTabLines()[1]?.GetTabBoxes()[0];
    const a = first?.GetParagraphs()[0];
    const b = second?.GetParagraphs()[0];
    assert(first && second && other && a && b);
    a.SetText("1.5");
    b.SetText("2");
    const point = new SwPosition(a, 0);
    try {
      act(
        /** Puts the shell in native row selection mode. @returns Nothing. */ () => {
          shell.SetCursor(point);
          expect(shell.SelectTableRow()).toBe(true);
        },
      );
    } finally {
      point.Dispose();
    }
    doc.GetUndoManager().Clear();
    fireEvent.click(screen.getByRole("menuitem", { name: "Table" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Number Format/ }));
    const dialog = within(screen.getByRole("dialog", { name: "Format Number" }));
    fireEvent.change(dialog.getByRole("textbox", { name: "Format Code" }), {
      target: { value: "0.00" },
    });
    await act(
      /** Applies the standard two-decimal code to the selected row. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect([a.GetText(), b.GetText()]).toEqual(["1.50", "2.00"]);
    expect(
      first.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMAT, false),
    ).toBeInstanceOf(SwTableBoxNumFormat);
    expect(second.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false)).toEqual(
      new SwTableBoxValue(2),
    );
    expect(
      other.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMAT, false),
    ).toBeUndefined();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Restores the complete row in one command. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect([a.GetText(), b.GetText()]).toEqual(["1.5", "2"]);
    expect(
      first.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMAT, false),
    ).toBeUndefined();
    act(
      /** Reapplies the format to the same original boxes. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect([a.GetText(), b.GetText()]).toEqual(["1.50", "2.00"]);
    const metadata = { title: "Number format" };
    const reopened = await readOdtDocument(await writeOdtDocument(doc, metadata), metadata);
    try {
      const reopenedCell = reopened.document.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[0];
      expect(reopenedCell?.GetParagraphs()[0]?.GetText()).toBe("1.50");
      expect(
        reopenedCell?.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false),
      ).toEqual(new SwTableBoxValue(1.5));
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("retains the native redo behavior for format-only changes to a formula cell", /** Verifies that reapplying a number-format-only set resets the other numeric items. @returns Completion. */ async () => {
  const { session, shell, doc, table, mounted } = insertTable();
  try {
    const cell = table.GetTabLines()[0]?.GetTabBoxes()[0];
    assert(cell);
    cell.ClaimFrameFormat().SetFormatAttr(new SwTableBoxFormula("1+1"));
    doc.getIDocumentFieldsAccess().UpdateTableFields(table);
    doc.GetUndoManager().Clear();
    act(
      /** Invokes Format Number at the formula cell. @returns Nothing. */ () => {
        expect(session.view.Execute(Commands.tableNumberFormatDialog).status).toBe("executed");
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Format Number" }));
    fireEvent.change(dialog.getByRole("textbox", { name: "Format Code" }), {
      target: { value: "0.00" },
    });
    await act(
      /** Changes only the number format. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
    ).toBeInstanceOf(SwTableBoxFormula);
    act(
      /** Replays the original number-format history. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(
      cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
    ).toBeUndefined();
    expect(cell.GetParagraphs()[0]?.GetText()).toBe("2.00");
  } finally {
    mounted.unmount();
    session.Close();
  }
});
