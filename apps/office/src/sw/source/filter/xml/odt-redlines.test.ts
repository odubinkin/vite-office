/** @fileoverview LibreOffice ODT redline fixtures through native Writer nodes and Worker transfer. */
import {
  GetRedlineAuthor,
  InsertRedlineAuthor,
  SwRangeRedline,
  SwRedlineData,
} from "../../core/doc/docredln";
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { DocumentArchive } from "../../../../package/source/zippackage/document-archive";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SvxFontHeightItem } from "../../../../editeng/source/items/textitem.height";
import { RES_CHRATR_FONTSIZE, RES_TXTATR_CHARFMT } from "../../../inc/hintids";
import {
  decodeWriterDocument,
  encodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import { SwDoc } from "../../core/doc/doc";
import { SectionType, SwSectionData } from "../../core/docnode/section";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { SwTableNode } from "../../core/docnode/node";
import { SwFormatCharFormat } from "../../core/txtnode/fmtatr2";
import { effectiveItem } from "../../core/unocore/unocrsrhelper";
import { SwASCWriter } from "../ascii/wrtasc";
import { readOdtDocument } from "./swxml";
import { importWriterXml } from "./xmlimp";
import { writeOdtDocument, writeOdtXml } from "./wrtxml";

const metadata = { title: "Writer tracked changes" };
const fixtures = "../../vendor/libreoffice-reference/sw/qa/extras/odfexport/data";

/** Checks the original model, the Worker result and the next ODT import. @param document - Imported fixture. @param check - Original core assertion. @returns Saved content stream. */
async function roundTrip(document: SwDoc, check: (document: SwDoc) => void): Promise<string> {
  let worker: SwDoc | undefined;
  let reopened: SwDoc | undefined;
  try {
    check(document);
    worker = decodeWriterDocument(structuredClone(encodeWriterDocument(document)));
    check(worker);
    const output = await writeOdtDocument(worker, metadata);
    reopened = (await readOdtDocument(output, metadata)).document;
    check(reopened);
    const archive = await DocumentArchive.open(output);
    return await archive.readTextEntry("content.xml");
  } finally {
    reopened?.Dispose();
    worker?.Dispose();
    document.Dispose();
  }
}

it("exports a full midnight datetime from testMidnightRedlineDatetime", /** Ports the original dateTime assertion through ODT. @returns Completion. */ async () => {
  const fixture = readFileSync(`${fixtures}/midnight_redline.fodt`, "utf8");
  const content = fixture.replaceAll("office:document", "office:document-content");
  const { document } = importWriterXml(undefined, content, metadata);
  const saved = await roundTrip(
    document,
    /** Inspects the imported tracked changes and their document metadata. @param model - Imported Writer model. @returns Nothing. */ (
      model,
    ) => {
      const owner = model.GetIDocumentRedlineAccess();
      const ranges = owner.GetRedlineTable().entries();
      expect(ranges).toHaveLength(1);
      const [range] = ranges;
      assert(range);
      expect(range.GetRedlineData().GetType()).toBe(RedlineType.Delete);
      expect(GetRedlineAuthor(range.GetRedlineData().GetAuthor())).toBe("John Doe");
      expect(range.Start().GetNode().GetTextNode()?.GetText()).toBe("Deleted text");
      expect([range.Start().GetContentIndex(), range.End().GetContentIndex()]).toEqual([0, 12]);
    },
  );
  expect(saved).toContain("<dc:date>2001-01-01T00:00:00</dc:date>");
  expect(saved).toContain('text:track-changes="false"');
  expect(saved).toMatch(
    /<text:deletion>[\s\S]*?<text:p[^>]*>Deleted<text:s\/>text<\/text:p><\/text:deletion>/u,
  );
  expect(saved).toMatch(
    /<\/text:tracked-changes>(?:<text:sequence-decls>[\s\S]*?<\/text:sequence-decls>)?<text:p[^>]*><text:change text:change-id=/u,
  );
});

it("retains the two change portions around a single space in testWhitespace", /** Ports the two original redline portion sequences. @returns Completion. */ async () => {
  const { document } = await readOdtDocument(
    new Uint8Array(readFileSync(`${fixtures}/whitespace.odt`)),
    metadata,
  );
  await roundTrip(
    document,
    /** Verifies the tracked formatting ranges after ODT import. @param model - Imported Writer model. @returns Nothing. */ (
      model,
    ) => {
      const ranges = model.GetIDocumentRedlineAccess().GetRedlineTable().entries();
      expect(ranges).toHaveLength(2);
      for (const range of ranges) {
        const start = range.Start();
        const end = range.End();
        expect(start.GetNode()).toBe(end.GetNode());
        const text = start.GetNode().GetTextNode()?.GetText();
        assert(text);
        const from = start.GetContentIndex();
        const to = end.GetContentIndex();
        expect([text.slice(0, from), text.slice(from, to), text.slice(to)]).toEqual([
          "X ",
          " ",
          " X",
        ]);
      }
    },
  );
});

it("restores same-position deletions in their original order from testTdf107292", /** Ports the original paragraph assertion after saved deletes are shown. @returns Completion. */ async () => {
  const { document } = await readOdtDocument(
    new Uint8Array(readFileSync(`${fixtures}/tdf107292.odt`)),
    metadata,
  );
  await roundTrip(
    document,
    /** Checks tracked ranges created at adjacent character offsets. @param model - Imported Writer model. @returns Nothing. */ (
      model,
    ) => {
      const ranges = model.GetIDocumentRedlineAccess().GetRedlineTable().entries();
      expect(ranges).toHaveLength(3);
      expect(model.paragraphs[0]?.GetText()).toBe("Lorem ipsum dolor sit...");
      expect(
        ranges.map(
          /** Reads both content offsets of a native redline for comparison. @param range - Native redline range. @returns Start and end offsets. */ (
            range,
          ) => [range.Start().GetContentIndex(), range.End().GetContentIndex()],
        ),
      ).toEqual([
        [0, 6],
        [6, 11],
        [11, 18],
      ]);
    },
  );
});

it.each([
  ["format-char-style-change.odt", false],
  ["format-charstyle-direct.odt", true],
] as const)(
  "preserves the previous character format from %s",
  /** Ports the original named and direct format redline fixture assertions. @param fixture - Original package. @param withSize - Whether the direct font sizes are present. @returns Completion. */
  async (fixture, withSize) => {
    const bytes = new Uint8Array(
      readFileSync(`../../vendor/libreoffice-reference/sw/qa/filter/xml/data/${fixture}`),
    );
    const { document } = await readOdtDocument(bytes, metadata);
    const saved = await roundTrip(
      document,
      /** Verifies the imported redline table and change metadata. @param model - Imported Writer model. @returns Nothing. */ (
        model,
      ) => {
        const table = model.GetIDocumentRedlineAccess().GetRedlineTable().entries();
        expect(table).toHaveLength(1);
        const range = table[0];
        assert(range);
        expect(range.GetRedlineData().GetType()).toBe(RedlineType.Format);
        const old = range.GetExtraData()?.GetItemSet();
        assert(old);
        const named = old.GetItemIfSet(RES_TXTATR_CHARFMT, false);
        assert(named instanceof SwFormatCharFormat);
        expect(named.GetCharFormat()?.GetName()).toBe("Strong Emphasis");
        const start = range.Start();
        const node = start.GetNode().GetTextNode();
        assert(node);
        const current = effectiveItem(node, start.GetContentIndex(), RES_TXTATR_CHARFMT);
        assert(current instanceof SwFormatCharFormat);
        expect(current.GetCharFormat()?.GetName()).toBe("Quote Char");
        if (withSize) {
          const oldHeight = old.GetItemIfSet(RES_CHRATR_FONTSIZE, false);
          const currentHeight = effectiveItem(node, start.GetContentIndex(), RES_CHRATR_FONTSIZE);
          assert(
            oldHeight instanceof SvxFontHeightItem && currentHeight instanceof SvxFontHeightItem,
          );
          expect(oldHeight.GetHeight()).toBe(480);
          expect(currentHeight.GetHeight()).toBe(720);
        }
      },
    );
    expect(saved).toContain("<text:format-change loext:style-name=");
  },
);

it("keeps the structural tracked table from testTdf132911", /** Ports the original table admission and verifies both connected boundary nodes. @returns Completion. */ async () => {
  const bytes = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf132911.odt"),
  );
  const { document } = await readOdtDocument(bytes, metadata);
  const saved = await roundTrip(
    document,
    /** Checks that structural tracked changes point to the imported table nodes. @param model - Imported Writer model. @returns Nothing. */ (
      model,
    ) => {
      const nodes = model.GetNodes();
      const body = nodes.GetSectionBlocks(nodes.GetEndOfContent().StartOfSectionNode());
      const tables = body.filter(
        /** Finds the table node among the document body's section blocks. @param node - Writer body node. @returns Whether the node is a Writer table. */ (
          node,
        ) => node instanceof SwTableNode,
      );
      expect(tables).toHaveLength(1);
      const [table] = tables;
      assert(table);
      const change = model
        .GetIDocumentRedlineAccess()
        .GetRedlineTable()
        .entries()
        .find(
          /** Finds the native redline that starts on the selected table node. @param range - Native redline. @returns Whether the range starts on the table. */ (
            range,
          ) => range.Start().GetNode() === table,
        );
      assert(change);
      expect(change.End().GetNode().GetIndex()).toBe(table.EndOfSectionNode().GetIndex() + 1);
      expect(change.End().GetContentIndex()).toBe(0);
    },
  );
  expect(saved).toMatch(
    /<text:change-start text:change-id="([^"]+)"\/><table:table [\s\S]*?<\/table:table><text:p[^>]*><text:change-end text:change-id="\1"\/>/u,
  );
});

