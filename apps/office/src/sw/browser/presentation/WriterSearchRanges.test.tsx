/** @fileoverview Pinned Writer dialog ranges and synthetic page-model criteria. */
import { initializeLibXml2 } from "../../../external/libxml2/libxml2";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { getWriterSlotId } from "../../sdi/swriter";
import { ODF_NAMESPACES } from "../../../xmloff/source/core/xmltoken";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import {
  RES_CHRATR_WEIGHT,
  RES_KEEP,
  RES_PARATR_ADJUST,
  RES_TXTATR_FIELD,
} from "../../inc/hintids";
import { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { SvxAdjust, SvxAdjustItem } from "../../../editeng/inc/adjustitem";
import { SearchAttrItemList } from "../../../svx/source/dialog/srchdlg";
import { SvxSearchCmd } from "../../../svl/inc/srchitem";
import { SwPosition } from "../../source/core/crsr/pam";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { writeOdtXml } from "../../source/filter/xml/wrtxml";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { SwDocInfoField, SwDocInfoSubType } from "../../source/core/fields/docufld";
import { SwDateTimeField } from "../../source/core/fields/flddat";
import { SwFormatField } from "../../inc/fmtfld";
import { SwTextField } from "../../inc/txtfld";
import { SwFormatPageDesc } from "../../source/core/attr/fmtpdsc";
import {
  createWriterBrowserSessionServices,
  createWriterDocumentSession,
} from "../composition/writer-module";
import { WRITER_CONTENT_PREFERENCES_KEY } from "../storage/writer-layout-preferences-store";
import { SEARCH_OPTIONS_KEY } from "../storage/writer-search-options-store";
import { getWriterDomPosition, getWriterTextCaretPoint } from "../editor/writer-selection";
import { CH_TXTATR_BREAKWORD } from "../../inc/hintids";
import { WriterWorkbench } from "./writer-view";

it("drops out-of-range format output and handles the raw Page Style presence criterion", /** Exercises the two dialog routes and a native slot without a paragraph Which mapping. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const node = shell.GetActiveParagraph();
  shell.Insert("Styled paragraph");
  node.SetAttr(new SwFormatPageDesc("Standard"));
  node.SetAttr(new SfxBoolItem(RES_KEEP, true));
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.click(dialog.getByText("Other options"));
    fireEvent.click(dialog.getByRole("button", { name: "Format…" }));
    const format = within(screen.getByRole("dialog", { name: "Search" }));
    fireEvent.click(format.getByRole("tab", { name: "Position" }));
    const pairKerning = format.getByRole("checkbox", { name: "Pair kerning" });
    expect(pairKerning).not.toBeChecked();
    expect(pairKerning).not.toBePartiallyChecked();
    fireEvent.click(pairKerning);
    fireEvent.click(format.getByRole("button", { name: "OK" }));
    expect(dialog.getByRole("button", { name: "No Format" })).toBeDisabled();

    fireEvent.click(dialog.getByRole("button", { name: "Attributes…" }));
    const attributes = within(screen.getByRole("dialog", { name: "Attributes" }));
    expect(attributes.queryByRole("checkbox", { name: "Brush" })).toBeNull();
    fireEvent.click(attributes.getByRole("checkbox", { name: "Page Style" }));
    fireEvent.click(attributes.getByRole("button", { name: "OK" }));

    expect(dialog.getByText("Page Style", { exact: true })).toBeVisible();
    fireEvent.change(dialog.getByLabelText("Find", { exact: true }), {
      target: { value: "Styled" },
    });
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect(dialog.getByRole("status")).toHaveTextContent("Search key not found");

    fireEvent.click(dialog.getByRole("button", { name: "Attributes…" }));
    const combined = within(screen.getByRole("dialog", { name: "Attributes" }));
    expect(combined.getByRole("checkbox", { name: "Page Style" })).toBeChecked();
    fireEvent.click(combined.getByRole("checkbox", { name: "Keep with next paragraph" }));
    fireEvent.click(combined.getByRole("button", { name: "OK" }));
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect(shell.GetCursor().HasMark()).toBe(true);
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(0);
    expect(shell.GetCursor().End().GetContentIndex()).toBe(6);
  } finally {
    workbench.unmount();
    session.view.Close();
  }
});

it("keeps accepted and cleared search formatting private until the next dialog request", /** Verifies Format, Attributes and No Format against native search dispatch. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const dispatch = vi.spyOn(session.view, "Execute");
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    let dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    expect(dispatch).toHaveBeenCalledWith(WRITER_COMMAND_IDS.searchSet);
    expect(dispatch).toHaveBeenCalledWith(WRITER_COMMAND_IDS.replaceSet);
    fireEvent.click(dialog.getByText("Other options"));
    fireEvent.click(dialog.getByRole("button", { name: "Attributes…" }));
    const attributes = within(screen.getByRole("dialog", { name: "Attributes" }));
    fireEvent.click(attributes.getByRole("checkbox", { name: "Underline" }));
    dispatch.mockClear();
    fireEvent.click(attributes.getByRole("button", { name: "OK" }));
    expect(dispatch).not.toHaveBeenCalled();
    expect(dialog.getByText("Underline", { exact: true })).toBeVisible();

    const replace = dialog.getByLabelText("Replace with");
    fireEvent.focus(replace);
    fireEvent.click(dialog.getByRole("button", { name: "Format…" }));
    const format = within(screen.getByRole("dialog", { name: "Replace" }));
    fireEvent.click(format.getByRole("tab", { name: "Alignment" }));
    fireEvent.click(format.getByRole("radio", { name: "Centered" }));
    dispatch.mockClear();
    fireEvent.click(format.getByRole("button", { name: "OK" }));
    expect(dispatch).not.toHaveBeenCalled();
    expect(dialog.getByText("Alignment Centered", { exact: true })).toBeVisible();

    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    dispatch.mockClear();
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    expect(dispatch).toHaveBeenCalledWith(WRITER_COMMAND_IDS.searchSet);
    expect(dispatch).toHaveBeenCalledWith(WRITER_COMMAND_IDS.replaceSet);
    expect(dialog.getByText("Underline", { exact: true })).toBeVisible();
    expect(dialog.getByText("Alignment Centered", { exact: true })).toBeVisible();
    act(
      /** Focuses the reopened replacement entry before clearing its formatting. @returns Nothing. */ () =>
        dialog.getByLabelText("Replace with").focus(),
    );
    dispatch.mockClear();

    fireEvent.click(dialog.getByRole("button", { name: "No Format" }));
    expect(dispatch).not.toHaveBeenCalled();
    expect(dialog.queryByText("Alignment Centered", { exact: true })).toBeNull();
    expect(dialog.getByText("Underline", { exact: true })).toBeVisible();
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect(dispatch).toHaveBeenCalledWith(
      WRITER_COMMAND_IDS.executeSearch,
      expect.objectContaining({
        SearchItem: expect.objectContaining({
          searchAttributes: expect.anything(),
          replaceAttributes: undefined,
        }),
      }),
    );
  } finally {
    dispatch.mockRestore();
    workbench.unmount();
    session.view.Close();
  }
});

