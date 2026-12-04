/** @fileoverview Exercises tracked section insertion through the original Writer commands. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { SwPosition } from "../../source/core/crsr/pam";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import {
  GetInsertedRedlineSection,
  GetSectionRedlineEnd,
} from "../../source/core/doc/docredln.section";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { createOdtWriterTransfer, restoreOdtWriterTransfer } from "../filter/xml/odt-transfer";
import { WriterWorkbench } from "./writer-view";

/** Executes the original Insert Section slot and accepts the default name. @param view - Active Writer view. @returns Completion. */
async function insertSection(
  view: ReturnType<typeof createWriterDocumentSession>["view"],
): Promise<void> {
  act(
    /** Opens the Insert Section notebook. @returns Nothing. */
    () => expect(view.Execute(commands.insertSection).status).toBe("executed"),
  );
  const dialog = within(await screen.findByRole("dialog", { name: "Insert Section" }));
  fireEvent.click(dialog.getByRole("button", { name: "Insert" }));
  await waitFor(
    /** Waits for asynchronous application of the section data. @returns Nothing. */
    () => expect(view.GetDocShell().GetDoc().GetUniqueSectionName()).toBe("Section2"),
  );
}

it("reviews one tracked section insertion independently of its paragraph splits", /** Verifies original sentinels and full acceptance/rejection through Manage Changes and grouped history. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  text.SetText("Left Middle Right");
  const first = new SwPosition(text, 5);
  const last = new SwPosition(text, 11);
  const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  try {
    shell.SetPaM(last, first);
    view.Execute(commands.trackChanges);
    render(<WriterWorkbench view={view} isActive />);
    await insertSection(view);
    const [range] = table.entries();
    assert(range);
    expect(table.entries()).toHaveLength(1);
    const section = GetInsertedRedlineSection(range);
    assert(section);
    expect(range.GetRedlineData().GetType()).toBe(RedlineType.Insert);
    expect(range.Start().GetNode()).toBe(section);
    expect(range.End().GetNode()).toBe(GetSectionRedlineEnd(section));
    expect(
      doc.paragraphs.map(
        /** Reads the live split text. @param node - Text node. @returns Paragraph text. */
        (node) => node.GetText(),
      ),
    ).toEqual(["Left ", "Middle", " Right"]);

    act(
      /** Opens the original modeless child. @returns Nothing. */
      () => expect(view.Execute(commands.acceptTrackedChanges).status).toBe("executed"),
    );
    const manage = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    fireEvent.click(manage.getByRole("button", { name: "Inserted" }));
    fireEvent.click(manage.getByRole("button", { name: "Accept" }));
    expect(table.entries()).toHaveLength(0);
    expect(doc.paragraphs[1]?.FindSectionNode()).toBe(section);

    act(
      /** Restores the original change without altering its content. @returns Nothing. */
      () => expect(shell.Undo()).toBe(true),
    );
    expect(table.entries()[0]).toBe(range);
    fireEvent.click(manage.getByRole("button", { name: "Inserted" }));
    fireEvent.click(manage.getByRole("button", { name: "Reject" }));
    expect(table.entries()).toHaveLength(0);
    expect(
      doc.paragraphs.map(
        /** Reads the surviving original text. @param node - Text node. @returns Paragraph text. */
        (node) => node.GetText(),
      ),
    ).toEqual(["Left ", " Right"]);

    act(
      /** Restores the rejected section and then reverts its initial insertion. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(table.entries()).toHaveLength(0);
    expect(text.GetText()).toBe("Left Middle Right");
    act(
      /** Replays both original actions against the reattached native section. @returns Nothing. */
      () => {
        expect(shell.Redo()).toBe(true);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(doc.paragraphs).toHaveLength(2);
    expect(table.entries()).toHaveLength(0);
  } finally {
    last.Dispose();
    first.Dispose();
    cleanup();
    session.Close();
  }
});

