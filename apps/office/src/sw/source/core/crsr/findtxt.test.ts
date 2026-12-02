/** @fileoverview Source-derived model-text search checks over real Writer nodes, sections and registered positions. */
import { expect, it } from "vitest";
import { createNativeRegexMatcher, hasNativeRegexProbe } from "../../../../test/icu-regex-probe";
import { createBrowserRegexMatcher } from "../../../../i18npool/browser/regex-matcher";
import { SwCursor } from "./swcrsr";
import { FindRanges, SwDocPositions } from "../../../inc/cshtyp";
import { APPROXIMATE, REGEXP } from "../../../../offapi/com/sun/star/util/SearchAlgorithms2";
import { REG_NOT_BEGINOFLINE } from "../../../../offapi/com/sun/star/util/SearchFlags";
import { FindText, FindTextImpl } from "./findtxt";
import { SwPaM, SwPosition } from "./pam";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { SwRangeRedline, SwRedlineData } from "../doc/docredln";
import { SwRootFrame } from "../layout/newfrm";
import { CheckParaRedlineMerge } from "../text/redlnitr";
import { SwDoc } from "../doc/doc";
import { SearchOptions2 } from "../../../../i18nutil/inc/searchopt";
import { TextSearch } from "../../../../unotools/inc/textsearch";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { SwFormatFlyCnt } from "../../../inc/fmtflcnt";
import { SwTextFlyCnt } from "../../../inc/txtflcnt";
import { SwFormatRefMark, SwTextRefMark } from "../txtnode/atrref";
import { SwFormatField } from "../../../inc/fmtfld";
import { RES_TXTATR_FIELD } from "../../../inc/hintids";
import { SwTextField } from "../../../inc/txtfld";
import { SwDocInfoField, SwDocInfoSubType } from "../fields/docufld";
import type { SwTextNode } from "../txtnode/ndtxt";
/** Copies text to a native string. @param text - Model text. @returns Actual value. */
function string(text: string): OUString {
  const units = Uint16Array.from(
    text.split(""),
    /** Encodes one UTF-16 unit. @param c - Unit. @returns Number. */ (c) => c.charCodeAt(0),
  );
  return new OUString(units, units.length);
}
/** Constructs a real registered range, disposing transient position owners. @param first - Start node. @param low - Start offset. @param last - End node. @param high - End offset. @returns Native range. */
function range(first: SwTextNode, low: number, last = first, high = first.Len()): SwPaM {
  const start = new SwPosition(first, low),
    end = new SwPosition(last, high);
  try {
    return new SwPaM(start, end);
  } finally {
    start.Dispose();
    end.Dispose();
  }
}
it("retains empty model searches, default find mode and structural other-area boundaries", /** Uses actual document sections and public cursor boundary selectors. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    node = doc.paragraphs[0] as SwTextNode,
    position = new SwPosition(node, 0),
    cursor = new SwCursor(position),
    region = range(node, 0),
    options = new SearchOptions2();
  position.Dispose();
  try {
    expect(FindTextImpl(cursor, options, new TextSearch(options), false, region)).toBe(false);
    node.SetText("needle");
    options.searchString.assign(string("needle"));
    cursor.FillFindPos(SwDocPositions.OtherStart, cursor.GetPoint());
    expect(cursor.GetPoint().GetNode()).toBe(node);
    expect(cursor.GetPoint().GetContentIndex()).toBe(0);
    cursor.FillFindPos(SwDocPositions.OtherEnd, cursor.GetPoint());
    expect(cursor.GetPoint().GetNode()).toBe(doc.nodes.GetEndOfContent().StartOfSectionNode());
    expect(cursor.GetPoint().GetContentIndex()).toBe(0);
    cursor.GetPoint().Assign(node, 0);
    expect(
      FindText(
        cursor,
        options,
        SwDocPositions.Start,
        SwDocPositions.End,
        [false],
        FindRanges.InBody,
      ),
    ).toBe(1);
    expect(cursor.Start().GetContentIndex()).toBe(0);
    expect(cursor.End().GetContentIndex()).toBe(6);
    cursor.DeleteMark();
    expect(
      FindText(
        cursor,
        options,
        SwDocPositions.Start,
        SwDocPositions.End,
        [false],
        FindRanges.InOther,
      ),
    ).toBe(0);
  } finally {
    region.Dispose();
    cursor.Dispose();
  }
});
/** Searches one initialized model string and returns directional source endpoints. @param text - Node text. @param key - Pattern. @param backward - Direction. @returns Point and mark. */
function search(text: string, key: string, backward: boolean): readonly number[] | undefined {
  const doc = new SwDoc(),
    node = doc.paragraphs[0] as SwTextNode;
  node.SetText(text);
  const options = new SearchOptions2();
  options.searchString.assign(string(key));
  const region = range(node, 0),
    cursor = range(node, backward ? node.Len() : 0);
  try {
    return FindTextImpl(cursor, options, new TextSearch(options), backward, region)
      ? [cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]
      : undefined;
  } finally {
    region.Dispose();
    cursor.Dispose();
  }
}
it("uses native separators for inline fly hints and restores filtered UTF-16 boundaries", /** Uses actual anchor hints and bounded forward/backward search. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    node = doc.paragraphs[0] as SwTextNode;
  node.SetText("😀a\u00adb");
  for (const offset of [0, node.Len() + 1]) {
    const format = doc.MakeFlyFrameFormat("Inline object", undefined);
    expect(node.InsertHint(new SwTextFlyCnt(new SwFormatFlyCnt(format), offset))).toBe(true);
  }
  const options = new SearchOptions2();
  options.searchString.assign(string("😀ab"));
  const region = range(node, 0),
    cursor = range(node, 0);
  try {
    const engine = new TextSearch(options);
    expect(FindTextImpl(cursor, options, engine, false, region)).toBe(true);
    expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual([
      6, 1,
    ]);
    expect(FindTextImpl(cursor, options, engine, true, region)).toBe(true);
    expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual([
      0, 7,
    ]);

    const format = doc.MakeFlyFrameFormat("Interior inline object", undefined);
    const interior = new SwTextFlyCnt(new SwFormatFlyCnt(format), 3);
    expect(node.InsertHint(interior)).toBe(true);
    expect(FindTextImpl(cursor, options, engine, false, region)).toBe(false);
    const anchored = range(node, 3, node, 4);
    try {
      const original = node.GetText();
      expect(
        /** Exercises the guarded document operation before mutation/history. @returns Native replacement outcome. */ () =>
          doc.GetDocumentContentOperationsManager().ReplaceRange(anchored, "x"),
      ).toThrow("Writer structured replacement is not implemented.");
      expect(
        /** Exercises the same restriction at the text-node boundary. @returns Nothing. */ () =>
          node.ReplaceText(anchored.Start(), 1, "x"),
      ).toThrow("Writer dummy-character replacement is not implemented.");
      expect(node.GetText()).toBe(original);
      expect(node.GetpSwpHints()?.GetTextAttrForCharAt(3)).toBe(interior);
      expect(format.GetAnchor().GetAnchorContentOffset()).toBe(3);
    } finally {
      anchored.Dispose();
    }
    const bounded = range(node, 3, node, 7);
    try {
      options.searchString.assign(string("ab"));
      expect(FindTextImpl(cursor, options, new TextSearch(options), false, bounded)).toBe(true);
      expect([cursor.Start().GetContentIndex(), cursor.End().GetContentIndex()]).toEqual([4, 7]);
    } finally {
      bounded.Dispose();
    }
  } finally {
    region.Dispose();
    cursor.Dispose();
    doc.Dispose();
  }
});
it.each([false, true])(
  "searches body and table text through the original SwNodes order backward=%s",
  /** Skips structural nodes and preserves actual paragraph identity. @param backward - Direction. @returns Nothing. */ (
    backward,
  ) => {
    const doc = new SwDoc(),
      first = doc.paragraphs[0] as SwTextNode;
    first.SetText("before");
    const table = doc.nodes.MakeTableNode("Search table", { width: 3000 }, first);
    table.AddColumnWidth(3000);
    const row = doc.nodes.AppendTableRow(table, 1),
      cell = row.GetTabBoxes()[0]?.GetParagraphs()[0];
    if (cell === undefined) throw Error("Missing cell");
    cell.SetText("inside needle cell");
    const last = doc.nodes.MakeTextNode("after");
    const options = new SearchOptions2();
    options.searchString.assign(string("needle"));
    const region = range(first, 0, last, last.Len()),
      cursor = range(backward ? last : first, backward ? last.Len() : 0);
    try {
      expect(FindTextImpl(cursor, options, new TextSearch(options), backward, region)).toBe(true);
      expect(cursor.GetPoint().GetNode()).toBe(cell);
      expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual(
        backward ? [7, 13] : [13, 7],
      );
    } finally {
      region.Dispose();
      cursor.Dispose();
    }
  },
);
it("does not join paragraphs, search outside selected bounds or mutate failed cursor owners", /** Verifies the model traversal contract without document-string concatenation. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    first = doc.paragraphs[0] as SwTextNode,
    last = doc.nodes.MakeTextNode("end");
  first.SetText("begin");
  const options = new SearchOptions2();
  options.searchString.assign(string("inend"));
  const region = range(first, 0, last, last.Len()),
    cursor = range(first, 0);
  try {
    const point = cursor.GetPoint(),
      mark = cursor.GetMark();
    expect(FindTextImpl(cursor, options, new TextSearch(options), false, region)).toBe(false);
    expect(cursor.GetPoint()).toBe(point);
    expect(cursor.GetMark()).toBe(mark);
    options.searchString.assign(string("begin"));
    const bounded = range(first, 1, first, first.Len());
    try {
      expect(FindTextImpl(cursor, options, new TextSearch(options), false, bounded)).toBe(false);
    } finally {
      bounded.Dispose();
    }
    const empty = range(last, last.Len());
    try {
      expect(FindTextImpl(empty, options, new TextSearch(options), true, empty)).toBe(false);
    } finally {
      empty.Dispose();
    }
    const foreign = new SwDoc(),
      other = range(foreign.paragraphs[0] as SwTextNode, 0);
    try {
      expect(
        /** Rejects a foreign registered graph. @returns Whether found. */ () =>
          FindTextImpl(other, options, new TextSearch(options), false, region),
      ).toThrow("another document");
    } finally {
      other.Dispose();
    }
  } finally {
    region.Dispose();
    cursor.Dispose();
  }
});
it("only strips point reference marks at the search start or paragraph end", /** Uses native reference hints before, within and after two text runs. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    node = doc.paragraphs[0] as SwTextNode;
  node.SetText("abcd");
  expect(node.InsertHint(new SwTextRefMark(new SwFormatRefMark("start"), 0))).toBe(true);
  expect(node.InsertHint(new SwTextRefMark(new SwFormatRefMark("middle"), 3))).toBe(true);
  expect(node.InsertHint(new SwTextRefMark(new SwFormatRefMark("end"), node.Len()))).toBe(true);
  const options = new SearchOptions2();
  const region = range(node, 0),
    cursor = range(node, 0);
  try {
    options.searchString.assign(string("abcd"));
    expect(FindTextImpl(cursor, options, new TextSearch(options), false, region)).toBe(false);
    options.searchString.assign(string("ab"));
    expect(FindTextImpl(cursor, options, new TextSearch(options), false, region)).toBe(true);
    expect(cursor.Start().GetContentIndex()).toBe(1);
    expect(cursor.End().GetContentIndex()).toBe(3);
    options.searchString.assign(string("cd"));
    expect(FindTextImpl(cursor, options, new TextSearch(options), true, region)).toBe(true);
    expect(cursor.Start().GetContentIndex()).toBe(4);
    expect(cursor.End().GetContentIndex()).toBe(7);
  } finally {
    region.Dispose();
    cursor.Dispose();
  }
});

it.each(["", "Title"])(
  "applies native paragraph anchors around the document field presentation %j",
  /** Distinguishes an empty dummy field from a field that supplies a separator. @param presentation - Fixed native field value. @returns Nothing. */ (
    presentation,
  ) => {
    const doc = new SwDoc(),
      node = doc.paragraphs[0] as SwTextNode;
    node.SetText("ab");
    for (const offset of [0, node.Len() + 1]) {
      const field = new SwDocInfoField(
        doc.getIDocumentFieldsAccess().GetDocInfoFieldType(),
        SwDocInfoSubType.Title | SwDocInfoSubType.SubFixed,
        presentation,
      );
      expect(
        node.InsertHint(new SwTextField(new SwFormatField(field, RES_TXTATR_FIELD), offset)),
      ).toBe(true);
    }
    const options = new SearchOptions2();
    options.AlgorithmType2 = REGEXP;
    options.searchString.assign(string("^ab$"));
    const region = range(node, 0),
      cursor = range(node, 0);
    try {
      const engine = new TextSearch(options, createBrowserRegexMatcher);
      expect(FindTextImpl(cursor, options, engine, false, region)).toBe(presentation === "");
      if (presentation === "") {
        expect(cursor.Start().GetContentIndex()).toBe(1);
        expect(cursor.End().GetContentIndex()).toBe(3);
      }
    } finally {
      region.Dispose();
      cursor.Dispose();
    }
  },
);

