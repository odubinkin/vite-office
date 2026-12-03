/** @fileoverview Exercises the native document information page with attached ODT fields. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { LANGUAGE_ENGLISH_US } from "../../../i18nlangtag/inc/lang";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { NUMBERFORMAT_ENTRY_NOT_FOUND } from "../../../svl/inc/zforlist";
import {
  createManifestProperty,
  createManifestXml,
} from "../../../package/source/manifest/ManifestWriter";
import { packXmlPackage } from "../../../package/source/zippackage/xml-package";
import { ODF_NAMESPACES } from "../../../xmloff/source/core/xmltoken";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwDocInfoSubType as Info } from "../../source/core/fields/docufld";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const MIME = "application/vnd.oasis.opendocument.text";
const names = { title: "Document information" };
const namespace = `xmlns:office="${ODF_NAMESPACES.office}" xmlns:text="${ODF_NAMESPACES.text}" xmlns:meta="${ODF_NAMESPACES.meta}" xmlns:dc="${ODF_NAMESPACES.dc}"`;

/** Mounts a Writer document with native metadata and attached fields. @param paragraph - ODF paragraph contents. @returns Mounted document and session. */
async function mountDocument(paragraph: string) {
  const manifest = createManifestXml([
    [createManifestProperty("FullPath", "/"), createManifestProperty("MediaType", MIME)],
    [
      createManifestProperty("FullPath", "content.xml"),
      createManifestProperty("MediaType", "text/xml"),
    ],
    [
      createManifestProperty("FullPath", "meta.xml"),
      createManifestProperty("MediaType", "text/xml"),
    ],
  ]);
  const bytes = await packXmlPackage({
    mimetype: MIME,
    "META-INF/manifest.xml": manifest,
    "meta.xml": `<office:document-meta ${namespace}><office:meta>
      <dc:title>Live title</dc:title>
      <meta:initial-creator>Creator</meta:initial-creator>
      <meta:creation-date>2020-02-07T13:06:45</meta:creation-date>
      <meta:user-defined meta:name="Build">Current build</meta:user-defined>
      <meta:user-defined meta:name="Version">Next version</meta:user-defined>
      <meta:user-defined meta:name="Delivery" meta:value-type="date">2020-02-08</meta:user-defined>
    </office:meta></office:document-meta>`,
    "content.xml": `<office:document-content ${namespace}><office:body><office:text><text:p>${paragraph}</text:p></office:text></office:body></office:document-content>`,
  });
  const { document } = await readOdtDocument(bytes, names);
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: names.title,
  });
  const mounted = render(<WriterWorkbench isActive view={session.view} />);
  const node = document.paragraphs[0];
  assert(node);
  const textNode = node;
  const fields = node.GetpSwpHints()?.GetDocInfoFields() ?? [];

  /** Opens the native command at a field or places the caret for insertion. @param offset - Marker or insertion position. @param command - Writer command. @returns Nothing. */
  function open(
    offset: number,
    command: typeof Commands.editField | typeof Commands.insertField,
  ): void {
    const point = new SwPosition(textNode, offset);
    try {
      act(
        /** Dispatches at the attached field or insertion cursor. @returns Nothing. */ () => {
          session.view.GetWrtShell().SetPaM(point);
          expect(session.view.Execute(command).status).toBe("executed");
        },
      );
    } finally {
      point.Dispose();
    }
  }

  /** Releases the mounted Writer document. @returns Nothing. */
  function close(): void {
    mounted.unmount();
    session.Close();
  }
  return { document, node, fields, open, close, session };
}

/** Scopes controls to the open Edit Fields dialog. @returns Modal query scope. */
function editor() {
  return within(screen.getByRole("dialog", { name: "Edit Fields" }));
}

/** Selects a field option from a native list. @param list - Accessible list name. @param label - Option name. @returns Nothing. */
function choose(list: HTMLElement, label: string): void {
  const option = within(list).getByRole<HTMLOptionElement>("option", { name: label });
  fireEvent.change(list, { target: { value: option.value } });
}