it("replays a split existing redline with recording switched off", /** Pins SplitRedline and its original endpoints across the native undo action. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  try {
    view.Execute(commands.trackChanges);
    expect(shell.Insert("Left Middle Right")).toBe(true);
    view.Execute(commands.trackChanges);
    const [original] = table.entries();
    assert(original);
    const first = new SwPosition(text, 5);
    const last = new SwPosition(text, 11);
    shell.SetPaM(last, first);
    first.Dispose();
    last.Dispose();
    render(<WriterWorkbench view={view} isActive />);
    await insertSection(view);
    expect(table.entries()).toHaveLength(2);
    const [, right] = table.entries();
    expect(original.End().GetNode().GetSectionNode()).toBe(doc.paragraphs[1]?.FindSectionNode());
    act(
      /** Rejoins the native text and restores the old endpoint identity. @returns Nothing. */
      () => expect(shell.Undo()).toBe(true),
    );
    expect(table.entries()).toEqual([original]);
    expect(original.End().GetNode()).toBe(text);
    expect(original.End().GetContentIndex()).toBe(17);
    act(
      /** Reattaches the two portions with the same undo owners. @returns Nothing. */
      () => expect(shell.Redo()).toBe(true),
    );
    expect(table.entries()[1]).toBe(right);
  } finally {
    cleanup();
    session.Close();
  }
});

it("retains a terminal inserted section through Worker and ODT roundtrips", /** Verifies the end-of-story structural marker survives both document boundaries. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  text.SetText("Outside");
  try {
    const atEnd = new SwPosition(text, text.Len());
    shell.SetCursor(atEnd);
    atEnd.Dispose();
    view.Execute(commands.trackChanges);
    render(<WriterWorkbench view={view} isActive />);
    await insertSection(view);
    const [range] = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries();
    assert(range);
    expect(range.End().GetNode()).toBe(doc.GetNodes().GetEndOfContent());
    const worker = restoreOdtWriterTransfer(createOdtWriterTransfer(doc));
    try {
      const [transferred] = worker.GetIDocumentRedlineAccess().GetRedlineTable().entries();
      assert(transferred);
      expect(transferred.End().GetNode()).toBe(worker.GetNodes().GetEndOfContent());
      const title = "Tracked section";
      const reopened = await readOdtDocument(await writeOdtDocument(worker, { title }), { title });
      try {
        const [restored] = reopened.document
          .GetIDocumentRedlineAccess()
          .GetRedlineTable()
          .entries();
        assert(restored);
        expect(GetInsertedRedlineSection(restored)?.GetSection().GetFormat().GetName()).toBe(
          "Section1",
        );
      } finally {
        reopened.document.Dispose();
      }
    } finally {
      worker.Dispose();
    }
  } finally {
    cleanup();
    session.Close();
  }
});

it("keeps the tracked paragraphs hidden inside a hidden section in both display modes", /** Ports the section insertion and redline visibility sequence from testRedlineInHiddenSection. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const [outside] = doc.paragraphs;
  assert(outside);
  const foo = doc.nodes.MakeTextNode();
  foo.SetText("foo");
  doc.nodes.MakeTextNode().SetText("bar");
  const baz = doc.nodes.MakeTextNode();
  baz.SetText("baz");
  try {
    view.Execute(commands.trackChanges);
    const from = new SwPosition(foo, 1);
    const to = new SwPosition(baz, 1);
    shell.SetPaM(to, from);
    to.Dispose();
    from.Dispose();
    assert(shell.DeleteSelection());
    const sectionStart = new SwPosition(foo, 0);
    const sectionEnd = new SwPosition(baz, baz.Len());
    shell.SetPaM(sectionEnd, sectionStart);
    sectionEnd.Dispose();
    sectionStart.Dispose();

    render(<WriterWorkbench view={view} isActive />);
    act(
      /** Opens section insertion with an existing tracked deletion in the selection. @returns Nothing. */
      () => expect(view.Execute(commands.insertSection).status).toBe("executed"),
    );
    const dialog = within(await screen.findByRole("dialog", { name: "Insert Section" }));
    fireEvent.click(dialog.getByRole("checkbox", { name: "Hide" }));
    fireEvent.click(dialog.getByRole("button", { name: "Insert" }));
    await waitFor(
      /** Waits for the original selected paragraphs to become hidden. @returns Nothing. */
      () => expect(foo.IsInHiddenSection()).toBe(true),
    );
    const section = foo.FindSectionNode();
    assert(section);
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    expect(
      table.entries().some(
        /** Confirms the insertion is represented by an independent structural range. @param range - Live redline. @returns Whether it tracks the section. */
        (range) => GetInsertedRedlineSection(range) === section,
      ),
    ).toBe(true);
    for (const hideRedlines of [true, false]) {
      act(
        /** Toggles the original Show Changes slot. @returns Nothing. */
        () => expect(view.Execute(commands.showTrackedChanges).status).toBe("executed"),
      );
      expect(doc.GetIDocumentRedlineAccess().IsHideRedlines()).toBe(hideRedlines);
      expect(foo.IsInHiddenSection()).toBe(true);
      expect(baz.IsInHiddenSection()).toBe(true);
      expect(view.GetLayout().GetCursorTextFrame(foo)).toBeUndefined();
    }
  } finally {
    cleanup();
    session.Close();
  }
});

