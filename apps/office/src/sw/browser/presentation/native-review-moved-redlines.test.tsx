/** @fileoverview Exercises native matched move review through Writer commands and Manage Changes. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { Date } from "../../../tools/source/datetime/tdate";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { getWriterSlotId } from "../../sdi/swriter";
import { SwPosition } from "../../source/core/crsr/pam";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Registers the native two-sided portions used by shell and dialog review. @returns Owned document and fixture operations. */
function fixture() {
  const session = createWriterDocumentSession();
  const view = session.view,
    shell = view.GetWrtShell(),
    node = shell.GetActiveParagraph(),
    doc = shell.GetDoc();
  const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  node.SetText("before.XYZ.middle.XYZ.after");
  /** Inserts a real redline interval with its original move identity. @param type - Native action. @param start - Leading offset. @param end - Trailing offset. @param id - Native move identifier. @param layer - Optional previously recorded action. @returns Native redline. */
  function add(type: RedlineType, start: number, end: number, id: number, layer?: SwRedlineData) {
    const first = new SwPosition(node, start),
      last = new SwPosition(node, end);
    try {
      const change = new SwRangeRedline(
        new SwRedlineData(
          type,
          InsertRedlineAuthor("Move author"),
          new DateTime(new Date(1, 12, 2025)),
          id,
          "",
          layer,
        ),
        last,
        first,
      );
      table.Insert(change);
      return change;
    } finally {
      first.Dispose();
      last.Dispose();
    }
  }
  return { session, view, shell, node, doc, table, add };
}

it.each([
  [commands.acceptTrackedChange, "before..middle.XYZ.after"],
  [commands.rejectTrackedChange, "before.XYZ.middle..after"],
] as const)(
  "reviews both sides of one native move through %s",
  /** Ports the paired change assertion from tdf157663 and verifies one-step history. @param command - Native indexed decision. @param text - Reviewed text. @returns Nothing. */ (
    command,
    text,
  ) => {
    const f = fixture();
    try {
      const from = f.add(RedlineType.Delete, 7, 10, 42);
      const to = f.add(RedlineType.Insert, 18, 21, 42);
      const other = f.add(RedlineType.Insert, 23, 25, 43);
      expect(
        f.view.Execute(command, [new SfxUInt32Item(getWriterSlotId(command), from.GetId())]).status,
      ).toBe("executed");
      expect(f.node.GetText()).toBe(text);
      expect(f.table.entries()).toEqual([other]);
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(f.shell.Undo()).toBe(true);
      expect(f.node.GetText()).toBe("before.XYZ.middle.XYZ.after");
      expect(f.table.entries()).toEqual([from, to, other]);
      expect(f.shell.Redo()).toBe(true);
      expect(f.node.GetText()).toBe(text);
      expect(f.table.entries()).toEqual([other]);
    } finally {
      f.session.Close();
    }
  },
);

