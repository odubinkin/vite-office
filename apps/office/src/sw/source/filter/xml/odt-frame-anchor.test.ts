/** @fileoverview Verifies original ODF frame-bound ownership through Writer import, transport and export. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { SdrTextVertAdjust as A } from "../../../../svx/inc/sdtaitm";
import { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import { DocumentArchive } from "../../../../package/source/zippackage/document-archive";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { Size } from "../../../../tools/inc/gen";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { ODF_NAMESPACES as NS } from "../../../../xmloff/source/core/xmltoken";
import {
  decodeWriterDocument,
  encodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RES_ANCHOR } from "../../../inc/hintids";
import { aFrameFormatSetRange } from "../../core/bastyp/init";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { SwDoc } from "../../core/doc/doc";
import { MakeFlySection } from "../../core/doc/doclay";
import { SetFlyFrameAttr } from "../../core/doc/docfly";
import { CollectFlyAtFlyFrames } from "../../core/layout/flycnt";
import { readOdtDocument } from "./swxml";
import { writeOdtDocument } from "./wrtxml";

it("retains the original Frame2 attached to Frame1 in tdf169651.odt", /** Uses the native nested-frame regression document and verifies its structural ODF anchor. @returns Completion. */ async () => {
  const metadata = { title: "Frame ownership" };
  const fixture = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf169651.odt"),
  );
  const source = (await readOdtDocument(fixture, metadata)).document;
  let transferred: SwDoc | undefined;
  let reopened: SwDoc | undefined;
  try {
    transferred = decodeWriterDocument(structuredClone(encodeWriterDocument(source)));
    const bytes = await writeOdtDocument(transferred, metadata);
    const xml = await (await DocumentArchive.open(bytes)).readTextEntry("content.xml");
    const parsed = new DOMParser().parseFromString(xml, "application/xml");
    const nested = [...parsed.getElementsByTagNameNS(NS.draw, "frame")].find(
      /** Finds the original nested frame element. @param frame - Exported element. @returns Whether matched. */
      (frame) => frame.getAttributeNS(NS.draw, "name") === "Frame2",
    );
    assert(nested);
    expect(nested.getAttributeNS(NS.text, "anchor-type")).toBe("frame");
    expect(nested.parentElement?.localName).toBe("text-box");
    expect(nested.parentElement?.parentElement?.getAttributeNS(NS.draw, "name")).toBe("Frame1");
    reopened = (await readOdtDocument(bytes, metadata)).document;
    for (const document of [source, transferred, reopened]) {
      const parent = document.GetSpzFrameFormats().FindFormatByName("Frame1");
      const child = document.GetSpzFrameFormats().FindFormatByName("Frame2");
      const start = parent?.GetContent().GetContentIdx()?.GetNode();
      assert(start?.IsStartNode() && child);
      expect(child.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_FLY);
      expect(child.GetAnchor().GetAnchorNode()).toBe(start);
      expect(CollectFlyAtFlyFrames(document).get(start)?.[0]?.format).toBe(child);
    }
  } finally {
    source.Dispose();
    transferred?.Dispose();
    reopened?.Dispose();
  }
});

it("transports a graphic attached to a fly created after the graphic", /** Checks ownership order and native raster content in the Worker and ODT paths. @returns Completion. */ async () => {
  const source = new SwDoc();
  const metadata = { title: "Nested graphic" };
  const body = source.paragraphs[0];
  assert(body);
  const point = new SwPosition(body);
  const selection = new SwPaM(point);
  const items = new SfxItemSet(source.GetAttrPool(), aFrameFormatSetRange);
  const bytes = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sw/qa/extras/unowriter/data/test.jpg"),
  );
  let transferred: SwDoc | undefined;
  let reopened: SwDoc | undefined;
  try {
    const picture = source
      .GetDocumentContentOperationsManager()
      .InsertGraphic(selection, new Graphic(bytes, "image/jpeg", new Size(1200, 900)));
    const outer = MakeFlySection(source, RndStdIds.FLY_AT_PARA, point, items);
    const parent = outer.GetContent().GetContentIdx()?.GetNode();
    assert(parent?.IsStartNode());
    const structural = new SwPosition(parent);
    const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_FLY);
    try {
      anchor.SetAnchor(structural);
      items.Put(anchor);
      expect(SetFlyFrameAttr(picture, items)).toBe(true);
      items.ClearItem(RES_ANCHOR);
    } finally {
      anchor.Dispose();
      structural.Dispose();
    }
    transferred = decodeWriterDocument(structuredClone(encodeWriterDocument(source)));
    reopened = (await readOdtDocument(await writeOdtDocument(transferred, metadata), metadata))
      .document;
    for (const document of [transferred, reopened]) {
      const name = document.GetSpzFrameFormats().FindFormatByName(outer.GetName());
      const restored = name?.GetContent().GetContentIdx()?.GetNode();
      assert(restored?.IsStartNode());
      const nested = CollectFlyAtFlyFrames(document).get(restored)?.[0];
      assert(nested && "graphic" in nested);
      expect(nested.format.GetName()).toBe(picture.GetName());
      expect(nested.format.GetAnchor().GetAnchorNode()).toBe(restored);
      expect(nested.graphic.GetGraphic().GetNativeData()).toEqual(bytes);
    }
  } finally {
    selection.Dispose();
    point.Dispose();
    items.Dispose();
    source.Dispose();
    transferred?.Dispose();
    reopened?.Dispose();
  }
});

it("retains the three native text-frame content alignments from testTextFrameVertAdjust", /** Ports the upstream Writer ODT export fixture across the Worker and package boundaries. @returns Completion. */ async () => {
  const metadata = { title: "Frame content alignment" };
  const fixture = new Uint8Array(
    readFileSync(
      "../../vendor/libreoffice-reference/sw/qa/extras/odfexport/data/textframe-vertadjust.odt",
    ),
  );
  const source = (await readOdtDocument(fixture, metadata)).document;
  let transferred: SwDoc | undefined;
  let reopened: SwDoc | undefined;
  try {
    transferred = decodeWriterDocument(structuredClone(encodeWriterDocument(source)));
    reopened = (await readOdtDocument(await writeOdtDocument(transferred, metadata), metadata))
      .document;
    for (const doc of [source, transferred, reopened]) {
      for (const [name, alignment] of [
        ["Rectangle 1", A.TOP],
        ["Rectangle 2", A.CENTER],
        ["Rectangle 3", A.BOTTOM],
      ] as const) {
        const frame = doc.GetSpzFrameFormats().FindFormatByName(name);
        assert(frame instanceof SwFlyFrameFormat);
        expect(frame.GetTextVertAdjust().GetValue()).toBe(alignment);
        expect(frame.GetPrint().GetValue()).toBe(true);
      }
    }
  } finally {
    source.Dispose();
    transferred?.Dispose();
    reopened?.Dispose();
  }
});