it("absorbs an enclosed insertion by the same author and restores it on undo", /** Pins the native own-insert-over-insert case for a section wrapper. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  try {
    view.Execute(commands.trackChanges);
    shell.Insert("Previously inserted");
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const [previous] = table.entries();
    assert(previous);
    const left = new SwPosition(text, 0);
    const right = new SwPosition(text, text.Len());
    shell.SetPaM(right, left);
    left.Dispose();
    right.Dispose();
    render(<WriterWorkbench view={view} isActive />);
    await insertSection(view);
    expect(table.entries()).toHaveLength(1);
    expect(table.entries()[0]).not.toBe(previous);
    act(
      /** Removes the structural insertion and restores the original change. @returns Nothing. */
      () => expect(shell.Undo()).toBe(true),
    );
    expect(table.entries()).toEqual([previous]);
    expect(previous.End().GetContentIndex()).toBe(text.Len());
  } finally {
    cleanup();
    session.Close();
  }
});

it.each([true, false])(
  "%s review decision partitions the residual section insertion into valid text ranges",
  /** Selects the middle of a native structural change and checks review and repeated history. @param accept - Whether the selected text survives. @returns Completion. */
  async (accept) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const text = doc.paragraphs[0];
    assert(text);
    text.SetText("Left abcde Right");
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const first = new SwPosition(text, 5);
    const last = new SwPosition(text, 10);
    try {
      shell.SetPaM(last, first);
      view.Execute(commands.trackChanges);
      render(<WriterWorkbench view={view} isActive />);
      await insertSection(view);
      const [original] = table.entries();
      assert(original);
      const section = GetInsertedRedlineSection(original);
      const middle = doc.paragraphs[1];
      assert(section && middle);
      const start = new SwPosition(middle, 1);
      const end = new SwPosition(middle, 4);
      try {
        act(
          /** Applies the original selected-range command inside the section. @returns Nothing. */
          () => {
            shell.SetPaM(end, start);
            expect(
              view.Execute(accept ? commands.acceptTrackedChange : commands.rejectTrackedChange)
                .status,
            ).toBe("executed");
          },
        );
      } finally {
        end.Dispose();
        start.Dispose();
      }
      const residuals = [...table.entries()];
      expect(residuals).toHaveLength(2);
      expect(middle.GetText()).toBe(accept ? "abcde" : "ae");
      expect(middle.FindSectionNode()).toBe(section);
      for (const [index, range] of residuals.entries()) {
        const offset = index === 0 ? 0 : accept ? 4 : 1;
        expect(range.Start().GetNode()).toBe(middle);
        expect(range.End().GetNode()).toBe(middle);
        expect(range.Start().GetContentIndex()).toBe(offset);
        expect(range.End().GetContentIndex()).toBe(offset + 1);
        expect(range.GetRedlineData().GetAuthor()).toBe(original.GetRedlineData().GetAuthor());
      }

      const title = "Partial section review";
      const reopened = await readOdtDocument(await writeOdtDocument(doc, { title }), { title });
      try {
        const saved = reopened.document.GetIDocumentRedlineAccess().GetRedlineTable().entries();
        expect(saved).toHaveLength(2);
        for (const range of saved) {
          expect(range.Start().GetNode().GetTextNode()).not.toBeNull();
          expect(range.Start().GetNode()).toBe(range.End().GetNode());
          expect(
            range.Start().GetNode().FindSectionNode()?.GetSection().GetFormat().GetName(),
          ).toBe("Section1");
        }
      } finally {
        reopened.document.Dispose();
      }
      act(
        /** Restores the structural record, undoes insertion and replays both actions. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          expect(table.entries()).toEqual([original]);
          expect(middle.GetText()).toBe("abcde");
          expect(shell.Undo()).toBe(true);
          expect(table.entries()).toHaveLength(0);
          expect(shell.Redo()).toBe(true);
          expect(table.entries()[0]).toBe(original);
          expect(shell.Redo()).toBe(true);
          expect(table.entries()).toEqual(residuals);
          expect(shell.Undo()).toBe(true);
          expect(table.entries()[0]?.Start().GetNode()).toBe(middle.FindSectionNode());
        },
      );
    } finally {
      last.Dispose();
      first.Dispose();
      cleanup();
      session.Close();
    }
  },
);

it("accepts a selection entering a tracked section from outside", /** Exercises the structural leading edge while leaving the section's unselected suffix tracked. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  text.SetText("Left abcde Right");
  const first = new SwPosition(text, 5);
  const last = new SwPosition(text, 10);
  try {
    shell.SetPaM(last, first);
    view.Execute(commands.trackChanges);
    render(<WriterWorkbench view={view} isActive />);
    await insertSection(view);
    const middle = doc.paragraphs[1];
    assert(middle);
    const outside = new SwPosition(text, 2);
    const inside = new SwPosition(middle, 2);
    try {
      act(
        /** Accepts the selected intersecting portion using the original command. @returns Nothing. */
        () => {
          shell.SetPaM(inside, outside);
          expect(view.Execute(commands.acceptTrackedChange).status).toBe("executed");
        },
      );
    } finally {
      outside.Dispose();
      inside.Dispose();
    }
    const ranges = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries();
    expect(ranges).toHaveLength(1);
    expect(ranges[0]?.Start().GetNode()).toBe(middle);
    expect(ranges[0]?.Start().GetContentIndex()).toBe(2);
    expect(ranges[0]?.End().GetNode()).toBe(middle);
    expect(ranges[0]?.End().GetContentIndex()).toBe(5);
    expect(middle.GetText()).toBe("abcde");
    expect(text.GetText()).toBe("Left ");
  } finally {
    first.Dispose();
    last.Dispose();
    cleanup();
    session.Close();
  }
});