it("retains the protected section in testSectionProtection2", /** Ports the ODT import assertion despite the source region without a closing marker. @returns Completion. */ async () => {
  const bytes = new Uint8Array(
    readFileSync(
      "../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/sectionprot2.odt",
    ),
  );
  const { document } = await readOdtDocument(bytes, metadata);
  await roundTrip(
    document,
    /** Checks that import restores the section owners of the tracked ranges. @param model - Imported Writer model. @returns Nothing. */ (
      model,
    ) => {
      const sections = model
        .GetNodes()
        .entries()
        .filter(
          /** Selects section nodes that own themselves. @param node - Writer document node. @returns Whether this is the section owner. */ (
            node,
          ) => node.GetSectionNode() === node,
        );
      expect(sections[0]?.GetSectionNode()?.GetSection().IsProtect()).toBe(true);
    },
  );
});

it("restores the original visible deletion when ODT export is cancelled", /** Verifies the live positions and flags while the pinned source deletion moves to and from its saved section. @returns Nothing. */ () => {
  const fixture = readFileSync(`${fixtures}/midnight_redline.fodt`, "utf8");
  const content = fixture.replaceAll("office:document", "office:document-content");
  const { document } = importWriterXml(undefined, content, metadata);
  const paragraph = document.paragraphs[0];
  assert(paragraph);
  const position = new SwPosition(paragraph, 4);
  const access = document.GetIDocumentRedlineAccess();
  const flags = access.GetRedlineFlags();
  const undo = document.GetUndoManager().DoesUndo();
  let cancelled = false;
  try {
    expect(
      /** Exports with a cancellation callback to exercise persistent redline handling. @returns ODT export completion. */ () =>
        writeOdtXml(document, metadata, {
          isCancelled:
            /** Supplies the current cancellation flag to the import control. @returns Whether parsing should be cancelled. */ () =>
              cancelled,
          /** Cancels once the exporter has entered the temporary native visibility state. @param stage - Filter stage. @returns Nothing. */
          onProgress(stage) {
            if (stage !== "styles") return;
            expect(paragraph.GetText()).toBe("");
            const deleted = access.GetRedlineTable().entries()[0]?.GetContentStart();
            expect(
              deleted
                ?.GetNodes()
                .at(deleted.GetIndex() + 1)
                .GetTextNode()
                ?.GetText(),
            ).toBe("Deleted text");
            cancelled = true;
          },
        }),
    ).toThrow("ODT operation was cancelled.");
    expect(access.GetRedlineFlags()).toBe(flags);
    expect(document.GetUndoManager().DoesUndo()).toBe(undo);
    expect(paragraph.GetText()).toBe("Deleted text");
    expect(position.GetNode() === paragraph).toBe(true);
    expect(position.GetContentIndex()).toBe(4);
    expect(access.GetRedlineTable().entries()[0]?.GetContentStart()).toBeUndefined();
  } finally {
    position.Dispose();
    document.Dispose();
  }
});

