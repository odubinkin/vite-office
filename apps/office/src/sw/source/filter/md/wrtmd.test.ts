/** @fileoverview Verifies native Writer Markdown output and represented round trips. */
import { assert, expect, it } from "vitest";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SvxWeightItem, SvxPostureItem } from "../../../../editeng/source/items/textitem";
import { SvxCrossedOutItem } from "../../../../editeng/inc/crossedoutitem";
import { FontWeight, FontItalic, FontStrikeout } from "../../../../tools/inc/fontenum";
import {
  RES_CHRATR_CJK_WEIGHT,
  RES_CHRATR_WEIGHT,
  RES_CHRATR_CROSSEDOUT,
  RES_CHRATR_POSTURE,
  RES_FRMATR_BEGIN,
  RES_FRMATR_END,
} from "../../../inc/hintids";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { createWriterTextColorItem } from "../../core/attr/swatrset";
import { createWriterDocument } from "../../core/doc/doc";
import { SwPosition } from "../../core/crsr/pam";
import { MakeFlySection } from "../../core/doc/doclay";
import { applyWriterParagraphList } from "../../core/doc/list";
import { SwNumFormat } from "../../core/doc/number";
import { SwTableNode } from "../../core/docnode/node";
import { SwFormatCharFormat } from "../../core/txtnode/fmtatr2";
import { createWriterTextFragment } from "../basflt/writer-transfer";
import { MarkdownReader } from "./swmd";
import { SwMDWriter } from "./wrtmd";

it("opens and closes native strike and italic attributes and preserves explicit resets", /** Checks source formatting counters without exporting them as boolean-only style substitutes. @returns Nothing. */ () => {
  const doc = createWriterDocument();
  const strike = doc.paragraphs[0];
  if (!strike) throw new Error("Missing initial paragraph");
  try {
    strike.SetText("Strike");
    strike.SetAttr(new SvxCrossedOutItem(FontStrikeout.STRIKEOUT_SINGLE, RES_CHRATR_CROSSEDOUT));
    const italic = doc.nodes.MakeTextNode("Emphasis");
    italic.SetAttr(new SvxPostureItem(FontItalic.ITALIC_NORMAL, RES_CHRATR_POSTURE));
    const plain = doc.nodes.MakeTextNode("Plain");
    plain.SetAttr(new SvxCrossedOutItem(FontStrikeout.STRIKEOUT_NONE, RES_CHRATR_CROSSEDOUT));
    plain.SetAttr(new SvxPostureItem(FontItalic.ITALIC_NONE, RES_CHRATR_POSTURE));
    // Upstream ShouldCloseIt also emits closing delimiters for a zero-to-negative reset.
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(doc))).toBe(
      "~~Strike~~\n\n*Emphasis*\n\n~~*Plain\n",
    );
  } finally {
    doc.Dispose();
  }
});

it("exports native empty cells and empty tables without inventing visible text", /** Checks table construction boundaries before any cell content is authored. @returns Nothing. */ () => {
  const doc = createWriterDocument();
  try {
    const table = doc.nodes.MakeTableNode("Empty", {}, doc.paragraphs[0]);
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(doc))).not.toContain("|");
    const row = doc.nodes.AppendTableRow(table, 1);
    row.GetTabBoxes()[0]?.GetParagraphs()[0]?.SetParagraphAlignment("center");
    const markdown = new TextDecoder().decode(new SwMDWriter().WriteDocument(doc));
    expect(markdown).toContain("|  |\n| :-: |");
  } finally {
    doc.Dispose();
  }
});