it("expands a full text selection to adjacent imported section boundaries", /** Pins lcl_AdjustRedlineRange for a complete ODT selection bounded by section sentinels. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  text.SetText("Outer Section");
  try {
    const from = new SwPosition(text, 6);
    const to = new SwPosition(text, text.Len());
    shell.SetPaM(to, from);
    to.Dispose();
    from.Dispose();
    view.Execute(commands.trackChanges);
    const workbench = render(<WriterWorkbench view={view} isActive />);
    await insertSection(view);
    workbench.unmount();
    const file = await writeOdtDocument(doc, { title: "Terminal section review" });
    await session.docShell.Load(file, session.docShell.GetDocumentState());
    const loaded = shell.GetDoc();
    const table = loaded.GetIDocumentRedlineAccess().GetRedlineTable();
    const [imported] = table.entries();
    assert(imported);
    const section = GetInsertedRedlineSection(imported);
    const middle = loaded.paragraphs[1];
    assert(section && middle);
    expect(imported.End().GetNode()).toBe(section.EndOfSectionNode());
    const startText = new SwPosition(middle, 0);
    const endText = new SwPosition(middle, middle.Len());
    try {
      act(
        /** Rejects by the complete text selection, without supplying a redline ID. @returns Nothing. */
        () => {
          shell.SetPaM(endText, startText);
          expect(view.Execute(commands.rejectTrackedChange).status).toBe("executed");
        },
      );
    } finally {
      endText.Dispose();
      startText.Dispose();
    }
    expect(loaded.paragraphs).toHaveLength(1);
    expect(table.entries()).toHaveLength(0);
    act(
      /** Restores the complete imported structural change. @returns Nothing. */
      () => expect(shell.Undo()).toBe(true),
    );
    expect(table.entries()).toEqual([imported]);
    expect(middle.FindSectionNode()).toBe(section);

    const startPrefix = new SwPosition(middle, 0);
    const endPrefix = new SwPosition(middle, 2);
    try {
      act(
        /** Accepts an initial portion and leaves the trailing source sentinel in the valid range. @returns Nothing. */
        () => {
          shell.SetPaM(endPrefix, startPrefix);
          expect(view.Execute(commands.acceptTrackedChange).status).toBe("executed");
        },
      );
    } finally {
      endPrefix.Dispose();
      startPrefix.Dispose();
    }
    const [suffix] = table.entries();
    assert(suffix);
    expect(suffix.Start().GetContentIndex()).toBe(2);
    expect(suffix.End().GetNode()).toBe(section.EndOfSectionNode());
    for (const command of [commands.acceptTrackedChange, commands.rejectTrackedChange]) {
      const caret = new SwPosition(middle, 3);
      try {
        act(
          /** Reviews the complete suffix at a caret inside the tracked text. @returns Nothing. */
          () => {
            shell.SetCursor(caret);
            expect(view.Execute(command).status).toBe("executed");
          },
        );
      } finally {
        caret.Dispose();
      }
      expect(table.entries()).toHaveLength(0);
      expect(middle.GetText()).toBe("Section");
      act(
        /** Restores the same terminal remainder to repeat the decision. @returns Nothing. */
        () => expect(shell.Undo()).toBe(true),
      );
      expect(table.entries()).toEqual([suffix]);
    }
  } finally {
    cleanup();
    session.Close();
  }
});