it("uses the native region rather than the result cursor as the search start", /** Mirrors MakeRegion direction normalization even when the result cursor starts elsewhere. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    node = doc.paragraphs[0] as SwTextNode;
  node.SetText("x x");
  const options = new SearchOptions2();
  options.searchString.assign(string("x"));
  const region = range(node, 0),
    cursor = range(node, 3);
  try {
    expect(FindTextImpl(cursor, options, new TextSearch(options), false, region)).toBe(true);
    expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual([
      1, 0,
    ]);
    expect(FindTextImpl(cursor, options, new TextSearch(options), true, region)).toBe(true);
    expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual([
      2, 3,
    ]);
  } finally {
    region.Dispose();
    cursor.Dispose();
  }
});
it("retains native soft-hyphen removal, directional recovery and literal single-character search", /** Covers source DoSearch/lcl_CleanStr boundary predicates exactly. @returns Nothing. */ () => {
  expect(search("a\u00adb", "ab", false)).toEqual([3, 0]);
  expect(search("a\u00adb", "ab", true)).toEqual([0, 3]);
  expect(search("\u00adab", "ab", false)).toEqual([3, 1]);
  expect(search("\u00adab", "ab", true)).toEqual([0, 3]);
  expect(search("ab\u00ad", "ab", false)).toEqual([2, 0]);
  expect(search("ab\u00ad", "ab", true)).toEqual([0, 3]);
  expect(search("a\u00adb", "\u00ad", false)).toEqual([2, 1]);
  expect(search("a\u00adb", "\u00ad", true)).toEqual([1, 2]);
  expect(search("a\u00adb", "a\u00adb", false)).toBeUndefined();
  expect(search("\u00ad", "ab", false)).toBeUndefined();
});

