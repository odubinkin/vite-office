/** @fileoverview Geometry of the native contour drawing surface. */
import { expect, it } from "vitest";
import { contourShape, nearestContourEdge, openContourRing, replaceContourRing } from "./contwnd";

it("starts flattened native ellipses at the bottom and retains the four device extrema", /** Guards ellipse conversion and selectable original vertex order. @returns Nothing. */ () => {
  const polygon = contourShape([4, 7, 70, 29], true);
  expect(polygon[0]).toEqual([37, 29]);
  expect(polygon).toContainEqual([4, 18]);
  expect(polygon).toContainEqual([70, 18]);
  expect(polygon).toContainEqual([37, 7]);
  expect(polygon.length).toBeGreaterThan(32);
  expect(contourShape([4, 7, 4, 29], true)).toEqual([]);
});

it("edits the nearest closed edge without retaining a duplicate first point", /** Checks linear path editing and ring removal. @returns Nothing. */ () => {
  const ring = openContourRing([
    [0, 0],
    [10, 0],
    [5, 10],
    [0, 0],
  ]);
  expect(ring).toHaveLength(3);
  expect(nearestContourEdge(ring, [5, 1])).toBe(1);
  expect(
    replaceContourRing(
      [ring],
      [0],
      [
        [0, 0],
        [10, 0],
      ],
    ),
  ).toEqual([]);
});
