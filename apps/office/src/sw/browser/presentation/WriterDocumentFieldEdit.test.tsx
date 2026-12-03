/** @fileoverview Exercises native Writer Document field editing, travel and history. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxNumType } from "../../../editeng/inc/svxenum";
import { ODF_NAMESPACES } from "../../../xmloff/source/core/xmltoken";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwDocStatSubType } from "../../source/core/fields/docufld";
import type { SwDoc } from "../../source/core/doc/doc";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { GetTextNodeExpandedText } from "../../source/core/txtnode/ndtxt-hints";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const metadata = { title: "Document field edit" };
const namespace = `xmlns:office="${ODF_NAMESPACES.office}" xmlns:text="${ODF_NAMESPACES.text}" xmlns:style="${ODF_NAMESPACES.style}"`;

/** Mounts a native Writer document in the existing workbench. @param document - Loaded document. @returns Session and rendered UI. */
function mountDocument(document: SwDoc) {
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  return { session, mounted: render(<WriterWorkbench isActive view={session.view} />) };
}

/** Reads a native Document-page fixture through the ODT filter. @param paragraph - ODF paragraph contents. @returns Document. */
function readDocument(paragraph: string): SwDoc {
  return importWriterXml(
    `<office:document-styles ${namespace}/>`,
    `<office:document-content ${namespace}><office:body><office:text><text:p>${paragraph}</text:p></office:text></office:body></office:document-content>`,
    metadata,
  ).document;
}

/** Opens the native Edit Fields command at the supplied marker. @param session - Mounted session. @param node - Marker owner. @param offset - Field location. @returns Nothing. */
function openField(
  session: ReturnType<typeof createWriterDocumentSession>,
  node: SwTextNode,
  offset: number,
): void {
  const point = new SwPosition(node, offset);
  try {
    act(
      /** Places the original Writer cursor before dispatching the modal. @returns Nothing. */ () => {
        session.view.GetWrtShell().SetPaM(point);
        expect(session.view.Execute(Commands.editField).status).toBe("executed");
      },
    );
  } finally {
    point.Dispose();
  }
}

/** Returns the current editable native field page. @returns Modal query scope. */
function editor() {
  return within(screen.getByRole("dialog", { name: "Edit Fields" }));
}

/** Selects a visible native field option by label. @param list - List name. @param label - Option label. @returns Nothing. */
function choose(list: string, label: string): void {
  const select = editor().getByRole("listbox", { name: list });
  const option = within(select).getByRole<HTMLOptionElement>("option", { name: label });
  fireEvent.change(select, { target: { value: option.value } });
}

/** Applies one original dialog action and waits for the new field page. @param name - Action label. @returns Completion. */
async function clickAction(name: string): Promise<void> {
  await act(
    /** Dispatches through the active field request. @returns Completion. */ async () => {
      fireEvent.click(editor().getByRole("button", { name }));
    },
  );
}