it.each([false, true])(
  "Find_Text owns directional all-match cursor rings backward=%s",
  /** Checks actual source scope flags and preserves source order rather than returning projection IDs. @param backward - Direction. @returns Nothing. */ (
    backward,
  ) => {
    const doc = new SwDoc(),
      first = doc.paragraphs[0] as SwTextNode,
      last = doc.nodes.MakeTextNode("a");
    first.SetText("a a");
    const initial = range(first, 1),
      cursor = new SwCursor(initial.GetPoint());
    initial.Dispose();
    const options = new SearchOptions2();
    options.searchString.assign(string("a"));
    const cancel: [boolean] = [true];
    try {
      expect(
        cursor.Find_Text(
          options,
          false,
          backward ? SwDocPositions.End : SwDocPositions.Start,
          backward ? SwDocPositions.Start : SwDocPositions.End,
          cancel,
          FindRanges.InSelAll | FindRanges.InBodyOnly,
        ),
      ).toBe(3);
      expect(cancel[0]).toBe(false);
      const selections = [...cursor.GetRingContainer()].map(
        /** Reads actual model endpoints. @param pam - Native ring member. @returns Stable source endpoints. */ (
          pam,
        ) => [
          pam.GetPoint().GetNode() === last,
          pam.GetPoint().GetContentIndex(),
          pam.GetMark().GetContentIndex(),
        ],
      );
      expect(selections).toEqual(
        backward
          ? [
              [true, 0, 1],
              [false, 2, 3],
              [false, 0, 1],
            ]
          : [
              [false, 1, 0],
              [false, 3, 2],
              [true, 1, 0],
            ],
      );
      const primary = cursor.GetPoint(),
        siblings = [...cursor.GetRingContainer()];
      options.searchString.assign(string("missing"));
      expect(
        cursor.Find_Text(
          options,
          false,
          SwDocPositions.Start,
          SwDocPositions.End,
          cancel,
          FindRanges.InSelAll,
        ),
      ).toBe(0);
      expect(cursor.GetPoint()).toBe(primary);
      const retained = [...cursor.GetRingContainer()];
      expect(retained).toHaveLength(siblings.length + 1);
      for (const sibling of siblings) expect(retained).toContain(sibling);
      const saved = retained.find(
        /** Identifies the source Create(this) saved cursor (WRITER-024). @param member - Ring cursor. @returns Whether newly retained. */ (
          member,
        ) => !siblings.includes(member),
      );
      expect(saved?.HasMark()).toBe(false);
      expect(saved?.GetPoint().compare(primary)).toBe(0);
      expect(cursor.HasMark()).toBe(false);
    } finally {
      while (cursor.GetNext() !== cursor) cursor.GetNext().Dispose();
      cursor.Dispose();
    }
  },
);
it("Find_Text honors native selection flags, current bounds and preserved ordinary marks", /** Covers actual cursor ranges and REG_NOT_BEGINOFLINE selection scope. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    node = doc.paragraphs[0] as SwTextNode;
  node.SetText("a a a");
  const selected = range(node, 2, node, 3),
    cursor = new SwCursor(selected.GetPoint(), selected.GetMark());
  selected.Dispose();
  const options = new SearchOptions2();
  options.searchString.assign(string("a"));
  const cancel: [boolean] = [true];
  try {
    options.searchFlag = REG_NOT_BEGINOFLINE;
    expect(
      cursor.Find_Text(
        options,
        false,
        SwDocPositions.Start,
        SwDocPositions.End,
        cancel,
        FindRanges.InSelAll,
      ),
    ).toBe(1);
    expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual([
      3, 2,
    ]);
    options.searchFlag = 0;
    cursor.GetPoint().SetContent(0);
    cursor.GetMark().SetContent(4);
    expect(
      cursor.Find_Text(
        options,
        false,
        SwDocPositions.Curr,
        SwDocPositions.End,
        cancel,
        FindRanges.InBody,
      ),
    ).toBe(1);
    expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual([
      1, 4,
    ]);
    cursor.DeleteMark();
    cursor.GetPoint().SetContent(3);
    expect(
      cursor.Find_Text(
        options,
        false,
        SwDocPositions.Curr,
        SwDocPositions.End,
        cancel,
        FindRanges.InBody,
      ),
    ).toBe(1);
    expect([cursor.GetPoint().GetContentIndex(), cursor.GetMark().GetContentIndex()]).toEqual([
      5, 4,
    ]);
    const point = cursor.GetPoint();
    cursor.FillFindPos(SwDocPositions.Start, point);
    expect(point.GetContentIndex()).toBe(0);
    cursor.FillFindPos(SwDocPositions.End, point);
    expect(point.GetContentIndex()).toBe(5);
    cursor.FillFindPos(999 as SwDocPositions, point);
    expect(point.GetContentIndex()).toBe(5);
    for (const [notes, replace, layout] of [[true, false, undefined]] as const)
      expect(
        /** Rejects unported native operation modes without changing content/history. @returns Match count. */ () =>
          cursor.Find_Text(
            options,
            notes,
            SwDocPositions.Start,
            SwDocPositions.End,
            cancel,
            FindRanges.InBody,
            replace,
            layout,
          ),
      ).toThrow("not implemented");
    expect(node.GetText()).toBe("a a a");
  } finally {
    cursor.Dispose();
  }
});
it("Normalize preserves range extent and changes only native point/mark orientation", /** Verifies both native orientations, repeat calls and a collapsed cursor. @returns Nothing. */ () => {
  const doc = new SwDoc(),
    node = doc.paragraphs[0] as SwTextNode;
  node.SetText("abc");
  const selection = range(node, 0, node, 3);
  try {
    selection.Normalize(false);
    expect([selection.GetPoint().GetContentIndex(), selection.GetMark().GetContentIndex()]).toEqual(
      [3, 0],
    );
    selection.Normalize(false);
    expect(selection.GetPoint().GetContentIndex()).toBe(3);
    selection.Normalize(true);
    expect([selection.GetPoint().GetContentIndex(), selection.GetMark().GetContentIndex()]).toEqual(
      [0, 3],
    );
    selection.Normalize(true);
    expect(selection.GetPoint().GetContentIndex()).toBe(0);
    selection.DeleteMark();
    selection.Normalize(false);
    expect(selection.HasMark()).toBe(false);
  } finally {
    selection.Dispose();
  }
});

