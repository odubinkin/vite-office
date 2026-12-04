/** @fileoverview Verifies Writer's extended selection over named sections and table nodes. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render } from "@testing-library/react";
import { assert, expect, it } from "vitest";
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