it("restores an overlapping change after partial section rejection", /** Verifies physical deletion uses the native overlap history without dropping the containing section. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  text.SetText("Left abcde Right");
  try {
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const a = new SwPosition(text, 7);
    const b = new SwPosition(text, 8);
    const overlap = new SwRangeRedline(
      new SwRedlineData(
        RedlineType.Delete,
        InsertRedlineAuthor("Other Writer"),
        new DateTime(DateTime.SYSTEM),
        0,
        "",
      ),
      b,
      a,
    );
    table.Insert(overlap);
    a.Dispose();
    b.Dispose();

    const first = new SwPosition(text, 5);
    const last = new SwPosition(text, 10);
    shell.SetPaM(last, first);
    last.Dispose();
    first.Dispose();
    view.Execute(commands.trackChanges);
    render(<WriterWorkbench view={view} isActive />);
    await insertSection(view);
    const [original] = table.entries();
    const middle = doc.paragraphs[1];
    assert(original && middle);
    expect(table.entries()).toEqual([original, overlap]);

    const partialStart = new SwPosition(middle, 1);
    const partialEnd = new SwPosition(middle, 4);
    try {
      act(
        /** Rejects the selected inserted text together with its overlapping deletion record. @returns Nothing. */
        () => {
          shell.SetPaM(partialEnd, partialStart);
          expect(view.Execute(commands.rejectTrackedChange).status).toBe("executed");
        },
      );
    } finally {
      partialEnd.Dispose();
      partialStart.Dispose();
    }
    expect(middle.GetText()).toBe("ae");
    expect(table.entries()).toHaveLength(2);
    expect(table.entries()).not.toContain(overlap);
    act(
      /** Restores the selected text and both source records at their exact boundaries. @returns Nothing. */
      () => expect(shell.Undo()).toBe(true),
    );
    expect(middle.GetText()).toBe("abcde");
    expect(table.entries()).toEqual([original, overlap]);
    expect(overlap.Start().GetNode()).toBe(middle);
    expect(overlap.Start().GetContentIndex()).toBe(2);
    expect(overlap.End().GetContentIndex()).toBe(3);
  } finally {
    cleanup();
    session.Close();
  }
});