it("extracts the visible selection text from the pinned tdf158277 redline", /** Ports the fixture and assertion at the ASCII selection boundary. @returns Nothing. */ () => {
  const fixture = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/uitest/data/tdf158277.fodt",
    "utf8",
  );
  const { document } = importWriterXml(
    undefined,
    fixture.replaceAll("office:document", "office:document-content"),
    metadata,
  );
  try {
    const node = document.paragraphs[0];
    assert(node);
    const start = new SwPosition(node, 0);
    const end = new SwPosition(node, node.Len());
    const range = new SwPaM(end, start);
    start.Dispose();
    end.Dispose();
    const writer = new SwASCWriter();
    writer.m_bASCII_NoLastLineEnd = true;
    writer.m_bExportParagraphNumbering = false;
    try {
      expect(writer.Write(range)).toBe("This is not visible");
      writer.m_bHideDeleteRedlines = true;
      expect(writer.Write(range)).toBe("This is visible");
    } finally {
      range.Dispose();
    }
  } finally {
    document.Dispose();
  }
});

it.each([true, false])(
  "retains the saved tdf158277 show-changes setting across the Worker and ODT",
  /** Tests direct view property capture and the native redline state. @param showChanges - Original saved setting. @returns Completion. */ async (
    showChanges,
  ) => {
    const fixture = readFileSync(
      "../../vendor/libreoffice-reference/sw/qa/uitest/data/tdf158277.fodt",
      "utf8",
    );
    const root = fixture.match(/<office:document [^>]*>/u)?.[0];
    const settings = fixture.match(/<office:settings>[\s\S]*?<\/office:settings>/u)?.[0];
    assert(root && settings);
    const settingsXml =
      root.replace("office:document", "office:document-settings") +
      settings.replace(
        'config:name="ShowRedlineChanges" config:type="boolean">false',
        `config:name="ShowRedlineChanges" config:type="boolean">${showChanges}`,
      ) +
      "</office:document-settings>";
    const { document } = importWriterXml(
      undefined,
      fixture.replaceAll("office:document", "office:document-content"),
      metadata,
      undefined,
      { settingsXml },
    );
    await roundTrip(
      document,
      /** Verifies independent layout visibility and retained live deletion ranges. @param model - Restored document. @returns Nothing. */ (
        model,
      ) => {
        const redlines = model.GetIDocumentRedlineAccess();
        expect(redlines.IsHideRedlines()).toBe(!showChanges);
        expect(redlines.GetRedlineTable().entries()).toHaveLength(1);
        expect(model.paragraphs[0]?.GetText()).toBe("This is not visible");
      },
    );
  },
);