it("round trips headings, list items and ordinary escaped text", /** Checks native style/numbering and escaping. @returns Nothing. */ () => {
  const source = createWriterDocument();
  const heading = source.paragraphs[0];
  if (heading === undefined) throw new Error("Missing body paragraph.");
  heading.SetText("Heading");
  heading.ChgFormatColl(source.GetTextFormatColl("heading-2"));
  const first = source.nodes.MakeTextNode("One *literal*");
  const second = source.nodes.MakeTextNode("Two");
  applyWriterParagraphList(first, { kind: "numbered", level: 0 });
  applyWriterParagraphList(second, { kind: "numbered", level: 0 });
  expect(first.GetNumRule()?.IsOutlineRule()).toBe(false);
  expect(second.GetListId()).toBe(first.GetListId());
  let imported;
  try {
    const markdown = new TextDecoder().decode(new SwMDWriter().WriteDocument(source));
    expect(markdown).toContain("## Heading");
    expect(markdown).toContain("One \\*literal\\*");
    imported = new MarkdownReader().Read(new TextEncoder().encode(markdown));
    expect(imported.paragraphs[0]?.GetNumRule()).toBe(imported.GetOutlineNumRule());
    expect(
      imported.paragraphs.map(
        /** Checks round trips headings, list items and ordinary escaped text. @param node - Node. @returns Test completion or assertion result. */ (
          node,
        ) => [node.GetParagraphStyle(), node.GetText(), node.GetListKind()],
      ),
    ).toEqual([
      ["heading-2", "Heading", "numbered"],
      ["text-body", "One *literal*", "numbered"],
      ["text-body", "Two", "numbered"],
      ["text-body", "", "none"],
    ]);
  } finally {
    imported?.Dispose();
    source.Dispose();
  }
});

it("exports a named style through its closest built-in heading ancestor", /** Checks exports a named style through its closest built-in heading ancestor. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing body paragraph.");
  const heading2 = source.GetTextFormatColl("heading-2");
  const heading4 = source.GetTextFormatColl("heading-4");
  const parent = source.MakeTextFormatColl("Section parent", heading2);
  const child = source.MakeTextFormatColl("Section child", parent);
  paragraph.SetText("Inherited heading");
  paragraph.ChgFormatColl(child);
  const later = source.nodes.MakeTextNode("Closer heading");
  const closer = source.MakeTextFormatColl("Closer", heading4);
  later.ChgFormatColl(closer);
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "## Inherited heading\n\n#### Closer heading\n",
    );
  } finally {
    source.Dispose();
  }
});

it("keeps source block-quote-before-heading marker order", /** Checks keeps source block-quote-before-heading marker order. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing body paragraph.");
  const quotation = source.GetTextFormatColl("quotations");
  quotation.SetDerivedFrom(source.GetTextFormatColl("heading-3"));
  paragraph.ChgFormatColl(quotation);
  paragraph.SetText("Quoted heading");
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "> ### Quoted heading\n",
    );
  } finally {
    source.Dispose();
  }
});

it("writes a Markdown table from actual Writer rows", /** Checks table writer and parser agree on body order. @returns Nothing. */ () => {
  const source = createWriterDocument();
  source.paragraphs[0]?.SetText("Before");
  const table = source.nodes.MakeTableNode("Grid", {}, source.paragraphs[0]);
  const first = source.nodes.AppendTableRow(table, 2);
  first.GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Name");
  first.GetTabBoxes()[1]?.GetParagraphs()[0]?.SetText("Value");
  first.GetTabBoxes()[1]?.GetParagraphs()[0]?.SetParagraphAlignment("right");
  const second = source.nodes.AppendTableRow(table, 2);
  second.GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("A");
  second.GetTabBoxes()[1]?.GetParagraphs()[0]?.SetText("42");
  let imported;
  try {
    const markdown = new TextDecoder().decode(new SwMDWriter().WriteDocument(source));
    expect(markdown).toContain("| - | -: |");
    imported = new MarkdownReader().Read(new TextEncoder().encode(markdown));
    expect(imported.GetNodes().getBodyContent()[1]).toBeInstanceOf(SwTableNode);
  } finally {
    imported?.Dispose();
    source.Dispose();
  }
});

