/** @fileoverview Ports the native document-wide Writer Accept All and Reject All scenarios. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Builds a native body and the current Writer view. @param text - Initial text. @returns Live editing owners. */
function fixture(text: string) {
  const session = createWriterDocumentSession(),
    view = session.view,
    shell = view.GetWrtShell(),
    doc = shell.GetDoc(),
    node = doc.paragraphs[0];
  assert(node);
  node.SetText(text);
  return {
    session,
    view,
    shell,
    doc,
    node,
    redlines: doc.GetIDocumentRedlineAccess().GetRedlineTable(),
  };
}

/** Adds an actual original change with optional stacked metadata. @param node - Original text owner. @param type - Leading redline type. @param first - Leading offset. @param last - Trailing offset. @param next - Previous change type when stacked. @returns Native redline. */
function addChange(
  node: SwTextNode,
  type: RedlineType,
  first: number,
  last: number,
  next?: RedlineType,
): SwRangeRedline {
  const start = new SwPosition(node, first),
    end = new SwPosition(node, last),
    stamp = new DateTime(DateTime.EMPTY);
  try {
    const change = new SwRangeRedline(
      new SwRedlineData(
        type,
        0,
        stamp,
        0,
        "",
        next === undefined ? undefined : new SwRedlineData(next, 1, stamp, 0, ""),
      ),
      end,
      start,
    );
    node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().Insert(change);
    return change;
  } finally {
    end.Dispose();
    start.Dispose();
  }
}

/** Chooses a native body interval. @param f - Live editing owners. @param first - Fixed offset. @param last - Optional moving offset. @returns Nothing. */
function select(f: ReturnType<typeof fixture>, first: number, last?: number): void {
  const point = new SwPosition(f.node, last ?? first),
    mark = last === undefined ? undefined : new SwPosition(f.node, first);
  try {
    f.shell.UpdateCursor(point, mark);
  } finally {
    mark?.Dispose();
    point.Dispose();
  }
}

it.each([
  [Commands.acceptAllTrackedChanges, "afgh"],
  [Commands.rejectAllTrackedChanges, "abch"],
] as const)(
  "handles independently overlapping redlines through %s",
  /** Ports the overlapping source review behavior and verifies exact restoration. @param command - Native document-wide command. @param text - Final body text. @returns Nothing. */ (
    command,
    text,
  ) => {
    const f = fixture("abcdefgh");
    try {
      const deleted = addChange(f.node, RedlineType.Delete, 1, 5),
        inserted = addChange(f.node, RedlineType.Insert, 3, 7);
      select(f, 7);
      expect(f.view.QueryState(command).enabled).toBe(true);
      expect(f.view.Execute(command).status).toBe("executed");
      for (let pass = 0; pass < 2; ++pass) {
        expect(f.node.GetText()).toBe(text);
        expect(f.redlines.entries()).toHaveLength(0);
        expect(f.view.QueryState(command).enabled).toBe(false);
        expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
        expect(f.shell.Undo()).toBe(true);
        expect(f.node.GetText()).toBe("abcdefgh");
        expect(f.redlines.entries()).toEqual([deleted, inserted]);
        expect(deleted.Start().GetContentIndex()).toBe(1);
        expect(deleted.End().GetContentIndex()).toBe(5);
        expect(f.shell.GetCursor().GetPoint().GetContentIndex()).toBe(7);
        expect(f.shell.Redo()).toBe(true);
      }
    } finally {
      f.session.Close();
    }
  },
);

