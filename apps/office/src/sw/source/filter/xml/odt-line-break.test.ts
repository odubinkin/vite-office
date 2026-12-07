/** @fileoverview Checks Writer clearing line breaks through ODF and Worker graph transport. */
import { expect, it } from "vitest";
import { DocumentArchive } from "../../../../package/source/zippackage/document-archive";
import { ODF_NAMESPACES } from "../../../../xmloff/source/core/xmltoken";
import {
  createOdtWorkerDocument,
  restoreOdtWorkerDocumentAsync,
} from "../../../browser/filter/xml/odt-transfer";
import { SwLineBreakClear } from "../../../inc/formatlinebreak";
import type { SwDoc } from "../../core/doc/doc";
import { readOdtDocument } from "./swxml";
import { writeOdtDocument } from "./wrtxml";
import { importWriterXml } from "./xmlimp";

const metadata = { title: "Line-break restart locations" };

/** Reads attached native line breaks across the body and table. @param doc - Writer document. @returns Text and associated points in document order. */
function paragraphs(doc: SwDoc) {
  return doc.paragraphs.map(
    /** Captures one paragraph and its native restart values. @param node - Original paragraph. @returns Text and clear modes. */
    (node) => ({
      text: node.GetText(),
      breaks: (node.GetpSwpHints()?.GetLineBreaks() ?? []).map(
        /** Reads the model-owned text point. @param hint - Attached line break. @returns Offset and restart location. */
        (hint) => [hint.GetStart(), hint.GetAttr().GetValue()],
      ),
    }),
  );
}

it("round-trips plain and clearing line breaks without duplicating their LF", /** Covers attributed LF import, ODF export, Worker graph transfer and reimport. @returns Completion. */ async () => {
  const content = `<office:document-content xmlns:office="${ODF_NAMESPACES.office}" xmlns:text="${ODF_NAMESPACES.text}" xmlns:loext="${ODF_NAMESPACES.loext}"><office:body><office:text>
    <text:p>a<text:line-break/>b<text:line-break loext:clear="left"/>c<text:line-break loext:clear="right"/>d<text:line-break loext:clear="all"/>e<text:line-break loext:clear="none"/>f<text:line-break loext:clear="unrecognized"/>g</text:p>
    </office:text></office:body></office:document-content>`;
  const expected = [
    {
      text: "a\nb\nc\nd\ne\nf\ng",
      breaks: [
        [3, SwLineBreakClear.LEFT],
        [5, SwLineBreakClear.RIGHT],
        [7, SwLineBreakClear.ALL],
        [9, SwLineBreakClear.NONE],
        [11, SwLineBreakClear.NONE],
      ],
    },
  ];
  const source = importWriterXml(undefined, content, metadata);
  try {
    expect(paragraphs(source.document)).toEqual(expected);
    const restored = await restoreOdtWorkerDocumentAsync(
      structuredClone(createOdtWorkerDocument(source)),
      undefined,
      /** Allows restoration to finish. @returns False since the operation is active. */ () =>
        false,
    );
    try {
      expect(paragraphs(restored.document)).toEqual(expected);
      const bytes = await writeOdtDocument(restored.document, metadata);
      const zip = await DocumentArchive.open(bytes);
      const xml = await zip.readTextEntry("content.xml");
      expect(xml).toContain('a<text:line-break/>b<text:line-break loext:clear="left"/>c');
      expect(xml.match(/<text:line-break(?=[ />])/g)).toHaveLength(6);
      const reopened = await readOdtDocument(bytes, metadata);
      try {
        expect(paragraphs(reopened.document)).toEqual(expected);
      } finally {
        reopened.document.Dispose();
      }
    } finally {
      restored.document.Dispose();
    }
  } finally {
    source.document.Dispose();
  }
});
