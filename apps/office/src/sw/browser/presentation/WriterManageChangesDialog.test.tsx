/** @fileoverview Source Manage Changes scenarios through the mounted Writer shell and notebook. */
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { DateTime as UnoDateTime } from "../../../offapi/com/sun/star/util/DateTime";
import { SwPosition } from "../../source/core/crsr/pam";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Builds represented ranges on a persistent Writer document. @param text - Source contents. @returns Live document owners. */
function fixture(text: string) {
  const session = createWriterDocumentSession(),
    view = session.view;
  const shell = view.GetWrtShell(),
    node = shell.GetActiveParagraph(),
    doc = shell.GetDoc();
  node.SetText(text);
  const initial = new SwPosition(node);
  try {
    shell.SetCursor(initial);
  } finally {
    initial.Dispose();
  }
  const redlines = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  /** Registers one independent change interval. @param type - Leading action. @param first - Start offset. @param last - End offset. @param name - Author and comment prefix. @param day - Day of the author's timestamp. @param layered - Whether to retain a previous insertion. @returns Native change. */
  function add(
    type: RedlineType,
    first: number,
    last: number,
    name: string,
    day = 1,
    layered = false,
  ) {
    const start = new SwPosition(node, first),
      end = new SwPosition(node, last);
    const stamp = new DateTime(new UnoDateTime(0, 0, 0, 12, day, 12, 2025, false));
    const author = InsertRedlineAuthor(name);
    try {
      const previous = layered
        ? new SwRedlineData(
            RedlineType.Insert,
            InsertRedlineAuthor("Earlier Author"),
            stamp,
            0,
            "Earlier note",
          )
        : undefined;
      const change = new SwRangeRedline(
        new SwRedlineData(type, author, stamp, 0, name + " note", previous),
        end,
        start,
      );
      redlines.Insert(change);
      return change;
    } finally {
      start.Dispose();
      end.Dispose();
    }
  }
  return { session, view, shell, node, doc, redlines, add };
}

/** Opens the native modeless child through the Workbench. @param f - Prepared shell owners. @param menu - Whether to use the generated menu. @returns Mounted Workbench. */
function open(f: ReturnType<typeof fixture>, menu = false) {
  const workbench = render(<WriterWorkbench view={f.view} isActive />);
  if (menu) {
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const changes = screen.getByRole("menuitem", { name: "Track Changes" });
    changes.focus();
    fireEvent.keyDown(changes, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: /^Manage/ }));
  } else {
    act(
      /** Opens the child through the active view. @returns Nothing. */ () => {
        f.view.Execute(commands.acceptTrackedChanges);
      },
    );
  }
  return workbench;
}

/** Fetches the mounted modeless review surface. @returns Manage Changes child. */
const dialog = /** Queries the modeless child. @returns Queries scoped to the dialog. */ () =>
  within(screen.getByRole("dialog", { name: "Manage Changes" }));

