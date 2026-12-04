/** @fileoverview Exercises the native Insert Section slot, boundaries, formatting and history. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { createCentimetreWriterDocumentSession } from "../../../test/writer-measurement-fixtures";
import { SwPosition } from "../../source/core/crsr/pam";
import { GetSectionLayoutOptions } from "../../source/core/docnode/ndsect-update";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { WriterWorkbench } from "./writer-view";

/** Mounted Writer document session with a deterministic metric. */
type Session = ReturnType<typeof createCentimetreWriterDocumentSession>;

/** Dispatches the original insert slot and waits for the Writer notebook. @param session - Active document. @returns Dialog queries. */
async function openInsert(session: Session): Promise<ReturnType<typeof within>> {
  act(
    /** Dispatches the same slot as Insert > Section. @returns Nothing. */
    () => expect(session.view.Execute(WRITER_COMMAND_IDS.insertSection).status).toBe("executed"),
  );
  return within(await screen.findByRole("dialog", { name: "Insert Section" }));
}

/** Selects original native paragraph positions with a forward or backward point. @param shell - Writer shell. @param point - Moving endpoint. @param mark - Fixed endpoint. @returns Nothing. */
function setSelection(
  shell: ReturnType<Session["view"]["GetWrtShell"]>,
  point: SwPosition,
  mark?: SwPosition,
): void {
  act(
    /** Updates the actual shell selection. @returns Nothing. */ () => {
      shell.SetPaM(point, mark);
    },
  );
  point.Dispose();
  mark?.Dispose();
}

it("inserts an empty Section1 and hides it through Edit Sections as in tdf130199", /** Ports the original insert-and-hide portion of the Writer UI case. @returns Completion. */ async () => {
  const session = createCentimetreWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  try {
    expect(shell.SplitNode()).toBe(true);
    const original = shell.GetActiveParagraph();
    render(<WriterWorkbench view={session.view} isActive />);
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /^Section(?:…|\.\.\.)?$/u }));
    const dialog = within(await screen.findByRole("dialog", { name: "Insert Section" }));
    expect(dialog.getByRole("combobox", { name: "Section name" })).toHaveValue("Section1");
    fireEvent.click(dialog.getByRole("button", { name: "Insert" }));
    await waitFor(
      /** Waits for the empty section's paragraph. @returns Nothing. */
      () => expect(doc.paragraphs).toHaveLength(3),
    );
    const inserted = doc.paragraphs[1];
    assert(inserted);
    const region = inserted.FindSectionNode();
    assert(region);
    expect(region.GetSection().GetSectionData().hidden).toBe(false);
    expect(shell.GetActiveParagraph()).toBe(original);
    setSelection(shell, new SwPosition(inserted, 0));
    act(
      /** Inserts another empty paragraph inside the section, as in the native sequence. @returns Nothing. */
      () => expect(shell.SplitNode()).toBe(true),
    );
    act(
      /** Opens the original Edit Sections slot. @returns Nothing. */
      () => expect(session.view.Execute(WRITER_COMMAND_IDS.editRegion).status).toBe("executed"),
    );
    const editor = within(await screen.findByRole("dialog", { name: "Edit Sections" }));
    expect(editor.getByRole("checkbox", { name: "Hide" })).not.toBeChecked();
    fireEvent.click(editor.getByRole("checkbox", { name: "Hide" }));
    fireEvent.click(editor.getByRole("button", { name: "OK" }));
    await waitFor(
      /** Verifies the original section becomes hidden on the live document. @returns Nothing. */
      () => expect(region.GetSection().GetSectionData().hidden).toBe(true),
    );
  } finally {
    cleanup();
    session.Close();
  }
});

it("wraps exactly the selected text and replays boundaries and formatting in one history action", /** Verifies partial paragraph selection, tab values, cancellation, cursor and repeat history. @returns Completion. */ async () => {
  const session = createCentimetreWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const node = doc.paragraphs[0];
  assert(node);
  node.SetText("prefix section text suffix");
  try {
    render(<WriterWorkbench view={session.view} isActive />);
    setSelection(shell, new SwPosition(node, 7), new SwPosition(node, 19));
    let dialog = await openInsert(session);
    fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    expect(doc.paragraphs).toEqual([node]);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);

    dialog = await openInsert(session);
    fireEvent.change(dialog.getByRole("combobox", { name: "Section name" }), {
      target: { value: "Extract" },
    });
    fireEvent.click(dialog.getByRole("tab", { name: "Indents" }));
    fireEvent.change(dialog.getByRole("spinbutton", { name: "Before section" }), {
      target: { value: "1.27" },
    });
    fireEvent.click(dialog.getByRole("tab", { name: "Background" }));
    fireEvent.click(dialog.getByRole("button", { name: "Color" }));
    fireEvent.change(dialog.getByLabelText("Background color"), { target: { value: "#ffcc00" } });
    fireEvent.click(dialog.getByRole("button", { name: "Insert" }));
    await waitFor(
      /** Waits for the two native splits. @returns Nothing. */
      () => expect(doc.paragraphs).toHaveLength(3),
    );
    const [, selected, tail] = doc.paragraphs;
    assert(selected && tail);
    const section = selected.FindSectionNode();
    assert(section);
    expect([node.GetText(), selected.GetText(), tail.GetText()]).toEqual([
      "prefix ",
      "section text",
      " suffix",
    ]);
    expect(section.GetSection().GetFormat().GetName()).toBe("Extract");
    expect(GetSectionLayoutOptions(section)).toEqual({
      before: 720,
      after: 0,
      background: "#ffcc00",
    });
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(selected);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);
    expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(12);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);

    for (let i = 0; i < 2; i++) {
      act(
        /** Undo joins the same nodes and restores reversed selection. @returns Nothing. */
        () => expect(shell.Undo()).toBe(true),
      );
      expect(doc.paragraphs).toEqual([node]);
      expect(node.GetText()).toBe("prefix section text suffix");
      expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(7);
      expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(19);
      act(
        /** Redo reuses the same real split paragraphs. @returns Nothing. */
        () => expect(shell.Redo()).toBe(true),
      );
      expect(doc.paragraphs).toEqual([node, selected, tail]);
      expect(selected.FindSectionNode()?.GetSection().GetFormat().GetName()).toBe("Extract");
    }
  } finally {
    cleanup();
    session.Close();
  }
});