it("ports tdf143483: visits the four heading fields without changing their content", /** Replays the native fixture's bookmark, format choices and paragraph assertions. @returns Completion. */ async () => {
  const fixture = "../../vendor/libreoffice-reference/sw/qa/uitest/data/tdf143483.odt";
  const { document } = await readOdtDocument(new Uint8Array(readFileSync(fixture)), metadata);
  const { session, mounted } = mountDocument(document);
  try {
    const bookmark = document.GetIDocumentMarkAccess().GetBookmarks()[0];
    assert(bookmark);
    const start = bookmark.GetMarkStart();
    const node = start.GetNode().GetTextNode();
    assert(node);
    openField(session, node, start.GetContentIndex());
    const formats = [
      "Heading contents",
      "Heading number",
      "Heading number and contents",
      "Heading number without separator",
    ];
    const count = document.GetUndoManager().GetUndoActionCount();
    for (const [index, label] of formats.entries()) {
      if (index > 0) await clickAction("Next field of same type");
      expect(editor().getByRole<HTMLOptionElement>("option", { name: "Heading" }).selected).toBe(
        true,
      );
      expect(editor().getByRole<HTMLOptionElement>("option", { name: label }).selected).toBe(true);
    }
    await clickAction("OK");
    expect(document.GetUndoManager().GetUndoActionCount()).toBe(count);
    expect(
      document.paragraphs
        .slice(0, 6)
        .map(
          /** Reads the same paragraph strings as the original UNO enumeration. @param paragraph - Native text node. @returns Expanded content. */ (
            paragraph,
          ) => GetTextNodeExpandedText(paragraph, 0, paragraph.Len()),
        ),
    ).toEqual([
      "Another title",
      "",
      "1. Another title",
      "2. Chapter 1 -",
      "3. Chapter 1 - Another title",
      "4. 1",
    ]);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("preserves the fixed date serial while editing its offset and traveling to the time field", /** Exercises the Document page's shared date/time field type and history. @returns Completion. */ async () => {
  const document = readDocument(
    '<text:date text:fixed="true" text:date-value="2024-02-03T18:00:00" text:date-adjust="P2D">Date</text:date>' +
      '<text:time text:fixed="true" text:time-value="1899-12-30T23:20:00" text:time-adjust="PT20M">Time</text:time>',
  );
  const { session, mounted } = mountDocument(document);
  try {
    const node = document.paragraphs[0];
    const date = node?.GetpSwpHints()?.GetDateTimeFields()[0];
    assert(node && date);
    const serial = date.GetAttr().GetField().GetValue();
    openField(session, node, date.GetStart());
    expect(editor().getByRole("spinbutton", { name: "Offset in days" })).toHaveValue(2);
    fireEvent.change(editor().getByRole("spinbutton", { name: "Offset in days" }), {
      target: { value: "-1" },
    });
    await clickAction("Next field of same type");
    expect(
      within(editor().getByRole("listbox", { name: "Type" })).getByRole<HTMLOptionElement>(
        "option",
        { name: "Time" },
      ).selected,
    ).toBe(true);
    expect(editor().getByRole("spinbutton", { name: "Offset in minutes" })).toHaveValue(20);
    expect(date.GetAttr().GetField().GetValue()).toBe(serial);
    expect(date.GetAttr().GetField().GetOffset()).toBe(-1440);
    await clickAction("Cancel");
    act(
      /** Restores the offset on the original attached field. @returns Nothing. */ () => {
        session.view.Execute(Commands.undo);
      },
    );
    expect(date.GetAttr().GetField().GetOffset()).toBe(2880);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("preserves the upstream page continuation update order and edits page numbering", /** Exercises the two native page edit branches on the same field type. @returns Completion. */ async () => {
  const document = readDocument(
    '<text:page-continuation text:select-page="next" text:string-value="Original"/> ' +
      '<text:page-number style:num-format="I"/>',
  );
  const { session, mounted } = mountDocument(document);
  try {
    const node = document.paragraphs[0];
    const [continuation, page] = node?.GetpSwpHints()?.GetPageNumberFields() ?? [];
    assert(node && continuation && page);
    openField(session, node, continuation.GetStart());
    expect(editor().getByRole("textbox", { name: "Value" })).toHaveValue("Original");
    fireEvent.change(editor().getByRole("textbox", { name: "Value" }), {
      target: { value: "Edited" },
    });
    await clickAction("Next field of same type");
    expect(continuation.GetAttr().GetField().GetUserString()).toBe("Original");
    choose("Format", "1, 2, 3, ...");
    await clickAction("OK");
    expect(page.GetAttr().GetField().GetFormat()).toBe(SvxNumType.SVX_NUM_ARABIC);
    act(
      /** Reverts both page edits through the Writer history slots. @returns Nothing. */ () => {
        session.view.Execute(Commands.undo);
        session.view.Execute(Commands.undo);
      },
    );
    expect(page.GetAttr().GetField().GetFormat()).toBe(SvxNumType.SVX_NUM_ROMAN_UPPER);
    expect(continuation.GetAttr().GetField().GetUserString()).toBe("Edited");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("changes the statistic subtype and numbering of an attached field", /** Tests the Document page Select list and format on the original marker. @returns Completion. */ async () => {
  const document = readDocument("Two words <text:word-count>0</text:word-count>");
  const { session, mounted } = mountDocument(document);
  try {
    const node = document.paragraphs[0];
    const statistic = node?.GetpSwpHints()?.GetDocStatFields()[0];
    assert(node && statistic);
    openField(session, node, statistic.GetStart());
    expect(editor().getByRole<HTMLOptionElement>("option", { name: "Words" }).selected).toBe(true);
    choose("Select", "Characters");
    choose("Format", "I, II, III, ...");
    await clickAction("OK");
    expect(statistic.GetAttr().GetField().GetSubType()).toBe(SwDocStatSubType.Character);
    expect(statistic.GetAttr().GetField().GetFormat()).toBe(SvxNumType.SVX_NUM_ROMAN_UPPER);
  } finally {
    mounted.unmount();
    session.Close();
  }
});
