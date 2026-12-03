/** @fileoverview Ports direct tracked-change review through the mounted Writer command stack. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { getWriterSlotId } from "../../sdi/swriter";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Inserts one imported change with the original registered text boundaries. @param type - Native redline type. @param node - First paragraph. @param start - Leading offset. @param end - Trailing offset. @param last - Optional final paragraph. @returns Original redline. */
function appendChange(
  type: RedlineType,
  node: SwTextNode,
  start: number,
  end: number,
  last = node,
): SwRangeRedline {
  const left = new SwPosition(node, start),
    right = new SwPosition(last, end);
  try {
    const change = new SwRangeRedline(
      new SwRedlineData(type, 0, new DateTime(DateTime.EMPTY), 0, "Review source"),
      right,
      left,
    );
    node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().Insert(change);
    return change;
  } finally {
    right.Dispose();
    left.Dispose();
  }
}

/** Updates the original editing cursor without depending on browser selection geometry. @param shell - Current Writer shell. @param node - Active paragraph. @param offset - Caret offset. @param markOffset - Optional fixed selection offset. @returns Nothing. */
function select(
  shell: ReturnType<typeof fixture>["shell"],
  node: SwTextNode,
  offset: number,
  markOffset?: number,
): void {
  const point = new SwPosition(node, offset),
    mark = markOffset === undefined ? undefined : new SwPosition(node, markOffset);
  try {
    shell.UpdateCursor(point, mark);
  } finally {
    mark?.Dispose();
    point.Dispose();
  }
}

/** Creates the original body and edits through a real Writer view. @param text - Authored visible text. @returns Native document owners. */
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
    table: doc.GetIDocumentRedlineAccess().GetRedlineTable(),
  };
}

it.each([
  [RedlineType.Insert, Commands.acceptTrackedChange, "left middle right"],
  [RedlineType.Insert, Commands.rejectTrackedChange, "left right"],
  [RedlineType.Delete, Commands.acceptTrackedChange, "left right"],
  [RedlineType.Delete, Commands.rejectTrackedChange, "left middle right"],
] as const)(
  "reviews type %i through %s and restores the original range through Undo",
  /** Checks all native text decisions and repeat history. @param type - Original change. @param command - Review command. @param expected - Whole text after review. @returns Nothing. */ (
    type,
    command,
    expected,
  ) => {
    const f = fixture("left middle right");
    try {
      const original = appendChange(type, f.node, 5, 12);
      select(f.shell, f.node, 7);
      expect(f.view.QueryState(command).enabled).toBe(true);
      const generation = f.session.docShell.GetContentGeneration();
      expect(f.view.Execute(command).status).toBe("executed");
      expect(f.session.docShell.GetContentGeneration()).toBeGreaterThan(generation);
      for (let pass = 0; pass < 2; pass++) {
        expect(f.node.GetText()).toBe(expected);
        expect(f.table.entries()).toHaveLength(0);
        expect(f.shell.Undo()).toBe(true);
        expect(f.node.GetText()).toBe("left middle right");
        expect(f.table.entries()).toEqual([original]);
        expect(original.Start().GetContentIndex()).toBe(5);
        expect(original.End().GetContentIndex()).toBe(12);
        expect(f.shell.GetCursor().GetPoint().GetContentIndex()).toBe(7);
        expect(f.shell.Redo()).toBe(true);
      }
    } finally {
      f.session.Close();
    }
  },
);