/** Builds two independent deleted ranges, each wrapping a named section that carries an ordinary bookmark. @returns Native nodes and redlines used by export. */
function sectionDeletions() {
  const document = new SwDoc();
  const first = document.paragraphs[0];
  assert(first);
  first.SetText("Keep removed");
  const inside = document.nodes.MakeTextNode("first section text");
  const last = document.nodes.MakeTextNode("removed tail");
  const second = document.nodes.MakeTextNode("removed second");
  const secondInside = document.nodes.MakeTextNode("second section text");
  const secondLast = document.nodes.MakeTextNode("removed end");
  document.nodes.InsertTextSection(
    second,
    new SwSectionData(SectionType.Content, "Retained parent"),
    undefined,
    secondLast,
  );
  const ranges = [];
  for (const [leading, from, middle, trailing, author] of [
    [first, 4, inside, last, "First author"],
    [second, 0, secondInside, secondLast, "Second author"],
  ] as const) {
    const section = document.nodes.InsertTextSection(
      middle,
      new SwSectionData(SectionType.Content, author),
      undefined,
      middle,
    );
    const child = document.nodes.InsertTextSection(
      middle,
      new SwSectionData(SectionType.Content, author + " child"),
      undefined,
      middle,
    );
    leading.ChgFormatColl(document.MakeTextFormatColl(author + " leading"), false);
    middle.ChgFormatColl(document.MakeTextFormatColl(author + " nested"), false);
    trailing.ChgFormatColl(document.MakeTextFormatColl(author + " trailing"), false);
    const start = new SwPosition(leading, from);
    const end = new SwPosition(trailing, 7);
    const bookmarkStart = new SwPosition(middle, 0);
    const bookmarkEnd = new SwPosition(middle, 5);
    const mark = new SwPaM(bookmarkEnd, bookmarkStart);
    try {
      const bookmark = document.GetIDocumentMarkAccess().MakeBookmark(mark, author);
      assert(bookmark);
      const change = new SwRangeRedline(
        new SwRedlineData(
          RedlineType.Delete,
          InsertRedlineAuthor(author),
          new DateTime(DateTime.SYSTEM),
          0,
          "",
        ),
        end,
        start,
      );
      document.GetIDocumentRedlineAccess().GetRedlineTable().Insert(change);
      ranges.push({ leading, from, middle, trailing, author, section, child, bookmark, change });
    } finally {
      mark.Dispose();
      bookmarkEnd.Dispose();
      bookmarkStart.Dispose();
      end.Dispose();
      start.Dispose();
    }
  }
  return { document, ranges };
}