it("keeps the source paragraph separator inside one native Markdown code fence", /** Checks keeps the source paragraph separator inside one native Markdown code fence. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const first = source.paragraphs[0];
  if (first === undefined) throw new Error("Missing paragraph.");
  first.SetText("first");
  first.ChgFormatColl(source.GetTextFormatColl("preformatted-text"));
  const second = source.nodes.MakeTextNode("second");
  second.ChgFormatColl(source.GetTextFormatColl("preformatted-text"));
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "```\nfirst\n\nsecond\n```\n",
    );
  } finally {
    source.Dispose();
  }
});

it("preserves the pinned unmatched fence after an empty leading code paragraph", /** Checks preserves the pinned unmatched fence after an empty leading code paragraph. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const first = source.paragraphs[0];
  if (first === undefined) throw new Error("Missing body paragraph.");
  first.ChgFormatColl(source.GetTextFormatColl("preformatted-text"));
  const second = source.nodes.MakeTextNode("code");
  second.ChgFormatColl(source.GetTextFormatColl("preformatted-text"));
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "\n\ncode\n```\n",
    );
  } finally {
    source.Dispose();
  }
});

it("writes source paragraph spacing around empty paragraphs and adjacent list items", /** Checks writes source paragraph spacing around empty paragraphs and adjacent list items. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const first = source.paragraphs[0];
  if (first === undefined) throw new Error("Missing body paragraph.");
  first.SetText("Before");
  source.nodes.MakeTextNode("");
  const one = source.nodes.MakeTextNode("One");
  const two = source.nodes.MakeTextNode("Two");
  applyWriterParagraphList(one, { kind: "bullet", level: 0, listId: "Bullet" });
  applyWriterParagraphList(two, { kind: "bullet", level: 0, listId: "Bullet" });
  source.nodes.MakeTextNode("");
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "Before\n\n\n- One\n\n- Two\n\n",
    );
  } finally {
    source.Dispose();
  }
});

it("writes a source table separator even at the beginning of the body", /** Checks writes a source table separator even at the beginning of the body. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const initial = source.paragraphs[0];
  if (initial === undefined) throw new Error("Missing body paragraph.");
  const table = source.nodes.MakeTableNodeBefore(initial, "First table", {});
  const row = source.nodes.AppendTableRow(table, 1);
  row.GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Value");
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "\n| Value |\n| - |\n\n",
    );
  } finally {
    source.Dispose();
  }
});

it.each([
  [true, "Lead\n\n| Before Inner LeftRight After |\n| - |\n"],
  [false, "Lead\n\nInner LeftRight After |\n| - |\n"],
] as const)(
  "writes nested Markdown table text with source boundary ownership, leading text present: %s",
  /** The nested table suppresses its own pipes; a structural cell-start node does not emit the outer pipe. @param before - Whether the first cell node is text. @param expected - Exact source bytes. @returns Nothing. */ (
    before,
    expected,
  ) => {
    const doc = createWriterDocument();
    try {
      doc.paragraphs[0]?.SetText("Lead");
      const outer = doc.nodes.MakeTableNode("Outer"),
        cell = doc.nodes.AppendTableRow(outer, 1).GetTabBoxes()[0];
      if (!cell) throw new Error("Missing outer cell.");
      const initial = cell.GetParagraphs()[0];
      if (!initial) throw new Error("Missing outer paragraph.");
      initial.SetText(before ? "Before" : "After");
      const inner = doc.nodes.MakeTableNodeBefore(
        before ? cell.GetStartNode().EndOfSectionNode() : initial,
        "Inner",
        {},
      );
      const [left, right] = doc.nodes.AppendTableRow(inner, 2).GetTabBoxes();
      left?.GetParagraphs()[0]?.SetText("Inner");
      right?.GetParagraphs()[0]?.SetText("LeftRight");
      if (before) doc.nodes.AppendTableCellParagraph(cell).SetText("After");
      expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(doc))).toBe(expected);
    } finally {
      doc.Dispose();
    }
  },
);

