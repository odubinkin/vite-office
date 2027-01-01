/** @fileoverview Verifies injected pointer geometry stays outside React and Writer core. */

import { SvxLanguageItem } from "../../../editeng/inc/langitem";
import { LANGUAGE_ENGLISH_US, LANGUAGE_HUNGARIAN } from "../../../i18nlangtag/inc/lang";
import { RES_CHRATR_LANGUAGE } from "../../inc/hintids";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { GetRedlineMerge } from "../../source/core/text/redlnitr";
import { SwDoc } from "../../source/core/doc/doc";
import { deleteWordStop, writerWordStop } from "../../source/uibase/wrtsh/wrtsh-word";
import { describe, expect, it } from "vitest";

import {
  BrowserWriterPointerSelectionController,
  writerClickRange,
  writerArrowTarget,
  extendWriterClickSelection,
  getBrowserWriterCaretFromPoint,
} from "./writer-geometry";

describe("browser Writer geometry" /** Groups injected geometry behavior. @returns Nothing. */, () => {
  it("maps only caret ranges inside projected Writer paragraphs" /** Verifies hit-testing stays within Writer projections. @returns Nothing. */, () => {
    expect(getBrowserWriterCaretFromPoint({}, 0, 0)).toBeUndefined();
    expect(
      getBrowserWriterCaretFromPoint(
        { caretRangeFromPoint: /** Returns no caret. @returns Null caret. */ () => null },
        0,
        0,
      ),
    ).toBeUndefined();
    document.body.innerHTML = '<p data-writer-paragraph-id="p-1">Text</p><div>Outside</div>';
    const paragraphText = document.querySelector("p")?.firstChild as Text;
    const range = document.createRange();
    range.setStart(paragraphText, 2);
    expect(
      getBrowserWriterCaretFromPoint(
        {
          caretRangeFromPoint: /** Returns the fixture caret. @returns Fixture range. */ () =>
            range,
        },
        10,
        20,
      ),
    ).toEqual({
      node: paragraphText,
      offset: 2,
      paragraph: document.querySelector("p"),
    });
    const outside = document.createRange();
    outside.setStart(document.querySelector("div") as HTMLDivElement, 0);
    expect(
      getBrowserWriterCaretFromPoint(
        {
          caretRangeFromPoint: /** Returns an outside caret. @returns Outside range. */ () =>
            outside,
        },
        10,
        20,
      ),
    ).toBeUndefined();
  });

  it("stabilizes both pointer directions across paragraph projections" /** Verifies pointer drag selection across paragraphs. @returns Nothing. */, () => {
    document.body.innerHTML =
      '<p data-writer-paragraph-id="p-1">First</p><p data-writer-paragraph-id="p-2">Second</p>';
    const paragraphs = document.querySelectorAll("p");
    const first = document.createRange();
    first.setStart(paragraphs[0]?.firstChild as Text, 2);
    const second = document.createRange();
    second.setStart(paragraphs[1]?.firstChild as Text, 3);
    let activeRange = first;
    const selection = globalThis.getSelection() as Selection;
    const controller = new BrowserWriterPointerSelectionController(
      {
        caretRangeFromPoint: /** Returns mutable fixture geometry. @returns Active range. */ () =>
          activeRange,
      },
      /** Applies a fixture selection. @param anchorNode - Fixed node. @param anchorOffset - Fixed offset. @param focusNode - Moving node. @param focusOffset - Moving offset. @returns Success. */ (
        anchorNode,
        anchorOffset,
        focusNode,
        focusOffset,
      ) => {
        selection.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
        return true;
      },
    );
    controller.Start(1, 0, 0);
    expect(controller.Move(0, 0)).toBe(false);
    expect(controller.Start(0, 0, 0)).toBe(true);
    expect(selection.isCollapsed).toBe(true);
    expect(selection.anchorNode).toBe(paragraphs[0]?.firstChild);
    expect(selection.anchorOffset).toBe(2);
    expect(controller.Move(0, 0)).toBe(false);
    activeRange = second;
    expect(controller.Move(0, 0)).toBe(true);
    expect(selection.toString()).toContain("rst");
    activeRange = first;
    expect(controller.Move(0, 0)).toBe(true);
    expect(selection.isCollapsed).toBe(true);
    expect(controller.End()).toBe(true);
    expect(selection.focusNode).toBe(first.startContainer);
    expect(selection.focusOffset).toBe(2);
    expect(controller.End()).toBe(false);
    expect(controller.Place(0, 0)).toBe(true);
    expect(selection.isCollapsed).toBe(true);

    // Shift-click must retain a reversed selection's anchor, not its ordered start.
    selection.setBaseAndExtent(second.startContainer, 3, second.startContainer, 1);
    expect(controller.Start(0, 0, 0, selection)).toBe(true);
    expect(selection.anchorNode).toBe(second.startContainer);
    expect(selection.anchorOffset).toBe(3);
    expect(selection.focusNode).toBe(first.startContainer);
    expect(selection.focusOffset).toBe(2);
    expect(controller.End()).toBe(true);
    expect(selection.toString()).toBe("rstSec");

    activeRange = first;
    const unavailable = new BrowserWriterPointerSelectionController(
      {
        caretRangeFromPoint: /** Returns mutable fixture geometry. @returns Active range. */ () =>
          activeRange,
      },
      /** Simulates missing native selection. @returns Failure. */ () => false,
    );
    unavailable.Start(0, 0, 0);
    activeRange = second;
    expect(unavailable.Move(0, 0)).toBe(false);
    expect(unavailable.Place(0, 0)).toBe(false);
  });
});

