/** @fileoverview Verifies Writer section boundary removal from the Navigator and native command shell. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { FN_PARAM_1 } from "../../inc/cmdid";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("removes a section from the Navigator while preserving its nested nodes and bookmarks", /** Exercises format deletion and undo over the original connected content. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const lead = doc.paragraphs[0];
  assert(lead);
  lead.SetText("Outside");
  const first = doc.nodes.MakeTextNode();
  first.SetText("Outer text");
  const text = doc.nodes.MakeTextNode();
  text.SetText("Inner text");
  const table = doc.nodes.MakeTableNode("Retained table", {}, text).GetTableNode();
  const inner = doc.nodes.InsertTextSection(
    text,
    new SwSectionData(SectionType.Content, "Inner"),
    undefined,
    table,
  );
  const outer = doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Outer"),
    undefined,
    inner,
  );
  const format = inner.GetSection().GetFormat();
  expect(format.DerivedFrom()).toBe(outer.GetSection().GetFormat());
  const start = new SwPosition(text, 0);
  const end = new SwPosition(text, 5);
  const selection = new SwPaM(end, start);
  const mark = doc.GetIDocumentMarkAccess().MakeBookmark(selection, "inner bookmark");
  assert(mark);
  selection.Dispose();
  end.Dispose();
  start.Dispose();
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const group = navigator.getByRole("treeitem", { name: "Sections" });
    if (group.getAttribute("aria-expanded") === "false") fireEvent.click(group);
    const row = navigator.getByRole("treeitem", { name: "Outer" });
    fireEvent.contextMenu(row);
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete Section" }));
    expect(navigator.queryByRole("treeitem", { name: "Outer" })).toBeNull();
    expect(navigator.getByRole("treeitem", { name: "Inner" })).toHaveAttribute("aria-level", "2");
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(first);
    expect(first.GetText()).toBe("Outer text");
    expect(inner.StartOfSectionNode()).toBe(first.StartOfSectionNode());
    expect(format.DerivedFrom()).toBe(doc.GetDfltFrameFormat());
    expect(doc.GetTables()[0]?.GetTableNode()).toBe(table);
    expect(mark.GetMarkStart().GetNode()).toBe(text);
    expect(mark.GetMarkEnd().GetContentIndex()).toBe(5);
    act(
      /** Restores the outer boundaries through native history. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    const restored = first.FindSectionNode();
    assert(restored);
    expect(inner.StartOfSectionNode()).toBe(restored);
    expect(format.DerivedFrom()).toBe(restored.GetSection().GetFormat());
    expect(text.GetText()).toBe("Inner text");
    expect(doc.GetTables()[0]?.GetTableNode()).toBe(table);
    act(
      /** Removes only the restored boundary pair. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(first.FindSectionNode()).toBeNull();
    expect(inner.EndOfSectionIndex()).toBe(table.EndOfSectionIndex() + 1);
  } finally {
    cleanup();
    session.Close();
  }
});

it("removes all sections together and restores nested visibility and protection with one undo", /** Covers the original category command and its per-row admission difference. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("Visible");
  const innerText = doc.nodes.MakeTextNode();
  innerText.SetText("Hidden text");
  const hidden = new SwSectionData(SectionType.Content, "Hidden section");
  hidden.hidden = true;
  const inner = doc.nodes.InsertTextSection(innerText, hidden, undefined, innerText);
  inner.GetSection().SetProtect(true);
  doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Outer"),
    undefined,
    inner,
  );
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const group = navigator.getByRole("treeitem", { name: "Sections" });
    if (group.getAttribute("aria-expanded") === "false") fireEvent.click(group);
    fireEvent.contextMenu(navigator.getByRole("treeitem", { name: "Hidden section" }));
    expect(screen.queryByRole("menuitem", { name: "Delete Section" })).toBeNull();
    fireEvent.focus(group);
    fireEvent.keyDown(group, { key: "Delete" });
    expect(first.FindSectionNode()).not.toBeNull();
    expect(innerText.FindSectionNode()).not.toBeNull();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    fireEvent.contextMenu(group);
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Display Alphabetically" }));
    fireEvent.contextMenu(group);
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete All Sections" }));
    expect(first.FindSectionNode()).toBeNull();
    expect(innerText.FindSectionNode()).toBeNull();
    expect(innerText.IsInHiddenSection()).toBe(false);
    expect(innerText.GetText()).toBe("Hidden text");
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Restores both wrappers and section attributes. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(innerText.IsInHiddenSection()).toBe(true);
    expect(innerText.FindSectionNode()?.GetSection().IsProtect()).toBe(true);
    expect(innerText.FindSectionNode()?.StartOfSectionNode()).toBe(first.FindSectionNode());
  } finally {
    cleanup();
    session.view.GetNavigator().SetAlphabeticSort("section", false);
    session.Close();
  }
});

it("dispatches DeleteSections with the native SectionNamePrefix from testDeleteSections", /** Ports the native command regression with its original section name and content. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const node = doc.paragraphs[0];
  assert(node);
  node.SetText("old content");
  const data = new SwSectionData(SectionType.Content, "ZOTERO_BIBL {} CSL_BIBLIOGRAPHY RND");
  doc.nodes.InsertTextSection(node, data, undefined, node);
  const untouched = doc.nodes.MakeTextNode();
  untouched.SetText("other content");
  const other = doc.nodes.InsertTextSection(
    untouched,
    new SwSectionData(SectionType.Content, "Other section"),
    undefined,
    untouched,
  );
  try {
    const prefix = new SfxStringItem(FN_PARAM_1, "ZOTERO_BIBL");
    try {
      expect(session.view.Execute(WRITER_COMMAND_IDS.deleteSections, [prefix])).toMatchObject({
        status: "executed",
        value: true,
      });
    } finally {
      prefix.Dispose();
    }
    expect(node.FindSectionNode()).toBeNull();
    expect(node.GetText()).toBe("old content");
    expect(untouched.FindSectionNode()).toBe(other);
    expect(shell.Undo()).toBe(true);
    expect(node.FindSectionNode()?.GetSection().GetFormat().GetName()).toBe(data.name);
  } finally {
    session.Close();
  }
});