it.each([false, true])(
  "records selected deletion through named sections with different endpoint owners %s",
  /** Exercises DeleteAndJoinWithRedlineImpl recording, display, review, and grouped history. @param crosses - Whether native valid-range partitioning is required. @returns Completion. */
  async (crosses) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const first = doc.paragraphs[0];
    assert(first);
    first.SetText("left removed");
    const middle = doc.nodes.MakeTextNode("section contents");
    const last = doc.nodes.MakeTextNode("removed right");
    const section = doc.nodes.InsertTextSection(
      middle,
      new SwSectionData(SectionType.Content, "Nested"),
      undefined,
      middle,
    );
    if (crosses) {
      doc.nodes.InsertTextSection(
        first,
        new SwSectionData(SectionType.Content, "Leading"),
        undefined,
        first,
      );
      doc.nodes.InsertTextSection(
        last,
        new SwSectionData(SectionType.Content, "Trailing"),
        undefined,
        last,
      );
    }
    const start = new SwPosition(first, 4);
    const end = new SwPosition(last, 7);
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    try {
      render(<WriterWorkbench view={view} isActive />);
      act(
        /** Records the selected deletion with the original shell command. @returns Nothing. */
        () => {
          expect(view.Execute(commands.trackChanges).status).toBe("executed");
          shell.SetPaM(end, start);
          expect(shell.DeleteSelection()).toBe(true);
        },
      );
      const recorded = [...table.entries()];
      expect(recorded).toHaveLength(crosses ? 3 : 1);
      expect(recorded[0]?.Start().GetNode()).toBe(first);
      expect(recorded[0]?.Start().GetContentIndex()).toBe(4);
      expect(recorded.at(-1)?.End().GetNode()).toBe(last);
      expect(recorded.at(-1)?.End().GetContentIndex()).toBe(7);
      for (const range of recorded) {
        expect(range.GetRedlineData().GetType()).toBe(RedlineType.Delete);
        expect(range.Start().GetNode().StartOfSectionNode()).toBe(
          range.End().GetNode().StartOfSectionNode(),
        );
      }
      expect(doc.paragraphs).toEqual([first, middle, last]);
      expect(middle.GetText()).toBe("section contents");
      if (crosses) {
        const title = "Deletion across sections";
        const reopened = await readOdtDocument(await writeOdtDocument(doc, { title }), { title });
        try {
          const access = reopened.document.GetIDocumentRedlineAccess();
          access.ShowChanges();
          const changes = access.GetRedlineTable().entries();
          expect(changes).toHaveLength(3);
          const names = ["Leading", "Nested", "Trailing"];
          const texts = [" removed", "section contents", "removed"];
          for (const [index, change] of changes.entries()) {
            const from = change.Start();
            const to = change.End();
            expect(change.GetRedlineData().GetType()).toBe(RedlineType.Delete);
            expect(from.GetNode()).toBe(to.GetNode());
            expect(from.GetNode().FindSectionNode()?.GetSection().GetSectionData().name).toBe(
              names[index],
            );
            const text = from.GetNode().GetTextNode()?.GetText();
            expect(text?.slice(from.GetContentIndex(), to.GetContentIndex())).toBe(texts[index]);
          }
        } finally {
          reopened.document.Dispose();
        }
      }
      act(
        /** Checks one original undo action and the hidden display mode. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          expect(table.entries()).toHaveLength(0);
          expect(shell.Redo()).toBe(true);
          expect(table.entries()).toEqual(recorded);
          expect(view.Execute(commands.showTrackedChanges).status).toBe("executed");
        },
      );
      expect(doc.GetIDocumentRedlineAccess().IsHideRedlines()).toBe(true);
      expect(screen.queryByText("section contents")).not.toBeInTheDocument();
      if (!crosses)
        expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
          "left right",
        );
      act(
        /** Applies all recorded deletion ranges through Writer review. @returns Nothing. */
        () => expect(view.Execute(commands.acceptAllTrackedChanges).status).toBe("executed"),
      );
      expect(table.entries()).toHaveLength(0);
      if (crosses) {
        expect(middle.GetText()).toBe("");
        expect(last.GetText()).toBe(" right");
      } else {
        expect(doc.nodes.indexOfOrUndefined(section)).toBeUndefined();
        expect(first.GetText()).toBe("left right");
      }
      act(
        /** Restores the recorded work without recreating the original section. @returns Nothing. */
        () => expect(shell.Undo()).toBe(true),
      );
      expect(middle.FindSectionNode()).toBe(section);
      expect(table.entries()).toEqual(recorded);
    } finally {
      cleanup();
      end.Dispose();
      start.Dispose();
      session.Close();
    }
  },
);