it("clears regexp when the text search switches to the paragraph style lists", /** Checks admission on each direction of the native mode change. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.click(dialog.getByText("Other options"));
    const regex = dialog.getByRole("checkbox", { name: "Regular expressions" });
    const styles = dialog.getByRole("checkbox", { name: "Search for styles" });
    fireEvent.click(regex);
    expect(styles).toBeEnabled();
    fireEvent.click(styles);
    expect(dialog.getByRole("combobox", { name: "Find" }).tagName).toBe("SELECT");
    expect(regex).not.toBeChecked();
    expect(regex).toBeDisabled();
    fireEvent.click(styles);
    expect(dialog.getByLabelText("Find").tagName).toBe("INPUT");
    expect(regex).toBeEnabled();
    expect(regex).not.toBeChecked();
  } finally {
    workbench.unmount();
    session.view.Close();
  }
});

it("searches from a displayed page even when the Writer cursor is on another page", /** Ports testSearchViewArea with the pinned search.odt and the browser caret device. @returns Completion. */ async () => {
  const fixture = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/tiledrendering/data/search.odt",
  );
  const metadata = { title: "Writer search view area" };
  const { document: model } = await readOdtDocument(new Uint8Array(fixture), metadata);
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(model, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  const originalHitTest = Object.getOwnPropertyDescriptor(document, "caretRangeFromPoint");
  try {
    const secondPage = await screen.findByRole("document", { name: "Page 2" });
    const heading = within(secondPage).getByText("Heading on second page");
    const root = heading.closest<HTMLElement>("[data-writer-editing-host]");
    const first = model.paragraphs.find(
      /** Finds the first page heading. @param node - Model paragraph. @returns Whether the first page owns the heading. */
      (node) => node.GetText() === "Heading",
    );
    assert(first && heading.firstChild && root);
    expect(heading.closest("[data-writer-page]")).toHaveAttribute("data-writer-page", "2");

    const range = document.createRange();
    range.setStart(heading.firstChild, 0);
    range.collapse(true);
    const hitTest = vi.fn(
      /** Returns the actual heading's DOM position, since jsdom has no caret hit tester. @returns Rendered range. */ () =>
        range,
    );
    Object.defineProperty(document, "caretRangeFromPoint", { configurable: true, value: hitTest });
    const rootBounds = vi
      .spyOn(root, "getBoundingClientRect")
      .mockReturnValue(new DOMRect(40, -600, 800, 2400));
    const request = {
      "SearchItem.SearchString": "Heading",
      "SearchItem.Backward": false,
      "SearchItem.SearchStartPointX": 1500,
      "SearchItem.SearchStartPointY": 10500,
    };
    const shell = session.view.GetWrtShell();
    const firstStart = new SwPosition(first, 0);
    const firstEnd = new SwPosition(first, first.Len());
    try {
      act(
        /** Leaves the model cursor on the first page and searches from the visible second page. @returns Nothing. */ () => {
          shell.SetCursor(firstStart);
          session.view.Execute(WRITER_COMMAND_IDS.executeSearch, request);
        },
      );
      expect(hitTest).toHaveBeenCalledWith(140, 100);
      expect(shell.GetActiveParagraph().GetText()).toBe("Heading on second page");
      expect(shell.GetCursor().Start().GetContentIndex()).toBe(0);
      expect(shell.GetCursor().End().GetContentIndex()).toBe(7);

      act(
        /** Exercises the native pre-hit-test no-wrap decision from the document start. @returns Nothing. */ () => {
          shell.SetCursor(firstStart);
          session.view.Execute(WRITER_COMMAND_IDS.executeSearch, {
            ...request,
            "SearchItem.SearchString": "individual",
          });
        },
      );
      expect(session.view.GetSearch().GetFeedback()).toMatchObject({
        kind: "result",
        result: { matches: 0, wrapped: false },
      });

      hitTest.mockClear();
      act(
        /** Leaves an existing document selection in charge of the search origin. @returns Nothing. */ () => {
          shell.SetPaM(firstEnd, firstStart);
          session.view.Execute(WRITER_COMMAND_IDS.executeSearch, {
            ...request,
            "SearchItem.Backward": true,
          });
        },
      );
      expect(hitTest).not.toHaveBeenCalled();
      expect(shell.GetActiveParagraph().GetText()).toBe("Heading on second page");

      act(
        /** A bulk search keeps its native whole-document range. @returns Nothing. */ () => {
          shell.SetCursor(firstStart);
          session.view.Execute(WRITER_COMMAND_IDS.executeSearch, {
            ...request,
            "SearchItem.Command": SvxSearchCmd.FIND_ALL,
          });
        },
      );
      expect(hitTest).not.toHaveBeenCalled();
      expect(shell.GetCursor().IsMultiSelection()).toBe(true);
    } finally {
      firstEnd.Dispose();
      firstStart.Dispose();
      rootBounds.mockRestore();
    }
  } finally {
    if (originalHitTest) Object.defineProperty(document, "caretRangeFromPoint", originalHitTest);
    else Reflect.deleteProperty(document, "caretRangeFromPoint");
    workbench.unmount();
    session.Close();
  }
});

