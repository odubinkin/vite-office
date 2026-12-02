/** @fileoverview Exercises native formatting search and replacement in the hidden redline layout. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import {
  FontLineStyle,
  SvxUnderlineItem,
  SvxWeightItem,
} from "../../../editeng/source/items/textitem";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { FontStrikeout, FontWeight } from "../../../tools/inc/fontenum";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { RES_CHRATR_UNDERLINE, RES_CHRATR_WEIGHT, RES_PARATR_REGISTER } from "../../inc/hintids";
import { SwFormatAnchor } from "../../inc/fmtanchr";
import { SwFormatFooter, SwFormatHeader } from "../../inc/fmthdft";
import { aFrameFormatSetRange } from "../../source/core/bastyp/init";
import { MakeFlySection } from "../../source/core/doc/doclay";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { SwRegisterItem } from "../../source/core/para/paratr";
import { SwAttrIter } from "../../source/core/text/itratr";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { createWriterDocumentSession } from "../composition/writer-module";
import { SEARCH_OPTIONS_KEY } from "../storage/writer-search-options-store";
import { WriterWorkbench } from "./writer-view";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { WriterViewStore } from "./writer-view-projection";

/** Adds a deletion with real registered endpoints. @param first - First text node. @param low - Initial model offset. @param last - Last text node. @param high - Final model offset. @returns Native tracked change. */
function deletion(first: SwTextNode, low: number, last: SwTextNode, high: number): SwRangeRedline {
  const access = first.GetDoc().GetIDocumentRedlineAccess();
  const start = new SwPosition(first, low);
  const end = new SwPosition(last, high);
  try {
    const change = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, ""),
      end,
      start,
    );
    access.GetRedlineTable().Insert(change);
    access.SetHideRedlines(true);
    return change;
  } finally {
    start.Dispose();
    end.Dispose();
  }
}

/** Opens the native modeless search dialog with its formatting controls. @returns Active dialog queries. */
function openSearch() {
  fireEvent.keyDown(window, { key: "h", ctrlKey: true });
  const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
  fireEvent.click(dialog.getByText("Other options"));
  return dialog;
}

/** Reads the effective native underline decoration at one original position. @param node - Original paragraph. @param index - UTF-16 offset. @returns Native line style. */
function underlining(node: SwTextNode, index: number): FontLineStyle {
  const iterator = new SwAttrIter(node);
  iterator.Seek(index);
  return (
    iterator.GetAttrHandler().ReadItem(RES_CHRATR_UNDERLINE) as SvxUnderlineItem
  ).GetLineStyle();
}