it("accepts a move from Manage Changes while retaining a peer's outer format", /** Exercises indexed group ordering and the native inner-layer acceptance. @returns Nothing. */ () => {
  const f = fixture();
  const from = f.add(RedlineType.Delete, 7, 10, 42);
  const lower = new SwRedlineData(
    RedlineType.Insert,
    InsertRedlineAuthor("Move author"),
    new DateTime(new Date(1, 12, 2025)),
    42,
    "",
  );
  const outer = f.add(RedlineType.Format, 18, 21, 0, lower);
  const mounted = render(<WriterWorkbench view={f.view} isActive />);
  try {
    act(
      /** Opens the original review dialog. @returns Nothing. */ () => {
        f.view.Execute(commands.acceptTrackedChanges);
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    fireEvent.click(dialog.getByRole("button", { name: "Moved (deletion)" }));
    fireEvent.click(dialog.getByRole("button", { name: "Accept" }));
    expect(f.node.GetText()).toBe("before..middle.XYZ.after");
    const remaining = f.table.entries()[0];
    expect(f.table.entries()).toHaveLength(1);
    expect(remaining?.GetRedlineData().GetType()).toBe(RedlineType.Format);
    expect(remaining?.GetRedlineData().GetNext()).toBeUndefined();
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.entries()).toEqual([from, outer]);
  } finally {
    mounted.unmount();
    f.session.Close();
  }
});

it("treats reserved move ID 1 as an ordinary indexed change", /** Mirrors the native move identifier threshold. @returns Nothing. */ () => {
  const f = fixture();
  try {
    const from = f.add(RedlineType.Delete, 7, 10, 1);
    const to = f.add(RedlineType.Insert, 18, 21, 1);
    const command = commands.acceptTrackedChange;
    expect(
      f.view.Execute(command, [new SfxUInt32Item(getWriterSlotId(command), from.GetId())]).status,
    ).toBe("executed");
    expect(f.table.entries()).toEqual([to]);
    expect(f.view.Execute(commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(f.table.entries()).toEqual([]);
  } finally {
    f.session.Close();
  }
});

it("continues the same move review when the first rejection exposes a matching layer", /** Verifies that each native pass revisits the remaining layer and Undo restores both original entries. @returns Nothing. */ () => {
  const f = fixture();
  try {
    const lower = new SwRedlineData(
      RedlineType.Insert,
      InsertRedlineAuthor("Move author"),
      new DateTime(new Date(1, 12, 2025)),
      42,
      "",
    );
    const from = f.add(RedlineType.Delete, 7, 10, 42, lower);
    const to = f.add(RedlineType.Insert, 18, 21, 42);
    const command = commands.rejectTrackedChange;
    expect(
      f.view.Execute(command, [new SfxUInt32Item(getWriterSlotId(command), from.GetId())]).status,
    ).toBe("executed");
    expect(f.node.GetText()).toBe("before..middle..after");
    expect(f.table.entries()).toEqual([]);
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.entries()).toEqual([from, to]);
    expect(f.node.GetText()).toBe("before.XYZ.middle.XYZ.after");
  } finally {
    f.session.Close();
  }
});

it("reviews both sides of a moved change after an ODT round trip", /** Exercises the existing native move metadata carrier and actual view dispatch. @returns Test completion. */ async () => {
  const f = fixture();
  const reopened = createWriterDocumentSession();
  try {
    f.add(RedlineType.Delete, 7, 10, 42);
    f.add(RedlineType.Insert, 18, 21, 42);
    const metadata = { title: "Move review" };
    const bytes = await writeOdtDocument(f.doc, metadata);
    const { document } = await readOdtDocument(bytes, metadata);
    reopened.docShell.ReplaceDocument(document, reopened.docShell.GetDocumentState(), {
      kind: "untitled",
      name: metadata.title,
    });
    const table = document.GetIDocumentRedlineAccess().GetRedlineTable();
    const first = table.entries()[0];
    expect(first?.GetRedlineData().GetMovedID()).toBe(42);
    if (!first) throw new Error("The imported move is missing.");
    const command = commands.acceptTrackedChange;
    expect(
      reopened.view.Execute(command, [new SfxUInt32Item(getWriterSlotId(command), first.GetId())])
        .status,
    ).toBe("executed");
    expect(document.paragraphs[0]?.GetText()).toBe("before..middle.XYZ.after");
    expect(table.entries()).toEqual([]);
  } finally {
    reopened.Close();
    f.session.Close();
  }
});

it.each([
  ["Accept", "", "..AABB"],
  ["Reject", "AA", "BB.."],
] as const)(
  "%s in Manage Changes reviews a move whose source was partitioned by a section",
  /** Exercises native group review and single-step history with two live source ranges. @param action - Review decision. @param titleText - Expected title text. @param bodyText - Expected body text. @returns Nothing. */ (
    action,
    titleText,
    bodyText,
  ) => {
    const f = fixture();
    f.node.SetText("AA");
    const body = f.doc.GetNodes().MakeTextNode("BB..AABB");
    const titleStart = new SwPosition(f.node);
    const bodyStart = new SwPosition(body, 2);
    const pastedStart = new SwPosition(body, 4);
    const pastedEnd = new SwPosition(body, 8);
    const author = InsertRedlineAuthor("Move author");
    const stamp = new DateTime(new Date(1, 12, 2025));
    const removed = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, author, stamp, 42, ""),
      bodyStart,
      titleStart,
    );
    const inserted = new SwRangeRedline(
      new SwRedlineData(RedlineType.Insert, author, stamp, 42, ""),
      pastedEnd,
      pastedStart,
    );
    f.table.Insert(removed);
    f.table.Insert(inserted);
    const titleSection = f.doc
      .GetNodes()
      .InsertTextSection(
        f.node,
        new SwSectionData(SectionType.Content, "Moved heading"),
        undefined,
        f.node,
      );
    const split = f.table.entries()[1];
    assert(split && split !== inserted);
    const mounted = render(<WriterWorkbench view={f.view} isActive />);
    try {
      act(
        /** Opens the original Writer change list. @returns Nothing. */ () => {
          f.view.Execute(commands.acceptTrackedChanges);
        },
      );
      const review = within(screen.getByRole("dialog", { name: "Manage Changes" }));
      const [first] = review.getAllByRole("button", { name: "Moved (deletion)" });
      assert(first);
      fireEvent.click(first);
      fireEvent.click(review.getByRole("button", { name: action }));
      expect(f.node.GetText()).toBe(titleText);
      expect(body.GetText()).toBe(bodyText);
      expect(f.node.StartOfSectionNode()).toBe(titleSection);
      expect(f.table.entries()).toHaveLength(0);
      act(
        /** Restores all original move portions in a single undo. @returns Nothing. */ () => {
          expect(f.shell.Undo()).toBe(true);
        },
      );
      expect(f.node.GetText()).toBe("AA");
      expect(body.GetText()).toBe("BB..AABB");
      expect(f.table.entries()).toEqual([removed, split, inserted]);
    } finally {
      mounted.unmount();
      pastedEnd.Dispose();
      pastedStart.Dispose();
      bodyStart.Dispose();
      titleStart.Dispose();
      f.session.Close();
    }
  },
);