it("restores a fully covered independent range with the original coordinates", /** Checks that a collapsed overlapping entry is consumed and kept exclusively by undo. @returns Nothing. */ () => {
  const f = fixture("abcdefgh");
  try {
    const earlier = addChange(f.node, RedlineType.Delete, 2, 4),
      outer = addChange(f.node, RedlineType.Insert, 2, 6);
    expect(f.view.Execute(Commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(f.node.GetText()).toBe("abgh");
    expect(f.redlines.entries()).toHaveLength(0);
    expect(f.shell.Undo()).toBe(true);
    expect(f.redlines.entries()).toEqual([earlier, outer]);
    expect(earlier.End().GetContentIndex()).toBe(4);
  } finally {
    f.session.Close();
  }
});

it("revisits a lower insertion layer exposed by rejecting the last deletion", /** Checks native live-table iteration on layered changes. @returns Nothing. */ () => {
  const f = fixture("a newer word");
  try {
    const stacked = addChange(f.node, RedlineType.Delete, 2, 8, RedlineType.Insert);
    expect(f.view.Execute(Commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(f.redlines.entries()).toHaveLength(0);
    expect(f.node.GetText()).toBe("a word");
    expect(f.shell.Undo()).toBe(true);
    expect(f.node.GetText()).toBe("a newer word");
    expect(f.redlines.entries()).toEqual([stacked]);
    expect(stacked.GetRedlineData().GetNext()?.GetType()).toBe(RedlineType.Insert);
    expect(f.shell.Redo()).toBe(true);
    expect(f.node.GetText()).toBe("a word");
    expect(f.redlines.entries()).toHaveLength(0);
  } finally {
    f.session.Close();
  }
});

it("accepts document changes outside the current selection through the native menu", /** Checks command ownership, forward selection and formatting redline acceptance. @returns Nothing. */ () => {
  const f = fixture("hello whole document"),
    mounted = render(<WriterWorkbench isActive view={f.view} />);
  try {
    addChange(f.node, RedlineType.Insert, 0, 5);
    addChange(f.node, RedlineType.Format, 12, 20);
    addChange(f.node, RedlineType.FmtColl, 20, 20);
    act(
      /** Places an unrelated selection inside the original document. @returns Nothing. */ () =>
        select(f, 6, 11),
    );
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const changes = screen.getByRole("menuitem", { name: "Track Changes" });
    changes.focus();
    fireEvent.keyDown(changes, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("menuitem", { name: /^Accept All/ }));
    expect(f.redlines.entries()).toHaveLength(0);
    expect(f.node.GetText()).toBe("hello whole document");
    expect(f.shell.GetCursor().Start().GetContentIndex()).toBe(6);
    expect(f.shell.GetCursor().End().GetContentIndex()).toBe(11);
  } finally {
    mounted.unmount();
    f.session.Close();
  }
});

it.each([
  [Commands.acceptAllTrackedChanges, 0],
  [Commands.rejectAllTrackedChanges, 1],
] as const)(
  "reviews hidden tracked rows with %s and preserves visibility",
  /** Ports hidden structural review and the single Undo entry. @param command - Document-wide option. @param tables - Remaining native table count. @returns Nothing. */ (
    command,
    tables,
  ) => {
    const f = fixture("body");
    try {
      const table = f.doc.nodes.MakeTableNode("Reviewed", { width: 2400 }, f.node);
      for (let col = 0; col < 2; ++col) table.AddColumnWidth(1200);
      const row = f.doc.nodes.AppendTableRow(table, 2);
      const [first, second] = row.GetTabBoxes();
      const left = first?.GetParagraphs()[0],
        right = second?.GetParagraphs()[0];
      assert(left && right);
      left.SetText("left");
      right.SetText("right");
      f.shell.FocusNode(left);
      f.view.Execute(Commands.trackChanges);
      expect(f.view.Execute(Commands.deleteRows).status).toBe("executed");
      f.view.GetLayout().SetHideRedlines(true);
      f.shell.FocusNode(f.node);
      expect(f.view.Execute(command).status).toBe("executed");
      expect(f.doc.GetTables()).toHaveLength(tables);
      expect(f.redlines.entries()).toHaveLength(0);
      expect(f.view.GetLayout().IsHideRedlines()).toBe(true);
      expect(f.shell.Undo()).toBe(true);
      expect(f.doc.GetTables()).toEqual([table]);
      expect(f.redlines.entries()).toHaveLength(2);
      expect(f.shell.Redo()).toBe(true);
      expect(f.doc.GetTables()).toHaveLength(tables);
      expect(f.view.GetLayout().IsHideRedlines()).toBe(true);
    } finally {
      f.session.Close();
    }
  },
);

it("keeps the adjusted lower change intact after direct rejection exposes an insertion layer", /** Checks that direct review and later bulk review share a stable native range. @returns Nothing. */ () => {
  const f = fixture("a new word");
  try {
    const stacked = addChange(f.node, RedlineType.Delete, 2, 6, RedlineType.Insert);
    select(f, 2);
    expect(f.view.Execute(Commands.rejectTrackedChange).status).toBe("executed");
    const insertion = f.redlines.entries()[0];
    expect(insertion?.GetRedlineData().GetType()).toBe(RedlineType.Insert);
    expect(f.node.GetText()).toBe("a new word");
    expect(f.view.Execute(Commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(f.node.GetText()).toBe("a word");
    expect(f.shell.Undo()).toBe(true);
    expect(f.redlines.entries()).toEqual([insertion]);
    expect(f.shell.Undo()).toBe(true);
    expect(f.redlines.entries()).toEqual([stacked]);
    expect(f.shell.Redo()).toBe(true);
    expect(f.redlines.entries()).toEqual([insertion]);
    expect(f.shell.Redo()).toBe(true);
    expect(f.redlines.entries()).toHaveLength(0);
  } finally {
    f.session.Close();
  }
});

it("preserves overlap endpoints in a neighboring paragraph", /** Checks an original cross-paragraph redline at the edge of a physical decision. @returns Nothing. */ () => {
  const f = fixture("alpha");
  try {
    const second = f.doc
      .GetNodes()
      .MakeTextNode(f.doc.GetNodes().GetEndOfContent(), f.doc.GetDfltTextFormatColl());
    second.SetText("omega");
    const start = new SwPosition(f.node, 3),
      end = new SwPosition(second, 1);
    const older = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, ""),
      end,
      start,
    );
    end.Dispose();
    start.Dispose();
    f.redlines.Insert(older);
    const later = addChange(second, RedlineType.Insert, 0, 2);
    expect(f.view.Execute(Commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(f.node.GetText()).toBe("alpha");
    expect(second.GetText()).toBe("ega");
    expect(f.redlines.entries()).toHaveLength(0);
    expect(f.shell.Undo()).toBe(true);
    expect(f.redlines.entries()).toEqual([older, later]);
    expect(older.End().GetNode()).toBe(second);
    expect(older.End().GetContentIndex()).toBe(1);
  } finally {
    f.session.Close();
  }
});
