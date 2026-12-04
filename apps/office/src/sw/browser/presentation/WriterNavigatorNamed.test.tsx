/** @fileoverview Ports Writer Navigator section and reference-mark behavior from the pinned tree. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SwPosition } from "../../source/core/crsr/pam";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { SwFormatRefMark, SwTextRefMark } from "../../source/core/txtnode/atrref";
import { SwNavigationElement } from "../../source/uibase/ribbar/workctrl";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("orders nested sections by document and fly anchor in the pinned tdf40427 document", /** Ports the original Navigator ordering using the exact ODT fixture. @returns Test completion. */ async () => {
  const session = createWriterDocumentSession();
  const tree = session.view.GetNavigator();
  try {
    const sample =
      "../../vendor/libreoffice-reference/sw/qa/uitest/data/tdf40427_SectionPositions.odt";
    await session.docShell.Load(
      new Uint8Array(readFileSync(sample)),
      session.docShell.GetDocumentState(),
    );
    tree.SetRootType("section");
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const category = navigator.getByRole("treeitem", { name: "Sections" });
    if (category.getAttribute("aria-expanded") === "false") fireEvent.click(category);
    const rows = navigator.getAllByRole("treeitem");
    expect(
      rows.map(
        /** Reads the displayed tree sequence. @param row - Native row. @returns Row name. */ (
          row,
        ) => row.textContent,
      ),
    ).toEqual([
      "Sections",
      "SectionZ",
      "SectionY",
      "SectionT3",
      "SectionT1",
      "SectionT2",
      "SectionT0",
      "SectionF2",
      "SectionF3",
      "SectionFinF3",
      "SectionA",
      "SectionF1",
      "SectionB",
      "SectionC",
    ]);
    const nested = navigator.getByRole("treeitem", { name: "SectionFinF3" });
    expect(nested).toHaveAttribute("aria-level", "3");
    fireEvent.contextMenu(category);
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Display Alphabetically" }));
    expect(nested).toHaveAttribute("aria-level", "2");
  } finally {
    cleanup();
    tree.SetAlphabeticSort("section", false);
    tree.SetRootType();
    session.Close();
  }
});

it("shows the empty References category as insensitive in the pinned tdf144672 document", /** Ports the original empty reference-category visibility assertion. @returns Test completion. */ async () => {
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
    expect(navigator.getByRole("treeitem", { name: "References" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  } finally {
    cleanup();
    session.Close();
  }
});

it("tracks reference marks and selects or traverses visible named sections", /** Exercises live section boundaries and native reference marks through Navigator commands. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("Some reference");
  const reference = new SwTextRefMark(new SwFormatRefMark("Target reference"), 5, 14);
  expect(first.InsertHint(reference)).toBe(true);
  const end = doc.nodes.MakeTextNode();
  end.SetText("Section end");
  doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Body section"),
    undefined,
    end,
  );
  const hidden = doc.nodes.MakeTextNode();
  hidden.SetText("Hidden");
  const hiddenData = new SwSectionData(SectionType.Content, "Hidden section");
  hiddenData.hidden = true;
  doc.nodes.InsertTextSection(hidden, hiddenData, undefined, hidden);
  const next = doc.nodes.MakeTextNode();
  next.SetText("Another section");
  doc.nodes.InsertTextSection(
    next,
    new SwSectionData(SectionType.Content, "Next section"),
    undefined,
    next,
  );
  const oldType = view.GetMoveType();
  try {
    view.SetMoveType(SwNavigationElement.Page);
    view.ToggleNavigator();
    render(<WriterWorkbench view={view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const references = navigator.getByRole("treeitem", { name: "References" });
    if (references.getAttribute("aria-expanded") === "false") fireEvent.click(references);
    const target = navigator.getByRole("treeitem", { name: "Target reference" });
    fireEvent.doubleClick(target);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(first);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(5);
    const editor = screen.getByRole("textbox", { name: "Writer document text" });
    act(
      /** Moves within the native mark with focus back in the document. @returns Nothing. */ () => {
        editor.focus();
        const position = new SwPosition(first, 7);
        shell.SetCursor(position);
        position.Dispose();
      },
    );
    expect(target).toHaveAttribute("aria-selected", "true");
    const sections = navigator.getByRole("treeitem", { name: "Sections" });
    if (sections.getAttribute("aria-expanded") === "false") fireEvent.click(sections);
    expect(navigator.getByRole("treeitem", { name: "Hidden section" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    fireEvent.contextMenu(navigator.getByRole("treeitem", { name: "Body section" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Select" }));
    const selection = shell.GetCursor();
    expect(selection.Start().GetNode()).toBe(first);
    expect(selection.Start().GetContentIndex()).toBe(0);
    expect(selection.End().GetNode()).toBe(end);
    expect(selection.End().GetContentIndex()).toBe(end.Len());
    fireEvent.change(navigator.getByRole("combobox", { name: "Navigate By" }), {
      target: { value: SwNavigationElement.Section },
    });
    fireEvent.click(navigator.getByRole("button", { name: "Next section" }));
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(next);
    fireEvent.click(navigator.getByRole("button", { name: "Previous section" }));
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(first);
  } finally {
    cleanup();
    view.SetMoveType(oldType);
    session.Close();
  }
});
