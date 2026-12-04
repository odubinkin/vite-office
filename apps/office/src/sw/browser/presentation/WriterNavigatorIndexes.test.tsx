/** @fileoverview Exercises the native Navigator's connected index sections and index marks. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SwPosition } from "../../source/core/crsr/pam";
import { GetCurTOX } from "../../source/core/doc/doctxm";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { SwTOXBase, SwTOXElement, SwTOXMark, TOXTypes } from "../../source/core/tox/tox";
import { SwTextTOXMark } from "../../source/core/txtnode/atrtox";
import { SwNavigationElement } from "../../source/uibase/ribbar/workctrl";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("shows the three enabled indexes in the pinned tdf144672 document", /** Imports the native fixture and ports its Navigator index visibility assertions. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  try {
    const sample = "../../vendor/libreoffice-reference/sw/qa/uitest/data/tdf144672.odt";
    await session.docShell.Load(
      new Uint8Array(readFileSync(sample)),
      session.docShell.GetDocumentState(),
    );
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const category = navigator.getByRole("treeitem", { name: "Indexes" });
    expect(category).not.toHaveAttribute("aria-disabled");
    if (category.getAttribute("aria-expanded") === "false") fireEvent.click(category);
    act(
      /** Selects the category root before isolating it. @returns Nothing. */ () =>
        category.focus(),
    );
    fireEvent.click(navigator.getByRole("button", { name: "Content Navigation View" }));
    const children = navigator.getAllByRole("treeitem").filter(
      /** Counts direct index children independently of their expanded marks. @param row - Native tree item. @returns Whether it is a direct child. */
      (row) => row.getAttribute("aria-level") === "2",
    );
    expect(children).toHaveLength(3);
    for (const entry of children) expect(entry).not.toHaveAttribute("aria-disabled");
    assert(children[0]);
    fireEvent.doubleClick(children[0]);
    expect(GetCurTOX(session.view.GetWrtShell().GetCursor().GetPoint().GetNode())).toBeDefined();
    fireEvent.click(category);
    expect(category).toHaveAttribute("aria-expanded", "false");
  } finally {
    cleanup();
    session.view.GetNavigator().SetRootType();
    session.Close();
  }
});

it("tracks marks within their index and cycles through attached entries by native commands", /** Uses actual TOX sections and original range-owned hints. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const document = shell.GetDoc();
  const source = document.paragraphs[0];
  assert(source);
  source.SetText("Same then Same");
  const type = document.GetTOXType(TOXTypes.Index);
  expect(source.InsertHint(new SwTextTOXMark(new SwTOXMark(type), 0, 4))).toBe(true);
  expect(source.InsertHint(new SwTextTOXMark(new SwTOXMark(type), 10, 14))).toBe(true);
  const body = document.nodes.MakeTextNode();
  body.SetText("Index text");
  const index = new SwTOXBase(type);
  index.title = "Index of terms";
  document.InsertTableOf(body, index, body);
  const noMarksBody = document.nodes.MakeTextNode();
  noMarksBody.SetText("Second index text");
  const noMarks = new SwTOXBase(type);
  noMarks.name = "Outline-only index";
  noMarks.title = "";
  noMarks.createType = SwTOXElement.OutlineLevel;
  document.InsertTableOf(noMarksBody, noMarks, noMarksBody);
  const oldMove = view.GetMoveType();
  try {
    view.SetMoveType(SwNavigationElement.Page);
    view.ToggleNavigator();
    render(<WriterWorkbench view={view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const category = navigator.getByRole("treeitem", { name: "Indexes" });
    if (category.getAttribute("aria-expanded") === "false") fireEvent.click(category);
    const parent = navigator.getByRole("treeitem", { name: "Index of terms" });
    expect(parent).toHaveAttribute("aria-level", "2");
    expect(navigator.getByRole("treeitem", { name: "Outline-only index" })).not.toHaveAttribute(
      "aria-expanded",
    );
    fireEvent.contextMenu(category);
    expect(screen.queryByRole("menuitemcheckbox", { name: "Display Alphabetically" })).toBeNull();
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Index Tracking" }));
    expect(view.GetNavigator().GetContentTypeTracking("index")).toBe(false);
    fireEvent.contextMenu(category);
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Index Tracking" }));
    fireEvent.doubleClick(parent);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(body);
    if (parent.getAttribute("aria-expanded") === "false") {
      act(
        /** Focuses the parent for native tree keyboard navigation. @returns Nothing. */ () =>
          parent.focus(),
      );
      fireEvent.keyDown(parent, { key: "ArrowRight" });
    }
    const entries = navigator.getAllByRole("treeitem", { name: "Same" });
    expect(entries).toHaveLength(2);
    for (const entry of entries) expect(entry).toHaveAttribute("aria-level", "3");
    assert(entries[0] && entries[1]);
    fireEvent.contextMenu(entries[0]);
    fireEvent.click(screen.getByRole("menuitem", { name: "Go to" }));
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(source);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(10);
    const editor = screen.getByRole("textbox", { name: "Writer document text" });
    act(
      /** Moves within the second marked range. @returns Nothing. */ () => {
        editor.focus();
        const point = new SwPosition(source, 11);
        shell.SetCursor(point);
        point.Dispose();
      },
    );
    expect(entries[1]).toHaveAttribute("aria-selected", "true");
    fireEvent.doubleClick(entries[1]);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(10);
    fireEvent.change(navigator.getByRole("combobox", { name: "Navigate By" }), {
      target: { value: SwNavigationElement.IndexEntry },
    });
    fireEvent.click(navigator.getByRole("button", { name: "Next index entry" }));
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);
    fireEvent.click(navigator.getByRole("button", { name: "Previous index entry" }));
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(10);
  } finally {
    cleanup();
    view.SetMoveType(oldMove);
    session.Close();
  }
});

it("leaves the caret in place when every attached index entry is hidden", /** Checks bounded movement in the window model when all source marks are inaccessible. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    const { view } = session;
    const shell = view.GetWrtShell();
    const document = shell.GetDoc();
    const source = document.paragraphs[0];
    assert(source);
    const hidden = document.nodes.MakeTextNode();
    hidden.SetText("Invisible");
    const section = new SwSectionData(SectionType.Content, "Hidden source");
    section.hidden = true;
    document.GetNodes().InsertTextSection(hidden, section, undefined, hidden);
    const type = document.GetTOXType(TOXTypes.Index);
    expect(hidden.InsertHint(new SwTextTOXMark(new SwTOXMark(type), 0, 9))).toBe(true);
    for (const forward of [true, false]) {
      expect(view.GetNavigator().GotoNxtPrvTOXMark(forward)).toBe(false);
      expect(shell.GetCursor().GetPoint().GetNode()).toBe(source);
    }
  } finally {
    session.Close();
  }
});
