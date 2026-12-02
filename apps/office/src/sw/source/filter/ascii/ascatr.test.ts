/** @fileoverview Verifies Writer ASCII list output over actual native PaMs without synthetic marker metadata. */
import { assert, describe, expect, it } from "vitest";
import { SwFormatField } from "../../../inc/fmtfld";
import { CH_TXT_ATR_FORMELEMENT, RES_TXTATR_FIELD } from "../../../inc/hintids";
import { SwTextField } from "../../../inc/txtfld";
import { SwDropDownField } from "../../core/fields/flddropdown";
import { createWriterDocument } from "../../core/doc/doc";
import { applyWriterParagraphList } from "../../core/doc/list";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import { SwASCWriter } from "./wrtasc";
/** Writes actual connected text nodes in clipboard mode. @param first - Native range start. @param last - Native range end. @returns Native ASCII selection. */
function copied(first: SwTextNode, last = first): string {
  const pam = new SwPaM(new SwPosition(last, last.Len()), new SwPosition(first, 0)),
    writer = new SwASCWriter();
  writer.m_bWriteClipboardDoc = true;
  try {
    return writer.Write(pam);
  } finally {
    pam.Dispose();
  }
}
describe("native ASCII list writer", /** Registers native list range output contracts. @returns Nothing. */ () => {
  it("suppresses labels for a selection confined to one native list paragraph", /** Checks native same-node selection rather than list item count. @returns Nothing. */ () => {
    const doc = createWriterDocument(),
      first = doc.paragraphs[0] as SwTextNode;
    first.SetText("One");
    applyWriterParagraphList(first, { kind: "bullet", level: 0 });
    expect(copied(first)).toBe("One");
  });
  it("exports actual numbering and configured bullets without a synthetic fallback marker", /** Checks real rule/tree ownership and ordinary adjacent text. @returns Nothing. */ () => {
    const doc = createWriterDocument(),
      first = doc.paragraphs[0] as SwTextNode,
      second = doc.nodes.MakeTextNode("Two"),
      body = doc.nodes.MakeTextNode("Body");
    first.SetText("One");
    applyWriterParagraphList(first, { kind: "numbered", level: 0 });
    applyWriterParagraphList(second, { kind: "bullet", level: 0 });
    expect(copied(first, body)).toBe("    1. One\n    • Two\nBody");
  });
  it("adds four spaces per native level and uses that level's default bullet character", /** Checks actual nested level configuration. @returns Nothing. */ () => {
    const doc = createWriterDocument(),
      first = doc.paragraphs[0] as SwTextNode,
      second = doc.nodes.MakeTextNode("Child");
    first.SetText("Parent");
    applyWriterParagraphList(first, { kind: "numbered", level: 0 });
    applyWriterParagraphList(second, { kind: "bullet", level: 1 });
    expect(copied(first, second)).toBe("    1. Parent\n        ◦ Child");
  });
});

it("writes the current native field value only when its point lies in the ASCII range", /** Verifies UTF16 range boundaries and the ASCII marker filter. @returns Nothing. */ () => {
  const doc = createWriterDocument();
  try {
    const node = doc.paragraphs[0];
    assert(node);
    node.SetText("A😀" + CH_TXT_ATR_FORMELEMENT + "B");
    const field = new SwDropDownField(doc.getIDocumentFieldsAccess().GetDropDownFieldType(), {
      items: ["first", "second"],
      selectedItem: "second",
      name: "",
      help: "",
      toolTip: "",
    });
    const format = new SwFormatField(field, RES_TXTATR_FIELD);
    assert(node.InsertHint(new SwTextField(format, 4)));
    expect(copied(node)).toBe("A😀secondB");
    format.GetField().SetSelectedItem("first");
    expect(copied(node)).toBe("A😀firstB");

    const start = new SwPosition(node, 1);
    const end = new SwPosition(node, 4);
    const range = new SwPaM(end, start);
    start.Dispose();
    end.Dispose();
    try {
      expect(new SwASCWriter().Write(range)).toBe("😀");
    } finally {
      range.Dispose();
    }
  } finally {
    doc.Dispose();
  }
});