it("ports tdf167128 and selects the live change before enabling review", /** Exercises initial selection, modeless ownership, visibility and checked state. @returns Nothing. */ () => {
  const f = fixture("one two three");
  f.add(RedlineType.Insert, 0, 3, "First");
  f.add(RedlineType.Delete, 4, 7, "Second");
  f.add(RedlineType.Insert, 8, 13, "Third");
  f.view.GetLayout().SetHideRedlines(true);
  const workbench = open(f, true);
  try {
    expect(f.view.GetLayout().IsHideRedlines()).toBe(false);
    expect(f.view.QueryState(commands.acceptTrackedChanges).checked).toBe(true);
    const rows = dialog().getAllByRole("row");
    expect(rows).toHaveLength(4);
    expect(
      rows
        .slice(1)
        .map(
          /** Reads the tree selection flag. @param row - Original change row. @returns Current selected attribute. */ (
            row,
          ) => row.getAttribute("aria-selected"),
        ),
    ).toEqual(["true", "false", "false"]);
    for (const name of ["Accept", "Reject", "Accept All", "Reject All"])
      expect(dialog().getByRole("button", { name })).toBeEnabled();
    fireEvent.click(dialog().getByRole("button", { name: "Accept" }));
    expect(f.node.GetText()).toBe("one two three");
    expect(f.redlines.entries()).toHaveLength(2);
    fireEvent.keyDown(screen.getByRole("dialog", { name: "Manage Changes" }), { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Manage Changes" })).toBeNull();
    expect(f.view.QueryState(commands.acceptTrackedChanges).checked).toBe(false);
  } finally {
    workbench.unmount();
    f.session.Close();
  }
});

it("applies author and regex filters to Accept All and groups the decision for Undo", /** Tests that a hidden change survives filtered review even after a live sort change. @returns Nothing. */ () => {
  const f = fixture("one two three four");
  const first = f.add(RedlineType.Delete, 0, 3, "Beta");
  const other = f.add(RedlineType.Insert, 4, 7, "Alpha");
  const last = f.add(RedlineType.Delete, 8, 13, "Beta", 2);
  const workbench = open(f);
  try {
    fireEvent.click(dialog().getByRole("tab", { name: "Filter" }));
    fireEvent.click(dialog().getByRole("checkbox", { name: "Author" }));
    fireEvent.change(dialog().getByRole("combobox", { name: "Author name" }), {
      target: { value: "Beta" },
    });
    fireEvent.click(dialog().getByRole("checkbox", { name: "Comment" }));
    fireEvent.change(dialog().getByRole("textbox", { name: "Comment pattern" }), {
      target: { value: "^beta\\s+note$" },
    });
    fireEvent.keyDown(dialog().getByRole("textbox", { name: "Comment pattern" }), {
      ctrlKey: true,
      key: "PageUp",
    });
    expect(dialog().getByRole("tab", { name: "List" })).toHaveFocus();
    expect(dialog().queryByText("Alpha note")).toBeNull();
    expect(dialog().getAllByText("Beta note")).toHaveLength(2);
    fireEvent.change(dialog().getByRole("combobox", { name: "Sort by:" }), {
      target: { value: "Comment" },
    });
    fireEvent.click(dialog().getByRole("button", { name: "Accept All" }));
    expect(f.redlines.entries()).toEqual([other]);
    expect(f.node.GetText()).toBe(" two  four");
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Undoes the filtered review action. @returns Nothing. */ () => {
        f.shell.Undo();
      },
    );
    expect(f.redlines.entries()).toEqual([first, other, last]);
    expect(dialog().getAllByText("Beta note")).toHaveLength(2);
  } finally {
    workbench.unmount();
    f.session.Close();
  }
});

it("keeps older tracked layers nested and preserves the upstream two-click Reject All", /** Ports the nested deletion/insertion window review from trackedChanges.py. @returns Nothing. */ () => {
  const f = fixture("old new text");
  f.add(RedlineType.Delete, 4, 8, "Current Author", 1, true);
  const workbench = open(f);
  try {
    const button = dialog().getByRole("button", { name: "Expand change" });
    expect(dialog().queryByText("Earlier note")).toBeNull();
    fireEvent.click(button);
    fireEvent.click(dialog().getByRole("button", { name: "Inserted" }));
    expect(dialog().getByRole("button", { name: "Reject" })).toBeDisabled();
    fireEvent.click(dialog().getByRole("button", { name: "Reject All" }));
    expect(f.node.GetText()).toBe("old new text");
    expect(f.redlines.entries()[0]?.GetRedlineData().GetType()).toBe(RedlineType.Insert);
    fireEvent.click(dialog().getByRole("button", { name: "Reject All" }));
    expect(f.redlines.entries()).toHaveLength(0);
    expect(f.node.GetText()).toBe("old text");
  } finally {
    workbench.unmount();
    f.session.Close();
  }
});

it("edits the selected context-menu comment without author or travel controls", /** Opens the original single-note context dialog and refreshes the modeless list. @returns Completion. */ async () => {
  const f = fixture("one two");
  f.add(RedlineType.Insert, 0, 3, "First");
  const second = f.add(RedlineType.Delete, 4, 7, "Second");
  const workbench = open(f);
  try {
    fireEvent.contextMenu(dialog().getByText("Second note"));
    fireEvent.click(dialog().getByRole("menuitem", { name: "Edit Comment..." }));
    const note = within(await screen.findByRole("dialog", { name: "Comment: Deletion" }));
    expect(note.getByRole("textbox", { name: "Text" })).toHaveValue("Second note");
    expect(note.queryByText(/Second,/u)).toBeNull();
    expect(note.queryByRole("button", { name: "Next change" })).toBeNull();
    fireEvent.change(note.getByRole("textbox", { name: "Text" }), {
      target: { value: "Revised note" },
    });
    fireEvent.click(note.getByRole("button", { name: "OK" }));
    await dialog().findByText("Revised note");
    expect(second.GetRedlineData().GetComment()).toBe("Revised note");
  } finally {
    workbench.unmount();
    f.session.Close();
  }
});

it("groups a tracked table row under one list entry", /** Exercises native table deletion grouping and one-step rejection. @returns Nothing. */ () => {
  const f = fixture("Body");
  const table = f.doc.nodes.MakeTableNode("Reviewed", { width: 2400 }, f.node);
  table.AddColumnWidth(1200);
  table.AddColumnWidth(1200);
  const [left, right] = f.doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
  const first = left?.GetParagraphs()[0],
    last = right?.GetParagraphs()[0];
  assert(first && last);
  first.SetText("left");
  last.SetText("right");
  f.shell.FocusNode(first);
  f.view.Execute(commands.trackChanges);
  f.view.Execute(commands.deleteRows);
  f.shell.FocusNode(f.node);
  const workbench = open(f);
  try {
    expect(dialog().getAllByRole("row")).toHaveLength(2);
    expect(dialog().getByRole("button", { name: "Row Deleted" })).toBeVisible();
    fireEvent.click(dialog().getByRole("button", { name: "Expand change" }));
    expect(dialog().getAllByRole("row")).toHaveLength(3);
    fireEvent.click(dialog().getByRole("button", { name: "Row Deleted" }));
    fireEvent.click(dialog().getByRole("button", { name: "Reject" }));
    expect(f.redlines.entries()).toHaveLength(0);
    expect(f.doc.GetTables()).toEqual([table]);
    act(
      /** Undoes the table review action. @returns Nothing. */ () => {
        f.shell.Undo();
      },
    );
    expect(f.redlines.entries()).toHaveLength(2);
    expect(dialog().getByRole("button", { name: "Row Deleted" })).toBeVisible();
  } finally {
    workbench.unmount();
    f.session.Close();
  }
});

it("preserves the first date input when switching to Since Saving", /** Exercises the shared date mode's retained start bound in the Writer notebook. @returns Nothing. */ () => {
  const f = fixture("one two");
  f.add(RedlineType.Insert, 0, 3, "Before", 1);
  f.add(RedlineType.Insert, 4, 7, "After", 3);
  const workbench = open(f);
  try {
    fireEvent.click(dialog().getByRole("tab", { name: "Filter" }));
    fireEvent.click(dialog().getByRole("checkbox", { name: "Date" }));
    fireEvent.change(dialog().getByLabelText("Start Date"), { target: { value: "2025-12-02" } });
    fireEvent.change(dialog().getByLabelText("Start Time"), { target: { value: "00:00" } });
    fireEvent.change(dialog().getByRole("combobox", { name: "Date Condition" }), {
      target: { value: "since saving" },
    });
    fireEvent.click(dialog().getByRole("tab", { name: "List" }));
    expect(dialog().queryByText("Before note")).toBeNull();
    expect(dialog().getByText("After note")).toBeVisible();
  } finally {
    workbench.unmount();
    f.session.Close();
  }
});

it("selects multiple listed changes in the native cursor ring", /** Exercises Ctrl selection and one history action for multiple independent rows. @returns Completion. */ async () => {
  const f = fixture("one two three");
  f.add(RedlineType.Insert, 0, 3, "First");
  f.add(RedlineType.Insert, 4, 7, "Second");
  const last = f.add(RedlineType.Insert, 8, 13, "Third");
  const workbench = open(f);
  try {
    const firstRow = dialog().getByText("First note").closest("tr");
    const nextRow = dialog().getByText("Second note").closest("tr");
    assert(firstRow && nextRow);
    const first = within(firstRow).getByRole("button", { name: "Inserted" });
    const next = within(nextRow).getByRole("button", { name: "Inserted" });
    first.focus();
    fireEvent.click(first);
    next.focus();
    fireEvent.click(next, { ctrlKey: true });
    await waitFor(
      /** Waits for the native selection delay. @returns Nothing. */ () => {
        expect(
          [...f.shell.GetCursor_().GetRingContainer()].map(
            /** Reads the endpoints of one selected change. @param cursor - Registered selection range. @returns Start and end offsets. */ (
              cursor,
            ) => [cursor.Start().GetContentIndex(), cursor.End().GetContentIndex()],
          ),
        ).toEqual([
          [0, 3],
          [4, 7],
        ]);
      },
    );
    fireEvent.click(dialog().getByRole("button", { name: "Reject" }));
    expect(f.redlines.entries()).toEqual([last]);
    expect(f.node.GetText()).toBe("  three");
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
  } finally {
    workbench.unmount();
    f.session.Close();
  }
});