it("skips the incompatible native candidate when an owner ends in a nested section", /** Retains the pinned GetAllValidRanges section-end behavior. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("left marked");
  const child = doc.nodes.MakeTextNode("nested marked");
  const last = doc.nodes.MakeTextNode("right marked");
  doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Parent"),
    undefined,
    child,
  );
  doc.nodes.InsertTextSection(
    child,
    new SwSectionData(SectionType.Content, "Final child"),
    undefined,
    child,
  );
  const start = new SwPosition(first, 4);
  const end = new SwPosition(last, 5);
  try {
    expect(view.Execute(commands.trackChanges).status).toBe("executed");
    shell.SetPaM(end, start);
    expect(shell.DeleteSelection()).toBe(true);
    const changes = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries();
    expect(changes).toHaveLength(1);
    expect(changes[0]?.Start().GetNode()).toBe(last);
    expect(changes[0]?.Start().GetContentIndex()).toBe(0);
    expect(changes[0]?.End().GetContentIndex()).toBe(5);
  } finally {
    end.Dispose();
    start.Dispose();
    session.Close();
  }
});

it("cancels the current author's selected section insertion while recording surrounding deletions", /** Covers AppendRedline's same-author cancellation using a live document and grouped history. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("retain before");
  const middle = doc.nodes.MakeTextNode("new section");
  const last = doc.nodes.MakeTextNode("after retain");
  const section = doc.nodes.InsertTextSection(
    middle,
    new SwSectionData(SectionType.Content, "Author's section"),
    undefined,
    middle,
  );
  const access = doc.GetIDocumentRedlineAccess();
  const table = access.GetRedlineTable();
  const sectionStart = new SwPosition(section);
  const sectionEnd = new SwPosition(GetSectionRedlineEnd(section));
  const start = new SwPosition(first, 7);
  const end = new SwPosition(last, 5);
  try {
    expect(view.Execute(commands.trackChanges).status).toBe("executed");
    const insertion = new SwRangeRedline(
      new SwRedlineData(
        RedlineType.Insert,
        access.GetRedlineAuthor(),
        new DateTime(DateTime.SYSTEM),
        0,
        "",
      ),
      sectionEnd,
      sectionStart,
    );
    table.Insert(insertion);
    shell.SetPaM(end, start);
    expect(shell.DeleteSelection()).toBe(true);
    expect(doc.nodes.indexOfOrUndefined(section)).toBeUndefined();
    expect(doc.paragraphs).toEqual([first, last]);
    const recorded = [...table.entries()];
    expect(recorded).toHaveLength(2);
    expect(recorded[0]?.Start().GetNode()).toBe(first);
    expect(recorded[0]?.Start().GetContentIndex()).toBe(7);
    expect(recorded[1]?.End().GetNode()).toBe(last);
    expect(recorded[1]?.End().GetContentIndex()).toBe(5);
    for (const range of recorded) expect(range.GetRedlineData().GetType()).toBe(RedlineType.Delete);
    expect(shell.Undo()).toBe(true);
    expect(doc.paragraphs).toEqual([first, middle, last]);
    expect(middle.FindSectionNode()).toBe(section);
    expect(table.entries()).toEqual([insertion]);
    expect(shell.Redo()).toBe(true);
    expect(table.entries()).toEqual(recorded);
  } finally {
    end.Dispose();
    start.Dispose();
    sectionEnd.Dispose();
    sectionStart.Dispose();
    session.Close();
  }
});

it("keeps a complete nested section in one of the partitioned redlines", /** Checks clipping uses a compatible owner end rather than splitting at every inner sentinel. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("retain marked");
  const child = doc.nodes.MakeTextNode("child paragraph");
  const tail = doc.nodes.MakeTextNode("parent tail");
  const last = doc.nodes.MakeTextNode("outside retain");
  doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Parent"),
    undefined,
    tail,
  );
  doc.nodes.InsertTextSection(
    child,
    new SwSectionData(SectionType.Content, "Child"),
    undefined,
    child,
  );
  const start = new SwPosition(first, 6);
  const end = new SwPosition(last, 7);
  try {
    expect(view.Execute(commands.trackChanges).status).toBe("executed");
    shell.SetPaM(end, start);
    expect(shell.DeleteSelection()).toBe(true);
    const changes = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries();
    expect(changes).toHaveLength(2);
    expect(changes[0]?.Start().GetNode()).toBe(first);
    expect(changes[0]?.End().GetNode()).toBe(tail);
    expect(changes[0]?.End().GetContentIndex()).toBe(tail.Len());
    expect(changes[1]?.Start().GetNode()).toBe(last);
    expect(changes[1]?.End().GetContentIndex()).toBe(7);
  } finally {
    end.Dispose();
    start.Dispose();
    session.Close();
  }
});