it("cycles through Writer boundaries using UTF-16 offsets and excluding sentence padding", /** Covers punctuation, whitespace and paragraph ends. @returns Nothing. */ () => {
  const text = "One.  Второе слово!   Last.  ";
  const at = text.indexOf("слово") + 2;
  expect(writerClickRange(text, at, 3)).toEqual([6, 19]);
  expect(writerClickRange(text, at, 4)).toEqual([0, text.length]);
  expect(writerClickRange(text, at, 5)).toEqual([at, at]);
  expect(writerClickRange(text, at, 6)).toEqual([13, 18]);
  expect(writerClickRange(text, text.length, 7)).toEqual([22, 27]);
  expect(writerClickRange("", 0, 3)).toEqual([0, 0]);
  // ICU stops on the final space going forward, then skips all spaces going backward.
  expect(writerClickRange("   ", 1, 3)).toEqual([2, 0]);
  for (const space of ["\u00a0", "\u2007", "\u202f"]) {
    const value = "  " + space + "Hello!" + space + "  ";
    expect(writerClickRange(value, 5, 3)).toEqual([2, 10]);
    expect(writerClickRange(value, value.length, 7)).toEqual([2, 10]);
  }
});

it("preserves the entire original unit when a drag reverses across nodes", /** Checks mark direction independently of the mounted fragments. @returns Nothing. */ () => {
  const unit =
    /** Creates a forward text unit. @param nodeIndex - Model paragraph. @param offset - First character. @returns Two model endpoints. */ (
      nodeIndex: number,
      offset: number,
    ) => {
      const mark = { nodeIndex, paragraphId: String(nodeIndex), offset };
      return { mark, point: { ...mark, offset: offset + 4 } };
    };
  const origin = unit(4, 9);
  const previous = unit(3, 120);
  const before = unit(4, 2);
  const after = unit(5, 1);
  expect(extendWriterClickSelection(origin, previous)).toEqual({
    mark: origin.point,
    point: previous.mark,
  });
  expect(extendWriterClickSelection(origin, before)).toEqual({
    mark: origin.point,
    point: before.mark,
  });
  expect(extendWriterClickSelection(origin, origin)).toEqual(origin);
  expect(extendWriterClickSelection(origin, after)).toEqual({
    mark: origin.mark,
    point: after.point,
  });
});

it("keeps punctuation stops and ignores Writer whitespace in both directions", /** Exercises UTF16 offsets with nonbreaking and zero width spaces. @returns Nothing. */ () => {
  const value = "один,\u00a0\u200b два 😀";
  for (const [before, after] of [
    [0, 4],
    [4, 8],
    [8, 12],
    [12, 14],
  ] as const) {
    expect(writerWordStop(value, before, true)).toBe(after);
    expect(writerWordStop(value, after, false)).toBe(before);
  }
  expect(writerWordStop(value, 0, false)).toBeUndefined();
  expect(writerWordStop(value, value.length, true)).toBeUndefined();
});

