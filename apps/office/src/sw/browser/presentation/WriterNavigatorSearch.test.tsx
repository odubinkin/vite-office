/** @fileoverview Tests the existing Writer search commands against the mounted Navigator. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SvxSearchCmd } from "../../../svl/inc/srchitem";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwFormatField } from "../../inc/fmtfld";
import { SwTextField } from "../../inc/txtfld";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwPostItField, SwPostItFieldType } from "../../source/core/fields/docufld";
import { SwNavigationElement } from "../../source/uibase/ribbar/workctrl";
import { createWriterDocumentSession } from "../composition/writer-module";
import { SEARCH_OPTIONS_KEY } from "../storage/writer-search-options-store";
import { WriterWorkbench } from "./writer-view";

it("selects the headings that own Find All ranges, including collapsed descendants", /** Checks the search ring, retained outline identity and root-specific selection. @returns Completion of browser focus handling. */ async () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const document = shell.GetDoc();
  const parent = document.paragraphs[0];
  assert(parent);
  parent.SetText("Parent");
  parent.SetAttrOutlineLevel(1);
  document.nodes.MakeTextNode("Child").SetAttrOutlineLevel(2);
  document.nodes.MakeTextNode("needle needle");
  document.nodes.MakeTextNode("Second").SetAttrOutlineLevel(1);
  document.nodes.MakeTextNode("needle");
  document.nodes.MakeTextNode("Untouched").SetAttrOutlineLevel(1);
  view.GetNavigator().SetRootType("outline");
  view.ToggleNavigator();
  const workbench = render(<WriterWorkbench view={view} isActive />);
  try {
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const parentRow = navigator.getByRole("treeitem", { name: "Parent" });
    fireEvent.click(parentRow);
    fireEvent.keyDown(parentRow, { key: "ArrowLeft" });
    expect(navigator.queryByRole("treeitem", { name: "Child" })).toBeNull();

    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.change(dialog.getByLabelText("Find"), { target: { value: "needle" } });
    const findAll = dialog.getByRole("button", { name: "Find All" });
    findAll.focus();
    const editor = workbench.container.querySelector<HTMLElement>("[data-writer-editing-host]");
    const selection = window.getSelection();
    assert(editor && selection);
    const setBaseAndExtent = selection.setBaseAndExtent.bind(selection);
    const projection = vi.spyOn(selection, "setBaseAndExtent").mockImplementationOnce(
      /** Reproduces Chromium focusing the editing host when projecting a range. @param endpoints - Native selection endpoints. @returns Nothing. */ (
        ...endpoints
      ) => {
        setBaseAndExtent(...endpoints);
        editor.focus();
      },
    );
    try {
      await act(
        /** Runs the first selection projection and settles its focus events. @returns Completion of the focus check. */ async () => {
          fireEvent.click(findAll);
          await Promise.resolve();
        },
      );
      expect(projection).toHaveBeenCalled();
      expect(findAll).toHaveFocus();
    } finally {
      projection.mockRestore();
    }
    expect([...shell.GetCursor().GetRingContainer()]).toHaveLength(3);
    expect(navigator.getByRole("treeitem", { name: "Child" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(navigator.getByRole("treeitem", { name: "Second" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(navigator.getByRole("treeitem", { name: "Untouched" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    expect(parentRow).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(navigator.getByRole("button", { name: "Content Navigation View" }));
    fireEvent.click(navigator.getByRole("treeitem", { name: "Untouched" }));
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect(navigator.queryAllByRole("treeitem", { selected: true })).toHaveLength(0);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("keeps the matched comment active when Navigator repeats the text search", /** Checks focus and selection through the native Navigator arrow. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  shell.Insert("Document text");
  const node = shell.GetActiveParagraph();
  const field = new SwPostItField(SwPostItFieldType.Get(node.GetDoc()), {
    author: "Ada",
    initials: "A",
    text: "target between target",
    name: "navigator-search",
    dateTime: new DateTime(DateTime.EMPTY),
  });
  const format = new SwFormatField(field);
  field.Dispose();
  expect(node.InsertHint(new SwTextField(format, 4))).toBe(true);
  const origin = new SwPosition(node, 0);
  shell.SetCursor(origin);
  origin.Dispose();
  view.ToggleNavigator();
  view.SetMoveType(SwNavigationElement.RepeatSearch);
  const workbench = render(<WriterWorkbench view={view} isActive />);
  try {
    const search = view.GetSearch();
    act(
      /** Establishes the first match via the existing Writer search owner. @returns Nothing. */ () => {
        expect(
          search.ExecSearch(
            { ...search.GetSearchItem(), search: "target", searchInNotes: true },
            SvxSearchCmd.FIND,
          ).matches,
        ).toBe(1);
      },
    );
    const next = screen.getByRole("button", { name: "Continue search forward" });
    fireEvent.click(next);
    expect(view.GetPostItMgr().GetActiveField()).toBe(format);
    expect(screen.getByRole("textbox", { name: "Comment — Ada" })).toHaveFocus();
    const selection = view.GetPostItMgr().GetActiveSidebarWin()?.view.getImpl().GetEditSelection();
    expect(selection?.Min().GetIndex()).toBe(15);
    expect(document.getSelection()?.toString()).toBe("target");
  } finally {
    workbench.unmount();
    view.SetMoveType(SwNavigationElement.Page);
    session.Close();
  }
});
