/** @fileoverview Exercises the document properties, DOCX package and live Writer tracking controls. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import {
  DocumentArchive,
  DocumentArchiveWriter,
} from "../../../package/source/zippackage/document-archive";
import { RedlineFlags } from "../../inc/IDocumentRedlineAccess";
import { createWriterDocument } from "../../source/core/doc/doc";
import { unicode } from "../../source/core/unocore/unocrsrhelper";
import { DocxExport } from "../../source/filter/ww8/docxexport";
import { SwXTextDocument } from "../../source/uibase/uno/unotxdoc";
import { importOOXML } from "../../source/writerfilter/filter/WriterFilter";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Replaces the settings part of a native package with independent WordprocessingML. @param bytes - Generated DOCX. @param xml - Complete Word settings part. @returns Complete DOCX package. */
async function withSettings(bytes: Uint8Array, xml: string): Promise<Uint8Array> {
  const source = await DocumentArchive.open(bytes);
  const output = new DocumentArchiveWriter();
  for (const part of source.getEntryNames()) {
    output.putNextEntry(
      part,
      part === "word/settings.xml" ? new TextEncoder().encode(xml) : await source.readEntry(part),
    );
  }
  return output.finish();
}

it("retains native UNO recording bits and the ShowChanges visibility asymmetry", /** Verifies typed properties and distinct flags. @returns Nothing. */ () => {
  const document = createWriterDocument();
  const model = new SwXTextDocument(document);
  const access = document.GetIDocumentRedlineAccess();
  const record = unicode("RecordChanges");
  const show = unicode("ShowChanges");
  const yes = new Any(true);
  const no = new Any(false);
  try {
    access.SetRedlineFlags(RedlineFlags.Ignore | RedlineFlags.ShowDelete);
    model.setPropertyValue(record, yes);
    const recorded = model.getPropertyValue(record);
    try {
      const value: [boolean] = [false];
      expect(recorded.extract(value, "bool")).toBe(true);
      expect(value[0]).toBe(true);
      expect(access.IsRedlineOn()).toBe(false);
    } finally {
      recorded.dispose();
    }
    model.setPropertyValue(show, no);
    expect(access.IsHideRedlines()).toBe(true);
    expect(access.GetRedlineFlags()).toBe(
      RedlineFlags.On | RedlineFlags.Ignore | RedlineFlags.ShowMask,
    );
    const shown = model.getPropertyValue(show);
    try {
      const value: [boolean] = [false];
      expect(shown.extract(value, "bool")).toBe(true);
      expect(value[0]).toBe(true);
    } finally {
      shown.dispose();
    }
    model.setPropertyValue(show, yes);
    model.setPropertyValue(record, no);
    expect(access.IsHideRedlines()).toBe(true);
    expect(access.GetRedlineFlags()).toBe(RedlineFlags.Ignore | RedlineFlags.ShowMask);
  } finally {
    yes.dispose();
    no.dispose();
    show.dispose();
    record.dispose();
    model.dispose();
    document.Dispose();
  }
});

it.each([
  ["", false, false],
  ['<w:trackRevisions w:val="0"/><w:revisionView w:markup="0"/>', false, true],
  ['<w:trackRevisions/><w:revisionView w:insDel="0"/>', true, true],
  ['<w:trackRevisions/><w:revisionView w:insDel="0" w:markup="0" w:formatting="1"/>', true, false],
] as const)(
  "imports recording and visibility from Word settings %s",
  /** Checks defaults and the native formatting override. @param settings - Source settings elements. @param recording - Expected recording. @param hidden - Expected visibility. @returns Completion. */ async (
    settings,
    recording,
    hidden,
  ) => {
    const source = createWriterDocument();
    try {
      const xml = `<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${settings}</w:settings>`;
      const imported = await importOOXML(
        await withSettings(await DocxExport.WriteDocument(source), xml),
        {},
      );
      try {
        const access = imported.GetIDocumentRedlineAccess();
        expect(access.IsRedlineOn()).toBe(recording);
        expect(access.IsHideRedlines()).toBe(hidden);
        const output = await DocumentArchive.open(await DocxExport.WriteDocument(imported));
        const xml = await output.readTextEntry("word/settings.xml");
        expect(xml.includes("<w:trackRevisions/>")).toBe(recording);
        expect(xml.includes('<w:revisionView w:insDel="0" w:formatting="0"/>')).toBe(hidden);
      } finally {
        imported.Dispose();
      }
    } finally {
      source.Dispose();
    }
  },
);

it("ports pinned tdf89991 revisionView settings and updates both menu checks after opening DOCX", /** Uses the original settings part in an editable body because the source tracked content is outside the imported slice. @returns Completion. */ async () => {
  const file = "tdf89991.docx";
  const fixture = await DocumentArchive.open(
    new Uint8Array(
      readFileSync(`../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/${file}`),
    ),
  );
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    expect(session.view.QueryState(Commands.trackChanges).checked).toBe(false);
    expect(session.view.QueryState(Commands.showTrackedChanges).checked).toBe(true);
    const bytes = await withSettings(
      await session.docShell.SerializeDocx(),
      await fixture.readTextEntry("word/settings.xml"),
    );
    await act(
      /** Installs the imported document in the active Writer view. @returns Completion. */ async () => {
        await session.docShell.OpenDocx(bytes, session.docShell.GetDocumentState(), {
          kind: "input",
          name: file,
          filterId: "Office Open XML Text",
          source: { kind: "external", reference: bytes },
        });
      },
    );
    const output = await DocumentArchive.open(await session.docShell.SerializeDocx());
    const xml = await output.readTextEntry("word/settings.xml");
    expect(xml).toContain('<w:revisionView w:insDel="0" w:formatting="0"/>');
    expect(xml).toContain("<w:trackRevisions/>");
    expect(xml).toMatch(/<w:compatSetting[^>]*w:name="compatibilityMode"[^>]*w:val="12"/u);
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    const trackingMenu = screen.getByRole("menuitem", { name: "Track Changes" });
    trackingMenu.focus();
    fireEvent.keyDown(trackingMenu, { key: "ArrowRight" });
    expect(screen.getByRole("menuitemcheckbox", { name: "Record" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    const show = screen.getByRole("menuitemcheckbox", { name: "Show Tracked Changes" });
    expect(show).toHaveAttribute("aria-checked", "false");
    fireEvent.click(show);
    expect(session.view.QueryState(Commands.showTrackedChanges).checked).toBe(true);
    act(
      /** Types through the original shell using the imported recording state. @returns Nothing. */ () => {
        expect(session.view.GetWrtShell().Insert("New revision")).toBe(true);
      },
    );
    expect(
      session.docShell.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries(),
    ).toHaveLength(1);
  } finally {
    workbench.unmount();
    session.Close();
  }
});
