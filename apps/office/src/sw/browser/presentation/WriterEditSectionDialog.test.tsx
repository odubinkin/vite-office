/** @fileoverview Exercises native Edit Sections commands through the Writer dialog lifecycle. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxInt16Item } from "../../../svl/inc/intitem";
import { RES_BREAK } from "../../inc/hintids";
import { SwPosition } from "../../source/core/crsr/pam";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("opens the selected Section1 from the pinned tdf146605 ODT", /** Exercises the exact section tree and selected name from the original fixture. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  try {
    const bytes = readFileSync(
      "../../vendor/libreoffice-reference/sw/qa/uitest/data/tdf146605.odt",
    );
    await session.docShell.Load(new Uint8Array(bytes), session.docShell.GetDocumentState());
    render(<WriterWorkbench view={session.view} isActive />);
    act(
      /** Dispatches the native EditRegion slot. @returns Nothing. */ () => {
        expect(session.view.Execute(WRITER_COMMAND_IDS.editRegion).status).toBe("executed");
      },
    );
    const dialog = within(await screen.findByRole("dialog", { name: "Edit Sections" }));
    const tree = within(dialog.getByRole("tree", { name: "Section" }));
    expect(tree.getAllByRole("treeitem")).toHaveLength(1);
    expect(tree.getByRole("treeitem", { name: "Section1" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(dialog.getByRole("textbox", { name: "Section name" })).toHaveValue("Section1");
    expect(dialog.getByRole("checkbox", { name: "Hide" })).not.toBeChecked();
    fireEvent.click(dialog.getByRole("button", { name: "Options…" }));
    const options = within(screen.getByRole("dialog", { name: "Options" }));
    expect(options.getByRole("spinbutton", { name: "Before section" })).toBeVisible();
    expect(options.getByRole("tab", { name: "Background" })).toBeEnabled();
    fireEvent.click(options.getByRole("button", { name: "Cancel" }));
    fireEvent.change(dialog.getByRole("textbox", { name: "Section name" }), {
      target: { value: "Discarded rename" },
    });
    fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog", { name: "Edit Sections" })).toBeNull();
    expect(
      session.view
        .GetWrtShell()
        .GetDoc()
        .GetNodes()
        .entries()
        .some(
          /** Verifies that the original section survives cancellation. @param node - Document node. @returns Whether it retains the fixture name. */
          (node) => node.GetSectionNode()?.GetSection().GetFormat().GetName() === "Section1",
        ),
    ).toBe(true);
  } finally {
    cleanup();
    session.Close();
  }
});

it("navigates to the named section and applies dialog drafts in one undo action", /** Mounts the native Navigator command and stages edits across multiple section rows. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const outside = doc.paragraphs[0];
  assert(outside);
  outside.SetText("Outside");
  const first = doc.nodes.MakeTextNode();
  first.SetText("First");
  const second = doc.nodes.MakeTextNode();
  second.SetText("Second");
  const nested = doc.nodes.InsertTextSection(
    second,
    new SwSectionData(SectionType.Content, "Nested"),
    undefined,
    second,
  );
  const parent = doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Parent"),
    undefined,
    nested,
  );
  const third = doc.nodes.MakeTextNode();
  third.SetText("Retained text");
  doc.nodes.InsertTextSection(
    third,
    new SwSectionData(SectionType.Content, "Remove me"),
    undefined,
    third,
  );
  try {
    view.ToggleNavigator();
    render(<WriterWorkbench view={view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const category = navigator.getByRole("treeitem", { name: "Sections" });
    if (category.getAttribute("aria-expanded") === "false") fireEvent.click(category);
    fireEvent.contextMenu(navigator.getByRole("treeitem", { name: "Nested" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit…" }));
    const dialog = within(await screen.findByRole("dialog", { name: "Edit Sections" }));
    expect(dialog.getByRole("treeitem", { name: "Nested" })).toHaveAttribute("aria-level", "2");
    fireEvent.keyDown(dialog.getByRole("treeitem", { name: "Nested" }), { key: "ArrowDown" });
    const next = dialog.getByRole("treeitem", { name: "Remove me" });
    expect(next).toHaveFocus();
    expect(next).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(next, { key: "ArrowUp" });
    const name = dialog.getByRole("textbox", { name: "Section name" });
    expect(name).toHaveValue("Nested");
    fireEvent.change(name, { target: { value: "" } });
    expect(dialog.getByRole("button", { name: "OK" })).toBeDisabled();
    fireEvent.change(name, { target: { value: "Renamed" } });
    fireEvent.click(dialog.getByRole("checkbox", { name: "Hide" }));
    fireEvent.change(dialog.getByRole("textbox", { name: "With Condition" }), {
      target: { value: "1 == 1" },
    });
    fireEvent.click(dialog.getByRole("treeitem", { name: "Parent" }), { ctrlKey: true });
    expect(dialog.getByRole("checkbox", { name: "Hide" })).toBePartiallyChecked();
    fireEvent.click(dialog.getByRole("checkbox", { name: "Protect" }));
    fireEvent.click(dialog.getByRole("treeitem", { name: "Remove me" }));
    fireEvent.click(dialog.getByRole("button", { name: "Remove" }));
    expect(dialog.queryByRole("treeitem", { name: "Remove me" })).toBeNull();
    expect(nested.GetSection().GetSectionData().name).toBe("Nested");
    expect(third.FindSectionNode()).not.toBeNull();
    fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    await waitFor(
      /** Waits for the native request to commit the undo group. @returns Nothing. */ () =>
        expect(third.FindSectionNode()).toBeNull(),
    );
    expect(nested.GetSection().GetFormat().GetName()).toBe("Renamed");
    expect(nested.GetSection().GetSectionData().condition).toBe("1 == 1");
    expect(second.IsInHiddenSection()).toBe(true);
    expect(parent.GetSection().IsProtect()).toBe(true);
    expect(nested.GetSection().IsProtect()).toBe(true);
    expect(third.GetText()).toBe("Retained text");
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Replays all accepted section edits together. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(nested.GetSection().GetFormat().GetName()).toBe("Nested");
    expect(second.IsInHiddenSection()).toBe(false);
    expect(parent.GetSection().IsProtect()).toBe(false);
    expect(third.FindSectionNode()?.GetSection().GetFormat().GetName()).toBe("Remove me");
  } finally {
    cleanup();
    session.Close();
  }
});