it("saves multi-paragraph deletions and named sections in native ODT change payloads", /** Verifies the ODT deletion payload, exact live restoration, and the reopening path. @returns Completion. */ async () => {
  const { document, ranges } = sectionDeletions();
  const originalNodes = document.nodes.entries();
  let reopened: SwDoc | undefined;
  try {
    const output = await writeOdtDocument(document, metadata);
    const archive = await DocumentArchive.open(output);
    const content = await archive.readTextEntry("content.xml");
    const body = content.split("</text:tracked-changes>")[1];
    assert(body);
    expect(body).not.toContain('text:name="First author"');
    expect(body).not.toContain('text:name="Second author"');
    expect(body).toContain("Keep");
    expect(body).toContain("tail");
    expect(body).toContain("end");
    const payloads = [...content.matchAll(/<text:deletion>([\s\S]*?)<\/text:deletion>/gu)];
    expect(payloads).toHaveLength(2);
    expect(payloads[0]?.[1]).toContain('<text:section text:name="First author"');
    expect(payloads[1]?.[1]).toContain('<text:section text:name="Second author"');
    expect(payloads[0]?.[1]).toContain('<text:bookmark-start text:name="First author"/>');
    expect(payloads[1]?.[1]).toContain('<text:bookmark-start text:name="Second author"/>');
    expect(document.nodes.entries()).toEqual(originalNodes);
    for (const range of ranges) {
      expect(range.change.HasMark()).toBe(true);
      expect(range.change.Start().GetNode()).toBe(range.leading);
      expect(range.change.Start().GetContentIndex()).toBe(range.from);
      expect(range.change.End().GetNode()).toBe(range.trailing);
      expect(range.change.End().GetContentIndex()).toBe(7);
      expect(range.middle.FindSectionNode()).toBe(range.child);
      expect(range.child.StartOfSectionNode()).toBe(range.section);
      expect(range.leading.GetTextFormatColl().GetName()).toBe(range.author + " leading");
      expect(range.trailing.GetTextFormatColl().GetName()).toBe(range.author + " trailing");
      expect(document.GetIDocumentMarkAccess().FindMark(range.author)).toBe(range.bookmark);
      expect(range.bookmark.GetMarkStart().GetNode()).toBe(range.middle);
    }
    reopened = (await readOdtDocument(output, metadata)).document;
    const changes = reopened.GetIDocumentRedlineAccess().GetRedlineTable().entries();
    expect(changes).toHaveLength(2);
    for (const [index, change] of changes.entries()) {
      const original = ranges[index];
      assert(original);
      expect(change.HasMark()).toBe(true);
      expect(change.GetContentStart()).toBeUndefined();
      expect(change.Start().GetContentIndex()).toBe(original.from);
      expect(change.End().GetContentIndex()).toBe(7);
      expect(change.Start().GetNode().GetTextNode()?.GetText()).toBe(original.leading.GetText());
      expect(change.End().GetNode().GetTextNode()?.GetText()).toBe(original.trailing.GetText());
      expect(change.Start().GetNode().GetTextNode()?.GetTextFormatColl().GetName()).toBe(
        original.author + " leading",
      );
      expect(change.End().GetNode().GetTextNode()?.GetTextFormatColl().GetName()).toBe(
        original.author + " trailing",
      );
      const bookmark = reopened.GetIDocumentMarkAccess().FindMark(original.author);
      const text = bookmark?.GetMarkStart().GetNode().GetTextNode();
      expect(text?.GetText()).toBe(original.middle.GetText());
      expect(text?.GetTextFormatColl().GetName()).toBe(original.author + " nested");
      const owner = text?.FindSectionNode();
      expect(owner?.GetSection().GetSectionData().name).toBe(original.author + " child");
      expect(owner?.StartOfSectionNode().GetSectionNode()?.GetSection().GetSectionData().name).toBe(
        original.author,
      );
      expect(
        owner
          ?.StartOfSectionNode()
          .StartOfSectionNode()
          .GetSectionNode()
          ?.GetSection()
          .GetSectionData().name,
      ).toBe(index === 1 ? "Retained parent" : undefined);
    }
  } finally {
    reopened?.Dispose();
    document.Dispose();
  }
});

