/** @fileoverview Exercises modeless Word Count and native ranges through the mounted Writer workspace. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RTL_TEXTENCODING_UTF8 } from "../../../sal/inc/rtl/textenc";
import { OUStringToOString } from "../../../sal/rtl/ustring-convert";
import { SvParserState } from "../../../svtools/inc/svparser";
import { SvStream } from "../../../tools/source/stream/stream";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { SwDoc } from "../../source/core/doc/doc";
import { SwHTMLParser } from "../../source/filter/html/swhtml";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { CountWordsBeforeAfterCursor } from "../../source/uibase/dialog/wordcountwrapper";
import type { SwWrtShell } from "../../source/uibase/wrtsh/wrtsh1";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const fixtureRoot = "../../vendor/libreoffice-reference/sw/qa/uitest/data";
const metadata = { title: "Writer word count" };

/** Mounts a real Writer session and optionally adopts an imported fixture. @param source - Original document or initial text. @returns Mounted workbench and shell owner. */
function mount(source: SwDoc | string) {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  if (typeof source === "string") shell.GetActiveParagraph().SetText(source);
  else
    session.docShell.ReplaceDocument(source, session.docShell.GetDocumentState(), {
      kind: "untitled",
      name: metadata.title,
    });
  return { session, shell, workbench: render(<WriterWorkbench isActive view={session.view} />) };
}

/** Sets the original UTF-16 selection of the active paragraph. @param shell - Native editing shell. @param from - Leading endpoint. @param to - Moving endpoint. @returns Nothing. */
function select(shell: SwWrtShell, from: number, to = from): void {
  const paragraph = shell.GetActiveParagraph();
  const start = new SwPosition(paragraph, from);
  const end = new SwPosition(paragraph, to);
  try {
    act(
      /** Updates the actual marked ring. @returns Nothing. */ () => {
        shell.SetPaM(end, from === to ? undefined : start);
      },
    );
  } finally {
    end.Dispose();
    start.Dispose();
  }
}

/** Reads one metric pair from the actual two-column native presentation. @param name - Source row label. @returns Selection and document values. */
function counts(name: string): readonly string[] {
  const modal = within(screen.getByRole("dialog", { name: "Word Count" }));
  return within(modal.getByRole("rowheader", { name }).closest("tr") as HTMLElement)
    .getAllByRole("cell")
    .map(
      /** Reads one original count cell. @param cell - Native statistic cell. @returns Rendered value. */
      (cell) => cell.textContent ?? "",
    );
}

/** Opens the actual native child command. @param session - Active Writer document. @returns Nothing. */
function open(session: ReturnType<typeof createWriterDocumentSession>): void {
  act(
    /** Invokes the same slot as the Tools menu. @returns Nothing. */ () => {
      expect(session.view.Execute(WRITER_COMMAND_IDS.wordCountDialog).status).toBe("executed");
    },
  );
}