it("uses complete paragraph text across page fragments without entering another story", /** Checks paragraph stops, word travel, skipped repeated headings and story boundaries. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerEditingHost = "";
  host.innerHTML =
    '<p data-writer-paragraph-id="one" data-writer-fragment-start="0">first </p><aside data-writer-page-story><p data-writer-paragraph-id="header">header</p></aside><p data-writer-paragraph-id="one" data-writer-fragment-start="6">second</p><div data-writer-repeated-headline="true"><p data-writer-paragraph-id="repeat">repeat</p></div><p data-writer-paragraph-id="two">body</p>';
  const source = host.firstElementChild as HTMLElement;
  const point = { paragraphId: "one", offset: 2 };
  const movement = {
    extend: false,
    text: (p: { paragraphId: string }) => (p.paragraphId === "one" ? "first second" : "body"),
  };
  expect(writerArrowTarget(source, point, "ArrowRight", undefined, false, movement)).toMatchObject({
    point: { paragraphId: "one", offset: 6 },
  });
  expect(writerArrowTarget(source, point, "ArrowDown", undefined, false, movement)).toMatchObject({
    point: { paragraphId: "two", offset: 0 },
  });
  expect(
    writerArrowTarget(source, point, "ArrowDown", undefined, false, { ...movement, extend: true }),
  ).toMatchObject({ point: { paragraphId: "one", offset: 12 } });
});

it("maps the arrow on the table before releasing a selection and stepping inside rotated text", /** Checks a complete grapheme in both directions. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerTableNode = "1";
  host.style.writingMode = "horizontal-tb";
  const source = document.createElement("p");
  source.style.writingMode = "vertical-rl";
  source.textContent = "e\u0301😀";
  source.dataset.writerFragmentStart = "0";
  source.dataset.writerFragmentEnd = "4";
  host.append(source);
  document.body.append(host);
  try {
    const point = { paragraphId: "rotated", offset: 2 };
    expect(writerArrowTarget(source, point, "ArrowLeft", undefined, "releaseBoxes")).toMatchObject({
      point: { offset: 0 },
    });
    expect(writerArrowTarget(source, point, "ArrowRight", undefined, "releaseBoxes")).toMatchObject(
      {
        point: { offset: 4 },
      },
    );
    expect(writerArrowTarget(source, point, "ArrowRight", undefined, "extendBoxes")).toBe("next");
    expect(writerArrowTarget(source, point, "ArrowDown", undefined, false)).toMatchObject({
      point: { offset: 4 },
    });
  } finally {
    host.remove();
  }
});

it("steps from the active text endpoint across a page split and a paragraph boundary", /** Checks both directions without a browser range collapse. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerEditingHost = "";
  host.innerHTML =
    '<p data-writer-paragraph-id="a" data-writer-fragment-start="0" data-writer-fragment-end="2" data-writer-has-follow="true">אב</p><p data-writer-paragraph-id="a" data-writer-fragment-start="2" data-writer-fragment-end="4">😀</p><p data-writer-paragraph-id="b" data-writer-fragment-start="0" data-writer-fragment-end="1">Z</p>';
  const [first, second, last] = host.querySelectorAll("p");
  if (!first || !second || !last) throw Error("Missing frames");
  const point = { paragraphId: "a", offset: 2 };
  expect(
    writerArrowTarget(first, { ...point, offset: 1 }, "ArrowRight", undefined, false),
  ).toMatchObject({ point: { offset: 2 } });
  expect(writerArrowTarget(first, point, "ArrowRight", undefined, false)).toMatchObject({
    point: { offset: 4 },
  });
  expect(writerArrowTarget(second, point, "ArrowLeft", undefined, false)).toMatchObject({
    point: { offset: 1 },
  });
  expect(writerArrowTarget(first, point, "ArrowRight", undefined, "releaseText")).toMatchObject({
    point: { offset: 4 },
  });
  expect(writerArrowTarget(second, point, "ArrowLeft", undefined, "releaseText")).toMatchObject({
    point: { offset: 1 },
  });
  expect(
    writerArrowTarget(second, { ...point, offset: 4 }, "ArrowRight", undefined, "releaseText"),
  ).toMatchObject({ point: { paragraphId: "b", offset: 0 } });
  expect(
    writerArrowTarget(last, { paragraphId: "b", offset: 0 }, "ArrowLeft", undefined, "releaseText"),
  ).toMatchObject({ point: { paragraphId: "a", offset: 4 } });
});

it("moves between repeated rows in model order and stops at the start of the story", /** Exercises two headline rows followed by different physical body rows. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerEditingHost = "";
  /** Creates a rendered single-character paragraph for one document node. @param id - Node index. @returns Frame markup. */
  function frame(id: number): string {
    return `<div data-writer-table-box><p data-writer-paragraph-id="p${id}" data-writer-node-index="${id}" data-writer-fragment-start="0" data-writer-fragment-end="1">x</p></div>`;
  }
  host.innerHTML = `<div data-writer-table-node>${frame(1)}${frame(2)}${frame(3)}</div>
    <div data-writer-table-node><div data-writer-repeated-headline="true">${frame(1)}</div>
    <div data-writer-repeated-headline="true">${frame(2)}</div>${frame(4)}</div>`;
  const [first, second] = host.querySelectorAll("[data-writer-repeated-headline] p");
  if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement))
    throw Error("Missing headline rows");
  const start = { paragraphId: "p1", nodeIndex: 1, offset: 0, inRepeatedHeadline: true };
  const end = { ...start, offset: 1 };
  expect(writerArrowTarget(first, end, "ArrowRight", undefined, false)).toMatchObject({
    point: { nodeIndex: 2, offset: 0, inRepeatedHeadline: true },
  });
  expect(
    writerArrowTarget(
      second,
      { ...end, paragraphId: "p2", nodeIndex: 2 },
      "ArrowRight",
      undefined,
      "releaseText",
    ),
  ).toMatchObject({
    point: { nodeIndex: 3, offset: 0, inRepeatedHeadline: false },
  });
  expect(writerArrowTarget(first, start, "ArrowLeft", undefined, false)).toBeNull();
});