it("retains the native similarity script end when it reaches beyond the requested range", /** Checks the upstream script-boundary overwrite on an actual Writer node. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const node = doc.paragraphs[0] as SwTextNode;
  node.SetText("abc def");
  const selected = range(node, 0, node, 3);
  const result = range(node, 0, node, 0);
  const options = new SearchOptions2();
  options.AlgorithmType2 = APPROXIMATE;
  options.searchString.assign(string("def"));
  options.changedChars = 0;
  options.insertedChars = 0;
  options.deletedChars = 0;
  try {
    expect(FindTextImpl(result, options, new TextSearch(options), false, selected)).toBe(true);
    expect(result.Start().GetContentIndex()).toBe(4);
    expect(result.End().GetContentIndex()).toBe(7);
  } finally {
    result.Dispose();
    selected.Dispose();
  }
});

it.each([false, true])(
  "requires access to the paragraph end for trailing-dollar alternatives backward=%s",
  /** Tests the pinned model's character-level anchor detection with the deployed regex matcher. @param backward - Direction. @returns Nothing. */ (
    backward,
  ) => {
    const doc = new SwDoc(),
      node = doc.paragraphs[0] as SwTextNode;
    node.SetText("a$ x");
    const bounded = range(node, 0, node, 2);
    const full = range(node, 0);
    const cursor = range(node, 0);
    const options = new SearchOptions2();
    options.AlgorithmType2 = REGEXP;
    try {
      options.searchString.assign(string(String.raw`a\$`));
      expect(
        FindTextImpl(
          cursor,
          options,
          new TextSearch(options, createBrowserRegexMatcher),
          backward,
          bounded,
        ),
      ).toBe(false);
      expect(
        FindTextImpl(
          cursor,
          options,
          new TextSearch(options, createBrowserRegexMatcher),
          backward,
          full,
        ),
      ).toBe(true);
      options.searchString.assign(string(String.raw`a\$|x$`));
      expect(
        FindTextImpl(
          cursor,
          options,
          new TextSearch(options, createBrowserRegexMatcher),
          backward,
          bounded,
        ),
      ).toBe(false);
      options.searchString.assign(string("a|x$"));
      expect(
        FindTextImpl(
          cursor,
          options,
          new TextSearch(options, createBrowserRegexMatcher),
          backward,
          bounded,
        ),
      ).toBe(true);
      expect(cursor.Start().GetContentIndex()).toBe(0);
      expect(cursor.End().GetContentIndex()).toBe(1);
    } finally {
      cursor.Dispose();
      full.Dispose();
      bounded.Dispose();
    }
  },
);