it("ports the original selection example through Tools and keeps the editor available", /** Verifies both status and dialog while the underlying selection changes. @returns Nothing. */ () => {
  const { session, shell, workbench } = mount("Test for word count dialog");
  const status = within(screen.getByRole("status", { name: "Writer status bar" }));
  try {
    select(shell, 0, 8);
    fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Word Count" }));
    expect(screen.getByRole("dialog", { name: "Word Count" })).not.toHaveAttribute("aria-modal");
    const editor = screen.getByRole("textbox", { name: "Writer document text" });
    expect(editor.closest("[data-writer-editing-host]")).toHaveAttribute("contenteditable", "true");
    expect(counts("Words")).toEqual(["2", "5"]);
    expect(counts("Characters including spaces")).toEqual(["8", "26"]);
    expect(counts("Characters excluding spaces")).toEqual(["7", "22"]);
    expect(status.getByRole("button", { name: "Selected: 2 words, 8 characters" })).toBeVisible();

    select(shell, 9, 13);
    expect(counts("Words")).toEqual(["1", "5"]);
    select(shell, 26);
    const textNode = editor.ownerDocument.createTreeWalker(editor, NodeFilter.SHOW_TEXT).nextNode();
    const domSelection = editor.ownerDocument.getSelection();
    assert(textNode && domSelection);
    editor.focus();
    domSelection.setBaseAndExtent(textNode, 26, textNode, 26);
    act(
      /** Edits the document while the Word Count child is open. @returns Nothing. */ () => {
        editor.dispatchEvent(
          new InputEvent("beforeinput", {
            bubbles: true,
            cancelable: true,
            data: " updated",
            inputType: "insertText",
          }),
        );
      },
    );
    expect(counts("Words")).toEqual(["0", "6"]);
    expect(status.getByRole("button", { name: "6 words, 34 characters" })).toBeVisible();
    const actions = within(screen.getByRole("dialog", { name: "Word Count" }));
    const close = actions.getAllByRole("button", { name: "Close" }).at(-1);
    assert(close);
    fireEvent.click(close);
    expect(screen.queryByRole("dialog", { name: "Word Count" })).not.toBeInTheDocument();
    fireEvent.click(status.getByRole("button", { name: "6 words, 34 characters" }));
    expect(counts("Words")).toEqual(["0", "6"]);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it.each([
  ["", ["0", "0", "0"]],
  ["Testing one two! Test?", ["4", "22", "19"]],
  ["This is a test sentence.", ["5", "24", "20"]],
  ["This is a\u00a0test sentence.", ["5", "24", "20"]],
] as const)(
  "ports the empty and punctuation cases for %s",
  /** Checks the original document totals including punctuation and nonbreaking spaces. @param text - Native input. @param total - Upstream counts. @returns Nothing. */ (
    text,
    total,
  ) => {
    const { session, workbench } = mount(text);
    try {
      open(session);
      expect(counts("Words")).toEqual(["0", total[0]]);
      expect(counts("Characters including spaces")).toEqual(["0", total[1]]);
      expect(counts("Characters excluding spaces")).toEqual(["0", total[2]]);
    } finally {
      workbench.unmount();
      session.Close();
    }
  },
);

it.each([
  ["tdf68347.odt", 24, 39, ["4", "12"], ["15", "54"], ["12", "44"]],
  ["tdf117703.odt", 0, -1, ["12", "12"], ["54", "54"], ["44", "44"]],
] as const)(
  "ports the native tracked-change counts on %s",
  /** Uses the original tracked edits and selected region. @param name - Pinned fixture. @param from - Start offset. @param to - End offset or paragraph end. @param words - Expected word pair. @param characters - Expected character pair. @param nonWhitespace - Expected count without spaces. @returns Completion. */ async (
    name,
    from,
    to,
    words,
    characters,
    nonWhitespace,
  ) => {
    const { document } = await readOdtDocument(
      new Uint8Array(readFileSync(`${fixtureRoot}/${name}`)),
      metadata,
    );
    const { session, shell, workbench } = mount(document);
    try {
      if (to < 0)
        act(
          /** Selects the whole document through Writer's original slot. @returns Nothing. */ () => {
            expect(session.view.Execute(WRITER_COMMAND_IDS.selectAll).status).toBe("executed");
          },
        );
      else select(shell, from, to);
      open(session);
      expect(counts("Words")).toEqual(words);
      expect(counts("Characters including spaces")).toEqual(characters);
      expect(counts("Characters excluding spaces")).toEqual(nonWhitespace);
    } finally {
      workbench.unmount();
      session.Close();
    }
  },
);

it("ports tdf51816 and refreshes a previously open modeless dialog", /** Selects the actual words from the native test document. @returns Completion. */ async () => {
  const { document } = await readOdtDocument(
    new Uint8Array(readFileSync(`${fixtureRoot}/tdf51816.odt`)),
    metadata,
  );
  const { session, shell, workbench } = mount(document);
  try {
    open(session);
    select(shell, 3, 7);
    expect(counts("Words")[0]).toBe("1");
    expect(counts("Characters including spaces")[0]).toBe("4");
    select(shell, 0, 7);
    expect(counts("Words")[0]).toBe("2");
    expect(counts("Characters including spaces")[0]).toBe("7");
    expect(counts("Characters excluding spaces")[0]).toBe("6");
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("ports tdf58050 on the original HTML filter input", /** Verifies that HTML metadata and markup are absent from the Writer document counts. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const first = doc.paragraphs[0];
  assert(first);
  const start = new SwPosition(first);
  const range = new SwPaM(start);
  start.Dispose();
  const file = readFileSync(`${fixtureRoot}/tdf58050.html`, "utf8");
  const parser = new SwHTMLParser(
    doc,
    range,
    new SvStream(OUStringToOString(file, RTL_TEXTENCODING_UTF8), RTL_TEXTENCODING_UTF8),
    "",
    "",
    false,
  );
  try {
    expect(parser.CallParser()).toBe(SvParserState.Accepted);
  } finally {
    parser.SourceDispose();
    range.Dispose();
  }
  const { session, workbench } = mount(doc);
  try {
    open(session);
    expect(counts("Words")).toEqual(["0", "3"]);
    expect(counts("Characters including spaces")).toEqual(["0", "14"]);
    expect(counts("Characters excluding spaces")).toEqual(["0", "12"]);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("ports tdf123083 and keeps the modeless cursor indicator stable inside a word", /** Checks the original body range calculation and UI caching separately. @returns Nothing. */ () => {
  const { session, shell, workbench } = mount("word1 word2 word3 word4");
  try {
    for (const [offset, before, after] of [
      [0, 0, 4],
      [2, 0, 4],
      [5, 1, 3],
      [23, 4, 0],
      [20, 3, 1],
    ]) {
      select(shell, offset as number);
      expect(CountWordsBeforeAfterCursor(shell)).toEqual([before, after]);
    }
    select(shell, 5);
    open(session);
    expect(counts("Words before/after cursor")).toEqual(["1/3"]);
    select(shell, 2);
    expect(counts("Words before/after cursor")).toEqual(["1/3"]);
    select(shell, 0);
    expect(counts("Words before/after cursor")).toEqual(["0/4"]);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("counts a reversed range across paragraphs using the live marked ring", /** Verifies clipping and excludes the intervening paragraph boundary from character totals. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("one two");
  const second = doc.GetNodes().MakeTextNode("three four");
  const { session, shell, workbench } = mount(doc);
  const start = new SwPosition(first, 4);
  const end = new SwPosition(second, 5);
  try {
    open(session);
    act(
      /** Moves the reverse-oriented editing cursor across two real paragraphs. @returns Nothing. */ () => {
        shell.SetPaM(start, end);
      },
    );
    expect(counts("Words")).toEqual(["2", "4"]);
    expect(counts("Characters including spaces")).toEqual(["8", "17"]);
    expect(counts("Characters excluding spaces")).toEqual(["8", "15"]);
  } finally {
    end.Dispose();
    start.Dispose();
    workbench.unmount();
    session.Close();
  }
});
