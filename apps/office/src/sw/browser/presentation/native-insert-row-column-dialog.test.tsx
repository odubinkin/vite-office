/** @fileoverview Exercises native table insertion placement, dispatch, modal defaults and history. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxCallMode } from "../../../sfx2/source/control/bindings";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../svl/source/items/intitem";
import { FN_PARAM_INSERT_AFTER } from "../../inc/cmdid";
import { getWriterSlotId } from "../../sdi/swriter";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Creates an editable, labelled 2 by 2 table. @returns Active session and table. */
function mountTable() {
  const session = createWriterDocumentSession();
  const doc = session.docShell.GetDoc();
  const shell = session.view.GetWrtShell();
  const table = doc.nodes.MakeTableNode("Insertion", { width: 7000 }, doc.paragraphs[0]);
  table.AddColumnWidth(3500);
  table.AddColumnWidth(3500);
  doc.nodes.AppendTableRow(table, 2);
  doc.nodes.AppendTableRow(table, 2);
  const original = table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(original);
  original.SetText("Original");
  shell.FocusNode(original);
  const mounted = render(<WriterWorkbench isActive view={session.view} />);
  return { session, doc, shell, table, original, mounted };
}

/** Opens the original Table > Insert submenu. @param label - Generated command label. @returns Open dialog. */
function open(label: "Rows" | "Columns") {
  const table = screen.getByRole("menuitem", { name: "Table" });
  fireEvent.click(table);
  const menu = document.getElementById(table.getAttribute("aria-controls") ?? "");
  assert(menu);
  fireEvent.click(within(menu).getByRole("menuitem", { name: "Insert" }));
  fireEvent.click(within(menu).getByRole("menuitem", { name: new RegExp(`^${label}…?$`) }));
  return within(screen.getByRole("dialog", { name: "Insert " + label }));
}

