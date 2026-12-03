/** @fileoverview Exercises native Writer Track Changes, text input, removal and redline history. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { getWriterSlotId } from "../../sdi/swriter";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Creates an ordinary Writer document before enabling change recording. @param text - Original untracked text. @returns Active model and editing shell. */
function fixture(text = "") {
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

/** Moves the native cursor or chooses a text range in the original paragraph. @param f - Current Writer owners. @param offset - Moving endpoint. @param mark - Optional fixed endpoint. @returns Nothing. */
function select(f: ReturnType<typeof fixture>, offset: number, mark?: number): void {
  const point = new SwPosition(f.node, offset),
    fixed = mark === undefined ? undefined : new SwPosition(f.node, mark);
  try {
    f.shell.UpdateCursor(point, fixed);
  } finally {
    fixed?.Dispose();
    point.Dispose();
  }
}

/** Returns the original native range types and current coordinates. @param f - Active document. @returns Type and bounds of each redline. */
function changes(f: ReturnType<typeof fixture>): readonly number[][] {
  return f.table.entries().map(
    /** Reads a live redline. @param change - Native redline owner. @returns Type and endpoints. */
    (change) => [
      change.GetRedlineData().GetType(),
      change.Start().GetContentIndex(),
      change.End().GetContentIndex(),
    ],
  );
}

it("uses the original Record menu action, merges adjacent typed insertions and accepts the result", /** Ports recorded typing followed by direct review. @returns Nothing. */ () => {
  const f = fixture(),
    mounted = render(<WriterWorkbench isActive view={f.view} />);
  try {
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const track = screen.getByRole("menuitem", { name: "Track Changes" });
    track.focus();
    fireEvent.keyDown(track, { key: "ArrowRight" });
    const item = screen.getByRole("menuitemcheckbox", { name: "Record" });
    expect(item).toHaveAttribute("aria-checked", "false");
    fireEvent.click(item);
    expect(f.view.QueryState(Commands.trackChanges).checked).toBe(true);
    act(
      /** Records two adjacent native text insertions. @returns Nothing. */ () => {
        expect(f.shell.Insert("Hello")).toBe(true);
        expect(f.shell.Insert(" world")).toBe(true);
      },
    );
    expect(changes(f)).toEqual([[RedlineType.Insert, 0, 11]]);
    act(
      /** Reviews the merged insertion and replays both original history transitions. @returns Nothing. */ () => {
        select(f, 3);
        expect(f.view.Execute(Commands.acceptTrackedChange).status).toBe("executed");
        expect(f.shell.Undo()).toBe(true);
        expect(f.shell.Undo()).toBe(true);
        expect(f.shell.Redo()).toBe(true);
        expect(f.shell.Redo()).toBe(true);
      },
    );
    expect(f.node.GetText()).toBe("Hello world");
    expect(changes(f)).toEqual([]);
  } finally {
    mounted.unmount();
    f.session.Close();
  }
});

it("records selection replacement as old text deletion and new text insertion", /** Ports original typing over a selected span with both changes retained. @returns Nothing. */ () => {
  const f = fixture("one two");
  try {
    expect(f.view.Execute(Commands.trackChanges).status).toBe("executed");
    select(f, 3, 0);
    expect(f.shell.Insert("new")).toBe(true);
    expect(f.node.GetText()).toBe("onenew two");
    expect(changes(f)).toEqual([
      [RedlineType.Delete, 0, 3],
      [RedlineType.Insert, 3, 6],
    ]);
    expect(f.shell.Undo()).toBe(true);
    expect(f.node.GetText()).toBe("one two");
    expect(changes(f)).toEqual([]);
    expect(f.shell.Redo()).toBe(true);
    expect(changes(f)).toEqual([
      [RedlineType.Delete, 0, 3],
      [RedlineType.Insert, 3, 6],
    ]);
  } finally {
    f.session.Close();
  }
});

it("cancels part of the current author's unaccepted insertion and replays both actions", /** Verifies same-author deletion of inserted text and stable redline ownership across redo. @returns Nothing. */ () => {
  const f = fixture();
  try {
    f.view.Execute(Commands.trackChanges);
    expect(f.shell.Insert("abcde")).toBe(true);
    select(f, 4, 1);
    expect(f.shell.DelRight()).toBe(true);
    expect(f.node.GetText()).toBe("ae");
    expect(changes(f)).toEqual([
      [RedlineType.Insert, 0, 1],
      [RedlineType.Insert, 1, 2],
    ]);
    expect(f.shell.Undo()).toBe(true);
    expect(changes(f)).toEqual([[RedlineType.Insert, 0, 5]]);
    expect(f.shell.Undo()).toBe(true);
    expect(f.node.GetText()).toBe("");
    expect(f.shell.Redo()).toBe(true);
    expect(f.shell.Redo()).toBe(true);
    expect(f.node.GetText()).toBe("ae");
    expect(changes(f)).toEqual([
      [RedlineType.Insert, 0, 1],
      [RedlineType.Insert, 1, 2],
    ]);
  } finally {
    f.session.Close();
  }
});

it("splits a tracked range around untracked typing after Record is turned off", /** Ports the source SplitRedline boundary policy. @returns Nothing. */ () => {
  const f = fixture();
  try {
    const command = Commands.trackChanges,
      slot = getWriterSlotId(command);
    f.view.Execute(command, [new SfxBoolItem(slot, true)]);
    expect(f.shell.Insert("abcd")).toBe(true);
    f.view.Execute(command, [new SfxBoolItem(slot, false)]);
    expect(f.view.QueryState(command).checked).toBe(false);
    select(f, 2);
    expect(f.shell.Insert("X")).toBe(true);
    expect(f.node.GetText()).toBe("abXcd");
    expect(changes(f)).toEqual([
      [RedlineType.Insert, 0, 2],
      [RedlineType.Insert, 3, 5],
    ]);
    expect(f.shell.Undo()).toBe(true);
    expect(changes(f)).toEqual([[RedlineType.Insert, 0, 4]]);
    expect(f.shell.Redo()).toBe(true);
    expect(changes(f)).toEqual([
      [RedlineType.Insert, 0, 2],
      [RedlineType.Insert, 3, 5],
    ]);
  } finally {
    f.session.Close();
  }
});

it("records a grapheme deletion and skips already hidden text on repeated Delete", /** Checks native text boundaries with hidden tracked changes. @returns Nothing. */ () => {
  const f = fixture("a👩‍💻bc");
  try {
    f.view.Execute(Commands.trackChanges);
    f.view.GetLayout().SetHideRedlines(true);
    select(f, 1);
    expect(f.shell.DelRight()).toBe(true);
    expect(f.shell.DelRight()).toBe(true);
    expect(f.node.GetText()).toBe("a👩‍💻bc");
    expect(changes(f)).toEqual([[RedlineType.Delete, 1, 7]]);
    expect(f.shell.Undo()).toBe(true);
    expect(changes(f)).toEqual([[RedlineType.Delete, 1, 6]]);
  } finally {
    f.session.Close();
  }
});

it("records a deleted paragraph break until the corresponding range is accepted", /** Verifies cross-paragraph history and tracked paragraph joining. @returns Nothing. */ () => {
  const f = fixture("one");
  try {
    const next = f.doc
      .GetNodes()
      .MakeTextNode(f.doc.GetNodes().GetEndOfContent(), f.doc.GetDfltTextFormatColl());
    next.SetText("two");
    f.view.Execute(Commands.trackChanges);
    select(f, 3);
    expect(f.shell.DelRight()).toBe(true);
    expect(f.doc.paragraphs).toEqual([f.node, next]);
    const change = f.table.entries()[0];
    assert(change);
    expect(change.End().GetNode()).toBe(next);
    expect(f.view.Execute(Commands.acceptTrackedChange).status).toBe("executed");
    expect(f.node.GetText()).toBe("onetwo");
    expect(f.shell.Undo()).toBe(true);
    expect(f.doc.paragraphs).toEqual([f.node, next]);
    expect(f.table.entries()).toEqual([change]);
  } finally {
    f.session.Close();
  }
});

it("saves the recording flag even before the first tracked edit", /** Checks native persistent mode without creating an undo entry or an empty change. @returns Completion. */ async () => {
  const f = fixture("original");
  try {
    f.view.Execute(Commands.trackChanges);
    const metadata = { title: "Recording mode" };
    const reopened = await readOdtDocument(await writeOdtDocument(f.doc, metadata), metadata);
    try {
      expect(reopened.document.GetIDocumentRedlineAccess().IsRedlineOn()).toBe(true);
      expect(
        reopened.document.GetIDocumentRedlineAccess().GetRedlineTable().entries(),
      ).toHaveLength(0);
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    f.session.Close();
  }
});

it("keeps prior deletion metadata when recording adjacent text by another author", /** Verifies that deleting around another author's redline preserves its ownership. @returns Nothing. */ () => {
  const f = fixture("one two three");
  try {
    const start = new SwPosition(f.node, 4),
      end = new SwPosition(f.node, 7),
      old = new SwRangeRedline(
        new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, "original"),
        end,
        start,
      );
    end.Dispose();
    start.Dispose();
    f.table.Insert(old);
    f.view.Execute(Commands.trackChanges);
    select(f, 13, 0);
    expect(f.shell.DelRight()).toBe(true);
    expect(f.table.entries()).toContain(old);
    expect(changes(f)).toEqual([
      [RedlineType.Delete, 0, 4],
      [RedlineType.Delete, 4, 7],
      [RedlineType.Delete, 7, 13],
    ]);
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.entries()).toEqual([old]);
  } finally {
    f.session.Close();
  }
});

it("records a paragraph break and preserves its identity through split and review replay", /** Covers the native SplitNode insertion redline and its two paragraph owners. @returns Nothing. */ () => {
  const f = fixture("onetwo");
  try {
    f.view.Execute(Commands.trackChanges);
    select(f, 3);
    expect(f.shell.SplitNode()).toBe(true);
    const tail = f.doc.paragraphs[1],
      change = f.table.entries()[0];
    assert(tail && change);
    expect(change.GetRedlineData().GetType()).toBe(RedlineType.Insert);
    expect(change.Start().GetNode()).toBe(f.node);
    expect(change.End().GetNode()).toBe(tail);
    select(f, 3);
    expect(f.view.Execute(Commands.rejectTrackedChange).status).toBe("executed");
    expect(f.doc.paragraphs).toHaveLength(1);
    expect(f.node.GetText()).toBe("onetwo");
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.entries()).toEqual([change]);
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.entries()).toEqual([]);
    expect(f.shell.Redo()).toBe(true);
    expect(f.table.entries()).toEqual([change]);
    expect(f.shell.Redo()).toBe(true);
    expect(f.table.entries()).toEqual([]);
    expect(f.node.GetText()).toBe("onetwo");
  } finally {
    f.session.Close();
  }
});