/** Clicks a modal action and waits for field updates and travel. @param name - Button label. @returns Completion. */
async function clickAction(name: string): Promise<void> {
  await act(
    /** Dispatches the requested modal action. @returns Completion. */ async () => {
      fireEvent.click(editor().getByRole("button", { name }));
    },
  );
}

it("edits a creation timestamp, travels to the title and updates its fixed presentation", /** Exercises date format selection, travel and undo. @returns Completion. */ async () => {
  const { fields, open, close, session } = await mountDocument(
    '<text:initial-creator/> | <text:title text:fixed="true">Saved title</text:title>',
  );
  try {
    const [created, title] = fields;
    assert(created && title);
    expect(created.GetAttr().GetField().Expand()).toBe("Creator");
    open(created.GetStart(), Commands.editField);
    expect(editor().getByRole<HTMLOptionElement>("option", { name: "Created" }).selected).toBe(
      true,
    );
    expect(editor().getByRole("listbox", { name: "Format" })).toBeDisabled();
    choose(editor().getByRole("listbox", { name: "Select" }), "Time");
    expect(editor().getByRole("listbox", { name: "Format" })).toBeEnabled();
    choose(editor().getByRole("listbox", { name: "Select" }), "Date");
    choose(editor().getByRole("listbox", { name: "Format" }), "1999-12-01");
    await clickAction("Next field of same type");
    expect(created.GetAttr().GetField().GetSubType()).toBe(Info.Create | Info.SubDate);
    expect(created.GetAttr().GetField().Expand()).toBe("2020-02-07");
    expect(editor().getByRole<HTMLOptionElement>("option", { name: "Title" }).selected).toBe(true);
    expect(editor().getByRole("listbox", { name: "Select" })).toBeDisabled();
    fireEvent.click(editor().getByRole("checkbox", { name: "Fixed content" }));
    await clickAction("OK");
    expect(title.GetAttr().GetField().Expand()).toBe("Live title");
    act(
      /** Reverts the edited document title field. @returns Nothing. */ () => {
        session.view.Execute(Commands.undo);
      },
    );
    expect(title.GetAttr().GetField().Expand()).toBe("Saved title");
  } finally {
    close();
  }
});

it("inserts a typed user property and preserves upstream fixed-name edit behavior", /** Exercises custom property enumeration and original edit rules. @returns Completion. */ async () => {
  const { document, node, fields, open, close } = await mountDocument(
    '<text:user-defined text:name="Build" text:fixed="true">Saved build</text:user-defined> | ',
  );
  try {
    const [build] = fields;
    assert(build);
    open(build.GetStart(), Commands.editField);
    const previous = document.GetUndoManager().GetUndoActionCount();
    choose(editor().getByRole("listbox", { name: "Type" }), "Version");
    await clickAction("OK");
    expect(build.GetAttr().GetField().GetName()).toBe("Build");
    expect(build.GetAttr().GetField().Expand()).toBe("Saved build");
    expect(document.GetUndoManager().GetUndoActionCount()).toBe(previous);

    open(build.GetStart(), Commands.editField);
    choose(editor().getByRole("listbox", { name: "Type" }), "Version");
    fireEvent.click(editor().getByRole("checkbox", { name: "Fixed content" }));
    await clickAction("OK");
    expect(build.GetAttr().GetField().GetName()).toBe("Version");
    expect(build.GetAttr().GetField().Expand()).toBe("Next version");

    open(node.Len(), Commands.insertField);
    const fieldsDialog = within(screen.getByRole("dialog", { name: "Fields" }));
    fireEvent.click(fieldsDialog.getByRole("tab", { name: "DocInformation" }));
    choose(fieldsDialog.getByRole("listbox", { name: "Type" }), "Delivery");
    choose(fieldsDialog.getByRole("listbox", { name: "Format" }), "1999-12-01");
    fireEvent.click(fieldsDialog.getByRole("button", { name: "Insert" }));
    const delivery = node.GetpSwpHints()?.GetDocInfoFields()[1]?.GetAttr().GetField();
    expect(delivery?.GetName()).toBe("Delivery");
    expect(delivery?.GetFormat()).toBeGreaterThan(0);
    expect(delivery?.Expand()).toBe("2020-02-08");
  } finally {
    close();
  }
});