it
  .skipIf(!hasNativeRegexProbe)
  .each([
    String.raw`\xAD`,
    String.raw`\x{00AD}`,
    String.raw`\u00AD`,
    String.raw`\u00ad`,
    String.raw`\U000000AD`,
    String.raw`\N{SOFT HYPHEN}`,
  ])(
  "preserves a soft hyphen requested by the source regex token %s",
  /** Verifies each literal spelling admitted by native Writer model-text cleanup. @param token - Native pattern token. @returns Nothing. */ (
    token,
  ) => {
    const doc = new SwDoc(),
      node = doc.paragraphs[0] as SwTextNode;
    node.SetText("😀a\u00adb");
    const region = range(node, 0);
    const cursor = range(node, 0);
    const options = new SearchOptions2();
    options.AlgorithmType2 = REGEXP;
    options.searchString.assign(string(token));
    const engine = new TextSearch(options, createNativeRegexMatcher);
    try {
      for (const backward of [false, true]) {
        expect(FindTextImpl(cursor, options, engine, backward, region)).toBe(true);
        expect(cursor.Start().GetContentIndex()).toBe(3);
        expect(cursor.End().GetContentIndex()).toBe(4);
      }
    } finally {
      cursor.Dispose();
      region.Dispose();
    }
  },
);

