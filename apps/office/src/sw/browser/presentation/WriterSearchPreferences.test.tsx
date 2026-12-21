/** @fileoverview Tests the config-backed Writer search lifecycle. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { FontStrikeout } from "../../../tools/inc/fontenum";
import { getWriterSlotId } from "../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { SwFormatField } from "../../inc/fmtfld";
import { CH_TXT_ATR_FIELDSTART, CH_TXT_ATR_FIELDEND, RES_TXTATR_FIELD } from "../../inc/hintids";
import { SwTextField } from "../../inc/txtfld";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwDropDownField } from "../../source/core/fields/flddropdown";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { createWriterDocumentSession } from "../composition/writer-module";
import {
  REMEMBERED_SEARCHES_KEY,
  SEARCH_OPTIONS_KEY,
  WriterSearchOptionsStore,
} from "../storage/writer-search-options-store";
import { WriterWorkbench } from "./writer-view";

it("commits CTL changes immediately and restores close-time settings in a new Writer session", /** Tests the source dialog's two configuration commit points. @returns Nothing. */ () => {
  const previous = localStorage.getItem(SEARCH_OPTIONS_KEY);
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.click(dialog.getByText("Other options"));
    const diacritics = dialog.getByRole("checkbox", { name: "Diacritic-sensitive" });
    expect(diacritics).toBeChecked();
    fireEvent.click(diacritics);
    const storage = new WriterSearchOptionsStore(localStorage);
    expect(storage.GetProperties().IsIgnoreDiacritics_CTL).toBe(true);
    fireEvent.click(dialog.getByRole("checkbox", { name: "Whole words only" }));
    expect(storage.GetProperties().IsWholeWordsOnly).toBe(false);
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    expect(storage.GetProperties().IsWholeWordsOnly).toBe(true);
    const reopened = createWriterDocumentSession();
    try {
      expect(reopened.view.GetSearch().GetSearchItem()).toMatchObject({
        matchDiacritics: false,
        wholeWords: true,
      });
    } finally {
      reopened.Close();
    }
  } finally {
    workbench.unmount();
    session.Close();
    if (previous === null) localStorage.removeItem(SEARCH_OPTIONS_KEY);
    else localStorage.setItem(SEARCH_OPTIONS_KEY, previous);
  }
});