it("keeps one upstream Markdown hyperlink across differently formatted text runs", /** Checks keeps one upstream Markdown hyperlink across differently formatted text runs. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing paragraph.");
  const fragment = createWriterTextFragment(paragraph, [
    {
      text: "Red",
      attributes: { bold: false, italic: false, underline: false, color: "#ff0000" },
      hyperlink: { url: "https://example.test" },
    },
    {
      text: "Blue",
      attributes: { bold: false, italic: false, underline: false, color: "#0000ff" },
      hyperlink: { url: "https://example.test" },
    },
  ]);
  paragraph.SetText(fragment.text);
  paragraph.SetTextHints(fragment.hints);
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "[RedBlue](https://example.test)\n",
    );
  } finally {
    source.Dispose();
  }
});

it("keeps Markdown emphasis open across runs split only by unsupported color", /** Checks keeps Markdown emphasis open across runs split only by unsupported color. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing paragraph.");
  const fragment = createWriterTextFragment(paragraph, [
    {
      text: "Red",
      attributes: { bold: true, italic: false, underline: false, color: "#ff0000" },
    },
    {
      text: "Blue",
      attributes: { bold: true, italic: false, underline: false, color: "#0000ff" },
    },
  ]);
  paragraph.SetText(fragment.text);
  paragraph.SetTextHints(fragment.hints);
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe("**RedBlue**\n");
  } finally {
    source.Dispose();
  }
});

it("serializes the style item set when a paragraph has no direct item set", /** Checks serializes the style item set when a paragraph has no direct item set. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing paragraph.");
  const style = source.GetTextFormatColl("text-body");
  style.SetFormatAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
  paragraph.ChgFormatColl(style);
  paragraph.SetText("Styled");
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe("**Styled**\n");
    paragraph.SetAttr(createWriterTextColorItem("#ff0000"));
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe("Styled\n");
  } finally {
    source.Dispose();
  }
});

it("preserves the source non-unknown weight test for a direct normal weight item", /** Checks preserves the source non-unknown weight test for a direct normal weight item. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing paragraph.");
  paragraph.SetText("Normal");
  paragraph.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_NORMAL, RES_CHRATR_WEIGHT));
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe("**Normal**\n");
  } finally {
    source.Dispose();
  }
});

it("ignores CJK-only weight in the pinned Markdown character-item switch", /** Checks ignores CJK-only weight in the pinned Markdown character-item switch. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing paragraph.");
  paragraph.SetText("CJK");
  paragraph.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_CJK_WEIGHT));
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe("CJK\n");
  } finally {
    source.Dispose();
  }
});

it("writes imported native Markdown code spans through the preformatted font item", /** Checks writes imported native Markdown code spans through the preformatted font item. @returns Test completion or assertion result. */ () => {
  const document = new MarkdownReader().Read(new TextEncoder().encode("Before `code` after"));
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(document))).toBe(
      "Before `code` after\n\n",
    );
  } finally {
    document.Dispose();
  }
});