it("hides and shows the section page from the tdf140863 edit flow", /** Ports section visibility and pagination over the native Writer layout. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("Page one");
  const second = doc.nodes.MakeTextNode();
  second.SetText("Page two");
  const pageBreak = new SfxInt16Item(RES_BREAK, 4);
  second.SetAttr(pageBreak);
  pageBreak.Dispose();
  doc.nodes.InsertTextSection(
    second,
    new SwSectionData(SectionType.Content, "Section1"),
    undefined,
    second,
  );
  const point = new SwPosition(second, 0);
  shell.SetCursor(point);
  point.Dispose();
  try {
    render(<WriterWorkbench view={view} isActive />);
    expect(view.GetNavigator().GetPageState().count).toBe(2);
    for (const visible of [false, true]) {
      act(
        /** Invokes the native current-section edit command. @returns Nothing. */ () => {
          const command = visible
            ? WRITER_COMMAND_IDS.editRegion
            : WRITER_COMMAND_IDS.editCurrentRegion;
          expect(view.Execute(command).status).toBe("executed");
        },
      );
      const dialog = within(await screen.findByRole("dialog", { name: "Edit Sections" }));
      const hide = dialog.getByRole("checkbox", { name: "Hide" });
      expect(hide).toHaveProperty("checked", visible);
      fireEvent.click(hide);
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      await waitFor(
        /** Verifies that layout follows the section visibility update. @returns Nothing. */ () =>
          expect(view.GetNavigator().GetPageState().count).toBe(visible ? 2 : 1),
      );
      expect(second.IsInHiddenSection()).toBe(!visible);
    }
  } finally {
    cleanup();
    session.Close();
  }
});

it("uses the pinned multi-selection comparison order for section flags", /** Pins the first-to-last flag result and cumulative condition comparison. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const doc = view.GetWrtShell().GetDoc();
  try {
    for (const [name, hidden, condition] of [
      ["First", true, "1"],
      ["Middle", false, "0"],
      ["Last", true, "1"],
    ] as const) {
      const text = doc.nodes.MakeTextNode();
      const data = new SwSectionData(SectionType.Content, name);
      data.hidden = hidden;
      data.condition = condition;
      const section = doc.nodes.InsertTextSection(text, data, undefined, text);
      section.GetSection().SetProtect(hidden);
    }
    render(<WriterWorkbench view={view} isActive />);
    act(
      /** Opens the original section editor with the first section selected. @returns Nothing. */
      () => expect(view.Execute(WRITER_COMMAND_IDS.editRegion).status).toBe("executed"),
    );
    const dialog = within(await screen.findByRole("dialog", { name: "Edit Sections" }));
    fireEvent.click(dialog.getByRole("treeitem", { name: "Last" }), { shiftKey: true });
    expect(dialog.getByRole("checkbox", { name: "Hide" })).toBeChecked();
    expect(dialog.getByRole("checkbox", { name: "Protect" })).toBeChecked();
    expect(dialog.getByRole("textbox", { name: "With Condition" })).toBeDisabled();
  } finally {
    cleanup();
    session.Close();
  }
});