it("retains separate application histories and applies the configured dialog limit on reopening", /** Exercises native Remember and Close from both browser search surfaces. @returns Nothing. */ () => {
  const previous = localStorage.getItem(REMEMBERED_SEARCHES_KEY);
  localStorage.setItem(REMEMBERED_SEARCHES_KEY, "3");
  const first = createWriterDocumentSession();
  const firstWorkbench = render(<WriterWorkbench isActive view={first.view} />);
  try {
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const bar = within(screen.getByRole("toolbar", { name: "Find" }));
    const find = bar.getByRole<HTMLInputElement>("combobox", { name: "Find" });
    for (const value of ["alpha", "beta", "gamma", "delta"]) {
      fireEvent.change(find, { target: { value } });
      fireEvent.keyDown(find, { key: "Enter" });
    }
    expect(Array.from(find.list?.options ?? [], optionValue)).toEqual(["delta", "gamma", "beta"]);
    fireEvent.click(bar.getByRole("button", { name: "Close Find Bar" }));

    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    const search = dialog.getByRole<HTMLInputElement>("combobox", { name: "Find" });
    const replace = dialog.getByRole<HTMLInputElement>("combobox", { name: "Replace with" });
    for (const value of ["apple", "banana", "apple", "cherry"]) {
      fireEvent.change(search, { target: { value } });
      fireEvent.click(dialog.getByRole("button", { name: "Find Next" }));
    }
    fireEvent.change(replace, { target: { value: "pear" } });
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    firstWorkbench.unmount();
    first.Close();

    localStorage.setItem(REMEMBERED_SEARCHES_KEY, "2");
    const second = createWriterDocumentSession();
    const secondWorkbench = render(<WriterWorkbench isActive view={second.view} />);
    try {
      fireEvent.keyDown(window, { key: "h", ctrlKey: true });
      const reopened = within(screen.getByRole("dialog", { name: "Find and Replace" }));
      const reopenedSearch = reopened.getByRole<HTMLInputElement>("combobox", { name: "Find" });
      const reopenedReplace = reopened.getByRole<HTMLInputElement>("combobox", {
        name: "Replace with",
      });
      expect(reopenedSearch).toHaveValue("cherry");
      expect(reopenedReplace).toHaveValue("pear");
      expect(Array.from(reopenedSearch.list?.options ?? [], optionValue)).toEqual([
        "cherry",
        "apple",
      ]);
      expect(Array.from(reopenedReplace.list?.options ?? [], optionValue)).toEqual(["pear"]);
      fireEvent.click(reopened.getByRole("button", { name: "Close" }));

      fireEvent.keyDown(window, { key: "f", ctrlKey: true });
      const reopenedBar = within(screen.getByRole("toolbar", { name: "Find" }));
      const barField = reopenedBar.getByRole<HTMLInputElement>("combobox", { name: "Find" });
      expect(Array.from(barField.list?.options ?? [], optionValue)).toEqual([
        "delta",
        "gamma",
        "beta",
      ]);
      fireEvent.change(barField, { target: { value: "epsilon" } });
      fireEvent.keyDown(barField, { key: "Enter" });
      expect(Array.from(barField.list?.options ?? [], optionValue)).toEqual([
        "epsilon",
        "delta",
        "beta",
      ]);
    } finally {
      secondWorkbench.unmount();
      second.Close();
    }
  } finally {
    firstWorkbench.unmount();
    first.Close();
    if (previous === null) localStorage.removeItem(REMEMBERED_SEARCHES_KEY);
    else localStorage.setItem(REMEMBERED_SEARCHES_KEY, previous);
  }
});

/** Reads the value stored in a recent-search option. @param option - Datalist entry. @returns Recent search text. */
function optionValue(option: HTMLOptionElement): string {
  return option.value;
}

it("does not reuse Find Previous or the persisted direction as a new dialog's Replace direction", /** Checks the direction initialized by the native modeless dialog controller. @returns Nothing. */ () => {
  const previous = localStorage.getItem(SEARCH_OPTIONS_KEY);
  localStorage.setItem(SEARCH_OPTIONS_KEY, JSON.stringify({ IsBackwards: true }));
  const session = createWriterDocumentSession();
  session.view.GetWrtShell().Insert("target target");
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    fireEvent.change(toolbar.getByRole("combobox", { name: "Find" }), {
      target: { value: "target" },
    });
    fireEvent.click(toolbar.getByRole("button", { name: "Find Previous" }));
    expect(session.view.GetSearch().StateSearch().backward).toBe(true);
    fireEvent.click(toolbar.getByRole("button", { name: "Close Find Bar" }));

    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    const options = dialog.getByText("Other options").closest("details");
    if (!options?.open) fireEvent.click(dialog.getByText("Other options"));
    expect(dialog.getByRole("checkbox", { name: "Replace backwards" })).not.toBeChecked();
    expect(new WriterSearchOptionsStore(localStorage).GetProperties().IsBackwards).toBe(true);
  } finally {
    workbench.unmount();
    session.Close();
    if (previous === null) localStorage.removeItem(SEARCH_OPTIONS_KEY);
    else localStorage.setItem(SEARCH_OPTIONS_KEY, previous);
  }
});