it("distinguishes equal text offsets in different paragraphs at the last box edge", /** Checks single-box adjustment separately from a selection spanning boxes. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerEditingHost = "";
  host.innerHTML = `<div data-writer-table-node="1"><div data-writer-table-box="2">
    <p data-writer-paragraph-id="first" data-writer-node-index="3" data-writer-fragment-start="0" data-writer-fragment-end="1">A</p>
    <p data-writer-paragraph-id="last" data-writer-node-index="4" data-writer-fragment-start="0" data-writer-fragment-end="1">B</p>
  </div></div>`;
  const source = host.querySelector("p");
  if (!source) throw Error("Missing first paragraph");
  const previous = Object.getOwnPropertyDescriptor(Range.prototype, "getClientRects");
  Object.defineProperty(Range.prototype, "getClientRects", {
    configurable: true,
    value:
      /** Supplies the missing DOM range API for a layout-free boundary test. @returns Empty geometry. */ () => [],
  });
  try {
    const point = { paragraphId: "first", nodeIndex: 3, offset: 1 };
    expect(
      writerArrowTarget(source, point, "ArrowDown", undefined, "extendSingleBox"),
    ).toMatchObject({
      point: { paragraphId: "last", nodeIndex: 4, offset: 1 },
    });
    expect(writerArrowTarget(source, point, "ArrowDown", undefined, "extendBoxes")).toBeNull();
  } finally {
    if (previous) Object.defineProperty(Range.prototype, "getClientRects", previous);
    else Reflect.deleteProperty(Range.prototype, "getClientRects");
  }
});

it("uses Writer editing boundaries for identifiers, dots and punctuation runs", /** Checks the pinned edit_word customizations in both directions. @returns Nothing. */ () => {
  const value = "one_two.txt?! next";
  let before = 0;
  for (const after of [3, 4, 7, 8, 11, 14, 18]) {
    expect(writerWordStop(value, before, true)).toBe(after);
    expect(writerWordStop(value, after, false)).toBe(before);
    before = after;
  }
});

it("chooses editing rules from the text language on both sides of a word", /** Checks the Hungarian edit_word_hu hyphen rule against the default rule. @returns Nothing. */ () => {
  const doc = new SwDoc();
  try {
    const node = doc.paragraphs[0];
    if (!node) throw Error("Missing paragraph");
    node.SetText("a-b");
    for (const [language, forward, back] of [
      [LANGUAGE_ENGLISH_US, 1, 2],
      [LANGUAGE_HUNGARIAN, 3, 0],
    ] as const) {
      node.SetAttr(new SvxLanguageItem(language, RES_CHRATR_LANGUAGE));
      expect(writerWordStop(node.GetText(), 0, true, node)).toBe(forward);
      expect(writerWordStop(node.GetText(), 3, false, node)).toBe(back);
      expect(writerClickRange(node.GetText(), 0, 2, node)).toEqual([0, forward]);
      expect(writerClickRange(node.GetText(), 3, 2, node)).toEqual([back, 3]);
    }
  } finally {
    doc.Dispose();
  }
});

it("resolves double clicks at whitespace and punctuation using the hit direction", /** Checks internal gaps, UTF-16 positions and paragraph ends. @returns Nothing. */ () => {
  const text = "alpha   beta  ";
  expect(writerClickRange(text, 5, 2)).toEqual([0, 5]);
  expect(writerClickRange(text, 6, 2)).toEqual([8, 12]);
  expect(writerClickRange(text, text.length, 2)).toEqual([8, 12]);
  expect(writerClickRange("   ", 1, 2)).toEqual([1, 1]);
  expect(writerClickRange("one?! next", 4, 2)).toEqual([3, 5]);
  expect(writerClickRange("😀one_two", 7, 6)).toEqual([6, 9]);
});

