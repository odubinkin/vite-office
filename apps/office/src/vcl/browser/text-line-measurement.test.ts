/** @fileoverview Shared browser-shaped UTF16 line geometry,neutral HTML surfaces and device fallback contracts. */
import { expect, it } from "vitest";
import { measureBrowserTextLines } from "./text-line-measurement";
it("measures supplementary UTF16 offsets across neutral inline runs and keeps physical line ascent changes together", /** Uses actual DOM nodes with a controlled device rectangle provider. @returns Nothing. */ () => {
  const element = document.createElement("div");
  element.innerHTML = "<span>A😀</span><i>B</i>";
  const original = Range.prototype.getClientRects;
  Object.defineProperty(Range.prototype, "getClientRects", {
    configurable: true,
    value:
      /** Supplies real Range-selected glyph geometry. @param this - Current DOM range. @returns Device rectangles. */ function (
        this: Range,
      ): DOMRectList {
        return [
          {
            top: this.startContainer.textContent === "B" ? 34 : 10,
            height: this.startContainer.textContent === "B" ? 20 : 12,
          },
        ] as unknown as DOMRectList;
      },
  });
  try {
    const lines = measureBrowserTextLines(element, "A😀B", 180, 7);
    expect(lines).toEqual([
      { start: 7, end: 10, height: 360 },
      { start: 10, end: 11, height: 300 },
    ]);
    expect(measureBrowserTextLines(element, "A😀B", 180, 7, undefined, undefined, 1)).toEqual([
      { start: 7, end: 10, height: 360 },
    ]);
    expect(Object.isFrozen(lines)).toBe(true);
    expect(
      lines.every(
        /** Verifies immutable device observations. @param line - Measured line. @returns Frozen. */ (
          line,
        ) => Object.isFrozen(line),
      ),
    ).toBe(true);
    expect(measureBrowserTextLines(element, "changed", 180, 7)).toEqual([
      { start: 7, end: 14, height: 180 },
    ]);
  } finally {
    if (original === undefined) Reflect.deleteProperty(Range.prototype, "getClientRects");
    else
      Object.defineProperty(Range.prototype, "getClientRects", {
        configurable: true,
        value: original,
      });
  }
});
it("returns source-owned fallback geometry for empty or unavailable browser line rectangles", /** No estimated cell height or document state is created. @returns Nothing. */ () => {
  const p = document.createElement("section"),
    original = Range.prototype.getClientRects;
  try {
    Reflect.deleteProperty(Range.prototype, "getClientRects");
    expect(measureBrowserTextLines(p, "", 240, 4)).toEqual([{ start: 4, end: 4, height: 240 }]);
    p.textContent = "abc";
    expect(measureBrowserTextLines(p, "abc", 240, 4)).toEqual([{ start: 4, end: 7, height: 240 }]);
    Object.defineProperty(Range.prototype, "getClientRects", {
      configurable: true,
      value:
        /** Models a hidden actual DOM text run without a rendered rectangle. @returns Empty rectangles. */ () => [],
    });
    expect(measureBrowserTextLines(p, "abc", 240, 4)).toEqual([{ start: 4, end: 7, height: 240 }]);
    Object.defineProperty(Range.prototype, "getClientRects", {
      configurable: true,
      value: /** Models collapsed browser text geometry. @returns Zero-height rectangles. */ () => [
        { top: 0, height: 0 },
      ],
    });
    expect(measureBrowserTextLines(p, "abc", 240, 4)).toEqual([{ start: 4, end: 7, height: 240 }]);
  } finally {
    if (original === undefined) Reflect.deleteProperty(Range.prototype, "getClientRects");
    else
      Object.defineProperty(Range.prototype, "getClientRects", {
        configurable: true,
        value: original,
      });
  }
});

it("uses the physical box of an object that occupies one text position", /** Verifies a mixed line using an actual DOM text node and an atomic rectangle override. @returns Nothing. */ () => {
  const element = document.createElement("div");
  const marker = document.createTextNode("\u0001");
  element.append(document.createTextNode("A"), marker, document.createTextNode("B"));
  const original = Object.getOwnPropertyDescriptor(Range.prototype, "getClientRects");
  const textBounds = new DOMRect(0, 30, 8, 12);
  Object.defineProperty(Range.prototype, "getClientRects", {
    configurable: true,
    value:
      /** Returns a normal glyph rectangle and no native glyph for the atomic marker. @param this - Current DOM range. @returns Device rectangles. */
      function (this: Range) {
        return this.startContainer === marker ? [] : [textBounds];
      },
  });
  try {
    expect(
      measureBrowserTextLines(
        element,
        "A\u0001B",
        180,
        7,
        /** Maps only the occupied marker to the tall inline box. @param text - Text node. @returns Actual box or absence. */
        (text) => (text === marker ? new DOMRect(8, 2, 24, 38) : undefined),
      ),
    ).toEqual([{ start: 7, end: 10, height: 570 }]);
  } finally {
    if (original === undefined) Reflect.deleteProperty(Range.prototype, "getClientRects");
    else Object.defineProperty(Range.prototype, "getClientRects", original);
  }
});

it("groups downward glyphs by column when measuring a vertical Writer frame", /** Uses one box per glyph and a right-to-left line progression. @returns Nothing. */ () => {
  const element = document.createElement("div");
  element.innerHTML = "<span>A</span><span>😀</span><span>C</span>";
  const original = Object.getOwnPropertyDescriptor(Range.prototype, "getClientRects");
  Object.defineProperty(Range.prototype, "getClientRects", {
    configurable: true,
    value:
      /** Supplies physical glyph rectangles in two columns. @param this - Current glyph. @returns Device coordinates. */
      function (this: Range) {
        const text = this.startContainer.textContent;
        return [new DOMRect(text === "C" ? 12 : 36, text === "😀" ? 20 : 0, 16, 20)];
      },
  });
  try {
    expect(
      measureBrowserTextLines(element, "A😀C", 180, 0, undefined, undefined, Infinity, true),
    ).toEqual([
      { start: 0, end: 3, height: 360 },
      { start: 3, end: 4, height: 240 },
    ]);
  } finally {
    if (original) Object.defineProperty(Range.prototype, "getClientRects", original);
    else Reflect.deleteProperty(Range.prototype, "getClientRects");
  }
});

it("assigns the painted soft hyphen only to the preceding line", /** Exercises the duplicate rectangle returned for the following character across inline runs. @returns Nothing. */ () => {
  const element = document.createElement("p");
  element.innerHTML = "<span>a\u00ad</span><span>b</span>";
  const original = Object.getOwnPropertyDescriptor(Range.prototype, "getClientRects");
  const hyphen = new DOMRect(9, 0, 5, 14);
  Object.defineProperty(Range.prototype, "getClientRects", {
    configurable: true,
    value:
      /** Supplies the painted hyphen and the real glyph on separate lines. @param this - Device range. @returns Glyph boxes. */ function (
        this: Range,
      ) {
        return this.toString() === "b" ? [hyphen, new DOMRect(0, 18, 9, 14)] : [hyphen];
      },
  });
  try {
    expect(measureBrowserTextLines(element, "a\u00adb", 240, 7)).toEqual([
      { start: 7, end: 9, height: 270 },
      { start: 9, end: 10, height: 240 },
    ]);
  } finally {
    if (original) Object.defineProperty(Range.prototype, "getClientRects", original);
    else Reflect.deleteProperty(Range.prototype, "getClientRects");
  }
});
