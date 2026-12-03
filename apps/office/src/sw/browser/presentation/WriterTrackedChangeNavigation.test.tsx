/** @fileoverview Exercises native tracked-change command slots, wrapped selection and the comment dialog. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { Date } from "../../../tools/source/datetime/tdate";
import { getWriterSlotId } from "../../sdi/swriter";
import { SwPosition } from "../../source/core/crsr/pam";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import type { SwDoc } from "../../source/core/doc/doc";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { WriterWorkbench } from "./writer-view";

const commands = WRITER_COMMAND_IDS;

/** Registers a real balanced change through the native table. @param node - Model paragraph. @param start - Leading offset. @param end - Trailing offset. @param author - Actual author. @param type - Change kind. @param comment - Original annotation. @returns Registered redline. */
function redline(
  node: SwTextNode,
  start: number,
  end: number,
  author: string,
  type: RedlineType,
  comment = "",
) {
  const mark = new SwPosition(node, start);
  const point = new SwPosition(node, end);
  try {
    const change = new SwRangeRedline(
      new SwRedlineData(
        type,
        InsertRedlineAuthor(author),
        new DateTime(new Date(8, 5, 2024)),
        0,
        comment,
      ),
      point,
      mark,
    );
    node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().Insert(change);
    return change;
  } finally {
    point.Dispose();
    mark.Dispose();
  }
}

/** Opens the native Track Changes submenu and returns a generated menu command. @param name - Native command label. @returns Menu item. */
function trackMenuItem(name: string): HTMLElement {
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  const changes = screen.getByRole("menuitem", { name: "Track Changes" });
  changes.focus();
  fireEvent.keyDown(changes, { key: "ArrowRight" });
  return within(screen.getByRole("menu", { name: "Track Changes menu" })).getByRole("menuitem", {
    name,
  });
}

it("selects adjoining author changes, wraps both ways and dispatches Next with its native ID", /** Uses actual menu actions and the SfxRequest slot over one canonical cursor. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const paragraph = shell.GetActiveParagraph();
  paragraph.SetText("aa bb cc dd");
  const a = redline(paragraph, 0, 2, "Writer A", RedlineType.Insert);
  redline(paragraph, 2, 5, "Writer A", RedlineType.Insert);
  const b = redline(paragraph, 6, 8, "Writer B", RedlineType.Delete);
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  const cursor = shell.GetCursor();
  try {
    expect(session.view.QueryState(commands.nextTrackedChange).enabled).toBe(true);
    fireEvent.click(trackMenuItem("Next"));
    expect(window.getSelection()?.toString()).toBe("aa bb");
    expect(cursor.GetPoint().GetContentIndex()).toBe(5);
    expect(cursor.GetMark().GetContentIndex()).toBe(0);

    fireEvent.click(trackMenuItem("Next"));
    expect(window.getSelection()?.toString()).toBe("cc");
    fireEvent.click(trackMenuItem("Next"));
    expect(window.getSelection()?.toString()).toBe("aa bb");
    fireEvent.click(trackMenuItem("Previous"));
    expect(window.getSelection()?.toString()).toBe("cc");
    expect(cursor.GetPoint().GetContentIndex()).toBe(6);
    expect(cursor.GetMark().GetContentIndex()).toBe(8);

    const slot = getWriterSlotId(commands.nextTrackedChange);
    act(
      /** Executes the source slot with its unsigned integer item. @returns Nothing. */ () => {
        session.view
          .GetViewFrame()
          .GetDispatcher()
          .ExecuteRequest(new SfxRequest(slot, [new SfxUInt32Item(slot, a.GetId())]));
      },
    );
    expect(window.getSelection()?.toString()).toBe("aa");
    expect(cursor.GetPoint().GetContentIndex()).toBe(2);
    expect([
      ...paragraph.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries(),
    ]).toContain(b);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("disables tracked-change navigation and comments without a source range", /** Verifies the native command state for an empty redline table. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    for (const command of [
      commands.nextTrackedChange,
      commands.previousTrackedChange,
      commands.commentChangeTracking,
    ])
      expect(session.view.QueryState(command).enabled).toBe(false);
  } finally {
    session.Close();
  }
});

it("saves on comment-dialog travel, cancels the pending text and round-trips accepted comments", /** Uses the native text note rather than creating a document annotation. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const paragraph = shell.GetActiveParagraph();
  const document = paragraph.GetDoc();
  paragraph.SetText("one two three");
  const first = redline(paragraph, 0, 3, "First author", RedlineType.Insert, "First note");
  const second = redline(paragraph, 8, 13, "Second author", RedlineType.Delete, "Second note");
  const start = new SwPosition(paragraph, 0);
  try {
    shell.SetCursor(start);
  } finally {
    start.Dispose();
  }
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    expect(session.view.QueryState(commands.commentChangeTracking).enabled).toBe(true);
    const menu = trackMenuItem("Comment…");
    expect(menu).toBeEnabled();
    fireEvent.click(menu);
    let dialog = within(await screen.findByRole("dialog", { name: "Comment: Insertion" }));
    expect(dialog.getByRole("textbox", { name: "Text" })).toHaveValue("First note");
    expect(dialog.getByText(/First author/u)).toBeInTheDocument();
    fireEvent.change(dialog.getByRole("textbox", { name: "Text" }), {
      target: { value: "Saved during travel\nsecond line" },
    });
    const generation = session.docShell.GetContentGeneration();
    fireEvent.click(dialog.getByRole("button", { name: "Next change" }));
    expect(session.docShell.GetContentGeneration()).toBeGreaterThan(generation);
    expect(first.GetRedlineData().GetComment()).toBe("Saved during travel\nsecond line");
    dialog = within(screen.getByRole("dialog", { name: "Comment: Deletion" }));
    expect(dialog.getByRole("textbox", { name: "Text" })).toHaveValue("Second note");
    fireEvent.change(dialog.getByRole("textbox", { name: "Text" }), {
      target: { value: "Not accepted" },
    });
    await act(
      /** Cancels only the currently displayed native buffer. @returns Nothing. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(second.GetRedlineData().GetComment()).toBe("Second note");
    expect(shell.GetCursor().HasMark()).toBe(false);

    fireEvent.click(trackMenuItem("Comment…"));
    dialog = within(await screen.findByRole("dialog", { name: "Comment: Deletion" }));
    fireEvent.change(dialog.getByRole("textbox", { name: "Text" }), {
      target: { value: "Accepted deletion note" },
    });
    fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    await waitFor(
      /** Waits for the native asynchronous dialog result. @returns Nothing. */
      () => expect(second.GetRedlineData().GetComment()).toBe("Accepted deletion note"),
    );
    expect(paragraph.GetText()).toBe("one two three");

    const worker = decodeWriterDocument(structuredClone(encodeWriterDocument(document)));
    try {
      const metadata = { title: "Track comments" };
      const reopened = await readOdtDocument(await writeOdtDocument(worker, metadata), metadata);
      try {
        expect(
          reopened.document
            .GetIDocumentRedlineAccess()
            .GetRedlineTable()
            .entries()
            .map(
              /** Reads the original leading change comments. @param change - Restored change. @returns Stored note. */
              (change) => change.GetRedlineData().GetComment(),
            ),
        ).toEqual(["Saved during travel\nsecond line\n", "Accepted deletion note\n"]);
      } finally {
        reopened.document.Dispose();
      }
    } finally {
      worker.Dispose();
    }
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("selects a hidden deletion in the model while leaving its visible text hidden", /** Exercises raw range identity and browser-coordinate remapping in the hidden layout. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const first = shell.GetActiveParagraph();
  first.SetText("visible hidden");
  const change = redline(first, 7, 14, "Hidden author", RedlineType.Delete);
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    assert(change.HasMark());
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const changes = screen.getByRole("menuitem", { name: "Track Changes" });
    changes.focus();
    fireEvent.keyDown(changes, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Show Tracked Changes" }));
    fireEvent.click(trackMenuItem("Next"));
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(7);
    expect(shell.GetCursor().End().GetContentIndex()).toBe(14);
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
      /^visible$/u,
    );
    expect(window.getSelection()?.toString()).toBe("");
  } finally {
    workbench.unmount();
    session.Close();
  }
});

const fixtureRoot = "../../vendor/libreoffice-reference/sw/qa";

/** Replaces the native document with a pinned regression fixture and mounts its browser client. @param document - Imported Writer document. @returns Active session and workbench. */
function mountImported(document: SwDoc) {
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: "Tracked changes fixture",
  });
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  return { session, workbench };
}