it("uses the Track Changes submenu and splits only the selected part of an insertion", /** Checks native partial-range ownership and mounted command state. @returns Nothing. */ () => {
  const f = fixture("abcde");
  const change = appendChange(RedlineType.Insert, f.node, 0, 5),
    mounted = render(<WriterWorkbench isActive view={f.view} />);
  try {
    act(
      /** Selects only the inner portion of the original inserted range. @returns Nothing. */ () =>
        select(f.shell, f.node, 4, 1),
    );
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const submenu = screen.getByRole("menuitem", { name: "Track Changes" });
    submenu.focus();
    fireEvent.keyDown(submenu, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Accept" }));
    expect(f.node.GetText()).toBe("abcde");
    expect(offsets(f.table.entries())).toEqual([
      [0, 1],
      [4, 5],
    ]);
    act(
      /** Restores the entire original change and selection. @returns Nothing. */ () => {
        expect(f.shell.Undo()).toBe(true);
      },
    );
    expect(f.table.entries()).toEqual([change]);
    expect(offsets(f.table.entries())).toEqual([[0, 5]]);
    expect(f.shell.GetCursor().HasMark()).toBe(true);
  } finally {
    mounted.unmount();
    f.session.Close();
  }
});

/** Reads the reviewable coordinates of each retained redline. @param ranges - Ordered changes. @returns Original offset pairs. */
function offsets(ranges: readonly SwRangeRedline[]): readonly number[][] {
  return ranges.map(
    /** Reads native start and end. @param change - Current tracked range. @returns Start and end offsets. */
    (change) => [change.Start().GetContentIndex(), change.End().GetContentIndex()],
  );
}

it("continues to the next change after rejecting part of an insertion", /** Checks partial physical removal and native next navigation. @returns Nothing. */ () => {
  const f = fixture("abcde next");
  try {
    const first = appendChange(RedlineType.Insert, f.node, 0, 5);
    appendChange(RedlineType.Insert, f.node, 6, 10);
    select(f.shell, f.node, 4, 1);
    expect(f.view.Execute(Commands.rejectTrackedChangeToNext).status).toBe("executed");
    expect(f.node.GetText()).toBe("ae next");
    expect(offsets(f.table.entries())).toEqual([
      [0, 1],
      [1, 2],
      [3, 7],
    ]);
    expect(f.shell.GetCursor().HasMark()).toBe(true);
    expect(f.shell.Undo()).toBe(true);
    expect(f.node.GetText()).toBe("abcde next");
    expect(f.table.entries()[0]).toBe(first);
    expect(f.shell.Redo()).toBe(true);
    expect(offsets(f.table.entries())).toEqual([
      [0, 1],
      [1, 2],
      [3, 7],
    ]);
  } finally {
    f.session.Close();
  }
});

it("ports previous and next with direct accept and reject from trackedChanges.py", /** Runs the native zprev_next review sequence over the original insert ranges. @returns Nothing. */ () => {
  const f = fixture("Test LibreOffice Test2 Test3 Test4 Test5");
  try {
    for (const [start, end] of [
      [0, 16],
      [22, 28],
      [34, 40],
    ] as const)
      appendChange(RedlineType.Insert, f.node, start, end);
    select(f.shell, f.node, f.node.Len());
    for (const [command, expected] of [
      [Commands.previousTrackedChange, "Test LibreOffice Test2 Test3 Test4 Test5"],
      [Commands.rejectTrackedChange, "Test LibreOffice Test2 Test3 Test4"],
      [Commands.previousTrackedChange, "Test LibreOffice Test2 Test3 Test4"],
      [Commands.previousTrackedChange, "Test LibreOffice Test2 Test3 Test4"],
      [Commands.acceptTrackedChange, "Test LibreOffice Test2 Test3 Test4"],
      [Commands.nextTrackedChange, "Test LibreOffice Test2 Test3 Test4"],
      [Commands.rejectTrackedChange, "Test LibreOffice Test2 Test4"],
    ] as const) {
      expect(f.view.Execute(command).status).toBe("executed");
      expect(f.node.GetText()).toBe(expected);
    }
  } finally {
    f.session.Close();
  }
});

it("accepts a native change ID independently of the caret and leaves the other change", /** Exercises typed Sfx state and dispatch. @returns Nothing. */ () => {
  const f = fixture("first -- second");
  try {
    const first = appendChange(RedlineType.Delete, f.node, 0, 5),
      second = appendChange(RedlineType.Insert, f.node, 9, 15),
      command = Commands.acceptTrackedChange;
    select(f.shell, f.node, 6);
    expect(f.view.QueryState(command).enabled).toBe(false);
    expect(
      f.view.Execute(command, [new SfxUInt32Item(getWriterSlotId(command), second.GetId())]).status,
    ).toBe("executed");
    expect(f.node.GetText()).toBe("first -- second");
    expect(f.table.entries()).toEqual([first]);
  } finally {
    f.session.Close();
  }
});

it("applies one undoable review to disjoint changes within a selection", /** Verifies reverse execution and preservation of untracked content. @returns Nothing. */ () => {
  const f = fixture("old + new");
  try {
    const deletion = appendChange(RedlineType.Delete, f.node, 0, 3),
      insertion = appendChange(RedlineType.Insert, f.node, 6, 9);
    select(f.shell, f.node, 9, 0);
    expect(f.view.Execute(Commands.acceptTrackedChange).status).toBe("executed");
    expect(f.node.GetText()).toBe(" + new");
    expect(f.table.entries()).toHaveLength(0);
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(f.shell.Undo()).toBe(true);
    expect(f.node.GetText()).toBe("old + new");
    expect(f.table.entries()).toEqual([deletion, insertion]);
    expect(offsets(f.table.entries())).toEqual([
      [0, 3],
      [6, 9],
    ]);
    expect(f.shell.Redo()).toBe(true);
    expect(f.node.GetText()).toBe(" + new");
  } finally {
    f.session.Close();
  }
});

it("joins adjacent paragraphs on acceptance and retains both paragraphs for Undo", /** Tests original join state and model redline ownership. @returns Nothing. */ () => {
  const f = fixture("Keep remove");
  try {
    const second = f.doc
      .GetNodes()
      .MakeTextNode(f.doc.GetNodes().GetEndOfContent(), f.doc.GetDfltTextFormatColl());
    second.SetText("remove remaining");
    const change = appendChange(RedlineType.Delete, f.node, 5, 7, second);
    select(f.shell, f.node, 7);
    expect(f.view.Execute(Commands.acceptTrackedChange).status).toBe("executed");
    expect(f.doc.paragraphs).toEqual([f.node]);
    expect(f.node.GetText()).toBe("Keep remaining");
    expect(f.shell.Undo()).toBe(true);
    expect(
      f.doc.paragraphs.map(
        /** Reads the joined owners after history reversal. @param node - Original paragraph. @returns Text. */
        (node) => node.GetText(),
      ),
    ).toEqual(["Keep remove", "remove remaining"]);
    expect(f.table.entries()).toEqual([change]);
    expect(f.shell.Redo()).toBe(true);
    expect(f.node.GetText()).toBe("Keep remaining");
  } finally {
    f.session.Close();
  }
});