it("selects the document seed in the Find Bar when reopening it", /** Ports the toolbar Close and reselection sequence from tdf136941. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  shell.Insert("Hello World");
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    fireEvent.change(toolbar.getByRole("combobox", { name: "Find" }), {
      target: { value: "Hello" },
    });
    fireEvent.click(toolbar.getByRole("button", { name: "Find Next" }));
    fireEvent.click(toolbar.getByRole("button", { name: "Close Find Bar" }));
    expect(screen.queryByRole("toolbar", { name: "Find" })).toBeNull();
    expect(shell.GetSelText()).toBe("Hello");

    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const reopened = within(screen.getByRole("toolbar", { name: "Find" }));
    const find = reopened.getByRole<HTMLInputElement>("combobox", { name: "Find" });
    expect(find).toHaveFocus();
    expect(find.value.slice(find.selectionStart ?? 0, find.selectionEnd ?? 0)).toBe("Hello");
    fireEvent.change(find, { target: { value: "World" } });
    fireEvent.click(reopened.getByRole("button", { name: "Find Next" }));
    fireEvent.click(reopened.getByRole("button", { name: "Close Find Bar" }));
    expect(shell.GetSelText()).toBe("World");
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("keeps the Find Bar caret after Find All and clears the document ring on a miss", /** Ports the repeated toolbar Find All sequence from tdf138232. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  shell.Insert("Hello");
  shell.SplitNode();
  shell.Insert("Hello");
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    const find = toolbar.getByRole<HTMLInputElement>("combobox", { name: "Find" });
    const findAll = toolbar.getByRole("button", { name: "Find All" });
    fireEvent.change(find, { target: { value: "Hello" } });
    find.setSelectionRange(5, 5);
    findAll.focus();
    fireEvent.click(findAll);
    expect(find).toHaveFocus();
    expect(find.selectionStart).toBe(5);
    expect(find.selectionEnd).toBe(5);
    expect(session.view.GetSearch().GetFindBarSeed()).toBe("HelloHello");

    fireEvent.change(find, { target: { value: "HelloWorld" } });
    fireEvent.click(findAll);
    expect(shell.GetCursor().HasMark()).toBe(false);
    expect(shell.GetCursor().IsMultiSelection()).toBe(false);
    expect(toolbar.getByRole("status")).toHaveTextContent("Search key not found");
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("seeds from the displayed field and finds surrounding text through the native model", /** Checks real model offsets after Writer field delimiters. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const node = shell.GetActiveParagraph();
  node.SetText("Before " + CH_TXT_ATR_FIELDSTART + CH_TXT_ATR_FIELDEND + " after");
  const field = new SwDropDownField(
    node.GetDoc().getIDocumentFieldsAccess().GetDropDownFieldType(),
    {
      items: ["draft", "reviewed"],
      selectedItem: "reviewed",
      name: "Status",
      help: "",
      toolTip: "",
    },
  );
  assert(node.InsertHint(new SwTextField(new SwFormatField(field, RES_TXTATR_FIELD), 8)));
  const start = new SwPosition(node, 0);
  const end = new SwPosition(node, node.Len());
  shell.SetPaM(end, start);
  start.Dispose();
  end.Dispose();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    expect(toolbar.getByRole("combobox", { name: "Find" })).toHaveValue("Before reviewed after");
    fireEvent.click(toolbar.getByRole("button", { name: "Close Find Bar" }));
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    expect(dialog.getByRole("combobox", { name: "Find" })).toHaveValue("Before reviewed after");
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(0);
    expect(shell.GetCursor().End().GetContentIndex()).toBe(node.Len());
    const query = dialog.getByRole("combobox", { name: "Find" });
    const findAll = dialog.getByRole("button", { name: "Find All" });
    fireEvent.change(query, { target: { value: "reviewed" } });
    fireEvent.click(findAll);
    expect(dialog.getByRole("status")).toHaveTextContent("Search key not found");

    fireEvent.change(query, { target: { value: "after" } });
    fireEvent.click(findAll);
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(node.Len() - 5);
    expect(shell.GetCursor().End().GetContentIndex()).toBe(node.Len());
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("opens the Find Bar with the visible selection from the pinned tdf158277 document", /** Ports Select All and Ctrl+F after a real Writer ODT load. @returns Completion. */ async () => {
  const fixture = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/uitest/data/tdf158277.fodt",
    "utf8",
  );
  const root = fixture.match(/<office:document [^>]*>/u)?.[0];
  const settings = fixture.match(/<office:settings>[\s\S]*?<\/office:settings>/u)?.[0];
  assert(root && settings);
  const { document } = importWriterXml(
    undefined,
    fixture.replaceAll("office:document", "office:document-content"),
    { title: "tdf158277" },
    undefined,
    {
      settingsXml:
        root.replace("office:document", "office:document-settings") +
        settings +
        "</office:document-settings>",
    },
  );
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    await act(
      /** Loads the saved view setting through the Writer Open path. @returns Completion. */ async () => {
        const metadata = session.docShell.GetDocumentState();
        await session.docShell.Open(await writeOdtDocument(document, metadata), metadata);
        session.view.GetWrtShell().SelectAll();
      },
    );
    const editor = screen.getByRole("textbox", { name: "Writer document text" });
    expect(editor).toHaveTextContent(/^This is visible$/u);
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    const search = toolbar.getByRole("combobox", { name: "Find" });
    expect(search).toHaveValue("This is visible");
    fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
    expect(toolbar.getByRole("status")).toHaveTextContent("One match found.");
    fireEvent.change(search, { target: { value: "not" } });
    fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
    expect(toolbar.getByRole("status")).toHaveTextContent("Search key not found");

    const opened = session.docShell.GetDoc();
    const generation = session.docShell.GetContentGeneration();
    const history = opened.GetUndoManager().GetUndoActionCount();
    const command = WRITER_COMMAND_IDS.showTrackedChanges;
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const changes = screen.getByRole("menuitem", { name: "Track Changes" });
    changes.focus();
    fireEvent.keyDown(changes, { key: "ArrowRight" });
    const show = screen.getByRole("menuitemcheckbox", { name: "Show Tracked Changes" });
    expect(show).toHaveAttribute("aria-checked", "false");
    fireEvent.click(show);
    expect(session.view.QueryState(command)).toMatchObject({ checked: true, enabled: true });
    expect(editor).toHaveTextContent(/^This is not visible$/u);
    expect(
      editor.querySelector(`[data-native-strikeout="${FontStrikeout.STRIKEOUT_SINGLE}"]`),
    ).toHaveTextContent("not");
    fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
    expect(toolbar.getByRole("status")).toHaveTextContent("One match found.");
    expect(window.getSelection()?.toString()).toBe("not");

    expect(session.docShell.GetContentGeneration()).toBe(generation);
    expect(opened.GetUndoManager().GetUndoActionCount()).toBe(history);
    const metadata = session.docShell.GetDocumentState();
    const shown = await writeOdtDocument(opened, metadata);
    const generationAfterExport = session.docShell.GetContentGeneration();
    const slot = getWriterSlotId(command);
    act(
      /** Dispatches the explicit native bool instead of the menu toggle. @returns Nothing. */ () => {
        const request = new SfxRequest(slot, [new SfxBoolItem(slot, false)]);
        session.view.GetViewFrame().GetDispatcher().ExecuteRequest(request);
      },
    );
    expect(editor).toHaveTextContent(/^This is visible$/u);
    expect(session.view.QueryState(command).checked).toBe(false);
    expect(session.docShell.GetContentGeneration()).toBe(generationAfterExport);
    expect(opened.GetUndoManager().GetUndoActionCount()).toBe(history);
    await act(
      /** Checks the visible option on the normal Writer open route. @returns Completion. */ async () => {
        await session.docShell.Open(shown, metadata);
      },
    );
    expect(session.view.QueryState(command).checked).toBe(true);
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
      /^This is not visible$/u,
    );
  } finally {
    workbench.unmount();
    session.Close();
    document.Dispose();
  }
});