it("uses projected sentence offsets across a hidden paragraph deletion", /** Verifies that the original deletion span does not mask surviving punctuation after a merge. @returns Nothing. */ () => {
  const doc = new SwDoc();
  try {
    const first = doc.paragraphs[0];
    if (!first) throw Error("Missing first paragraph");
    first.SetText("First. deleted text");
    const last = doc.nodes.MakeTextNode("hidden ends. Last.");
    const access = doc.GetIDocumentRedlineAccess();
    const start = new SwPosition(first, 5);
    const end = new SwPosition(last, 6);
    const data = new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, "");
    access.GetRedlineTable().Insert(new SwRangeRedline(data, end, start));
    start.Dispose();
    end.Dispose();
    access.SetHideRedlines(true);
    const merge = GetRedlineMerge(first);
    if (!merge) throw Error("Missing merged paragraph");
    expect(merge.text).toBe("First ends. Last.");
    expect(writerClickRange(merge.text, 8, 3, first)).toEqual([0, 11]);
    expect(writerClickRange(merge.text, 14, 3, first)).toEqual([12, 17]);
  } finally {
    doc.Dispose();
  }
});

it("keeps paragraph-start travel distinct from searching backward through leading spaces", /** Checks first-story fallback, deletion and previous-word selection. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerEditingHost = "";
  host.innerHTML =
    '<p data-writer-paragraph-id="first">  one two</p><p data-writer-paragraph-id="last">  next</p>';
  const [first, last] = host.querySelectorAll("p");
  if (!first || !last) throw Error("Missing paragraphs");
  const movement = {
    extend: true,
    text: (p: { paragraphId: string }) => (p.paragraphId === "first" ? "  one two" : "  next"),
  };
  for (const [offset, expected] of [
    [0, 9],
    [1, 6],
    [2, 6],
  ] as const) {
    expect(
      writerArrowTarget(
        last,
        { paragraphId: "last", offset },
        "ArrowLeft",
        undefined,
        "extendText",
        movement,
      ),
    ).toMatchObject({ point: { paragraphId: "first", offset: expected } });
  }
  expect(
    writerArrowTarget(
      first,
      { paragraphId: "first", offset: 2 },
      "ArrowLeft",
      undefined,
      "extendText",
      movement,
    ),
  ).toMatchObject({ point: { paragraphId: "first", offset: 0 } });
  expect(deleteWordStop("  next", 2, false)).toBe(0);
  expect(deleteWordStop("  next", 0, false)).toBeUndefined();
});

it("reaches the first page of a split whitespace paragraph when no earlier word exists", /** Checks the model offset at the story boundary. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerEditingHost = "";
  host.innerHTML =
    '<p data-writer-paragraph-id="blank">  </p><p data-writer-paragraph-id="blank" data-writer-fragment-start="2">  </p><p data-writer-paragraph-id="end"> text</p>';
  const source = host.querySelector<HTMLElement>('[data-writer-paragraph-id="end"]');
  if (!source) throw Error("Missing final paragraph");
  expect(
    writerArrowTarget(source, { paragraphId: "end", offset: 1 }, "ArrowLeft", undefined, false, {
      extend: false,
      text: (p) => (p.paragraphId === "blank" ? "    " : " text"),
    }),
  ).toMatchObject({ point: { paragraphId: "blank", offset: 0 } });
});

it("consumes horizontal arrows at either outer table boundary without blocking inline movement", /** Covers a story containing just a table. @returns Nothing. */ () => {
  const host = document.createElement("div");
  host.dataset.writerEditingHost = "";
  host.innerHTML =
    '<div data-writer-table-node><div data-writer-table-box><p data-writer-paragraph-id="cell" data-writer-fragment-start="0" data-writer-fragment-end="2">ab</p></div></div>';
  const frame = host.querySelector("p");
  if (!frame) throw Error("Missing cell paragraph");
  for (const selection of [false, "extendText"] as const) {
    for (const [offset, key] of [
      [0, "ArrowLeft"],
      [2, "ArrowRight"],
    ] as const) {
      expect(
        writerArrowTarget(frame, { paragraphId: "cell", offset }, key, undefined, selection),
      ).toBeNull();
      expect(
        writerArrowTarget(frame, { paragraphId: "cell", offset: 1 }, key, undefined, selection),
      ).toBeUndefined();
    }
  }
});