it("preserves upstream delimiter ordering when bold starts with a hyperlink", /** Checks preserves upstream delimiter ordering when bold starts with a hyperlink. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const paragraph = source.paragraphs[0];
  if (paragraph === undefined) throw new Error("Missing paragraph.");
  const fragment = createWriterTextFragment(paragraph, [
    {
      text: "Bold",
      attributes: { bold: true, italic: false, underline: false },
      hyperlink: { url: "https://example.test" },
    },
    {
      text: "Plain",
      attributes: { bold: false, italic: false, underline: false },
      hyperlink: { url: "https://example.test" },
    },
  ]);
  paragraph.SetText(fragment.text);
  paragraph.SetTextHints(fragment.hints);
  try {
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(source))).toBe(
      "**[Bold**Plain](https://example.test)\n",
    );
  } finally {
    source.Dispose();
  }
});

it("uses native numbering labels and parent-prefix width for nested Markdown items", /** Checks uses native numbering labels and parent-prefix width for nested Markdown items. @returns Test completion or assertion result. */ () => {
  const source = createWriterDocument();
  const parent = source.paragraphs[0];
  if (parent === undefined) throw new Error("Missing paragraph.");
  parent.SetText("Parent");
  applyWriterParagraphList(parent, { kind: "numbered", level: 0, listId: "Numbers" });
  const child = source.nodes.MakeTextNode("Child");
  applyWriterParagraphList(child, { kind: "numbered", level: 1, listId: "Numbers" });
  const rule = parent.GetNumRule();
  if (rule === undefined) throw new Error("Missing list rule.");
  const format = new SwNumFormat(rule.Get(0));
  format.SetStart(10);
  rule.Set(0, format);
  source.GetDocumentListsManager().InvalidateAllLists();
  let imported;
  try {
    const markdown = new TextDecoder().decode(new SwMDWriter().WriteDocument(source));
    expect(markdown).toContain(`${parent.GetNumString()} Parent\n`);
    expect(markdown).toContain(
      `\n${" ".repeat(parent.GetNumString().length + 1)}${child.GetNumString()} Child`,
    );
    imported = new MarkdownReader().Read(new TextEncoder().encode(markdown));
    expect(imported.paragraphs[1]?.GetAttrListLevel()).toBe(1);
    expect(imported.paragraphs[0]?.GetListId()).toBe(imported.paragraphs[1]?.GetListId());
  } finally {
    imported?.Dispose();
    source.Dispose();
  }
});

it("writes anchored text flys as the source empty images at native character boundaries", /** Checks native paragraph and character positions, same-offset deduplication, delimiter order and the empty-paragraph guard. @returns Nothing. */ () => {
  const document = createWriterDocument();
  const body = document.paragraphs[0];
  assert(body);
  const empty = document.nodes.MakeTextNode("");
  const items = new SfxItemSet(document.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  try {
    body.SetText("AB");
    body.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
    for (const [node, type, offset] of [
      [body, RndStdIds.FLY_AT_PARA, 0],
      [body, RndStdIds.FLY_AT_CHAR, 1],
      [body, RndStdIds.FLY_AT_CHAR, 1],
      [body, RndStdIds.FLY_AT_CHAR, 2],
      [empty, RndStdIds.FLY_AT_PARA, 0],
    ] as const) {
      const position = new SwPosition(node, offset);
      const anchor = new SwFormatAnchor(type);
      try {
        anchor.SetAnchor(position);
        items.Put(anchor);
        const frame = MakeFlySection(document, type, position, items);
        expect(frame.GetAnchor().GetAnchorId()).toBe(type);
        expect(frame.GetAnchor().GetAnchorContentOffset()).toBe(offset);
        const start = frame.GetContent().GetContentIdx()?.GetNode();
        assert(start?.IsStartNode());
        const content = document.nodes.GetSectionContent(start)[0]?.GetTextNode();
        assert(content);
        content.SetText("Frame body");
      } finally {
        anchor.Dispose();
        position.Dispose();
      }
    }
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(document))).toBe(
      "![]()**A![]()B**![]()\n\n",
    );
  } finally {
    items.Dispose();
    document.Dispose();
  }
});

it("emits the direct item set of a native named character style", /** The source CHARFMT handler visits the style's direct items over each hint range. @returns Nothing. */ () => {
  const document = createWriterDocument();
  const node = document.paragraphs[0];
  assert(node);
  try {
    const parent = document.MakeCharFormat("Bold parent", document.GetDfltCharFormat());
    parent.SetFormatAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
    const child = document.MakeCharFormat("Italic child", parent);
    child.SetFormatAttr(new SvxPostureItem(FontItalic.ITALIC_NORMAL, RES_CHRATR_POSTURE));
    node.SetText("ABC");
    node.InsertItem(new SwFormatCharFormat(child), 1, 2);
    expect(new TextDecoder().decode(new SwMDWriter().WriteDocument(document))).toBe("A*B*C\n");
  } finally {
    document.Dispose();
  }
});