it("keeps formatting available while a protected section blocks retrieval of the saved replacement set", /** Exercises native section protection through the view slots and mounted dialog. @returns Nothing. */ () => {
  const metadata = { title: "Protected search formatting" };
  const { document } = importWriterXml(
    undefined,
    `<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
      xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0">
      <office:body><office:text><text:p>needle first</text:p>
      <text:section text:name="Locked" text:protected="true"><text:p>needle protected</text:p></text:section>
      <text:p>needle last</text:p></office:text></office:body></office:document-content>`,
    metadata,
  );
  const [first, locked, last] = document.paragraphs;
  assert(first && locked && last);
  assert(locked.FindSectionNode()?.GetSection().IsProtect());
  const lockedAlignment = (locked.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust();
  const session = createWriterDocumentSession();
  const view = session.view;
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  const shell = view.GetWrtShell();
  const firstStart = new SwPosition(first, 0);
  const lockedStart = new SwPosition(locked, 0);
  const lastEnd = new SwPosition(last, last.Len());
  shell.SetPaM(lastEnd, firstStart);
  expect(view.QueryState(WRITER_COMMAND_IDS.replaceSet).enabled).toBe(false);
  const saved = new SearchAttrItemList();
  saved.Insert({
    slot: document.GetAttrPool().GetSlotId(RES_PARATR_ADJUST),
    item: new SvxAdjustItem(SvxAdjust.Right, RES_PARATR_ADJUST),
  });
  view
    .GetSearch()
    .SetSearchProperties({ ...view.GetSearch().StateSearch(), replaceAttributes: saved }, true);
  shell.SetCursor(lockedStart);
  const workbench = render(<WriterWorkbench isActive view={view} />);
  try {
    expect(view.Execute(WRITER_COMMAND_IDS.replaceSet).status).toBe("disabled");
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    let dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    expect(dialog.queryByText("Alignment Right", { exact: true })).toBeNull();
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    expect(view.GetSearch().GetSearchItem().replaceAttributes).toBeUndefined();
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.click(dialog.getByText("Other options"));
    const formatButton = dialog.getByRole("button", { name: "Format…" });
    expect(formatButton).toBeEnabled();
    fireEvent.focus(dialog.getByLabelText("Replace with"));
    expect(formatButton).toBeEnabled();
    fireEvent.click(formatButton);
    const format = within(screen.getByRole("dialog", { name: "Replace" }));
    fireEvent.click(format.getByRole("tab", { name: "Alignment" }));
    fireEvent.click(format.getByRole("radio", { name: "Centered" }));
    fireEvent.click(format.getByRole("button", { name: "OK" }));
    expect(dialog.getByText("Alignment Centered", { exact: true })).toBeVisible();
    fireEvent.change(dialog.getByLabelText("Find"), { target: { value: "needle" } });
    fireEvent.change(dialog.getByLabelText("Replace with"), { target: { value: "changed" } });
    fireEvent.click(dialog.getByRole("button", { name: "Replace All" }));
    expect(dialog.getByRole("status")).toHaveTextContent("Search key replaced 2 times.");
    expect(locked.GetText()).toBe("needle protected");
    expect(first.GetText()).toBe("changed first");
    expect(last.GetText()).toBe("changed last");
    expect((locked.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust()).toBe(lockedAlignment);
    expect((first.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust()).toBe(SvxAdjust.Center);
    expect((last.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust()).toBe(SvxAdjust.Center);

    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    act(
      /** Navigates back to ordinary text and restores the original text by Undo. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        shell.SetCursor(firstStart);
      },
    );
    expect(locked.GetText()).toBe("needle protected");
    expect(first.GetText()).toBe("needle first");
    expect(last.GetText()).toBe("needle last");
    expect(view.QueryState(WRITER_COMMAND_IDS.replaceSet).enabled).toBe(true);
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.click(dialog.getByText("Other options"));
    fireEvent.focus(dialog.getByLabelText("Replace with"));
    expect(dialog.getByRole("button", { name: "Format…" })).toBeEnabled();
  } finally {
    workbench.unmount();
    lastEnd.Dispose();
    lockedStart.Dispose();
    firstStart.Dispose();
    session.Close();
  }
});

it("excludes hidden ODF sections from page layout and search while preserving their content", /** Exercises nested visibility, stored conditions, page breaks, tables and Replace All. @returns Nothing. */ () => {
  const metadata = { title: "Search in visible sections" };
  const { document } = importWriterXml(
    undefined,
    `<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0"
      xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"
      xmlns:table="urn:oasis:names:tc:opendocument:xmlns:table:1.0"
      xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0"
      xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"
      xmlns:ooow="http://openoffice.org/2004/writer">
      <office:automatic-styles>
        <style:style style:name="PageBreak" style:family="paragraph">
          <style:paragraph-properties fo:break-before="page"/>
        </style:style>
      </office:automatic-styles>
      <office:body><office:text><text:p>needle before</text:p>
      <text:section text:name="Hidden" text:display="none">
        <text:p text:style-name="PageBreak">needle hidden</text:p>
        <text:section text:name="Nested"><text:p>needle nested</text:p></text:section>
        <table:table table:name="HiddenTable"><table:table-row>
          <table:table-cell><text:p>needle hidden cell</text:p></table:table-cell>
        </table:table-row></table:table>
      </text:section>
      <table:table table:name="ShownTable"><table:table-row>
        <table:table-cell><text:p>needle shown cell</text:p></table:table-cell>
      </table:table-row></table:table>
      <text:section text:name="Conditional" text:display="condition" text:condition="ooow:false">
        <text:p>needle conditional</text:p>
      </text:section>
      <text:p>needle after</text:p></office:text></office:body></office:document-content>`,
    metadata,
  );
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const page = within(screen.getByRole("document", { name: "Page 1" }));
    expect(screen.queryByRole("document", { name: "Page 2" })).toBeNull();
    expect(page.queryByText("needle hidden")).toBeNull();
    expect(page.queryByText("needle nested")).toBeNull();
    expect(page.queryByText("needle hidden cell")).toBeNull();
    expect(page.getByText("needle conditional")).toBeVisible();
    expect(
      page.getByText("needle before").compareDocumentPosition(page.getByText("needle shown cell")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.change(dialog.getByLabelText("Find"), { target: { value: "needle" } });
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect(dialog.getByRole("status")).toHaveTextContent("4 results");

    fireEvent.change(dialog.getByLabelText("Replace with"), { target: { value: "found" } });
    fireEvent.click(dialog.getByRole("button", { name: "Replace All" }));
    expect(dialog.getByRole("status")).toHaveTextContent("Search key replaced 4 times.");
    expect(
      document.paragraphs.map(
        /** Reads the source nodes, including hidden text. @param node - Model paragraph. @returns Current text. */
        (node) => node.GetText(),
      ),
    ).toEqual([
      "found before",
      "needle hidden",
      "needle nested",
      "found conditional",
      "found after",
    ]);
    expect(
      document.GetTables()[0]?.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText(),
    ).toBe("needle hidden cell");
    expect(page.getByText("found shown cell")).toBeVisible();
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("searches field-hidden paragraphs only when the View command reveals them", /** Exercises native slot state, live layout and search with conditional paragraph fields. @returns Nothing. */ () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const metadata = { title: "Search in field-hidden paragraphs" };
  const namespaces = `xmlns:office="${ODF_NAMESPACES.office}" xmlns:text="${ODF_NAMESPACES.text}" xmlns:ooow="${ODF_NAMESPACES.ooow}"`;
  const hide = '<text:hidden-paragraph text:condition="ooow:TRUE"/>';
  const { document } = importWriterXml(
    undefined,
    `<office:document-content ${namespaces}><office:body><office:text>
        <text:p>needle hidden${hide}</text:p>
        <text:p>needle visible</text:p>
      </office:text></office:body></office:document-content>`,
    metadata,
  );
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const page = within(screen.getByRole("document", { name: "Page 1" }));
    const view = screen.getByRole("menuitem", { name: "View" });
    const command = WRITER_COMMAND_IDS.showHiddenParagraphs;
    const generation = session.docShell.GetContentGeneration();
    expect(page.queryByText(/needle hidden/u)).toBeNull();
    expect(page.getByText("needle visible")).toBeVisible();

    fireEvent.click(view);
    const show = screen.getByRole("menuitemcheckbox", { name: "Field Hidden Paragraphs" });
    expect(show).toHaveAttribute("aria-checked", "false");
    fireEvent.click(show);
    expect(session.view.QueryState(command)).toMatchObject({ checked: true, enabled: true });
    expect(page.getByText(/needle hidden/u)).toBeVisible();
    expect(session.docShell.GetContentGeneration()).toBe(generation);

    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.change(dialog.getByLabelText("Find"), { target: { value: "needle" } });
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    expect(dialog.getByRole("status")).toHaveTextContent("2 results");

    const slot = getWriterSlotId(command);
    act(
      /** Turns off the option through the native boolean request while Find and Replace stays open. @returns Nothing. */ () => {
        session.view
          .GetViewFrame()
          .GetDispatcher()
          .ExecuteRequest(new SfxRequest(slot, [new SfxBoolItem(slot, false)]));
      },
    );
    expect(session.view.QueryState(command)).toMatchObject({ checked: false });
    expect(page.queryByText(/needle hidden/u)).toBeNull();
    fireEvent.change(dialog.getByLabelText("Replace with"), { target: { value: "found" } });
    fireEvent.click(dialog.getByRole("button", { name: "Replace All" }));
    expect(document.paragraphs[0]?.GetText()).toContain("needle hidden");
    expect(document.paragraphs[1]?.GetText()).toBe("found visible");
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("displays calculated Writer field portions at their model positions", /** Checks imported values, layout-dependent page numbers and caret mapping beside a field. @returns Nothing. */ () => {
  const title = "Rendered native fields";
  const { office, text, ooow, style, fo } = ODF_NAMESPACES;
  const { document } = importWriterXml(
    `<office:document-styles xmlns:office="${office}" xmlns:text="${text}" xmlns:style="${style}">
      <office:master-styles>
        <style:master-page style:name="Standard">
          <style:header><text:p>Header <text:page-number/></text:p></style:header>
        </style:master-page>
      </office:master-styles>
    </office:document-styles>`,
    `<office:document-content xmlns:office="${office}" xmlns:text="${text}" xmlns:ooow="${ooow}" xmlns:style="${style}" xmlns:fo="${fo}">
      <office:automatic-styles>
        <style:style style:name="NextPage" style:family="paragraph">
          <style:paragraph-properties fo:break-before="page"/>
        </style:style>
      </office:automatic-styles>
      <office:body><office:text>
        <text:p>A<text:conditional-text text:condition="ooow:TRUE" text:string-value-if-true="Expanded" text:string-value-if-false="Fallback" />B</text:p>
        <text:p text:style-name="NextPage">Page <text:page-number/>.</text:p>
      </office:text></office:body>
    </office:document-content>`,
    { title },
  );
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: title,
  });
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const page = within(screen.getByRole("document", { name: "Page 1" }));
    const expanded = page.getByText("Expanded");
    expect(expanded).toBeVisible();
    expect(expanded.closest("[data-writer-field]")).toHaveAttribute("contenteditable", "false");
    const paragraph = expanded.closest<HTMLElement>("[data-writer-paragraph-id]");
    assert(paragraph);
    const caret = getWriterTextCaretPoint(paragraph, 2);
    expect(getWriterDomPosition(caret.node, caret.offset)?.offset).toBe(2);
    expect(document.paragraphs[0]?.GetText()).toBe(`A${CH_TXTATR_BREAKWORD}B`);
    const second = within(screen.getByRole("document", { name: "Page 2" }));
    const firstHeader = screen.getByRole("document", { name: "Page 1" }).querySelector("header");
    const secondHeader = screen.getByRole("document", { name: "Page 2" }).querySelector("header");
    assert(firstHeader && secondHeader);
    expect(within(firstHeader).getByText("1")).toBeVisible();
    expect(within(secondHeader).getByText("2")).toBeVisible();
    expect(second.getAllByText("2")).toHaveLength(2);

    act(
      /** Switches projection to field names for the same ordinary and repeated fields. @returns Nothing. */ () => {
        session.view.GetWrtShell().GetViewOptions().SetFieldName(true);
      },
    );
    expect(page.getByText(/Conditional text.*Expanded : Fallback/u)).toBeVisible();
    expect(within(firstHeader).getByText("Page number")).toBeVisible();
    expect(within(secondHeader).getByText("Page number")).toBeVisible();
    act(
      /** Restores the expanded field values before testing search coordinates. @returns Nothing. */ () => {
        session.view.GetWrtShell().GetViewOptions().SetFieldName(false);
      },
    );

    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.change(dialog.getByLabelText("Find"), { target: { value: "B" } });
    fireEvent.click(dialog.getByRole("button", { name: "Find All" }));
    const match = session.view.GetWrtShell().GetCursor();
    expect(match.Start().GetContentIndex()).toBe(2);
    expect(match.End().GetContentIndex()).toBe(3);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("toggles Field Names and relayouts the original hidden fly paragraph", /** Ports the display sequence from testFlyHiddenParagraph and checks the native confirmation and preferences. @returns Completion. */ async () => {
  const fixture = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/layout/data/fly_hidden_paragraph.fodt",
    "utf8",
  )
    .replace("<office:document ", "<office:document-content ")
    .replace("</office:document>", "</office:document-content>");
  const queryKey = "org.openoffice.Office.Common/Misc/QueryShowFieldName";
  localStorage.removeItem(queryKey);
  const calcSettings = { "org.openoffice.Office.Calc": { Input: { ReplaceCellsWarning: false } } };
  localStorage.setItem("settings", JSON.stringify(calcSettings));
  localStorage.removeItem(WRITER_CONTENT_PREFERENCES_KEY);
  const title = "Field Names";
  const { document } = importWriterXml(undefined, fixture, { title });
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: title,
  });
  const workbench = render(
    <WriterWorkbench isActive view={session.view} services={session.services} />,
  );
  const command = WRITER_COMMAND_IDS.fieldNames;
  const slot = getWriterSlotId(command);
  const page = within(screen.getByRole("document", { name: "Page 1" }));
  const generation = session.docShell.GetContentGeneration();
  try {
    expect(page.queryByText("Hidden Paragraph")).toBeNull();
    fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
    const item = screen.getByRole("menuitemcheckbox", { name: "Field Names" });
    expect(item).toHaveAttribute("aria-checked", "false");
    fireEvent.click(item);
    let query = within(screen.getByRole("dialog", { name: "You activated Field Names" }));
    expect(query.getByText("Do you want to activate Field Names?")).toBeVisible();
    expect(query.getByRole("button", { name: "No" })).toHaveFocus();
    fireEvent.click(query.getByRole("button", { name: "No" }));
    expect(session.view.QueryState(command).checked).toBe(false);

    fireEvent.keyDown(window, { key: "F9", ctrlKey: true });
    query = within(screen.getByRole("dialog", { name: "You activated Field Names" }));
    fireEvent.click(query.getByRole("button", { name: "Yes" }));
    expect(await page.findByText("Hidden Paragraph")).toBeVisible();
    expect(session.view.QueryState(command).checked).toBe(true);
    expect(
      JSON.parse(String(localStorage.getItem(WRITER_CONTENT_PREFERENCES_KEY)))["Display/FieldCode"],
    ).toBe(true);

    await act(
      /** Turns field codes off with the native SfxBoolItem. @returns Completion. */ async () => {
        const result = session.view
          .GetViewFrame()
          .GetDispatcher()
          .ExecuteRequest(new SfxRequest(slot, [new SfxBoolItem(slot, false)]));
        if (result.status === "executed") await result.value;
      },
    );
    expect(page.queryByText("Hidden Paragraph")).toBeNull();

    fireEvent.keyDown(window, { key: "F9", ctrlKey: true });
    query = within(screen.getByRole("dialog", { name: "You activated Field Names" }));
    fireEvent.click(query.getByRole("checkbox", { name: "Do not show again" }));
    await act(
      /** Completes the negative answer and records the independent checkbox preference. @returns Completion. */ async () => {
        fireEvent.click(query.getByRole("button", { name: "No" }));
      },
    );
    expect(JSON.parse(localStorage.getItem("settings") ?? "null")).toEqual({
      ...calcSettings,
      "org.openoffice.Office.Common": { Misc: { QueryShowFieldName: false } },
    });
    localStorage.setItem(queryKey, "true");
    expect(
      createWriterBrowserSessionServices().fieldNameConfiguration?.GetQueryShowFieldName(),
    ).toBe(false);
    expect(session.view.QueryState(command).checked).toBe(false);

    await act(
      /** Uses the UNO argument after suppressing the query. @returns Completion. */ async () => {
        const result = session.view.Execute(command, { Fieldnames: true });
        if (result.status === "executed") await result.value;
      },
    );
    expect(page.getByText("Hidden Paragraph")).toBeVisible();
    expect(screen.queryByRole("dialog", { name: "You activated Field Names" })).toBeNull();
    expect(session.docShell.GetContentGeneration()).toBe(generation);
  } finally {
    await act(
      /** Resets the shared settings to the test suite's defaults. @returns Completion. */ async () => {
        await session.view.SetFieldName(false);
      },
    );
    workbench.unmount();
    session.Close();
    localStorage.removeItem(queryKey);
    localStorage.removeItem("settings");
    localStorage.removeItem(WRITER_CONTENT_PREFERENCES_KEY);
  }
});

it("updates the selected Writer time field at its original position", /** Ports testUpdateSelectedField with a controlled clock and original ODF time field. @returns Nothing. */ () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 10, 19, 12, 0, 0));
  const { office, text } = ODF_NAMESPACES;
  const title = "Update selected time";
  const { document } = importWriterXml(
    undefined,
    `<office:document-content xmlns:office="${office}" xmlns:text="${text}"><office:body><office:text><text:p><text:time/></text:p></office:text></office:body></office:document-content>`,
    { title },
  );
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: title,
  });
  const shell = session.view.GetWrtShell();
  const paragraph = document.paragraphs[0];
  assert(paragraph);
  const marker = new SwPosition(paragraph, 0);
  const end = new SwPosition(paragraph, 1);
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    act(
      /** Selects the original one-unit field backward. @returns Whether selection changed. */ () =>
        shell.SetPaM(marker, end),
    );
    const page = screen.getByRole("document", { name: "Page 1" });
    const before = page.querySelector("[data-writer-field-expansion]")?.textContent;
    expect(before).toBeTruthy();
    vi.setSystemTime(new Date(2026, 10, 19, 12, 0, 2));
    fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
    const update = screen.getByRole("menuitem", { name: "Update" });
    fireEvent.keyDown(update, { key: "ArrowRight" });
    const command = screen.getByRole("menuitem", { name: "Update Selected Field" });
    expect(command).toBeEnabled();
    fireEvent.click(command);
    expect(page.querySelector("[data-writer-field-expansion]")?.textContent).not.toBe(before);
    expect(paragraph.GetText()).toBe(CH_TXTATR_BREAKWORD);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);
    expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(1);
    expect(document.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Replays the native field action without removing the marker. @returns Dispatch result. */ () =>
        session.view.Execute(WRITER_COMMAND_IDS.undo),
    );
    expect(paragraph.GetText()).toBe(CH_TXTATR_BREAKWORD);
  } finally {
    workbench.unmount();
    marker.Dispose();
    end.Dispose();
    session.Close();
    vi.useRealTimers();
  }
});

it("unlocks transient metadata fields through F9 and keeps fixed fields intact", /** Exercises the native distinction between automatic dispatch, explicit refresh, and page layout. @returns Completion. */ async () => {
  await initializeLibXml2();
  const { office, text } = ODF_NAMESPACES;
  const title = "Current title";
  const { document } = importWriterXml(
    undefined,
    `<office:document-content xmlns:office="${office}" xmlns:text="${text}"><office:body><office:text>
      <text:p><text:title>Old value</text:title></text:p>
      <text:p><text:title text:fixed="true">Fixed value</text:title></text:p>
    </office:text></office:body></office:document-content>`,
    { title },
  );
  const liveTitle = unicode(title);
  try {
    document.documentProperties.GetDocumentProperties().setTitle(liveTitle);
  } finally {
    liveTitle.dispose();
  }
  const field = document.paragraphs[0]?.GetpSwpHints()?.GetDocInfoFields()[0]?.GetAttr().GetField();
  assert(field);
  field.SetSubType(field.GetSubType() | SwDocInfoSubType.SubSoftFixed);
  field.SetExpansion("Imported title");
  const saved = writeOdtXml(document, { title }).files["content.xml"];
  expect(saved).toContain("<text:title>Imported title</text:title>");
  expect(saved).toContain('<text:title text:fixed="true">Fixed value</text:title>');
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: title,
  });
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const page = within(screen.getByRole("document", { name: "Page 1" }));
    expect(page.getByText("Imported title")).toBeVisible();
    expect(page.getByText("Fixed value")).toBeVisible();
    const calc = vi.spyOn(session.view.GetLayout(), "Calc");
    const generation = session.docShell.GetContentGeneration();
    act(
      /** Refreshes layout independently of document field changes. @returns Dispatch state. */ () =>
        session.view.Execute(WRITER_COMMAND_IDS.repaginate),
    );
    expect(calc).toHaveBeenCalled();
    expect(session.docShell.GetContentGeneration()).toBe(generation);

    act(
      /** Runs the automatic, argument-free refresh. @returns Dispatch state. */ () =>
        session.view.Execute(WRITER_COMMAND_IDS.updateFields),
    );
    expect(page.getByText("Imported title")).toBeVisible();
    fireEvent.keyDown(window, { key: "F9" });
    expect(page.getByText(title)).toBeVisible();
    expect(page.getByText("Fixed value")).toBeVisible();
    expect(field.GetSubType() & SwDocInfoSubType.SubSoftFixed).toBe(0);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("converts an inserted fixed date to text and restores the field in one undo", /** Ports test_tdf45946_convert_selected_field through the pinned menus and original Home key. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const paragraph = shell.GetActiveParagraph();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert" }));
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Field" }), {
      key: "ArrowRight",
    });
    fireEvent.click(screen.getByRole("menuitem", { name: "Date (fixed)" }));
    const dateField = paragraph.GetpSwpHints()?.GetOrdinaryFields()[0]?.GetAttr().GetField();
    assert(dateField instanceof SwDateTimeField);
    expect(dateField.IsDate()).toBe(true);
    expect(dateField.IsFixed()).toBe(true);
    expect(paragraph.GetText()).toBe(CH_TXTATR_BREAKWORD);
    const displayed = dateField.Expand();
    const marker = new SwPosition(paragraph, 0);
    const end = new SwPosition(paragraph, 1);
    try {
      act(
        /** Formats the original one-character field. @returns Nothing. */ () => {
          shell.SetPaM(end, marker);
          session.view.Execute(WRITER_COMMAND_IDS.bold);
        },
      );
    } finally {
      marker.Dispose();
      end.Dispose();
    }
    const page = screen.getByRole("document", { name: "Page 1" });
    const editor = within(page).getByRole("textbox");
    expect(fireEvent.keyDown(editor, { key: "Home" })).toBe(false);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);

    fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Update" }), { key: "ArrowRight" });
    const convert = screen.getByRole("menuitem", { name: "Convert Field To Text" });
    expect(convert).toBeEnabled();
    fireEvent.click(convert);
    expect(paragraph.GetText()).toBe(displayed);
    expect(paragraph.GetpSwpHints()?.GetOrdinaryFields() ?? []).toHaveLength(0);
    expect(document.GetUndoManager().GetUndoActionCount()).toBe(3);
    const lastItems = paragraph.GetCharacterItemsAt(displayed.length - 1);
    try {
      expect((lastItems.Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetBoolValue()).toBe(true);
    } finally {
      lastItems.Dispose();
    }

    act(
      /** Restores the date field through native history. @returns Dispatch result. */ () =>
        session.view.Execute(WRITER_COMMAND_IDS.undo),
    );
    expect(paragraph.GetText()).toBe(CH_TXTATR_BREAKWORD);
    expect(paragraph.GetpSwpHints()?.GetOrdinaryFields()[0]?.GetAttr().GetField().Expand()).toBe(
      displayed,
    );
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);

    act(
      /** Repeats the conversion through native history. @returns Dispatch result. */ () =>
        session.view.Execute(WRITER_COMMAND_IDS.redo),
    );
    expect(paragraph.GetText()).toBe(displayed);
    expect(paragraph.GetpSwpHints()?.GetOrdinaryFields() ?? []).toHaveLength(0);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it.each([
  [WRITER_COMMAND_IDS.insertDateFieldVar, true, false],
  [WRITER_COMMAND_IDS.insertTimeField, false, true],
  [WRITER_COMMAND_IDS.insertTimeFieldVar, false, false],
] as const)(
  "inserts %s with its native subtype",
  /** Tests the remaining date and time slots. @param command - Native UNO command. @param date - Expected calendar subtype. @param fixed - Expected fixed subtype. @returns Nothing. */ (
    command,
    date,
    fixed,
  ) => {
    const session = createWriterDocumentSession();
    try {
      expect(session.view.Execute(command)).toMatchObject({ status: "executed", value: true });
      const paragraph = session.view.GetWrtShell().GetActiveParagraph();
      const field = paragraph.GetpSwpHints()?.GetOrdinaryFields()[0]?.GetAttr().GetField();
      assert(field instanceof SwDateTimeField);
      expect(field.IsFixed()).toBe(fixed);
      expect(field.IsDate()).toBe(date);
    } finally {
      session.Close();
    }
  },
);