it("wraps track navigation in the pinned tdf126735 document", /** Ports the original selected text assertions. @returns Nothing. */ () => {
  const content = readFileSync(`${fixtureRoot}/extras/uiwriter/data/tdf39721.fodt`, "utf8");
  const { document } = importWriterXml(
    undefined,
    content.replaceAll("office:document", "office:document-content"),
    { title: "Tracked changes fixture" },
  );
  const { session, workbench } = mountImported(document);
  try {
    const shell = session.view.GetWrtShell();
    const paragraph = document
      .GetNodes()
      .entries()
      .find(
        /** Finds the first native body paragraph in the fixture. @param node - Model node. @returns Whether it has the fixture's opening text. */
        (node) => node.GetTextNode()?.GetText().startsWith("Lorem") === true,
      );
    assert(paragraph);
    const beginning = new SwPosition(paragraph);
    try {
      act(
        /** Moves to the same starting point as the native regression. @returns Nothing. */ () => {
          shell.SetCursor(beginning);
        },
      );
    } finally {
      beginning.Dispose();
    }
    for (const [label, selection] of [
      ["Next", " ipsu"],
      ["Next", "or "],
      ["Next", " ipsu"],
      ["Previous", "or "],
    ] as const) {
      fireEvent.click(trackMenuItem(label));
      expect(window.getSelection()?.toString()).toBe(selection);
    }
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("opens the pinned tdf126226 comment after Select All", /** Ports the original selection regression including text and author metadata. @returns Completion. */ async () => {
  const { document } = await readOdtDocument(
    new Uint8Array(readFileSync(`${fixtureRoot}/uitest/data/tdf126226.odt`)),
    { title: "Tracked changes fixture" },
  );
  const { session, workbench } = mountImported(document);
  try {
    act(
      /** Selects the complete document with the native slot. @returns Nothing. */ () => {
        expect(session.view.Execute(commands.selectAll).status).toBe("executed");
      },
    );
    fireEvent.click(trackMenuItem("Comment…"));
    const dialog = within(await screen.findByRole("dialog", { name: "Comment: Insertion" }));
    expect(dialog.getByRole("textbox", { name: "Text" })).toHaveValue("Hello\n");
    expect(dialog.getByText(/^Autor desconocido, .*2019.*43:52/u)).toBeInTheDocument();
    fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
  } finally {
    workbench.unmount();
    session.Close();
  }
});