it.each([
  { pattern: "$", breaks: [0, 1, 2, 3] },
  { pattern: "^$", breaks: [1, 3] },
  { pattern: "$^", breaks: [1, 3] },
])(
  "finds $pattern as directional ranges between adjacent paragraph nodes",
  /** Ports the paragraph-break assertion from tdf147583 to the model ring. @param scenario - Anchor and expected preceding paragraphs. @returns Nothing. */ (
    scenario,
  ) => {
    const doc = new SwDoc();
    const first = doc.paragraphs[0] as SwTextNode;
    first.SetText("abc");
    const nodes = [
      first,
      doc.nodes.MakeTextNode(""),
      doc.nodes.MakeTextNode("xyz"),
      doc.nodes.MakeTextNode(""),
      doc.nodes.MakeTextNode(""),
    ];
    const options = new SearchOptions2();
    options.AlgorithmType2 = REGEXP;
    options.searchString.assign(string(scenario.pattern));
    for (const backward of [false, true]) {
      const point = new SwPosition(first, 0);
      const cursor = new SwCursor(point);
      point.Dispose();
      try {
        expect(
          cursor.Find_Text(
            options,
            false,
            backward ? SwDocPositions.End : SwDocPositions.Start,
            backward ? SwDocPositions.Start : SwDocPositions.End,
            [false],
            FindRanges.InSelAll | FindRanges.InBodyOnly,
            false,
            undefined,
            undefined,
            createBrowserRegexMatcher,
          ),
        ).toBe(scenario.breaks.length);
        const breaks = backward ? [...scenario.breaks].reverse() : scenario.breaks;
        const found = [...cursor.GetRingContainer()];
        for (const [index, before] of breaks.entries()) {
          const match = found[index];
          const start = nodes[before];
          if (!match || !start) throw new Error("Expected a paragraph break in the cursor ring.");
          expect(match.Start().GetNode()).toBe(start);
          expect(match.Start().GetContentIndex()).toBe(start.Len());
          expect(match.End().GetNode()).toBe(nodes[before + 1]);
          expect(match.End().GetContentIndex()).toBe(0);
          expect(match.GetPoint()).toBe(backward ? match.Start() : match.End());
        }
      } finally {
        while (cursor.GetNext() !== cursor) cursor.GetNext().Dispose();
        cursor.Dispose();
      }
    }
  },
);