it("finds and reformats visible character spans separately across a tracked deletion", /** Uses original model coordinates to verify extent clipping and undo. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const document = session.docShell.GetDoc();
  const shell = session.view.GetWrtShell();
  const first = shell.GetActiveParagraph();
  first.SetText("foo hidden");
  const middle = document.nodes.MakeTextNode("hidden middle");
  const last = document.nodes.MakeTextNode("hidden bar");
  for (const node of [first, middle, last])
    node.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
  const change = deletion(first, 3, last, 7);
  document.GetUndoManager().Clear();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const dialog = openSearch();
    fireEvent.click(dialog.getByRole("button", { name: "Format…" }));
    const searchFormat = within(screen.getByRole("dialog", { name: "Search" }));
    fireEvent.change(
      within(searchFormat.getByRole("group", { name: "Western" })).getByLabelText("Style"),
      {
        target: { value: `${FontWeight.WEIGHT_BOLD}:0` },
      },
    );
    fireEvent.click(searchFormat.getByRole("button", { name: "OK" }));
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    const matches = [...shell.GetCursor().GetRingContainer()].map(
      /** Maps one selection to native endpoints. @param range - Registered search result. @returns Node and its offsets. */
      (range) => [
        range.Start().GetNodeIndex(),
        range.Start().GetContentIndex(),
        range.End().GetNodeIndex(),
        range.End().GetContentIndex(),
      ],
    );
    expect(matches).toHaveLength(2);
    expect(matches).toEqual(
      expect.arrayContaining([
        [first.GetIndex(), 0, first.GetIndex(), 3],
        [last.GetIndex(), 7, last.GetIndex(), 10],
      ]),
    );

    const query = dialog.getByLabelText("Find", { exact: true });
    fireEvent.change(query, { target: { value: "bar" } });
    fireEvent.click(dialog.getByRole("button", { name: "Find Previous" }));
    expect(shell.GetCursor().GetPoint().GetNodeIndex()).toBe(last.GetIndex());
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(7);
    expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(10);
    fireEvent.change(query, { target: { value: "foobar" } });
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect(dialog.getByText("Search key not found")).toBeVisible();
    fireEvent.change(query, { target: { value: "" } });

    fireEvent.focus(dialog.getByLabelText("Replace with"));
    fireEvent.click(dialog.getByRole("button", { name: "Format…" }));
    const replaceFormat = within(screen.getByRole("dialog", { name: "Replace" }));
    fireEvent.click(replaceFormat.getByRole("tab", { name: "Font Effects" }));
    fireEvent.change(replaceFormat.getByLabelText("Underlining"), {
      target: { value: FontLineStyle.LINESTYLE_SINGLE },
    });
    fireEvent.click(replaceFormat.getByRole("button", { name: "OK" }));
    fireEvent.click(dialog.getByRole("button", { name: "Replace All" }));
    expect(underlining(first, 1)).toBe(FontLineStyle.LINESTYLE_SINGLE);
    expect(underlining(last, 8)).toBe(FontLineStyle.LINESTYLE_SINGLE);
    expect(underlining(first, 5)).toBe(FontLineStyle.LINESTYLE_NONE);
    expect(underlining(middle, 2)).toBe(FontLineStyle.LINESTYLE_NONE);
    expect(underlining(last, 2)).toBe(FontLineStyle.LINESTYLE_NONE);
    expect(document.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([change]);
    expect(document.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Reverts both visible formatting changes. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(underlining(first, 1)).toBe(FontLineStyle.LINESTYLE_NONE);
    expect(underlining(last, 8)).toBe(FontLineStyle.LINESTYLE_NONE);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("uses the paragraph property owner when all leading text is hidden", /** Searches through the checklist with the visible last paragraph's properties. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const document = session.docShell.GetDoc();
  const shell = session.view.GetWrtShell();
  const first = shell.GetActiveParagraph();
  first.SetText("hidden first");
  const last = document.nodes.MakeTextNode("hidden bar");
  last.SetAttr(new SwRegisterItem(true));
  expect((first.GetAttr(RES_PARATR_REGISTER) as SwRegisterItem).GetValue()).toBe(false);
  expect((last.GetAttr(RES_PARATR_REGISTER) as SwRegisterItem).GetValue()).toBe(true);
  const change = deletion(first, 0, last, 7);
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const dialog = openSearch();
    fireEvent.click(dialog.getByRole("button", { name: "Attributes…" }));
    const attributes = within(screen.getByRole("dialog", { name: "Attributes" }));
    fireEvent.click(attributes.getByRole("checkbox", { name: "Page line-spacing" }));
    fireEvent.click(attributes.getByRole("button", { name: "OK" }));
    const query = dialog.getByLabelText("Find", { exact: true });
    fireEvent.change(query, { target: { value: "bar" } });
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect([...shell.GetCursor().GetRingContainer()]).toHaveLength(1);
    expect(shell.GetCursor().Start().GetNodeIndex()).toBe(last.GetIndex());
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(7);
    fireEvent.change(dialog.getByLabelText("Replace with"), { target: { value: "baz" } });
    fireEvent.click(dialog.getByRole("button", { name: "Replace All" }));
    expect(last.GetText()).toBe("hidden baz");
    expect(first.GetText()).toBe("hidden first");
    expect(document.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([change]);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("applies replacement paragraph formatting to the merged paragraph property owner", /** Matches text in a following node and checks formatting lands on the visible paragraph's owner. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const document = session.docShell.GetDoc();
  const shell = session.view.GetWrtShell();
  const first = shell.GetActiveParagraph();
  first.SetText("foo hidden");
  const last = document.nodes.MakeTextNode("hidden bar");
  const change = deletion(first, 3, last, 7);
  document.GetUndoManager().Clear();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const dialog = openSearch();
    fireEvent.change(dialog.getByLabelText("Find", { exact: true }), { target: { value: "bar" } });
    const replace = dialog.getByLabelText("Replace with");
    fireEvent.change(replace, { target: { value: "bar" } });
    fireEvent.focus(replace);
    fireEvent.click(dialog.getByRole("button", { name: "Format…" }));
    const formatting = within(screen.getByRole("dialog", { name: "Replace" }));
    fireEvent.click(formatting.getByRole("tab", { name: "Alignment" }));
    fireEvent.click(formatting.getByRole("radio", { name: "Centered" }));
    fireEvent.click(formatting.getByRole("button", { name: "OK" }));
    fireEvent.click(dialog.getByRole("button", { name: "Replace All" }));
    expect(first.GetParagraphAlignment()).toBe("center");
    expect(last.GetParagraphAlignment()).toBe("left");
    expect(document.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([change]);
    act(
      /** Undoes the model replacement and paragraph formatting as one action. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(first.GetParagraphAlignment()).toBe("left");
    act(
      /** Redoes the change on the same paragraph owner. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(first.GetParagraphAlignment()).toBe("center");
    expect(last.GetParagraphAlignment()).toBe("left");
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it.each(["Replace", "Replace All"])(
  "searches the visible paragraph style and preserves native style redo with %s",
  /** Exercises both style commands and the source redo behavior recorded in WRITER-822. @param command - Native dialog command. @returns Nothing. */ (
    command,
  ) => {
    localStorage.removeItem(SEARCH_OPTIONS_KEY);
    const session = createWriterDocumentSession();
    const document = session.docShell.GetDoc();
    const shell = session.view.GetWrtShell();
    const first = shell.GetActiveParagraph();
    const firstOwnsStyle = command === "Replace All";
    first.SetText(firstOwnsStyle ? "foo hidden" : "hidden first");
    const middle = document.nodes.MakeTextNode("hidden middle");
    const last = document.nodes.MakeTextNode("hidden bar");
    const other = document.nodes.MakeTextNode("Another heading");
    const owner = firstOwnsStyle ? first : last;
    const fallback = document.GetTextFormatColl("heading-2");
    for (const node of [first, middle, last, other]) node.ChgFormatColl(fallback);
    owner.ChgFormatColl(document.GetTextFormatColl("heading-1"));
    const change = deletion(first, firstOwnsStyle ? 3 : 0, last, 7);
    document.GetUndoManager().Clear();
    const workbench = render(<WriterWorkbench isActive view={session.view} />);
    try {
      const dialog = openSearch();
      fireEvent.click(dialog.getByRole("checkbox", { name: "Search for styles" }));
      const find = dialog.getByRole("combobox", { name: "Find" });
      fireEvent.change(find, { target: { value: "heading-2" } });
      fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
      expect(dialog.getByRole("status")).toHaveTextContent("One match found.");
      expect(shell.GetCursor().Start().GetNodeIndex()).toBe(other.GetIndex());

      fireEvent.change(find, { target: { value: "heading-1" } });
      fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
      expect(dialog.getByRole("status")).toHaveTextContent("One match found.");
      for (const box of screen.getAllByRole("combobox", { name: "Paragraph style" }))
        expect(box).toHaveValue("Heading 1");
      const matching = shell.GetCursor();
      expect(matching.Start().GetNodeIndex()).toBe(first.GetIndex());
      expect(matching.End().GetNodeIndex()).toBe(last.GetIndex());
      expect(matching.End().GetContentIndex()).toBe(last.Len());
      expect(window.getSelection()?.toString()).toBe(firstOwnsStyle ? "foobar" : "bar");

      fireEvent.change(dialog.getByRole("combobox", { name: "Replace with" }), {
        target: { value: "heading-3" },
      });
      fireEvent.click(dialog.getByRole("button", { name: command }));
      expect(owner.GetParagraphStyle()).toBe("heading-3");
      expect(middle.GetParagraphStyle()).toBe("heading-2");
      expect((firstOwnsStyle ? last : first).GetParagraphStyle()).toBe("heading-2");
      expect(other.GetParagraphStyle()).toBe("heading-2");
      expect(document.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(document.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([change]);

      act(
        /** Restores the initial style owner. @returns Nothing. */ () => {
          expect(shell.Undo()).toBe(true);
        },
      );
      expect(owner.GetParagraphStyle()).toBe("heading-1");
      expect(middle.GetParagraphStyle()).toBe("heading-2");
      act(
        /** Reapplies the saved model range without a layout, as in native SwUndoFormatColl. @returns Nothing. */ () => {
          expect(shell.Redo()).toBe(true);
        },
      );
      expect(first.GetParagraphStyle()).toBe("heading-3");
      expect(middle.GetParagraphStyle()).toBe("heading-3");
      expect(last.GetParagraphStyle()).toBe("heading-3");
      expect(other.GetParagraphStyle()).toBe("heading-2");
    } finally {
      workbench.unmount();
      session.Close();
    }
  },
);

it("paints the native standard insertion, moved deletion and formatting marks while shown", /** Verifies display attributes without mutating the original hint store. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const node = session.view.GetWrtShell().GetActiveParagraph();
  const changes = node.GetDoc().GetIDocumentRedlineAccess();
  node.SetText("new gone style tail");
  const redlines = changes.GetRedlineTable();
  for (const [type, low, high, moved] of [
    [RedlineType.Insert, 0, 3, 0],
    [RedlineType.Delete, 4, 9, 1],
    [RedlineType.Format, 9, 14, 0],
  ] as const) {
    const start = new SwPosition(node, low),
      end = new SwPosition(node, high);
    try {
      redlines.Insert(
        new SwRangeRedline(
          new SwRedlineData(type, 1, new DateTime(DateTime.EMPTY), moved, ""),
          end,
          start,
        ),
      );
    } finally {
      start.Dispose();
      end.Dispose();
    }
  }
  const store = new WriterViewStore(session.view);
  try {
    const shown = store.GetSnapshot().paragraphs[0];
    expect(shown?.text).toBe("new gone style tail");
    expect(
      shown?.runs.map(
        /** Reads text ranges and their native drawing attributes. @param run - Displayed portion. @returns Model text and decoration. */
        ({ text, attributes }) => [text, attributes],
      ),
    ).toEqual([
      [
        "new",
        expect.objectContaining({
          color: "#0646a2",
          underlineLine: { style: FontLineStyle.LINESTYLE_SINGLE },
        }),
      ],
      [" ", expect.objectContaining({ bold: false, underline: false })],
      [
        "gone ",
        expect.objectContaining({ color: "#008000", strikeout: FontStrikeout.STRIKEOUT_DOUBLE }),
      ],
      ["style", expect.objectContaining({ color: "#000000", bold: true })],
      [" tail", expect.objectContaining({ bold: false, underline: false })],
    ]);
    expect(session.view.Execute(WRITER_COMMAND_IDS.showTrackedChanges).status).toBe("executed");
    const hidden = store.GetSnapshot().paragraphs[0];
    expect(hidden?.text).toBe("new style tail");
    expect(
      hidden?.runs.every(
        /** Reads the base display after removing revision paint. @param run - Displayed text. @returns Whether the current glyphs have no revision styling. */
        (run) =>
          !run.attributes.bold &&
          !run.attributes.underline &&
          run.attributes.strikeout === undefined,
      ),
    ).toBe(true);
    expect(node.GetpSwpHints()).toBeUndefined();
    expect(redlines.entries()).toHaveLength(3);
  } finally {
    store.Close();
    session.Close();
  }
});

