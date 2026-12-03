/** @fileoverview Verifies Writer ASCII list output over actual native PaMs without synthetic marker metadata. */
import { assert, describe, expect, it } from "vitest";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { SwRangeRedline, SwRedlineData } from "../../core/doc/docredln";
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

/** Inserts a model redline using the original ordered table. @param type - Change family. @param first - Start paragraph. @param start - Start offset. @param last - End paragraph. @param end - End offset. @returns Nothing. */
function insertChange(
  type: RedlineType,
  first: SwTextNode,
  start: number,
  last: SwTextNode,
  end: number,
): void {
  const mark = new SwPosition(first, start);
  const point = new SwPosition(last, end);
  try {
    first
      .GetDoc()
      .GetIDocumentRedlineAccess()
      .GetRedlineTable()
      .Insert(
        new SwRangeRedline(
          new SwRedlineData(type, 0, new DateTime(DateTime.EMPTY), 0, ""),
          point,
          mark,
        ),
      );
  } finally {
    point.Dispose();
    mark.Dispose();
  }
}

/** Writes a real model range in hidden-deletion mode. @param first - First paragraph. @param start - First selected UTF16 offset. @param last - Last paragraph. @param end - Last selected UTF16 offset. @returns ASCII text from the selected range. */
function withoutDeletions(first: SwTextNode, start: number, last: SwTextNode, end: number): string {
  const mark = new SwPosition(first, start);
  const point = new SwPosition(last, end);
  const range = new SwPaM(point, mark);
  mark.Dispose();
  point.Dispose();
  const writer = new SwASCWriter();
  writer.m_bHideDeleteRedlines = true;
  writer.m_bASCII_NoLastLineEnd = true;
  try {
    return writer.Write(range);
  } finally {
    range.Dispose();
  }
}

it("hides adjacent removals and deleted fields while preserving tracked insertions", /** Checks model clipping and field visibility in the ASCII writer. @returns Nothing. */ () => {
  const doc = createWriterDocument();
  try {
    const node = doc.paragraphs[0];
    assert(node);
    node.SetText("A😀okZ");
    const field = new SwDropDownField(doc.getIDocumentFieldsAccess().GetDropDownFieldType(), {
      items: ["hidden choice"],
      selectedItem: "hidden choice",
      name: "",
      help: "",
      toolTip: "",
    });
    assert(node.InsertHint(new SwTextField(new SwFormatField(field, RES_TXTATR_FIELD), 3)));
    insertChange(RedlineType.Delete, node, 1, node, 3);
    insertChange(RedlineType.Delete, node, 3, node, 4);
    insertChange(RedlineType.Insert, node, 4, node, 6);

    expect(copied(node)).toBe("A😀hidden choiceokZ");
    expect(withoutDeletions(node, 0, node, node.Len())).toBe("AokZ");
    expect(withoutDeletions(node, 1, node, 5)).toBe("o");
    expect(withoutDeletions(node, 1, node, 4)).toBe("");
    expect(node.GetText()).toHaveLength(7);
  } finally {
    doc.Dispose();
  }
});

it("suppresses interior paragraphs of a deletion while keeping the selected endpoint text", /** Exercises the native CheckNodeDeleted fast path. @returns Nothing. */ () => {
  const doc = createWriterDocument();
  try {
    const first = doc.paragraphs[0];
    assert(first);
    first.SetText("left tail");
    const middle = doc.nodes.MakeTextNode("interior");
    const last = doc.nodes.MakeTextNode("head right");
    insertChange(RedlineType.Delete, first, 4, last, 5);

    expect(copied(first, last)).toBe("left tail\ninterior\nhead right");
    expect(withoutDeletions(first, 0, last, last.Len())).toBe("left\nright");
    expect(withoutDeletions(middle, 0, middle, middle.Len())).toBe("");
  } finally {
    doc.Dispose();
  }
});