it("selects across a tracked deletion joining body paragraphs", /** Exercises both directions of the browser coordinate adapter. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const doc = session.docShell.GetDoc();
  const first = doc.paragraphs[0];
  assert(first);
  first.SetText("A😀foo hidden");
  doc.nodes.MakeTextNode("hidden middle");
  const last = doc.nodes.MakeTextNode("hidden bar Z");
  const start = new SwPosition(first, 6);
  const end = new SwPosition(last, 7);
  const data = new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, "");
  const access = doc.GetIDocumentRedlineAccess();
  access.GetRedlineTable().Insert(new SwRangeRedline(data, end, start));
  start.Dispose();
  end.Dispose();
  access.SetHideRedlines(true);
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const editor = screen.getByRole("textbox", { name: "Writer document text" });
    expect(editor).toHaveTextContent(/^A😀foobar Z$/u);
    expect(screen.queryByRole("textbox", { name: "Writer paragraph 2" })).toBeNull();
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
    fireEvent.change(toolbar.getByRole("combobox", { name: "Find" }), {
      target: { value: "foobar" },
    });
    fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
    expect(toolbar.getByRole("status")).toHaveTextContent("One match found.");
    expect(window.getSelection()?.toString()).toBe("foobar");

    const host = editor.closest<HTMLElement>("[data-writer-editing-host]");
    assert(host);
    host.focus();
    const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
    const prefix = walker.nextNode();
    const suffix = walker.nextNode();
    assert(prefix && suffix);
    window.getSelection()?.setBaseAndExtent(suffix, 4, prefix, 3);
    fireEvent(document, new Event("selectionchange"));
    const cursor = session.view.GetWrtShell().GetCursor();
    expect(cursor.GetPoint().GetNodeIndex()).toBe(first.GetIndex());
    expect(cursor.GetPoint().GetContentIndex()).toBe(3);
    expect(cursor.GetMark().GetNodeIndex()).toBe(last.GetIndex());
    expect(cursor.GetMark().GetContentIndex()).toBe(11);

    act(
      /** Types in the visible suffix of the original last paragraph. @returns Nothing. */ () => {
        window.getSelection()?.setBaseAndExtent(suffix, 2, suffix, 2);
        host.dispatchEvent(
          new InputEvent("beforeinput", {
            inputType: "insertText",
            data: "!",
            bubbles: true,
            cancelable: true,
          }),
        );
      },
    );
    expect(first.GetText()).toBe("A😀foo hidden");
    expect(last.GetText()).toBe("hidden ba!r Z");
    expect(editor).toHaveTextContent(/^A😀fooba!r Z$/u);

    const show = WRITER_COMMAND_IDS.showTrackedChanges;
    act(
      /** Reveals the three original model paragraphs again. @returns Nothing. */ () => {
        expect(session.view.Execute(show).status).toBe("executed");
      },
    );
    expect(editor).toHaveTextContent(/^A😀foo hidden$/u);
    expect(screen.getByRole("textbox", { name: "Writer paragraph 2" })).toHaveTextContent(
      "hidden middle",
    );
    expect(screen.getByRole("textbox", { name: "Writer paragraph 3" })).toHaveTextContent(
      "hidden ba!r Z",
    );
    act(
      /** Rebuilds the merged frame from the untouched native redline ranges. @returns Nothing. */ () => {
        expect(session.view.Execute(show).status).toBe("executed");
      },
    );
    expect(editor).toHaveTextContent(/^A😀fooba!r Z$/u);
    expect(screen.queryByRole("textbox", { name: "Writer paragraph 2" })).toBeNull();
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it.each(["Replace", "Replace All"])(
  "uses visible regex groups and restores covered tracked deletions with %s",
  /** Exercises the native modeless command and undo history. @param command - Replacement button. @returns Nothing. */ (
    command,
  ) => {
    const session = createWriterDocumentSession();
    const doc = session.docShell.GetDoc();
    const first = doc.paragraphs[0];
    assert(first);
    first.SetText("Afoo hidden");
    const middle = doc.nodes.MakeTextNode("hidden middle");
    const last = doc.nodes.MakeTextNode("hidden bXXar Z");
    const access = doc.GetIDocumentRedlineAccess();
    const table = access.GetRedlineTable();
    const start = new SwPosition(first, 4);
    const end = new SwPosition(last, 7);
    const inlineStart = new SwPosition(last, 8);
    const inlineEnd = new SwPosition(last, 10);
    const cross = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, "Join"),
      end,
      start,
    );
    const inline = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, "Inline"),
      inlineEnd,
      inlineStart,
    );
    table.Insert(cross);
    table.Insert(inline);
    for (const position of [start, end, inlineStart, inlineEnd]) position.Dispose();
    access.SetHideRedlines(true);
    doc.GetUndoManager().Clear();
    const workbench = render(<WriterWorkbench isActive view={session.view} />);
    try {
      const editor = screen.getByRole("textbox", { name: "Writer document text" });
      expect(editor).toHaveTextContent(/^Afoobar Z$/u);
      fireEvent.keyDown(window, { key: "h", ctrlKey: true });
      const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
      fireEvent.click(dialog.getByRole("checkbox", { name: "Regular expressions" }));
      fireEvent.change(dialog.getByLabelText("Find", { exact: true }), {
        target: { value: "(foo)(bar)" },
      });
      fireEvent.change(dialog.getByLabelText("Replace with", { exact: true }), {
        target: { value: "$2-$1" },
      });
      if (command === "Replace") fireEvent.click(dialog.getByRole("button", { name: "Find Next" }));
      fireEvent.click(dialog.getByRole("button", { name: command }));
      expect(editor).toHaveTextContent(/^Abar-foo Z$/u);
      expect(table.entries()).toHaveLength(0);
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      const shell = session.view.GetWrtShell();
      for (let cycle = 0; cycle < 2; cycle++) {
        act(
          /** Restores accepted changes and their original contents. @returns Nothing. */ () => {
            expect(shell.Undo()).toBe(true);
          },
        );
        expect(
          doc.paragraphs.map(
            /** Reads underlying saved strings. @param node - Original paragraph. @returns Model text. */ (
              node,
            ) => node.GetText(),
          ),
        ).toEqual(["Afoo hidden", "hidden middle", "hidden bXXar Z"]);
        expect(table.entries()).toEqual([cross, inline]);
        expect(cross.Start().GetNodeIndex()).toBe(first.GetIndex());
        expect(cross.End().GetNodeIndex()).toBe(last.GetIndex());
        expect(inline.Start().GetNodeIndex()).toBe(last.GetIndex());
        expect(inline.Start().GetContentIndex()).toBe(8);
        expect(inline.End().GetContentIndex()).toBe(10);
        expect(middle.GetText()).toBe("hidden middle");
        expect(editor).toHaveTextContent(/^Afoobar Z$/u);
        act(
          /** Reapplies the complete replacement. @returns Nothing. */ () => {
            expect(shell.Redo()).toBe(true);
          },
        );
        expect(table.entries()).toHaveLength(0);
        expect(editor).toHaveTextContent(/^Abar-foo Z$/u);
      }
    } finally {
      workbench.unmount();
      session.Close();
    }
  },
);

it("renders the Find Bar image commands and retains the native Find All text", /** Verifies command labels and activation in the mounted toolbar. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  session.view.GetWrtShell().Insert("needle needle");
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "f", ctrlKey: true });
    const bar = within(screen.getByRole("toolbar", { name: "Find" }));
    const field = bar.getByRole<HTMLInputElement>("combobox", { name: "Find" });
    fireEvent.change(field, { target: { value: "needle" } });
    for (const name of ["Close Find Bar", "Find Previous", "Find Next", "Find and Replace"]) {
      const button = bar.getByRole("button", { name });
      expect(button).toHaveAttribute("title", name);
      expect(button.textContent).toBe("");
      expect(button.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument();
    }
    expect(bar.getByRole("button", { name: "Find All" })).toHaveTextContent("Find All");
    field.setSelectionRange(2, 2);
    fireEvent.keyDown(field, { key: "F", ctrlKey: true, shiftKey: true });
    expect([field.selectionStart, field.selectionEnd]).toEqual([0, 6]);
    fireEvent.keyDown(field, { key: "F3" });
    expect(field).toHaveFocus();
    expect(session.view.GetWrtShell().GetCursor().HasMark()).toBe(true);
  } finally {
    workbench.unmount();
    session.Close();
  }
});