it("respects both ends of a search region when selecting a paragraph break", /** Verifies clipping and layout admission on actual model positions. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const first = doc.paragraphs[0] as SwTextNode;
  first.SetText("abc");
  const next = doc.nodes.MakeTextNode("xyz");
  const options = new SearchOptions2();
  options.AlgorithmType2 = REGEXP;
  options.searchString.assign(string("$"));
  const engine = new TextSearch(options, createBrowserRegexMatcher);
  const within = range(first, 0);
  const across = range(first, 2, next, 0);
  const cursor = range(first, 0);
  try {
    expect(FindTextImpl(cursor, options, engine, false, within)).toBe(false);
    expect(FindTextImpl(cursor, options, engine, true, within)).toBe(false);
    expect(
      FindTextImpl(
        cursor,
        options,
        engine,
        false,
        across,
        /** Excludes the second text node from device layout. @param node - Candidate. @returns Whether represented. */ (
          node,
        ) => node !== next,
      ),
    ).toBe(false);
    expect(cursor.GetPoint().GetNode()).toBe(first);
    expect(cursor.GetPoint().GetContentIndex()).toBe(0);
    expect(FindTextImpl(cursor, options, engine, false, across)).toBe(true);
    expect(cursor.Start().GetContentIndex()).toBe(3);
    expect(cursor.End().GetNode()).toBe(next);
    expect(cursor.End().GetContentIndex()).toBe(0);
  } finally {
    cursor.Dispose();
    across.Dispose();
    within.Dispose();
  }
});

