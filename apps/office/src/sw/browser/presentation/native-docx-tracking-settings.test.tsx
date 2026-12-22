/** @fileoverview Exercises the document properties, DOCX package and live Writer tracking controls. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import { RedlineType } from "../../../svx/inc/ctredlin";
import {
  DocumentArchive,
  DocumentArchiveWriter,
} from "../../../package/source/zippackage/document-archive";
import { RedlineFlags } from "../../inc/IDocumentRedlineAccess";
import { createWriterDocument } from "../../source/core/doc/doc";
import { SwPosition } from "../../source/core/crsr/pam";
import { GetRedlineAuthor } from "../../source/core/doc/docredln";
import { FontWeight } from "../../../tools/inc/fontenum";
import { RES_CHRATR_WEIGHT, RES_PARATR_ADJUST } from "../../inc/hintids";
import { SvxAdjust } from "../../../editeng/inc/svxenum";
import type { SvxAdjustItem } from "../../../editeng/source/items/paraitem.adjust";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { effectiveItem } from "../../source/core/unocore/unocrsrhelper";
import type { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { unicode } from "../../source/core/unocore/unocrsrhelper";
import { DocxExport } from "../../source/filter/ww8/docxexport";
import { SwXTextDocument } from "../../source/uibase/uno/unotxdoc";
import { importOOXML } from "../../source/writerfilter/filter/WriterFilter";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Replaces a native package part with independent WordprocessingML. @param bytes - Generated DOCX. @param xml - Complete replacement part. @param name - Target part. @returns Complete DOCX package. */
async function withPart(
  bytes: Uint8Array,
  xml: string,
  name = "word/settings.xml",
): Promise<Uint8Array> {
  const source = await DocumentArchive.open(bytes);
  const output = new DocumentArchiveWriter();
  for (const part of source.getEntryNames()) {
    output.putNextEntry(
      part,
      part === name ? new TextEncoder().encode(xml) : await source.readEntry(part),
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
        await withPart(await DocxExport.WriteDocument(source), xml),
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

it("ports pinned tdf89991 and displays the original tracked changes after opening DOCX", /** Opens the complete native input and exercises visibility, review, export settings and new recording. @returns Completion. */ async () => {
  const file = "tdf89991.docx";
  const bytes = new Uint8Array(
    readFileSync(`../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/${file}`),
  );
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    expect(session.view.QueryState(Commands.trackChanges).checked).toBe(false);
    expect(session.view.QueryState(Commands.showTrackedChanges).checked).toBe(true);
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
    const body = await output.readTextEntry("word/document.xml");
    const markup = new DOMParser().parseFromString(body, "application/xml");
    const marker = Array.from(markup.getElementsByTagName("w:del")).find(
      /** Locates the empty revision within paragraph properties. @param change - Word revision element. @returns Whether this is a paragraph marker. */ (
        change,
      ) =>
        change.parentElement?.tagName === "w:rPr" &&
        change.parentElement.parentElement?.tagName === "w:pPr",
    );
    expect(marker?.getAttribute("w:id")).toBe("0");
    expect(marker?.children).toHaveLength(0);
    expect(body).toContain("<w:delText>Integer sodales tincidunt tristique.");
    expect(xml).toContain('<w:revisionView w:insDel="0" w:formatting="0"/>');
    expect(xml).toContain("<w:trackRevisions/>");
    expect(xml).toMatch(/<w:compatSetting[^>]*w:name="compatibilityMode"[^>]*w:val="12"/u);
    expect(workbench.container.textContent).not.toContain("Integer sodales tincidunt tristique.");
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
    expect(workbench.container.textContent).toContain("Integer sodales tincidunt tristique.");
    const table = session.docShell.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable();
    const original = table.entries().length;
    expect(original).toBeGreaterThan(15);
    expect(
      table
        .entries()
        .some(
          /** Finds the imported paragraph mark deletion. @param change - Imported entry. @returns Whether it joins consecutive paragraphs. */ (
            change,
          ) =>
            change.GetRedlineData().GetType() === RedlineType.Delete &&
            change.Start().GetNode() !== change.End().GetNode() &&
            change.Start().GetContentIndex() === change.Start().GetNode().GetTextNode()?.Len(),
        ),
    ).toBe(true);
    act(
      /** Opens the view's actual review child. @returns Nothing. */ () => {
        session.view.Execute(Commands.acceptTrackedChanges);
      },
    );
    const review = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    const rows = review.getAllByRole("row");
    expect(rows).toHaveLength(original + 1);
    const first = table.entries()[0];
    assert(first);
    const firstOffset = first.Start().GetContentIndex();
    expect(first.GetRedlineData().GetType()).toBe(RedlineType.Insert);
    assert(rows[1]);
    fireEvent.click(within(rows[1]).getByRole("button"));
    fireEvent.click(review.getByRole("button", { name: "Accept" }));
    expect(table.entries()).toHaveLength(original - 1);
    expect(table.entries()).not.toContain(first);
    fireEvent.keyDown(screen.getByRole("dialog", { name: "Manage Changes" }), { key: "Escape" });
    act(
      /** Types through the original shell using the imported recording state. @returns Nothing. */ () => {
        const shell = session.view.GetWrtShell();
        expect(shell.Undo()).toBe(true);
        expect(table.entries()[0]?.Start().GetContentIndex()).toBe(firstOffset);
        const node = shell.GetDoc().paragraphs.at(-1);
        assert(node);
        const position = new SwPosition(node, node.Len());
        try {
          shell.UpdateCursor(position);
          expect(shell.Insert("New revision")).toBe(true);
        } finally {
          position.Dispose();
        }
      },
    );
    expect(table.entries()).toHaveLength(original + 1);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("round-trips inline insertions and deletions, retaining the Epoch fallback and exact boundaries", /** Checks the real package pipeline and native redline range owners. @returns Completion. */ async () => {
  const source = createWriterDocument();
  try {
    const xml = `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p>
      <w:r><w:t>before</w:t></w:r>
      <w:ins w:id="1" w:author="Ada"><w:r><w:t>add</w:t></w:r><w:r><w:t>ed</w:t></w:r></w:ins>
      <w:r><w:t>-</w:t></w:r>
      <w:del w:id="2" w:author="Lin" w:date="2025-04-05T06:07:08Z"><w:r><w:delText>gone</w:delText></w:r></w:del>
      <w:r><w:t>after</w:t></w:r></w:p></w:body></w:document>`;
    const input = await withPart(await DocxExport.WriteDocument(source), xml, "word/document.xml");
    const imported = await importOOXML(input, {});
    let doc: typeof imported | undefined;
    try {
      const bytes = await DocxExport.WriteDocument(imported);
      const archive = await DocumentArchive.open(bytes);
      const body = await archive.readTextEntry("word/document.xml");
      expect(body).toContain('<w:ins w:id="0" w:author="Ada"><w:r><w:t>added</w:t></w:r></w:ins>');
      expect(body).toContain(
        '<w:del w:id="1" w:author="Lin" w:date="2025-04-05T06:07:08Z"><w:r><w:delText>gone</w:delText></w:r></w:del>',
      );
      doc = await importOOXML(bytes, {});
      const node = doc.paragraphs[0];
      assert(node);
      expect(node.GetText()).toBe("beforeadded-goneafter");
      const ranges = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries();
      expect(
        ranges.map(
          /** Reads actual registered positions and imported metadata. @param range - Real Writer redline. @returns Identity and offsets. */ (
            range,
          ) => {
            const data = range.GetRedlineData();
            return [
              data.GetType(),
              GetRedlineAuthor(data.GetAuthor()),
              data.GetTimeStamp().GetDate(),
              range.Start().GetContentIndex(),
              range.End().GetContentIndex(),
            ];
          },
        ),
      ).toEqual([
        [RedlineType.Insert, "Ada", 19700101, 6, 11],
        [RedlineType.Delete, "Lin", 20250405, 12, 16],
      ]);
    } finally {
      doc?.Dispose();
      imported.Dispose();
    }
  } finally {
    source.Dispose();
  }
});

it("ports pinned tdf146171 invalid change dates across a DOCX save and reload", /** Checks the same five insertions, two deletions and absent zero dates as the native test. @returns Completion. */ async () => {
  const input = await importOOXML(
    new Uint8Array(
      readFileSync(
        "../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf146171.docx",
      ),
    ),
    {},
  );
  try {
    const saved = await importOOXML(await DocxExport.WriteDocument(input), {});
    try {
      const archive = await DocumentArchive.open(await DocxExport.WriteDocument(saved));
      const body = await archive.readTextEntry("word/document.xml");
      expect(body.match(/<w:ins\b/gu)).toHaveLength(5);
      const deletions = body.match(/<w:del\b[^>]*>/gu);
      expect(deletions).toHaveLength(2);
      expect(deletions?.join("")).not.toContain("w:date=");
    } finally {
      saved.Dispose();
    }
  } finally {
    input.Dispose();
  }
}, 120_000);

it("ports pinned tdf143911 and restores the previous bold run from Manage Changes", /** Verifies the original tdf126206.docx fixture through the live view and Word export. @returns Completion. */ async () => {
  const file = "tdf126206.docx";
  const bytes = new Uint8Array(
    readFileSync(`../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/${file}`),
  );
  const session = createWriterDocumentSession();
  const view = session.view;
  const workbench = render(<WriterWorkbench isActive view={view} />);
  try {
    await act(
      /** Opens the original Word document through Writer's shell. @returns Completion. */ async () => {
        await session.docShell.OpenDocx(bytes, session.docShell.GetDocumentState(), {
          kind: "input",
          name: file,
          filterId: "Office Open XML Text",
          source: { kind: "external", reference: bytes },
        });
      },
    );
    const document = session.docShell.GetDoc();
    const node = document.paragraphs[0];
    assert(node);
    const table = document.GetIDocumentRedlineAccess().GetRedlineTable();
    const format = table.entries()[0];
    assert(format);
    expect(table.entries()).toHaveLength(1);
    const offset = format.Start().GetContentIndex();
    expect(node.GetText().slice(offset, format.End().GetContentIndex())).toBe("ipsum");
    expect(format.GetRedlineData().GetType()).toBe(RedlineType.Format);
    const weight =
      /** Reads the actual effective character property. @param position - Text offset. @returns Weight. */ (
        position: number,
      ): FontWeight =>
        (effectiveItem(node, position, RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight();
    const currentWeight = weight(offset);
    const neighborWeight = weight(offset - 1);
    const archive = await DocumentArchive.open(await session.docShell.SerializeDocx());
    const output = new DOMParser().parseFromString(
      await archive.readTextEntry("word/document.xml"),
      "application/xml",
    );
    const prior = output.getElementsByTagName("w:rPrChange")[0];
    expect(prior?.getElementsByTagName("w:b")).toHaveLength(1);
    expect(prior?.parentElement?.parentElement?.getElementsByTagName("w:t")[0]?.textContent).toBe(
      "ipsum",
    );
    act(
      /** Opens the normal review dialog. @returns Nothing. */ () => {
        view.Execute(Commands.acceptTrackedChanges);
      },
    );
    const review = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    fireEvent.click(review.getByRole("button", { name: "Formatted" }));
    fireEvent.click(review.getByRole("button", { name: "Reject" }));
    expect(table.entries()).toHaveLength(0);
    expect(weight(offset)).toBe(FontWeight.WEIGHT_BOLD);
    expect(weight(offset - 1)).toBe(neighborWeight);
    act(
      /** Replays the formatting history through the actual Writer shell. @returns Nothing. */ () => {
        expect(view.GetWrtShell().Undo()).toBe(true);
      },
    );
    expect(weight(offset)).toBe(currentWeight);
    expect(table.entries()).toHaveLength(1);
  } finally {
    workbench.unmount();
    session.Close();
  }
});

it("round-trips run formatting above an insertion without applying it to neighboring text", /** Checks registered revision layers and the property context at its boundary. @returns Completion. */ async () => {
  const source = createWriterDocument();
  try {
    const xml = `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p>
      <w:ins w:id="1" w:author="Ada"><w:r><w:t>plain</w:t></w:r><w:r><w:rPr><w:rPrChange w:id="2" w:author="Lin"><w:rPr><w:b/></w:rPr></w:rPrChange></w:rPr><w:t>changed</w:t></w:r><w:r><w:t>after</w:t></w:r></w:ins>
      <w:r><w:t>end</w:t></w:r></w:p></w:body></w:document>`;
    const input = await withPart(await DocxExport.WriteDocument(source), xml, "word/document.xml");
    const first = await importOOXML(input, {});
    try {
      const reopened = await importOOXML(await DocxExport.WriteDocument(first), {});
      const session = createWriterDocumentSession();
      session.docShell.ReplaceDocument(reopened, session.docShell.GetDocumentState(), {
        kind: "untitled",
        name: "Run formatting",
      });
      try {
        const ranges = reopened.GetIDocumentRedlineAccess().GetRedlineTable().entries();
        expect(
          ranges.map(
            /** Reads the represented revision stack and endpoints. @param range - Existing redline. @returns Change type and endpoints. */ (
              range,
            ) => [
              range.GetRedlineData().GetType(),
              range.GetRedlineData().GetNext()?.GetType(),
              range.Start().GetContentIndex(),
              range.End().GetContentIndex(),
            ],
          ),
        ).toEqual([
          [RedlineType.Insert, undefined, 0, 5],
          [RedlineType.Format, RedlineType.Insert, 5, 12],
          [RedlineType.Insert, undefined, 12, 17],
        ]);
        const node = reopened.paragraphs[0];
        assert(node);
        const cursor = new SwPosition(node, 6);
        try {
          session.view.GetWrtShell().SetCursor(cursor);
        } finally {
          cursor.Dispose();
        }
        expect((effectiveItem(node, 6, RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
          FontWeight.WEIGHT_NORMAL,
        );
        expect(session.view.Execute(Commands.rejectTrackedChange).status).toBe("executed");
        expect((effectiveItem(node, 6, RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
          FontWeight.WEIGHT_BOLD,
        );
        expect((effectiveItem(node, 12, RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
          FontWeight.WEIGHT_NORMAL,
        );
      } finally {
        session.Close();
      }
    } finally {
      first.Dispose();
    }
  } finally {
    source.Dispose();
  }
});

it("folds a dated same-author format change covering exactly its insertion", /** Covers the native equal-range same-author combination rule. @returns Completion. */ async () => {
  const carrier = createWriterDocument();
  try {
    const xml = `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p>
      <w:ins w:id="1" w:author="Ada" w:date="2025-04-05T06:07:08Z"><w:r><w:rPr><w:b/><w:rPrChange w:id="2" w:author="Ada" w:date="2025-04-05T06:08:08Z"><w:rPr/></w:rPrChange></w:rPr><w:t>inserted</w:t></w:r></w:ins>
      </w:p></w:body></w:document>`;
    const bytes = await withPart(await DocxExport.WriteDocument(carrier), xml, "word/document.xml");
    const doc = await importOOXML(bytes, {});
    try {
      const ranges = doc.GetIDocumentRedlineAccess().GetRedlineTable().entries();
      expect(ranges).toHaveLength(1);
      expect(ranges[0]?.GetRedlineData().GetType()).toBe(RedlineType.Insert);
      expect(ranges[0]?.GetRedlineData().GetNext()).toBeUndefined();
      const node = doc.paragraphs[0];
      assert(node);
      expect((effectiveItem(node, 1, RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
        FontWeight.WEIGHT_BOLD,
      );
    } finally {
      doc.Dispose();
    }
  } finally {
    carrier.Dispose();
  }
});

it("ports pinned testExportingUnknownStyleInRedline through DOCX and the browser graph", /** Checks the exact unresolved Word style in the previous paragraph properties. @returns Completion. */ async () => {
  const source = await importOOXML(
    new Uint8Array(
      readFileSync(
        "../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/UnknownStyleInRedline.docx",
      ),
    ),
    {},
  );
  try {
    const reopened = decodeWriterDocument(encodeWriterDocument(source));
    try {
      const bytes = await DocxExport.WriteDocument(reopened);
      const second = await importOOXML(bytes, {});
      try {
        const archive = await DocumentArchive.open(await DocxExport.WriteDocument(second));
        const xml = new DOMParser().parseFromString(
          await archive.readTextEntry("word/document.xml"),
          "application/xml",
        );
        const previousStyles = Array.from(xml.getElementsByTagName("w:pPrChange")).flatMap(
          /** Collects only style IDs within the previous paragraph properties. @param change - Revision element. @returns Prior style IDs. */ (
            change,
          ) =>
            Array.from(
              change.getElementsByTagName("w:pStyle"),
              /** Reads the original Word style identifier. @param style - Style element. @returns Word ID. */
              (style) => style.getAttribute("w:val"),
            ),
        );
        expect(previousStyles).toContain("UnknownStyle");
      } finally {
        second.Dispose();
      }
    } finally {
      reopened.Dispose();
    }
  } finally {
    source.Dispose();
  }
});

it("rejects a DOCX paragraph-format revision and restores only that paragraph's previous properties", /** Checks the native style fallback, paragraph items and Undo through the real review dialog. @returns Completion. */ async () => {
  const carrier = createWriterDocument();
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench view={session.view} isActive />);
  try {
    const seed = carrier.paragraphs[0];
    assert(seed);
    seed.ChgFormatColl(carrier.GetTextFormatColl("heading-1"));
    const xml = `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>
      <w:p><w:pPr><w:pStyle w:val="Heading1"/><w:jc w:val="center"/>
        <w:pPrChange w:id="1" w:author="Ada" w:date="2025-04-05T06:07:08Z"><w:pPr><w:jc w:val="right"/></w:pPr></w:pPrChange>
      </w:pPr><w:r><w:t>Changed paragraph</w:t></w:r></w:p>
      <w:p><w:pPr><w:jc w:val="left"/></w:pPr><w:r><w:t>Neighbor</w:t></w:r></w:p>
      </w:body></w:document>`;
    const bytes = await withPart(await DocxExport.WriteDocument(carrier), xml, "word/document.xml");
    await act(
      /** Opens the document through the real Writer view. @returns Completion. */ async () => {
        await session.docShell.OpenDocx(bytes, session.docShell.GetDocumentState(), {
          kind: "input",
          name: "paragraph-format.docx",
          filterId: "Office Open XML Text",
          source: { kind: "external", reference: bytes },
        });
      },
    );
    const doc = session.docShell.GetDoc();
    const [first, second] = doc.paragraphs;
    assert(first && second);
    const currentStyle = first.GetTextFormatColl();
    expect(currentStyle).not.toBe(doc.GetTextFormatColl("default"));
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    expect(table.entries()).toHaveLength(1);
    expect(table.entries()[0]?.GetRedlineData().GetType()).toBe(RedlineType.ParagraphFormat);
    const align =
      /** Reads the native paragraph adjustment. @param node - Original paragraph. @returns Alignment. */ (
        node: typeof first,
      ) => (node.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust();
    expect(align(first)).toBe(SvxAdjust.Center);
    expect(align(second)).toBe(SvxAdjust.ParaStart);
    const exported = await DocumentArchive.open(await session.docShell.SerializeDocx());
    const body = new DOMParser().parseFromString(
      await exported.readTextEntry("word/document.xml"),
      "application/xml",
    );
    const previous = body.getElementsByTagName("w:pPrChange")[0];
    expect(previous?.getElementsByTagName("w:jc")[0]?.getAttribute("w:val")).toBe("right");
    act(
      /** Opens Manage Changes through the original command. @returns Nothing. */ () => {
        session.view.Execute(Commands.acceptTrackedChanges);
      },
    );
    const review = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    fireEvent.click(review.getByRole("button", { name: "Paragraph formatting changed" }));
    fireEvent.click(review.getByRole("button", { name: "Reject" }));
    expect(align(first)).toBe(SvxAdjust.ParaEnd);
    expect(first.GetTextFormatColl()).toBe(doc.GetTextFormatColl("default"));
    expect(align(second)).toBe(SvxAdjust.ParaStart);
    expect(table.entries()).toHaveLength(0);
    act(
      /** Reverses the review through native history. @returns Nothing. */ () => {
        expect(session.view.GetWrtShell().Undo()).toBe(true);
      },
    );
    expect(align(first)).toBe(SvxAdjust.Center);
    expect(first.GetTextFormatColl()).toBe(currentStyle);
    expect(table.entries()).toHaveLength(1);
  } finally {
    workbench.unmount();
    session.Close();
    carrier.Dispose();
  }
});

it("ports pinned tdf126245 and exports the numbering retained by a paragraph-format change", /** Checks prior list identity in the actual original Word package. @returns Completion. */ async () => {
  const source = await importOOXML(
    new Uint8Array(
      readFileSync(
        "../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf126245.docx",
      ),
    ),
    {},
  );
  try {
    const archive = await DocumentArchive.open(await DocxExport.WriteDocument(source));
    const body = new DOMParser().parseFromString(
      await archive.readTextEntry("word/document.xml"),
      "application/xml",
    );
    const previous = body.getElementsByTagName("w:pPrChange")[0];
    expect(previous?.getElementsByTagName("w:numId")[0]?.getAttribute("w:val")).toBe("1");
    const definitions = new DOMParser().parseFromString(
      await archive.readTextEntry("word/numbering.xml"),
      "application/xml",
    );
    expect(
      Array.from(
        definitions.getElementsByTagName("w:num"),
        /** Reads the exported list instance identifier. @param item - Word numbering definition. @returns Word ID. */
        (item) => item.getAttribute("w:numId"),
      ),
    ).toContain("1");
  } finally {
    source.Dispose();
  }
});

it("ports pinned tdf124491 for tracked formatting of empty paragraphs", /** Checks the original Word fixture and the native placement of the empty format revision. @returns Completion. */ async () => {
  const source = await importOOXML(
    new Uint8Array(
      readFileSync(
        "../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf124491.docx",
      ),
    ),
    {},
  );
  try {
    const archive = await DocumentArchive.open(await DocxExport.WriteDocument(source));
    const word = new DOMParser().parseFromString(
      await archive.readTextEntry("word/document.xml"),
      "application/xml",
    );
    const paragraphs = word.getElementsByTagName("w:p");
    const change = paragraphs[1]?.getElementsByTagName("w:rPrChange")[0];
    expect(change?.parentElement?.parentElement?.tagName).toBe("w:r");
    expect(paragraphs[3]?.getElementsByTagName("w:rPrChange")).toHaveLength(0);
  } finally {
    source.Dispose();
  }
});

it("round-trips and rejects a DOCX format revision on an empty paragraph marker", /** Exercises the native redline range, review dialog and unchanged following text. @returns Completion. */ async () => {
  const carrier = createWriterDocument();
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench view={session.view} isActive />);
  try {
    const xml = `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>
      <w:p><w:pPr><w:rPr><w:b/><w:rPrChange w:id="1" w:author="Ada"><w:rPr><w:i/></w:rPr></w:rPrChange></w:rPr></w:pPr></w:p>
      <w:p><w:r><w:rPr><w:b/></w:rPr><w:t>Neighbor</w:t></w:r></w:p>
      </w:body></w:document>`;
    const bytes = await withPart(await DocxExport.WriteDocument(carrier), xml, "word/document.xml");
    const intermediate = await importOOXML(bytes, {});
    let output: Uint8Array;
    try {
      const change = intermediate.GetIDocumentRedlineAccess().GetRedlineTable().entries()[0];
      assert(change);
      expect(change.GetExtraData()).toBeUndefined();
      output = await DocxExport.WriteDocument(intermediate);
    } finally {
      intermediate.Dispose();
    }
    await act(
      /** Reopens the generated Word file through the Writer shell. @returns Completion. */ async () => {
        await session.docShell.OpenDocx(output, session.docShell.GetDocumentState(), {
          kind: "input",
          name: "paragraph-marker.docx",
          filterId: "Office Open XML Text",
          source: { kind: "external", reference: output },
        });
      },
    );
    const document = session.docShell.GetDoc();
    const [first, second] = document.paragraphs;
    assert(first && second);
    const table = document.GetIDocumentRedlineAccess().GetRedlineTable();
    expect(table.entries()).toHaveLength(1);
    const revision = table.entries()[0];
    expect(revision?.GetRedlineData().GetType()).toBe(RedlineType.Format);
    expect(revision?.Start().GetNode()).toBe(first);
    expect(revision?.End().GetNode()).toBe(second);
    expect(revision?.End().GetContentIndex()).toBe(0);
    const markerWeight =
      /** Reads the weight of the original, empty paragraph. @returns Native weight. */ () =>
        (first.GetAttr(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight();
    expect(markerWeight()).toBe(FontWeight.WEIGHT_BOLD);
    act(
      /** Opens the review dialog from the original Writer command. @returns Nothing. */ () => {
        session.view.Execute(Commands.acceptTrackedChanges);
      },
    );
    const review = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    fireEvent.click(review.getByRole("button", { name: "Formatted" }));
    fireEvent.click(review.getByRole("button", { name: "Reject" }));
    expect(table.entries()).toHaveLength(0);
    expect(markerWeight()).toBe(FontWeight.WEIGHT_NORMAL);
    expect(second.GetText()).toBe("Neighbor");
    expect((effectiveItem(second, 0, RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
      FontWeight.WEIGHT_BOLD,
    );
    act(
      /** Restores the actual format revision and formatting snapshot. @returns Nothing. */ () => {
        expect(session.view.GetWrtShell().Undo()).toBe(true);
      },
    );
    expect(table.entries()).toHaveLength(1);
    expect(markerWeight()).toBe(FontWeight.WEIGHT_BOLD);
  } finally {
    workbench.unmount();
    session.Close();
    carrier.Dispose();
  }
});

it("ports pinned tdf145720 for named Word move ranges", /** Checks the shared native move ID and Word move range metadata. @returns Completion. */ async () => {
  const doc = await importOOXML(
    new Uint8Array(
      readFileSync(
        "../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf104797.docx",
      ),
    ),
    {},
  );
  try {
    const moves = doc
      .GetIDocumentRedlineAccess()
      .GetRedlineTable()
      .entries()
      .filter(
        /** Selects the two directions, including split move portions. @param range - Native redline. @returns Whether it belongs to the move. */ (
          range,
        ) => range.GetRedlineData().GetMovedID() > 1,
      );
    expect(
      new Set(
        moves.map(
          /** Reads the native group ID. @param range - Move portion. @returns Move ID. */ (
            range,
          ) => range.GetRedlineData().GetMovedID(),
        ),
      ),
    ).toEqual(new Set([2]));
    expect(
      new Set(
        moves.map(
          /** Reads the native direction. @param range - Move portion. @returns Redline type. */ (
            range,
          ) => range.GetRedlineData().GetType(),
        ),
      ),
    ).toEqual(new Set([RedlineType.Insert, RedlineType.Delete]));
    expect(
      moves.some(
        /** Detects a terminating move that tracks the paragraph separator. @param range - Move portion. @returns Whether the range crosses a separator. */ (
          range,
        ) => range.Start().GetNodeIndex() < range.End().GetNodeIndex(),
      ),
    ).toBe(true);
    const archive = await DocumentArchive.open(await DocxExport.WriteDocument(doc));
    const word = new DOMParser().parseFromString(
      await archive.readTextEntry("word/document.xml"),
      "application/xml",
    );
    const paragraphs = word.getElementsByTagName("w:p");
    for (const [index, direction] of ["From", "To"].entries()) {
      const starts = paragraphs[index]?.getElementsByTagName(`w:move${direction}RangeStart`);
      const ends = paragraphs[index]?.getElementsByTagName(`w:move${direction}RangeEnd`);
      expect(starts).toHaveLength(1);
      expect(ends).toHaveLength(1);
      expect(starts?.[0]?.getAttribute("w:id")).toBe(ends?.[0]?.getAttribute("w:id"));
      expect(starts?.[0]?.getAttribute("w:name")).toBe("move471382752");
      expect(starts?.[0]?.getAttribute("w:author")).toBe("Tekijä");
      expect(starts?.[0]?.getAttribute("w:date")).toBe("1970-01-01T00:00:00Z");
    }
  } finally {
    doc.Dispose();
  }
});

it.each([
  ["Accept", "A||move|B"],
  ["Reject", "A|move||B"],
] as const)(
  "%s in Manage Changes reviews both sides of an imported DOCX move",
  /** Exercises paired native decisions, preserved unrelated insertion and one-step undo. @param action - Review decision. @param result - Reviewed text. @returns Completion. */ async (
    action,
    result,
  ) => {
    const carrier = createWriterDocument();
    const session = createWriterDocumentSession();
    const workbench = render(<WriterWorkbench view={session.view} isActive />);
    try {
      const xml = `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p>
        <w:r><w:t>A|</w:t></w:r>
        <w:moveFromRangeStart w:id="11" w:name="paired" w:author="Ada"/>
        <w:moveFrom w:id="12" w:author="Ada"><w:r><w:t>move</w:t></w:r></w:moveFrom>
        <w:moveFromRangeEnd w:id="11"/>
        <w:r><w:t>|</w:t></w:r>
        <w:moveToRangeStart w:id="13" w:name="paired" w:author="Ada"/>
        <w:moveTo w:id="14" w:author="Ada"><w:r><w:t>move</w:t></w:r></w:moveTo>
        <w:moveToRangeEnd w:id="13"/>
        <w:ins w:id="15" w:author="Ada"><w:r><w:t>|B</w:t></w:r></w:ins>
        </w:p></w:body></w:document>`;
      const bytes = await withPart(
        await DocxExport.WriteDocument(carrier),
        xml,
        "word/document.xml",
      );
      await act(
        /** Opens the package through the normal Writer shell. @returns Completion. */ async () => {
          await session.docShell.OpenDocx(bytes, session.docShell.GetDocumentState(), {
            kind: "input",
            name: "move.docx",
            filterId: "Office Open XML Text",
            source: { kind: "external", reference: bytes },
          });
        },
      );
      const doc = session.docShell.GetDoc();
      const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
      expect(
        table
          .entries()
          .map(
            /** Reads original group identities in range order. @param range - Native change. @returns Move group. */ (
              range,
            ) => range.GetRedlineData().GetMovedID(),
          ),
      ).toEqual([2, 2, 0]);
      act(
        /** Opens the review dialog from the original Writer command. @returns Nothing. */ () => {
          session.view.Execute(Commands.acceptTrackedChanges);
        },
      );
      const review = within(screen.getByRole("dialog", { name: "Manage Changes" }));
      fireEvent.click(review.getByRole("button", { name: "Moved (deletion)" }));
      fireEvent.click(review.getByRole("button", { name: action }));
      expect(doc.paragraphs[0]?.GetText()).toBe(result);
      expect(table.entries()).toHaveLength(1);
      expect(table.entries()[0]?.GetRedlineData().GetMovedID()).toBe(0);
      act(
        /** Restores both sides of the original move. @returns Nothing. */ () => {
          expect(session.view.GetWrtShell().Undo()).toBe(true);
        },
      );
      expect(doc.paragraphs[0]?.GetText()).toBe("A|move|move|B");
      expect(table.entries()).toHaveLength(3);
    } finally {
      workbench.unmount();
      session.Close();
      carrier.Dispose();
    }
  },
);

it.each([
  ["tdf165059_broken.docx", "outside move ranges"],
  ["tdf165933.docx", "moved deletion text"],
] as const)(
  "ports pinned %s for %s",
  /** Runs the original export assertions, including a positive assertion for a real moved source. @param fixture - Original document. @param scenario - Original behavior. @returns Completion. */ async (
    fixture,
    scenario,
  ) => {
    const doc = await importOOXML(
      new Uint8Array(
        readFileSync("../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/" + fixture),
      ),
      {},
    );
    try {
      const archive = await DocumentArchive.open(await DocxExport.WriteDocument(doc));
      const word = new DOMParser().parseFromString(
        await archive.readTextEntry("word/document.xml"),
        "application/xml",
      );
      const from = word.getElementsByTagName("w:moveFrom");
      if (scenario === "outside move ranges") {
        expect(from).toHaveLength(0);
        expect(word.getElementsByTagName("w:moveTo")).toHaveLength(0);
        expect(word.getElementsByTagName("w:ins")).toHaveLength(1);
        expect(word.getElementsByTagName("w:del")).toHaveLength(1);
        expect(word.getElementsByTagName("w:delText")).toHaveLength(1);
      } else {
        const run = Array.from(from).find(
          /** Finds a real move wrapper rather than a marker property. @param element - Move element. @returns Whether it wraps a run. */ (
            element,
          ) => element.firstElementChild?.tagName === "w:r",
        );
        assert(run);
        expect(run.getElementsByTagName("w:delText")).toHaveLength(0);
        expect(run.getElementsByTagName("w:t").length).toBeGreaterThan(0);
      }
    } finally {
      doc.Dispose();
    }
  },
);
