/** @fileoverview Verifies native Writer Navigator mutations, selection and undo against the document model. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { CH_TXTATR_INWORD } from "../../inc/hintids";
import { SwPosition } from "../../source/core/crsr/pam";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { SwFormatRefMark, SwTextRefMark } from "../../source/core/txtnode/atrref";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("deletes a range reference from the Navigator and refreshes its field through undo and redo", /** Loads the pinned source field case and applies the original tree command. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  try {
    const bytes = readFileSync(
      "../../vendor/libreoffice-reference/sw/qa/core/txtnode/data/tdf157287.odt",
    );
    await session.docShell.Load(new Uint8Array(bytes), session.docShell.GetDocumentState());
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const ref = doc.GetRefMark("Summa")?.GetTextRefMark();
    const text = ref?.GetTextNode();
    assert(text);
    const original = text.GetText();
    const field = doc
      .GetNodes()
      .entries()
      .flatMap(
        /** Gets the connected field hints from the pinned document. @param node - Native model node. @returns Attached reference fields. */
        (node) => node.GetTextNode()?.GetpSwpHints()?.GetReferenceFields() ?? [],
      )[0]
      ?.GetAttr()
      .GetField();
    assert(field);
    expect(field.Expand()).toBe("30");
    view.ToggleNavigator();
    render(<WriterWorkbench view={view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const root = navigator.getByRole("treeitem", { name: "References" });
    if (root.getAttribute("aria-expanded") === "false") fireEvent.click(root);
    fireEvent.contextMenu(navigator.getByRole("treeitem", { name: "Summa" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete Reference" }));
    expect(doc.GetRefMark("Summa")).toBeUndefined();
    expect(text.GetText()).toBe(original);
    expect(field.Expand()).not.toBe("30");
    act(
      /** Replays the native mark undo. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(doc.GetRefMark("Summa")).toBeDefined();
    expect(field.Expand()).toBe("30");
    act(
      /** Replays deletion without losing text. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(doc.GetRefMark("Summa")).toBeUndefined();
    expect(text.GetText()).toBe(original);
  } finally {
    cleanup();
    session.Close();
  }
});

it("deletes point and range references together and restores them with one undo", /** Exercises native category deletion with shifting offsets. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const paragraph = doc.paragraphs[0];
  assert(paragraph);
  paragraph.SetText("alpha beta");
  paragraph.InsertHint(new SwTextRefMark(new SwFormatRefMark("point"), 0));
  paragraph.InsertHint(new SwTextRefMark(new SwFormatRefMark("range"), 7, 11));
  try {
    view.ToggleNavigator();
    render(<WriterWorkbench view={view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const category = navigator.getByRole("treeitem", { name: "References" });
    fireEvent.contextMenu(category);
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete All References" }));
    expect(paragraph.GetText()).toBe("alpha beta");
    expect(doc.GetRefMark("range")).toBeUndefined();
    expect(doc.GetRefMark("point")).toBeUndefined();
    act(
      /** Replays one grouped deletion. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(paragraph.GetText()).toBe(CH_TXTATR_INWORD + "alpha beta");
    expect(doc.GetRefMark("point")?.GetTextRefMark()?.GetStart()).toBe(0);
    expect(doc.GetRefMark("range")?.GetTextRefMark()?.GetStart()).toBe(7);
    act(
      /** Replays both removals in the original order. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(paragraph.GetText()).toBe("alpha beta");
    expect(doc.GetRefMark("range")).toBeUndefined();
  } finally {
    cleanup();
    session.Close();
  }
});

it("toggles section visibility and protection with cursor relocation and undo", /** Exercises the real Navigator context flags from an active section. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const outside = doc.paragraphs[0];
  assert(outside);
  outside.SetText("Visible paragraph");
  const inside = doc.nodes.MakeTextNode();
  inside.SetText("Editable paragraph");
  const section = doc.nodes
    .InsertTextSection(
      inside,
      new SwSectionData(SectionType.Content, "Named section"),
      undefined,
      inside,
    )
    .GetSection();
  try {
    view.ToggleNavigator();
    render(<WriterWorkbench view={view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const category = navigator.getByRole("treeitem", { name: "Sections" });
    if (category.getAttribute("aria-expanded") === "false") fireEvent.click(category);
    const row = navigator.getByRole("treeitem", { name: "Named section" });
    fireEvent.doubleClick(row);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(inside);
    fireEvent.contextMenu(row);
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Hide Section", checked: false }));
    expect(section.GetSectionData().hidden).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(outside);
    expect(row).toHaveAttribute("aria-disabled", "true");
    fireEvent.contextMenu(row);
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Hide Section", checked: true }));
    expect(section.GetSectionData().hidden).toBe(false);
    expect(row).not.toHaveAttribute("aria-disabled");
    fireEvent.contextMenu(row);
    fireEvent.click(
      screen.getByRole("menuitemcheckbox", { name: "Protect Section", checked: false }),
    );
    expect(section.IsProtect()).toBe(true);
    act(
      /** Attempts a native editor insertion while the section is protected. @returns Nothing. */ () => {
        const point = new SwPosition(inside, 0);
        shell.SetCursor(point);
        point.Dispose();
        expect(shell.Insert("Blocked")).toBe(false);
        expect(shell.DelRight()).toBe(false);
        expect(shell.GetTextShell().CanFormatCharacters()).toBe(false);
      },
    );
    expect(inside.GetText()).toBe("Editable paragraph");
    act(
      /** Restores the section's original direct attributes. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(section.IsProtect()).toBe(false);
    act(
      /** Replays the visibility actions through the native undo chain. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(section.GetSectionData().hidden).toBe(false);
    act(
      /** Replays the hide action from within its section. @returns Nothing. */ () => {
        const point = new SwPosition(inside, 0);
        shell.SetCursor(point);
        point.Dispose();
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(section.GetSectionData().hidden).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(outside);
  } finally {
    cleanup();
    session.Close();
  }
});

it("keeps a section visible when it contains the only text in its story", /** Checks the native empty-layout admission before creating history. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const tree = session.view.GetNavigator();
  const doc = session.view.GetWrtShell().GetDoc();
  const node = doc.paragraphs[0];
  assert(node);
  const region = doc.nodes.InsertTextSection(
    node,
    new SwSectionData(SectionType.Content, "Only section"),
    undefined,
    node,
  );
  try {
    const entry = tree
      .GetContents()
      .find(
        /** Locates ordinary sections. @param group - Navigator group. @returns Whether this is the section group. */ (
          group,
        ) => group.type === "section",
      )?.contents[0];
    assert(entry);
    expect(tree.ToggleRegionFlag(entry.id, "hidden")).toBe(false);
    expect(region.GetSection().GetSectionData().hidden).toBe(false);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    session.Close();
  }
});

it("keeps password-protected sections locked in the Navigator", /** Checks the existing protection flag remains intact when password validation is unavailable. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const tree = session.view.GetNavigator();
  const doc = session.view.GetWrtShell().GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  const data = new SwSectionData(SectionType.Content, "Locked section");
  data.password = new Uint8Array([1]);
  const section = doc.nodes.InsertTextSection(text, data, undefined, text).GetSection();
  section.SetProtect(true);
  try {
    const entry = tree
      .GetContents()
      .find(
        /** Locates the section group. @param group - Native category. @returns Whether it contains named sections. */ (
          group,
        ) => group.type === "section",
      )?.contents[0];
    assert(entry);
    expect(tree.GetRegionActions(entry.id)).toMatchObject({ protected: true, canProtect: false });
    expect(tree.ToggleRegionFlag(entry.id, "protected")).toBe(false);
    expect(section.IsProtect()).toBe(true);
  } finally {
    session.Close();
  }
});