it("opens Rows at its native defaults and inserts two rows below in one undo step", /** Tests real menu dispatch and modal acceptance. @returns Completion. */ async () => {
  const { doc, shell, session, table, mounted } = mountTable();
  try {
    const first = table.GetTabLines()[0];
    const second = table.GetTabLines()[1];
    const fields = open("Rows");
    const count = fields.getByRole("spinbutton", { name: "Number" });
    expect(count).toHaveValue(1);
    expect(count).toHaveFocus();
    expect(fields.getByRole("radio", { name: "Above selection" })).toBeChecked();
    fireEvent.change(count, { target: { value: "201" } });
    expect(fields.getByRole("button", { name: "OK" })).toBeDisabled();
    fireEvent.change(count, { target: { value: "2" } });
    fireEvent.click(fields.getByRole("radio", { name: "Below selection" }));
    await act(
      /** Completes native modal dispatch. @returns Completion. */ async () => {
        fireEvent.click(fields.getByRole("button", { name: "OK" }));
      },
    );
    expect(table.GetTabLines()).toHaveLength(4);
    expect(table.GetTabLines()[0]).toBe(first);
    expect(table.GetTabLines()[3]).toBe(second);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Undoes both inserted rows. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(table.GetTabLines()).toEqual([first, second]);
    act(
      /** Replays both inserted rows. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(table.GetTabLines()).toHaveLength(4);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("cancels Columns without history and accepts two columns before the active cell", /** Verifies distinct column labels and Escape cancellation. @returns Completion. */ async () => {
  const { doc, session, table, original, mounted } = mountTable();
  try {
    let fields = open("Columns");
    expect(fields.getByRole("radio", { name: "Before selection" })).toBeChecked();
    const count = fields.getByRole("spinbutton", { name: "Number" });
    fireEvent.change(count, { target: { value: "3" } });
    fireEvent.keyDown(count, { key: "Escape" });
    expect(fields.getByRole("button", { name: "Cancel" })).toHaveAttribute("data-held", "true");
    await act(
      /** Cancels the request at its focused count field. @returns Completion. */ async () => {
        fireEvent.keyUp(count, { key: "Escape" });
      },
    );
    expect(screen.queryByRole("dialog", { name: "Insert Columns" })).toBeNull();
    expect(table.GetTabLines()[0]?.GetTabBoxes()).toHaveLength(2);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    fields = open("Columns");
    expect(fields.getByRole("spinbutton", { name: "Number" })).toHaveValue(1);
    fireEvent.change(fields.getByRole("spinbutton", { name: "Number" }), {
      target: { value: "2" },
    });
    await act(
      /** Inserts columns at the default leading edge. @returns Completion. */ async () => {
        fireEvent.click(fields.getByRole("button", { name: "OK" }));
      },
    );
    expect(table.GetTabLines()[0]?.GetTabBoxes()).toHaveLength(4);
    expect(table.GetTabLines()[0]?.GetTabBoxes()[2]?.GetParagraphs()[0]).toBe(original);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("honors typed count and direction on the insertion command without opening a dialog", /** Exercises the native command exchange independently of HTML. @returns Nothing. */ () => {
  const { session, table, original, mounted } = mountTable();
  try {
    const id = Commands.insertRowsAfter;
    act(
      /** Issues a counted insertion before the current row through the after slot. @returns Nothing. */ () => {
        expect(
          session.view.Execute(id, [
            new SfxInt16Item(getWriterSlotId(id), 2),
            new SfxBoolItem(FN_PARAM_INSERT_AFTER, false),
          ]).status,
        ).toBe("executed");
      },
    );
    expect(screen.queryByRole("dialog", { name: "Insert Rows" })).toBeNull();
    expect(table.GetTabLines()).toHaveLength(4);
    expect(table.GetTabLines()[2]?.GetTabBoxes()[0]?.GetParagraphs()[0]).toBe(original);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("keeps the row commands inactive at a repeated headline and allows them at the source row", /** Exercises the native occurrence-specific slot checks. @returns Nothing. */ () => {
  const { session, shell, table, original, mounted } = mountTable();
  try {
    act(
      /** Places the cursor in the repeated copy of the native headline. @returns Nothing. */ () => {
        table.SetRowsToRepeat(1);
        session.view.GetEditWin().SetSelection({
          point: { nodeIndex: original.GetIndex(), contentIndex: 0, inRepeatedHeadline: true },
        });
      },
    );
    expect(session.view.QueryState(Commands.insertRowDialog).enabled).toBe(false);
    expect(session.view.QueryState(Commands.insertRowsAfter).enabled).toBe(false);
    expect(session.view.QueryState(Commands.insertColumnDialog).enabled).toBe(true);
    act(
      /** Selects the same model position in the original physical row. @returns Nothing. */ () => {
        session.view.GetEditWin().SetSelection({
          point: { nodeIndex: original.GetIndex(), contentIndex: 0, inRepeatedHeadline: false },
        });
      },
    );
    expect(session.view.QueryState(Commands.insertRowDialog).enabled).toBe(true);
    act(
      /** Changes document write admission. @returns Nothing. */ () =>
        shell.GetViewOptions().SetReadonly(true),
    );
    expect(session.view.QueryState(Commands.insertRowDialog).enabled).toBe(false);
    expect(session.view.QueryState(Commands.insertColumnDialog).enabled).toBe(false);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it.each([
  Commands.insertRowsBefore,
  Commands.insertRowsAfter,
  Commands.insertColumnsBefore,
  Commands.insertColumnsAfter,
])(
  "preserves cell character formatting through %s",
  /** Ports the four Writer tdf115573 cases for uncounted insertion. @param command - Native insertion slot. @returns Nothing. */ (
    command,
  ) => {
    const { session, shell, table, original, mounted } = mountTable();
    /** Selects the original cell text through the Writer edit window. @returns Nothing. */
    function selectOriginal(): void {
      session.view.GetEditWin().SetSelection({
        point: { nodeIndex: original.GetIndex(), contentIndex: original.Len() },
        mark: { nodeIndex: original.GetIndex(), contentIndex: 0 },
      });
    }
    try {
      act(
        /** Formats the first cell and inserts beside the relevant source row or column. @returns Nothing. */ () => {
          selectOriginal();
          session.view.Execute(Commands.bold);
          if (command === Commands.insertRowsBefore || command === Commands.insertRowsAfter) {
            const second = table.GetTabLines()[1]?.GetTabBoxes()[0]?.GetParagraphs()[0];
            assert(second);
            shell.FocusNode(second);
          } else shell.ClearMark();
          expect(session.view.Execute(command)).toMatchObject({ status: "executed", value: true });
          shell.FocusNode(original);
          selectOriginal();
        },
      );
      expect(original.GetText()).toBe("Original");
      expect(session.view.QueryState(Commands.bold).checked).toBe(true);
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
);

it("opens the insertion dialog for a count-less API request", /** Preserves the original API fallback to the explicit count dialog. @returns Completion. */ async () => {
  const { session, table, mounted } = mountTable();
  try {
    const slot = getWriterSlotId(Commands.insertRowsAfter);
    const dispatcher = session.view.GetViewFrame().GetDispatcher();
    act(
      /** Sends a native API request without a slot count. @returns Nothing. */ () => {
        dispatcher.ExecuteRequest(new SfxRequest(slot, [], SfxCallMode.SYNCHRON | SfxCallMode.API));
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Insert Rows" }));
    expect(dialog.getByRole("spinbutton", { name: "Number" })).toHaveValue(1);
    await act(
      /** Cancels the implicit count dialog. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(table.GetTabLines()).toHaveLength(2);
  } finally {
    mounted.unmount();
    session.Close();
  }
});
