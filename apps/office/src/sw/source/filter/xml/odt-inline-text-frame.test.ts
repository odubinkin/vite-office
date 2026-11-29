/** @fileoverview Preserves native text frame ownership through ODT and the Writer Worker transfer. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import {
  decodeWriterDocument,
  encodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import type { SwDoc } from "../../core/doc/doc";
import { CollectTextFlyFrames } from "../../core/layout/flycnt";
import { SwTextNode } from "../../core/txtnode/ndtxt";
import { readOdtDocument } from "./swxml";
import { writeOdtDocument } from "./wrtxml";

it("retains the three textframes.odt frames and their original inline owner on reopen", /** Uses the fixture from upstream testTextFrames and verifies the Writer ODT and Worker paths. @returns Completion. */ async () => {
  const metadata = { title: "Text frames" };
  const fixture = new Uint8Array(
    readFileSync("../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/textframes.odt"),
  );
  const source = (await readOdtDocument(fixture, metadata)).document;
  let worker: SwDoc | undefined;
  let reopened: SwDoc | undefined;
  try {
    worker = decodeWriterDocument(structuredClone(encodeWriterDocument(source)));
    reopened = (await readOdtDocument(await writeOdtDocument(worker, metadata), metadata)).document;
    for (const document of [source, worker, reopened]) {
      const frames = [...CollectTextFlyFrames(document, true).values()].flat();
      expect(
        frames
          .map(
            /** Reads one imported fly name. @param frame - Bound original text frame. @returns Format name. */
            ({ format }) => format.GetName(),
          )
          .sort(),
      ).toEqual(["Frame1", "Frame2", "Frame3"]);
      const frame = frames.find(
        /** Finds the fixture's as-character fly. @param candidate - Native frame. @returns Whether it is inline. */
        ({ format }) => format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AS_CHAR,
      );
      assert(frame);
      const anchor = frame.format.GetAnchor();
      const marker = anchor
        .GetAnchorNode()
        ?.GetTextNode()
        ?.GetpSwpHints()
        ?.GetTextAttrForCharAt(anchor.GetAnchorContentOffset());
      expect(marker?.GetAttr().GetFrameFormat()).toBe(frame.format);
      const paragraph = frame.content[0];
      assert(paragraph instanceof SwTextNode);
      expect(paragraph.GetText()).toBe("Frame bound „as character“");
    }
  } finally {
    source.Dispose();
    worker?.Dispose();
    reopened?.Dispose();
  }
});