it("encloses complete existing sections and rejects partial overlaps", /** Covers native section range admission and format reparenting. @returns Completion. */ async () => {
  const session = createCentimetreWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const before = doc.paragraphs[0];
  assert(before);
  before.SetText("Start");
  const nestedText = doc.nodes.MakeTextNode();
  nestedText.SetText("Existing text");
  const nested = doc.nodes.InsertTextSection(
    nestedText,
    new SwSectionData(SectionType.Content, "Existing"),
    undefined,
    nestedText,
  );
  try {
    render(<WriterWorkbench view={session.view} isActive />);
    setSelection(shell, new SwPosition(nestedText, 4), new SwPosition(before, 0));
    expect(session.view.Execute(WRITER_COMMAND_IDS.insertSection).status).toBe("disabled");
    setSelection(shell, new SwPosition(nestedText, nestedText.Len()), new SwPosition(before, 0));
    const dialog = await openInsert(session);
    fireEvent.click(dialog.getByRole("button", { name: "Insert" }));
    await waitFor(
      /** Verifies the original nested section is reparented inside the new wrapper. @returns Nothing. */
      () =>
        expect(
          nested.StartOfSectionNode().GetSectionNode()?.GetSection().GetFormat().GetName(),
        ).toBe("Section1"),
    );
    expect(before.FindSectionNode()).toBe(nested.StartOfSectionNode());
    act(
      /** Boundary-only undo reuses the original section and paragraph. @returns Nothing. */
      () => expect(shell.Undo()).toBe(true),
    );
    expect(before.FindSectionNode()).toBeNull();
    expect(nestedText.FindSectionNode()).toBe(nested);
  } finally {
    cleanup();
    session.Close();
  }
});

it("preserves an empty section's paragraph identity on redo", /** Checks insertion at a nonempty paragraph end and dependent text history. @returns Completion. */ async () => {
  const session = createCentimetreWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const original = doc.paragraphs[0];
  assert(original);
  original.SetText("Outside");
  try {
    render(<WriterWorkbench view={session.view} isActive />);
    setSelection(shell, new SwPosition(original, original.Len()));
    const dialog = await openInsert(session);
    fireEvent.click(dialog.getByRole("button", { name: "Insert" }));
    await waitFor(
      /** Waits for the new empty paragraph after the original paragraph. @returns Nothing. */
      () => expect(doc.paragraphs).toHaveLength(2),
    );
    const inserted = doc.paragraphs[1];
    assert(inserted);
    assert(inserted.FindSectionNode());
    expect(shell.GetActiveParagraph()).toBe(original);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(7);
    setSelection(shell, new SwPosition(inserted, 0));
    act(
      /** Types into the newly inserted section then rewinds both history actions. @returns Nothing. */
      () => {
        expect(shell.Insert("Inside")).toBe(true);
        expect(shell.Undo()).toBe(true);
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(doc.paragraphs).toEqual([original]);
    act(
      /** Replays the section and its dependent text action. @returns Nothing. */
      () => {
        expect(shell.Redo()).toBe(true);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(doc.paragraphs[1]).toBe(inserted);
    expect(inserted.GetText()).toBe("Inside");
  } finally {
    cleanup();
    session.Close();
  }
});

it("reflows the section page break when hiding and showing it as in tdf140863", /** Ports the original section visibility and page-break layout scenario. @returns Completion. */ async () => {
  const session = createCentimetreWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  try {
    render(<WriterWorkbench view={view} isActive />);
    const dialog = await openInsert(session);
    fireEvent.click(dialog.getByRole("button", { name: "Insert" }));
    await waitFor(
      /** Waits for the inserted section and the original outside paragraph. @returns Nothing. */
      () => expect(doc.paragraphs).toHaveLength(2),
    );
    const paragraph = doc.paragraphs[0];
    assert(paragraph);
    const region = paragraph.FindSectionNode();
    assert(region);
    setSelection(shell, new SwPosition(paragraph, 0));
    act(
      /** Inserts the original page break within Section1. @returns Nothing. */
      () => expect(view.Execute(WRITER_COMMAND_IDS.insertPageBreak).status).toBe("executed"),
    );
    expect(view.GetLayout().GetFormattedPages()).toHaveLength(2);
    for (const hidden of [true, false]) {
      act(
        /** Opens Edit Sections on the inserted section. @returns Nothing. */
        () => expect(view.Execute(WRITER_COMMAND_IDS.editRegion).status).toBe("executed"),
      );
      const editor = within(await screen.findByRole("dialog", { name: "Edit Sections" }));
      fireEvent.click(editor.getByRole("checkbox", { name: "Hide" }));
      fireEvent.click(editor.getByRole("button", { name: "OK" }));
      await waitFor(
        /** Verifies model visibility and pagination after the accepted edit. @returns Nothing. */
        () => {
          expect(region.GetSection().GetSectionData().hidden).toBe(hidden);
          expect(view.GetLayout().GetFormattedPages()).toHaveLength(hidden ? 1 : 2);
        },
      );
    }
  } finally {
    cleanup();
    session.Close();
  }
});