it("restores original section deletion nodes if ODT export fails after hiding the changes", /** Exercises the native save restoration order and the temporary undo lifetime. @returns Nothing. */ () => {
  const { document, ranges } = sectionDeletions();
  const originalNodes = document.nodes.entries();
  const undo = document.GetUndoManager();
  try {
    expect(
      /** Throws during serialization with both original ranges temporarily hidden. @returns Nothing. */
      () =>
        document.GetIDocumentRedlineAccess().WithRedlinesHiddenForExport(
          document,
          /** Checks temporary redline state before interrupting serialization. @returns Never. */ () => {
            if (
              !ranges.every(
                /** Confirms the native ranges have been moved to saved deletion sections. @param range - Original change. @returns Whether collapsed for export. */
                ({ change }) => !change.HasMark() && change.GetContentStart() !== undefined,
              )
            )
              throw new Error("Export did not collapse both changes.");
            throw new Error("ODT serialization interrupted");
          },
        ),
    ).toThrow("ODT serialization interrupted");
    expect(document.nodes.entries()).toEqual(originalNodes);
    expect(undo.DoesUndo()).toBe(true);
    expect(undo.GetUndoActionCount()).toBe(0);
    expect(undo.GetUndoNodes().Count()).toBe(0);
    for (const range of ranges) {
      expect(range.change.Start().GetNode()).toBe(range.leading);
      expect(range.change.End().GetNode()).toBe(range.trailing);
      expect(range.change.GetContentStart()).toBeUndefined();
    }
  } finally {
    document.Dispose();
  }
});