it("defines a timestamp format in the nested Numbers dialog and saves the explicit language", /** Exercises the DocInformation format exchange and native undo. @returns Completion. */ async () => {
  const { document, fields, open, close, session } = await mountDocument("<text:initial-creator/>");
  try {
    const [created] = fields;
    assert(created);
    open(created.GetStart(), Commands.editField);
    choose(editor().getByRole("listbox", { name: "Select" }), "Date");
    const formatList = editor().getByRole("listbox", { name: "Format" });
    choose(formatList, "Additional formats…");
    const child = within(screen.getByRole("dialog", { name: "Format Number" }));
    const categories = within(child.getByRole("listbox", { name: "Category" })).getAllByRole(
      "option",
    );
    expect(categories).toHaveLength(1);
    expect(categories[0]).toHaveTextContent("Date");
    const locale = child.getByRole("combobox", { name: "Locale" });
    expect(locale).toHaveValue("automatic");
    fireEvent.change(locale, { target: { value: String(LANGUAGE_ENGLISH_US) } });
    const code = child.getByRole("textbox", { name: "Format Code" });
    fireEvent.change(code, { target: { value: 'YYYY-MM-DD" checkpoint"' } });
    fireEvent.click(child.getByRole("button", { name: "OK" }));
    expect(screen.queryByRole("dialog", { name: "Format Number" })).toBeNull();
    await clickAction("OK");
    const field = created.GetAttr().GetField();
    const numberFormat = document.GetNumberFormatter().GetEntry(field.GetFormat());
    assert(numberFormat);
    expect(numberFormat.GetLanguage()).toBe(LANGUAGE_ENGLISH_US);
    expect(text(numberFormat.GetFormatstring())).toBe('YYYY-MM-DD" checkpoint"');
    expect(field.IsAutomaticLanguage()).toBe(false);
    expect(field.Expand()).toBe("2020-02-07 checkpoint");
    act(
      /** Restores the native pre-edit creation author field. @returns Nothing. */ () => {
        session.view.Execute(Commands.undo);
      },
    );
    expect(created.GetAttr().GetField().Expand()).toBe("Creator");
  } finally {
    close();
  }
});

it("cancels a staged number format and restores the parent field editor", /** Verifies native add-list rollback and keyboard dismissal. @returns Completion. */ async () => {
  const { document, fields, open, close } = await mountDocument("<text:creation-date/>");
  const picture = unicode('YYYY-MM-DD" discarded"');
  try {
    const [created] = fields;
    assert(created);
    open(created.GetStart(), Commands.editField);
    const parentFormat = editor().getByRole("listbox", { name: "Format" });
    choose(parentFormat, "Additional formats…");
    const child = within(screen.getByRole("dialog", { name: "Format Number" }));
    fireEvent.change(child.getByRole("combobox", { name: "Locale" }), {
      target: { value: String(LANGUAGE_ENGLISH_US) },
    });
    const code = child.getByRole("textbox", { name: "Format Code" });
    fireEvent.change(code, { target: { value: text(picture) } });
    fireEvent.click(child.getByRole("button", { name: "Add" }));
    const formatter = document.GetNumberFormatter();
    expect(formatter.GetEntryKey(picture, LANGUAGE_ENGLISH_US)).not.toBe(
      NUMBERFORMAT_ENTRY_NOT_FOUND,
    );
    fireEvent.keyDown(code, { key: "Escape" });
    await act(/** Waits for pending focus restoration. @returns Completion. */ async () => {});
    expect(screen.queryByRole("dialog", { name: "Format Number" })).toBeNull();
    expect(parentFormat).toHaveFocus();
    expect(formatter.GetEntryKey(picture, LANGUAGE_ENGLISH_US)).toBe(NUMBERFORMAT_ENTRY_NOT_FOUND);
    choose(parentFormat, "Additional formats…");
    fireEvent.click(
      within(screen.getByRole("dialog", { name: "Format Number" })).getByRole("button", {
        name: "OK",
      }),
    );
    expect(parentFormat).toHaveValue("");
    await clickAction("Cancel");
  } finally {
    picture.dispose();
    close();
  }
});
