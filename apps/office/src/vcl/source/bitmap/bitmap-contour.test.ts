/** @fileoverview Regression cases for the VCL interior row scan and opaque Sobel output. */
import { expect, it } from "vitest";
import { GetBitmapContour } from "./bitmap-contour";

it("includes partially transparent pixels and scans only the interior of the alpha mask", /** Exercises tdf161833 and the native closed envelope. @returns Nothing. */ () => {
  const pixels = new Uint8ClampedArray(8 * 6 * 4);
  for (const [x, y, alpha] of [
    [0, 2, 255],
    [2, 0, 255],
    [2, 1, 255],
    [5, 1, 1],
    [3, 3, 128],
    [4, 3, 255],
    [7, 3, 255],
    [2, 5, 255],
  ] as const) {
    pixels[(y * 8 + x) * 4 + 3] = alpha;
  }
  expect(GetBitmapContour(pixels, 8, 6, true)).toEqual([
    [2, 1],
    [3, 3],
    [4, 3],
    [5, 1],
    [2, 1],
  ]);
  expect(GetBitmapContour(pixels, 4, 6, true)).toEqual([]);
});

it("uses the original Sobel threshold and output row for opaque images", /** Exercises opaque greyscale edge detection and the uniform-image result. @returns Nothing. */ () => {
  const pixels = new Uint8ClampedArray(8 * 7 * 4).fill(255);
  expect(GetBitmapContour(pixels, 8, 7, false)).toEqual([]);
  for (let y = 0; y < 7; y++) {
    for (let x = 0; x < 3; x++) {
      const start = (y * 8 + x) * 4;
      pixels.fill(0, start, start + 3);
    }
  }
  expect(GetBitmapContour(pixels, 8, 7, false)).toEqual([
    [2, 1],
    [2, 2],
    [2, 3],
    [2, 4],
    [3, 4],
    [3, 3],
    [3, 2],
    [3, 1],
    [2, 1],
  ]);
});

it("uses the original workspace as the scan bounds and excludes its border", /** Checks a nonzero VCL work rectangle and inclusively measured small bounds. @returns Nothing. */ () => {
  const pixels = new Uint8ClampedArray(10 * 10 * 4).fill(255);
  expect(GetBitmapContour(pixels, 10, 10, true, [2, 3, 7, 8])).toEqual([
    [3, 4],
    [3, 5],
    [3, 6],
    [3, 7],
    [6, 7],
    [6, 6],
    [6, 5],
    [6, 4],
    [3, 4],
  ]);
  expect(GetBitmapContour(pixels, 10, 10, true, [2, 3, 5, 8])).toEqual([]);
});