it("preserves adjacent inline and nested deletion boundaries when saving ODT", /** Checks the original and reopened tables for a shared native boundary. @returns Completion. */ async () => {
  const { document, ranges } = sectionDeletions();
  const first = ranges[0];
  assert(first);
  const start = new SwPosition(first.trailing, 7);
  const end = new SwPosition(first.trailing, 8);
  let reopened: SwDoc | undefined;
  let worker: SwDoc | undefined;
  try {
    const inline = new SwRangeRedline(
      new SwRedlineData(
        RedlineType.Delete,
        InsertRedlineAuthor("Inline"),
        new DateTime(DateTime.SYSTEM),
        0,
        "",
      ),
      end,
      start,
    );
    const table = document.GetIDocumentRedlineAccess().GetRedlineTable();
    table.Insert(inline);
    worker = decodeWriterDocument(structuredClone(encodeWriterDocument(document)));
    const output = await writeOdtDocument(worker, metadata);
    for (const tableOwner of [
      document,
      (reopened = (await readOdtDocument(output, metadata)).document),
    ]) {
      const [nested, character] = tableOwner
        .GetIDocumentRedlineAccess()
        .GetRedlineTable()
        .entries();
      assert(nested && character);
      expect(nested.End().compare(character.Start())).toBe(0);
      expect(character.Start().GetContentIndex()).toBe(7);
      expect(character.End().GetContentIndex()).toBe(8);
      expect(character.End().GetNode().GetTextNode()?.GetText()).toBe("removed tail");
    }
    expect(table.entries()[1]).toBe(inline);
  } finally {
    reopened?.Dispose();
    worker?.Dispose();
    end.Dispose();
    start.Dispose();
    document.Dispose();
  }
});

it("restores two saved whole tables at the same ODT anchor in original order", /** Covers consecutive structural deletions through the real Worker graph and ODT filter. @returns Completion. */ async () => {
  const document = new SwDoc();
  const first = document.nodes.MakeTableNode("First deletion");
  const second = document.nodes.MakeTableNode("Second deletion");
  const firstText = document.nodes.AppendTableRow(first, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
  const secondText = document.nodes.AppendTableRow(second, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(firstText && secondText);
  firstText.SetText("First content");
  secondText.SetText("Second content");
  const tail = document.nodes.MakeTextNode("Remaining");
  const a = new SwPosition(first.GetTableNode());
  const b = new SwPosition(second.GetTableNode());
  const c = new SwPosition(tail);
  const table = document.GetIDocumentRedlineAccess().GetRedlineTable();
  const data = new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.SYSTEM), 0, "");
  table.Insert(new SwRangeRedline(data, b, a));
  table.Insert(new SwRangeRedline(data.Clone(), c, b));
  a.Dispose();
  b.Dispose();
  c.Dispose();
  const content = await roundTrip(
    document,
    /** Rebinds the two native structural changes consecutively before the same surviving paragraph. @param model - Current Writer document. @returns Nothing. */
    (model) => {
      const [firstTable, secondTable] = model.GetTables();
      assert(firstTable && secondTable);
      const [firstChange, secondChange] = model
        .GetIDocumentRedlineAccess()
        .GetRedlineTable()
        .entries();
      assert(firstChange && secondChange);
      expect(firstChange.Start().GetNode()).toBe(firstTable.GetTableNode());
      expect(firstChange.End().GetNode()).toBe(secondTable.GetTableNode());
      expect(secondChange.Start().GetNode()).toBe(secondTable.GetTableNode());
      expect(secondChange.End().GetNode().GetTextNode()?.GetText()).toBe("Remaining");
      expect(firstTable.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText()).toBe(
        "First content",
      );
      expect(secondTable.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText()).toBe(
        "Second content",
      );
    },
  );
  expect([...content.matchAll(/<text:deletion>/gu)]).toHaveLength(2);
  expect(content.split("</text:tracked-changes>")[1]).not.toContain("<table:table ");
});

