/** @fileoverview Verifies Writer's extended selection over named sections and table nodes. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SwDoc } from "../../source/core/doc/doc";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwTableNode } from "../../source/core/docnode/node";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("deletes and restores the six tables from tdf133990 using extended Select All", /** Ports the pinned document's Select All, Delete and Undo assertions into the workbench. @returns Completion. */ async () => {
  const metadata = { title: "Extended selection" };
  const bytes = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf133990.odt"),
  );
  const { document: doc } = await readOdtDocument(bytes, metadata);
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(doc, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  const { view } = session;
  const shell = view.GetWrtShell();
  const workbench = render(<WriterWorkbench isActive view={view} />);
  const original = doc.nodes.entries().slice();
  const tables = original.filter(
    /** Counts tables in all actual native owners, including nested cells. @param node - Document node. @returns Whether it is a table. */
    (node) => node instanceof SwTableNode,
  );
  const firstCell = doc.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(firstCell);
  const point = new SwPosition(firstCell);
  try {
    expect(tables).toHaveLength(6);
    expect(view.GetLayout().GetFormattedPages()).toHaveLength(1);
    act(
      /** Starts in the original table and dispatches the pinned commands. @returns Nothing. */
      () => {
        shell.SetCursor(point);
        for (let i = 0; i < 3; ++i)
          expect(view.Execute(WRITER_COMMAND_IDS.selectAll).status).toBe("executed");
      },
    );
    const boundary = shell.ExtendedSelectedAll()?.[0]?.GetSectionNode();
    assert(boundary);
    expect(boundary.GetSection().GetSectionData().name).toBe("Section1");
    const index = shell.getShellCursor().GetPoint().GetNodeIndex();
    const editor = workbench.container.querySelector(
      `[role="textbox"][data-writer-node-index="${index}"]`,
    );
    assert(editor);
    const input = new InputEvent("beforeinput", {
      bubbles: true,
      cancelable: true,
      inputType: "deleteContentForward",
    });
    fireEvent(editor, input);
    expect(input.defaultPrevented).toBe(true);
    expect(doc.nodes.indexOfOrUndefined(boundary)).toBeUndefined();
    for (const table of tables) expect(doc.nodes.indexOfOrUndefined(table)).toBeUndefined();
    act(
      /** Restores the exact original node graph and repeats the deletion. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(doc.nodes.entries()).toEqual(original);
        expect(view.GetLayout().GetFormattedPages()).toHaveLength(1);
        expect(shell.Redo()).toBe(true);
        for (const table of tables) expect(doc.nodes.indexOfOrUndefined(table)).toBeUndefined();
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(doc.nodes.entries()).toEqual(original);
  } finally {
    point.Dispose();
    workbench.unmount();
    session.Close();
  }
});

it.each([false, true])(
  "keeps a leading named section in the extended range (hidden: %s)",
  /** Checks the structural start through nested named sections with actual table nodes. @param hidden - Whether the enclosing section is hidden. @returns Nothing. */ (
    hidden,
  ) => {
    const session = createWriterDocumentSession();
    const shell = session.view.GetWrtShell();
    const doc = shell.GetDoc();
    const first = doc.paragraphs[0];
    assert(first);
    first.SetText("In section");
    const outerBody = doc.nodes.MakeTextNode("Last");
    const table = doc.nodes.MakeTableNodeBefore(first, "Nested start", {});
    table.AddColumnWidth(3000);
    const cell = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
    assert(cell);
    cell.SetText("Cell");
    const inside = doc.nodes.InsertTextSection(
      table.GetTableNode(),
      new SwSectionData(SectionType.Content, "Inner"),
      undefined,
      first,
    );
    const data = new SwSectionData(SectionType.Content, "Outer");
    data.hidden = hidden;
    const boundary = doc.nodes.InsertTextSection(inside, data, undefined, inside);
    const original = doc.nodes.entries().slice();
    const position = new SwPosition(outerBody);
    try {
      shell.SetCursor(position);
      shell.SelectAll();
      expect(shell.StartsWith_()).toBe(hidden ? "hidden-section" : "table");
      expect(shell.ExtendedSelectedAll()?.[0]).toBe(boundary);
      expect(shell.getShellCursor().Start().GetNode()).toBe(cell);
      expect(shell.getShellCursor().End().GetNode()).toBe(outerBody);
      expect(shell.DelRight()).toBe(true);
      expect(doc.paragraphs).toEqual([outerBody]);
      expect(outerBody.GetText()).toBe("");
      expect(doc.nodes.indexOfOrUndefined(boundary)).toBeUndefined();
      expect(shell.Undo()).toBe(true);
      expect(doc.nodes.entries()).toEqual(original);
      expect(outerBody.GetText()).toBe("Last");
      expect(shell.Redo()).toBe(true);
      expect(doc.nodes.indexOfOrUndefined(inside)).toBeUndefined();
    } finally {
      position.Dispose();
      session.Close();
    }
  },
);

it("copies and pastes the nested tables from tdf126504 with repeatable history", /** Ports the pinned Select All, Copy, Paste, Undo and Redo operations through browser clipboard events. @returns Completion. */ async () => {
  const metadata = { title: "Nested tables" };
  const bytes = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf126504.odt"),
  );
  const { document: doc } = await readOdtDocument(bytes, metadata);
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(doc, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  const { view } = session;
  const shell = view.GetWrtShell();
  const workbench = render(<WriterWorkbench isActive view={view} />);
  const count =
    /** Counts actual body and nested table nodes. @returns Current document model tables. */ () =>
      doc.nodes.entries().filter(
        /** Admits native tables at any nesting depth. @param node - Actual document node. @returns Whether it is a table. */
        (node) => node instanceof SwTableNode,
      ).length;
  const original = doc.nodes.entries().slice();
  const first = original.find(
    /** Locates the first content paragraph in the source story. @param node - Document node. @returns Whether it is the first text cell. */
    (node) => node.IsTextNode() && !!node.FindTableNode(),
  );
  const last = doc.paragraphs.at(-1);
  assert(first && last);
  const position = new SwPosition(first);
  const data = new Map<string, string>();
  const clipboard = {
    /** Retains the selected MIME payload. @param type - Clipboard MIME. @param value - Transferred fragment. @returns Nothing. */
    setData: (type: string, value: string) => void data.set(type, value),
    /** Exposes the browser's read side. @param type - Clipboard MIME. @returns Transferred fragment. */
    getData: (type: string) => data.get(type) ?? "",
  };
  try {
    expect(count()).toBe(2);
    expect(view.GetLayout().GetFormattedPages()).toHaveLength(1);
    act(
      /** Escalates the selection from the nested cell to the whole text. @returns Nothing. */ () => {
        shell.SetCursor(position);
        for (let i = 0; i < 3; ++i)
          expect(view.Execute(WRITER_COMMAND_IDS.selectAll).status).toBe("executed");
      },
    );
    expect(shell.ExtendedSelectedAll()?.[0].GetIndex()).toBe(
      doc.GetTables()[0]?.GetTableNode().GetIndex(),
    );
    const editor = workbench.container.querySelector(
      `[role="textbox"][data-writer-node-index="${shell.getShellCursor().GetPoint().GetNodeIndex()}"]`,
    );
    assert(editor);
    fireEvent.copy(editor, { clipboardData: clipboard });
    expect(data.get("text/html")?.match(/<table\b/gu)).toHaveLength(2);
    expect(doc.nodes.entries()).toEqual(original);

    act(
      /** Moves to the end of the source page, the original final paragraph. @returns Nothing. */ () => {
        position.Assign(last, last.Len());
        shell.SetCursor(position);
      },
    );
    const destination = workbench.container.querySelector(
      `[role="textbox"][data-writer-node-index="${last.GetIndex()}"]`,
    );
    assert(destination);
    fireEvent.paste(destination, { clipboardData: clipboard });
    expect(count()).toBe(4);
    const pastedOuter = doc.GetTables().find(
      /** Finds the newly inserted top-level table. @param table - Native table. @returns Whether this is the inserted parent. */
      (table) =>
        !original.includes(table.GetTableNode()) &&
        !table.GetTableNode().StartOfSectionNode().FindTableNode(),
    );
    assert(pastedOuter);
    expect(
      doc.nodes.entries().some(
        /** Confirms the second copied table lives inside the copied parent. @param node - Native node. @returns Whether this is a child table. */
        (node) =>
          node instanceof SwTableNode &&
          node.StartOfSectionNode().FindTableNode() === pastedOuter.GetTableNode(),
      ),
    ).toBe(true);
    expect(view.GetLayout().GetFormattedPages()).toHaveLength(1);
    act(
      /** Restores both native table graphs in both history directions. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        expect(count()).toBe(2);
        expect(doc.nodes.entries()).toEqual(original);
        expect(view.GetLayout().GetFormattedPages()).toHaveLength(1);
        expect(shell.Redo()).toBe(true);
        expect(count()).toBe(4);
        expect(view.GetLayout().GetFormattedPages()).toHaveLength(1);
        expect(shell.Undo()).toBe(true);
        expect(count()).toBe(2);
        expect(view.GetLayout().GetFormattedPages()).toHaveLength(1);
      },
    );
  } finally {
    position.Dispose();
    workbench.unmount();
    session.Close();
  }
});

it("round-trips named section and table structure through the browser clipboard", /** Exercises the native section importer, clipboard HTML exporter and insertion history together. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = new SwDoc({
    defaultFontDevice: {
      /** Uses configured Writer fallback fonts. @returns No override. */
      getDefaultFont: () => undefined,
      /** Measures through the same output-device interface as the workbench. @param _font - Actual font. @param _text - Text. @param _start - UTF16 start. @param length - UTF16 length. @returns Deterministic twip width. */
      measureTextWidth: (_font, _text, _start, length) => length * 30,
    },
  });
  session.docShell.ReplaceDocument(doc, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: "Clipboard sections",
  });
  const original = doc.paragraphs[0];
  assert(original);
  original.SetText("LeftRight");
  const point = new SwPosition(original, 4);
  shell.SetCursor(point);
  const workbench = render(<WriterWorkbench isActive view={view} />);
  const data = new Map([
    [
      "text/html",
      '<section><div id="Group"><p>Before</p><table><tr><td>In table</td><td>Second</td></tr></table><p>After</p></div></section>',
    ],
  ]);
  const portal = {
    /** Reads the current MIME fragment. @param type - Clipboard format. @returns Text payload. */
    getData: (type: string) => data.get(type) ?? "",
    /** Stores the current MIME fragment. @param type - Clipboard format. @param value - Clipboard data. @returns Nothing. */
    setData: (type: string, value: string) => void data.set(type, value),
  };
  try {
    const editor = workbench.getByRole("textbox");
    fireEvent.paste(editor, { clipboardData: portal });
    const table = doc.GetTables()[0];
    assert(table);
    const section = table.GetTableNode().StartOfSectionNode().GetSectionNode();
    assert(section);
    expect(section.GetSection().GetSectionData().name).toBe("Group");
    const originalParts = [doc.paragraphs[0]?.GetText(), doc.paragraphs.at(-1)?.GetText()];
    expect(originalParts).toEqual(["Left", "Right"]);
    expect(table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText()).toBe(
      "In table",
    );

    act(
      /** Selects the entire document before copying the named section. @returns Nothing. */
      () => shell.SelectAll(),
    );
    const destination = workbench.container.querySelector(
      `[role="textbox"][data-writer-node-index="${shell.getShellCursor().GetPoint().GetNodeIndex()}"]`,
    );
    assert(destination);
    fireEvent.copy(destination, { clipboardData: portal });
    expect(data.get("text/html")).toContain('<div id="Group">');
    expect(data.get("text/html")).toContain("<table");
    expect(data.get("text/plain")).toBe("Left\nBefore\nIn table\tSecond\nAfter\nRight");

    act(
      /** Confirms both directions of native insertion history retain the original section nodes. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(doc.GetTables()).toHaveLength(0);
        expect(doc.paragraphs).toEqual([original]);
        expect(original.GetText()).toBe("LeftRight");
        expect(shell.Redo()).toBe(true);
        expect(doc.GetTables()[0]).toBe(table);
        expect(table.GetTableNode().StartOfSectionNode()).toBe(section);
      },
    );
  } finally {
    point.Dispose();
    workbench.unmount();
    session.Close();
  }
});