it.each(["cell", "header", "footer", "frame"] as const)(
  "renders and selects merged tracked deletions in a %s",
  /** Retains native search endpoints and reopens the original paragraphs when changes are shown. @param story - Original section owner. @returns Nothing. */
  (story) => {
    localStorage.removeItem(SEARCH_OPTIONS_KEY);
    const session = createWriterDocumentSession();
    const doc = session.docShell.GetDoc();
    const shell = session.view.GetWrtShell();
    let first: SwTextNode | null | undefined;
    let selector: string;
    if (story === "cell") {
      const table = doc.nodes.MakeTableNode("Tracked changes");
      table.AddColumnWidth(3000);
      const [box] = doc.nodes.AppendTableRow(table, 1).GetTabBoxes();
      first = box?.GetParagraphs()[0];
      selector = "[data-writer-table-box]";
    } else if (story === "frame") {
      const position = new SwPosition(shell.GetActiveParagraph());
      const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
      const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_PARA);
      try {
        anchor.SetAnchor(position);
        items.Put(anchor);
        const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, position, items);
        const section = frame.GetContent().GetContentIdx()?.GetNode();
        assert(section);
        first = doc.nodes.at(section.GetIndex() + 1).GetTextNode();
      } finally {
        anchor.Dispose();
        items.Dispose();
        position.Dispose();
      }
      selector = "[data-writer-fly-frame]";
    } else {
      const master = doc.GetPageDesc().GetMaster();
      const format = story === "header" ? new SwFormatHeader(true) : new SwFormatFooter(true);
      master.SetFormatAttr(format);
      const owner =
        story === "header"
          ? master.GetHeader().GetHeaderFormat()
          : master.GetFooter().GetFooterFormat();
      const section = owner?.GetContent().GetContentIdx()?.GetNode();
      assert(section);
      first = doc.nodes.at(section.GetIndex() + 1).GetTextNode();
      selector = `[data-writer-page-story="${story}"]`;
    }
    assert(first);
    first.SetText("Afoo hidden");
    const sectionEnd = first.EndOfSectionNode();
    const middle = doc.nodes.MakeTextNode(sectionEnd, first.GetTextFormatColl());
    middle.SetText("hidden middle");
    const last = doc.nodes.MakeTextNode(sectionEnd, first.GetTextFormatColl());
    last.SetText("hidden bar Z");
    deletion(first, 4, last, 7);

    const workbench = render(<WriterWorkbench isActive view={session.view} />);
    try {
      const editor = workbench.container.querySelector(selector);
      expect(editor).toHaveTextContent(/^Afoobar Z$/u);
      fireEvent.keyDown(window, { key: "f", ctrlKey: true });
      const toolbar = within(screen.getByRole("toolbar", { name: "Find" }));
      fireEvent.change(toolbar.getByRole("combobox", { name: "Find" }), {
        target: { value: "foobar" },
      });
      fireEvent.click(toolbar.getByRole("button", { name: "Find All" }));
      expect(toolbar.getByRole("status")).toHaveTextContent("One match found.");
      expect(window.getSelection()?.toString()).toBe("foobar");
      expect(editor?.contains(window.getSelection()?.focusNode ?? null)).toBe(true);
      const cursor = shell.GetCursor();
      expect(cursor.Start().GetNodeIndex()).toBe(first.GetIndex());
      expect(cursor.Start().GetContentIndex()).toBe(1);
      expect(cursor.End().GetNodeIndex()).toBe(last.GetIndex());
      expect(cursor.End().GetContentIndex()).toBe(10);

      if (story === "cell") {
        const paragraph = screen.getByRole("textbox", { name: "Row 1 column 1 paragraph 1" });
        expect(screen.queryByRole("textbox", { name: "Row 1 column 1 paragraph 2" })).toBeNull();
        const host = paragraph.closest<HTMLElement>("[data-writer-editing-host]");
        assert(host);
        host.focus();
        const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
        walker.nextNode();
        const suffix = walker.nextNode();
        assert(suffix);
        window.getSelection()?.setBaseAndExtent(suffix, 2, suffix, 2);
        expect(fireEvent.keyDown(paragraph, { key: "Home" })).toBe(false);
        expect(cursor.GetPoint().GetNodeIndex()).toBe(first.GetIndex());
        expect(cursor.GetPoint().GetContentIndex()).toBe(0);
        const layout = session.view.GetLayout();
        const frame = layout.GetCursorTextFrame(first);
        expect(frame?.GetTextNodeFirst()).toBe(first);
        expect(layout.GetCursorTextFrame(last)).toBe(frame);
        window.getSelection()?.setBaseAndExtent(suffix, 2, suffix, 2);
        act(
          /** Types at a DOM offset whose characters belong to the last model paragraph. @returns Nothing. */ () => {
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
        expect(first.GetText()).toBe("Afoo hidden");
        expect(last.GetText()).toBe("hidden ba!r Z");
        expect(paragraph).toHaveTextContent(/^Afooba!r Z$/u);
      }

      act(
        /** Shows the original model paragraphs again. @returns Nothing. */ () => {
          expect(session.view.Execute(WRITER_COMMAND_IDS.showTrackedChanges).status).toBe(
            "executed",
          );
        },
      );
      const expanded = workbench.container.querySelector(selector);
      expect(expanded).toHaveTextContent("Afoo hidden");
      expect(expanded).toHaveTextContent("hidden middle");
      expect(expanded).toHaveTextContent(last.GetText());
    } finally {
      workbench.unmount();
      session.Close();
      doc.Dispose();
    }
  },
);