it("exports automatic styles used by a table in a mixed deletion from deleted_table.fodt", /** Ports testDeletedTableAutostylesExport through the browser document transfer and ODT round trip. @returns Completion. */ async () => {
  const content = readFileSync(`${fixtures}/deleted_table.fodt`, "utf8").replaceAll(
    "office:document",
    "office:document-content",
  );
  const { document } = importWriterXml(undefined, content, metadata);
  const saved = await roundTrip(
    document,
    /** Ensures the original deletion still covers the table after import and Worker transfer. @param model - Restored Writer model. @returns Nothing. */
    (model) => {
      const table = model.GetTables()[0]?.GetTableNode();
      const change = model.GetIDocumentRedlineAccess().GetRedlineTable().entries()[0];
      assert(table && change);
      expect(change.Start().GetNodeIndex()).toBeLessThan(table.GetIndex());
      expect(change.End().GetNodeIndex()).toBeGreaterThan(table.EndOfSectionIndex());
    },
  );
  const deletion = /<text:deletion>([\s\S]*?)<\/text:deletion>/u.exec(saved)?.[1];
  assert(deletion);
  const style = /<table:table [^>]*table:style-name="([^"]+)"/u.exec(deletion)?.[1];
  assert(style);
  expect(saved).toContain(`style:name="${style}" style:family="table"`);
});

it("moves a saved table-start range back before a surviving paragraph suffix", /** Exercises the non-content CopyToSection and ALLFLYS MoveFromSection branches. @returns Completion. */ async () => {
  const doc = new SwDoc();
  const [ending] = doc.paragraphs;
  assert(ending);
  ending.SetText("Deleted|retained");
  const table = doc.nodes.MakeTableNodeBefore(ending, "Leading", {});
  table.AddColumnWidth(3000);
  const cell = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(cell);
  cell.SetText("Cell");
  const start = new SwPosition(table.GetTableNode());
  const end = new SwPosition(ending, "Deleted".length);
  doc
    .GetIDocumentRedlineAccess()
    .GetRedlineTable()
    .Insert(
      new SwRangeRedline(
        new SwRedlineData(
          RedlineType.Delete,
          InsertRedlineAuthor("Writer"),
          new DateTime(DateTime.SYSTEM),
          0,
          "",
        ),
        end,
        start,
      ),
    );
  start.Dispose();
  end.Dispose();
  const xml = await roundTrip(
    doc,
    /** Checks the live deletion boundary before and after transport and import. @param candidate - Current Writer graph. @returns Nothing. */ (
      candidate,
    ) => {
      const redline = candidate.GetIDocumentRedlineAccess().GetRedlineTable().entries()[0];
      expect(redline?.Start().GetNode()).toBe(candidate.GetTables()[0]?.GetTableNode());
      expect(redline?.End().GetNode()).toBe(candidate.paragraphs[0]);
      expect(redline?.End().GetContentIndex()).toBe("Deleted".length);
      expect(candidate.paragraphs[0]?.GetText()).toBe("Deleted|retained");
    },
  );
  expect(xml.split("</text:tracked-changes>")[1]).toContain("|retained");
  expect(xml.split("</text:tracked-changes>")[1]).not.toContain("Deleted");
});
