/** @fileoverview Exercises tracked section insertion through the original Writer commands. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { SwPosition } from "../../source/core/crsr/pam";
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