it.each([false, true])(
  "searches merged layout text across a tracked deletion (backward=%s)",
  /** Checks source extent mapping, selection bounds and original coordinates. @param backward - Search direction. @returns Nothing. */ (
    backward,
  ) => {
    const doc = new SwDoc();
    const first = doc.paragraphs[0] as SwTextNode;
    first.SetText("A😀foo hidden");
    const middle = doc.nodes.MakeTextNode("hidden middle");
    const last = doc.nodes.MakeTextNode("hidden bar Z");
    const start = new SwPosition(first, 6);
    const end = new SwPosition(last, 7);
    const data = new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, "");
    const access = doc.GetIDocumentRedlineAccess();
    access.GetRedlineTable().Insert(new SwRangeRedline(data, end, start));
    start.Dispose();
    end.Dispose();
    access.SetHideRedlines(true);
    const layout = new SwRootFrame(
      /** Returns the current Writer document. @returns Document. */ () => doc,
    );
    const merged = CheckParaRedlineMerge(middle);
    expect(merged?.text).toBe("A😀foobar Z");
    expect(merged?.MapModelToView(middle, 4)).toBe(6);
    expect(merged?.MapViewToModel(6)).toEqual([last, 7]);
    const options = new SearchOptions2();
    options.searchString.assign(string("foobar"));
    const full = range(first, 0, last, last.Len());
    const bounded = range(first, 0, first, 8);
    const cursor = new SwCursor(full.Start());
    const engine = new TextSearch(options);
    try {
      expect(FindTextImpl(cursor, options, engine, backward, full)).toBe(false);
      expect(
        FindTextImpl(cursor, options, engine, backward, bounded, undefined, undefined, layout),
      ).toBe(false);
      expect(
        FindTextImpl(cursor, options, engine, backward, full, undefined, undefined, layout),
      ).toBe(true);
      expect(cursor.Start().GetNode()).toBe(first);
      expect(cursor.Start().GetContentIndex()).toBe(3);
      expect(cursor.End().GetNode()).toBe(last);
      expect(cursor.End().GetContentIndex()).toBe(10);
      options.searchString.assign(string("hidden"));
      expect(
        FindTextImpl(
          cursor,
          options,
          new TextSearch(options),
          backward,
          full,
          undefined,
          undefined,
          layout,
        ),
      ).toBe(false);
    } finally {
      cursor.Dispose();
      bounded.Dispose();
      full.Dispose();
      layout.DestroyImpl();
      doc.Dispose();
    }
  },
);
