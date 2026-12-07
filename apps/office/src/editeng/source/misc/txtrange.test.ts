/** @fileoverview Original TextRanger outer intervals, distances and writing axes. */
import { expect, it } from "vitest";
import { TextRanger, type TextRangePolygon } from "./txtrange";

const zero = { left: 0, right: 0, upper: 0, lower: 0 };
const compound: TextRangePolygon = [
  [
    [10, 10],
    [100, 10],
    [100, 100],
    [10, 100],
  ],
  [
    [30, 30],
    [80, 30],
    [80, 80],
    [30, 80],
  ],
  [
    [120, 10],
    [150, 10],
    [150, 100],
    [120, 100],
  ],
];

it("keeps holes and disconnected intervals in full mode and collapses them in outside mode", /** Checks parity, native outside wrap and the line-band cache. @returns Nothing. */ () => {
  const full = new TextRanger(compound, zero, false);
  const outside = new TextRanger(compound, zero, true);
  const band = full.GetTextRanges([44, 56]);
  expect(band).toEqual([
    [10, 30],
    [80, 100],
    [120, 150],
  ]);
  expect(full.GetTextRanges([56, 44])).toBe(band);
  expect(outside.GetTextRanges([44, 56])).toEqual([[10, 150]]);
  expect(full.GetTextRanges([17, 28])).toEqual([
    [10, 100],
    [120, 150],
  ]);
  expect(full.GetTextRanges([102, 115])).toEqual([]);
});

it("applies the independent upper, lower and inline shoulders, including rotated writing", /** Exercises the native elliptical margin reach and axis exchange. @returns Nothing. */ () => {
  const rings: TextRangePolygon = [
    [
      [100, 100],
      [200, 100],
      [200, 140],
      [100, 140],
    ],
  ];
  const spacing = { left: 6, right: 30, upper: 20, lower: 5 };
  const horizontal = new TextRanger(rings, spacing, false);
  expect(horizontal.GetTextRanges([107, 115])).toEqual([[94, 230]]);
  expect(horizontal.GetTextRanges([84, 90])).toEqual([[95, 225]]);
  expect(horizontal.GetTextRanges([142, 145])).toEqual([[95, 227]]);
  expect(horizontal.GetTextRanges([147, 155])).toEqual([]);
  expect(new TextRanger(rings, spacing, false, true).GetTextRanges([111, 118])).toEqual([
    [80, 145],
  ]);
});

it("retains the native unsigned-short minimum seed for contours entirely in a spacing band", /** Records the TextRanger large-coordinate starting condition. @returns Nothing. */ () => {
  const distant: TextRangePolygon = [
    [
      [100000, 100],
      [101000, 100],
      [101000, 110],
      [100000, 110],
    ],
  ];
  const ranger = new TextRanger(distant, { ...zero, upper: 45 }, true);
  expect(ranger.GetTextRanges([80, 90])).toEqual([[65535, 101000]]);
});
