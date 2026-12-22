/** @fileoverview The native DOCX contents field, cached section and tracked moves. */
import { readFileSync } from "node:fs";
import { assert, expect, it, vi } from "vitest";
import { DocumentArchive } from "../../../../package/source/zippackage/document-archive";
import {
  decodeWriterDocument,
  encodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import type { SwDoc } from "../../core/doc/doc";
import { SwTOXBaseSection } from "../../core/inc/doctxm";
import { SwTOXElement, TOXTypes } from "../../core/tox/tox";
import { importOOXML } from "../../writerfilter/filter/WriterFilter";
import { DocxExport } from "./docxexport";

// These fixtures unpack and reopen native document packages under coverage.
vi.setConfig({ testTimeout: 120_000 });

/** Reads a pinned Word contents fixture through the normal import entry point. @param fixture - Original document filename. @returns Writer document. */
async function load(fixture: string): Promise<SwDoc> {
  const bytes = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/" + fixture,
  );
  return importOOXML(new Uint8Array(bytes), {});
}

/** Reads the generated Word content part. @param bytes - Exported package. @returns Parsed Word content. */
async function exportWord(bytes: Uint8Array): Promise<Document> {
  const archive = await DocumentArchive.open(bytes);
  return new DOMParser().parseFromString(
    await archive.readTextEntry("word/document.xml"),
    "application/xml",
  );
}

/** Gets connected native contents index sections. @param document - Native document. @returns Index sections. */
function indexes(document: SwDoc): SwTOXBaseSection[] {
  const result: SwTOXBaseSection[] = [];
  for (const node of document.GetNodes().entries()) {
    const section = node.GetSectionNode()?.GetSection();
    if (section instanceof SwTOXBaseSection && section.tox.type.type === TOXTypes.Content)
      result.push(section);
  }
  return result;
}

it.each([
  ["toc_doc.docx", ' TOC \\z \\o "1-3" \\u \\h'],
  ["preserve_Z_field_TOC.docx", ' TOC \\z \\f \\o "1-3" \\h'],
  ["PreserveWfieldTOC.docx", ' TOC \\z \\w \\f \\o "1-3" \\h'],
  ["TOC_field_b.docx", ' TOC \\b "bookmark111" \\o "1-9" \\h'],
  ["PreserveXfieldTOC.docx", ' TOC \\x \\f \\o "1-3" \\h'],
  ["testTOCFlag_u.docx", ' TOC \\z \\o "1-9" \\u \\h'],
] as const)(
  "preserves the pinned %s contents flags and actual index section",
  /** Replays the native field instruction check and verifies the Worker section. @param fixture - Pinned Word fixture. @param instruction - Original expected command. @returns Completion. */ async (
    fixture,
    instruction,
  ) => {
    const source = await load(fixture);
    let worker: SwDoc | undefined;
    let reopened: SwDoc | undefined;
    try {
      const original = indexes(source);
      expect(original).toHaveLength(1);
      assert(original[0]);
      worker = decodeWriterDocument(structuredClone(encodeWriterDocument(source)));
      const [restored] = indexes(worker);
      expect(restored?.tox.createType).toBe(original[0].tox.createType);
      expect(restored?.tox.bookmarkName).toBe(original[0].tox.bookmarkName);
      expect(restored?.tox.createType && restored.tox.createType & SwTOXElement.OutlineLevel).toBe(
        SwTOXElement.OutlineLevel,
      );
      const bytes = await DocxExport.WriteDocument(worker);
      const word = await exportWord(bytes);
      const gallery = word.getElementsByTagName("w:sdtContent")[0];
      assert(gallery);
      expect(gallery.getElementsByTagName("w:instrText")[0]?.textContent).toBe(instruction);
      reopened = await importOOXML(bytes, {});
      expect(indexes(reopened)).toHaveLength(1);
    } finally {
      reopened?.Dispose();
      worker?.Dispose();
      source.Dispose();
    }
  },
);

it("preserves the move-wrapper and field-text assertions from pinned tdf150166", /** Checks move suppression, regenerated page references and the original deletion text after index attachment. @returns Completion. */ async () => {
  const source = await load("tdf150166.docx");
  let reopened: SwDoc | undefined;
  try {
    expect(indexes(source)).toHaveLength(2);
    const bytes = await DocxExport.WriteDocument(source);
    const word = await exportWord(bytes);
    for (const tag of ["moveFromRangeStart", "moveFromRangeEnd", "moveFrom", "moveTo"])
      expect(word.getElementsByTagName(`w:${tag}`), tag).toHaveLength(0);
    expect(word.getElementsByTagName("w:del")).toHaveLength(11);
    expect(word.getElementsByTagName("w:ins")).toHaveLength(12);
    expect(word.getElementsByTagName("w:delText")).toHaveLength(7);
    expect(
      Array.from(word.getElementsByTagName("w:delInstrText")).some(
        /** Recognizes the original deleted TOC field instruction. @param field - Word field code. @returns Whether it starts the deleted index. */ (
          field,
        ) => field.textContent?.startsWith(" TOC ") === true,
      ),
    ).toBe(true);
    expect(
      Array.from(word.getElementsByTagName("w:instrText")).some(
        /** Recognizes a regenerated reference within the inserted index. @param field - Word field code. @returns Whether it is the original page reference. */ (
          field,
        ) => field.textContent === "PAGEREF _Toc54867841 \\h",
      ),
    ).toBe(true);
    reopened = await importOOXML(bytes, {});
    expect(indexes(reopened)).toHaveLength(2);
  } finally {
    reopened?.Dispose();
    source.Dispose();
  }
});