it("replaces a selection across paragraphs with one date field", /** Exercises the original selection deletion and field insertion as a single undo command. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  shell.Insert("first");
  shell.SplitNode();
  shell.Insert("second");
  const [first, second] = shell.GetDoc().paragraphs;
  assert(first);
  assert(second);
  const start = new SwPosition(first, 2);
  const end = new SwPosition(second, 3);
  try {
    shell.SetPaM(end, start);
    expect(session.view.Execute(WRITER_COMMAND_IDS.insertDateField)).toMatchObject({
      status: "executed",
      value: true,
    });
    expect(shell.GetDoc().paragraphs).toHaveLength(1);
    expect(shell.GetActiveParagraph().GetText()).toBe(`fi${CH_TXTATR_BREAKWORD}ond`);
    expect(shell.GetActiveParagraph().GetpSwpHints()?.GetOrdinaryFields()).toHaveLength(1);
    session.view.Execute(WRITER_COMMAND_IDS.undo);
    expect(shell.GetDoc().paragraphs).toHaveLength(2);
    expect(first.GetText()).toBe("first");
    expect(second.GetText()).toBe("second");
  } finally {
    start.Dispose();
    end.Dispose();
    session.Close();
  }
});

it("removes the marker of an empty field and restores it on undo", /** Exercises the empty-expansion native DeleteAndJoin branch. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const node = shell.GetActiveParagraph();
  const type = document.getIDocumentFieldsAccess().GetDocInfoFieldType();
  const field = new SwDocInfoField(type, SwDocInfoSubType.Title | SwDocInfoSubType.SubFixed, "");
  const start = new SwPosition(node, 0);
  try {
    expect(node.InsertHint(new SwTextField(new SwFormatField(field, RES_TXTATR_FIELD), 0))).toBe(
      true,
    );
    start.Assign(node, 0);
    shell.SetCursor(start);
    expect(node.GetpSwpHints()?.GetDocInfoFields()[0]?.GetAttr().GetField().Expand()).toBe("");
    expect(session.view.Execute(WRITER_COMMAND_IDS.convertSelectedField)).toMatchObject({
      status: "executed",
      value: true,
    });
    expect(node.GetText()).toBe("");
    expect(node.GetpSwpHints()?.GetOrdinaryFields() ?? []).toHaveLength(0);
    session.view.Execute(WRITER_COMMAND_IDS.undo);
    expect(node.GetText()).toBe(CH_TXTATR_BREAKWORD);
    expect(node.GetpSwpHints()?.GetDocInfoFields()).toHaveLength(1);
  } finally {
    start.Dispose();
    session.Close();
  }
});
