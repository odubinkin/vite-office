/** @fileoverview Exercises the native document information page with attached ODT fields. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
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
