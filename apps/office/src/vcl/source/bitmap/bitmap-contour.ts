/** @fileoverview Portable pixel operations from VCL Bitmap::GetContour. */

/** One point in the original device pixel grid. */
export type BitmapContourPoint = readonly [x: number, y: number];

/** Inclusive original bitmap rectangle. */
export type BitmapContourRect = readonly [left: number, top: number, right: number, bottom: number];

/** Detects opaque bitmap edges with the original VCL grey conversion and Sobel threshold. @param pixels - Decoded RGBA data. @param width - Bitmap width. @param height - Bitmap height. @returns A mask of interior edge pixels. */
function DetectEdges(pixels: Uint8ClampedArray, width: number, height: number): Uint8Array {
  const grey = new Uint8Array(width * height);
  for (let index = 0, rgba = 0; index < grey.length; index++, rgba += 4) {
    grey[index] =
      (76 * (pixels[rgba] ?? 0) + 151 * (pixels[rgba + 1] ?? 0) + 29 * (pixels[rgba + 2] ?? 0)) >>
      8;
  }
  const at =
    /** Reads an original grey palette index. @param index - Pixel within the Sobel window. @returns Grey intensity. */
    (index: number): number => grey[index] ?? 0;
  const edges = new Uint8Array(grey.length);
  const threshold = 128 * 128;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const center = y * width + x;
      const top = center - width;
      const bottom = center + width;
      const dx =
        at(top + 1) -
        at(top - 1) +
        2 * (at(center + 1) - at(center - 1)) +
        at(bottom + 1) -
        at(bottom - 1);
      const dy =
        at(top - 1) - at(bottom - 1) + 2 * (at(top) - at(bottom)) + at(top + 1) - at(bottom + 1);
      // VCL writes this window one row above its center, into an initially white device.
      edges[top] = dx * dx + dy * dy >= threshold ? 1 : 0;
    }
  }
  return edges;
}

/** Scans the first and last qualifying pixels of each interior row. @param pixels - Decoded RGBA data. @param width - Bitmap width. @param height - Bitmap height. @param hasAlpha - Whether the source has an alpha mask. @param workRect - Optional scan limits in original pixels. @returns A closed pixel polygon, or no points for a bitmap without a wrapping area. */
export function GetBitmapContour(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  hasAlpha: boolean,
  workRect?: BitmapContourRect,
): BitmapContourPoint[] {
  const [x0, y0, x1, y1] = workRect ?? [0, 0, width - 1, height - 1];
  const firstX = Math.max(0, x0);
  const firstY = Math.max(0, y0);
  const endX = Math.min(width - 1, x1);
  const endY = Math.min(height - 1, y1);
  if (endX - firstX < 4 || endY - firstY < 4) return [];
  const edges = hasAlpha ? undefined : DetectEdges(pixels, width, height);
  const left: BitmapContourPoint[] = [];
  const right: BitmapContourPoint[] = [];
  for (let y = firstY + 1; y < endY; y++) {
    let first = 0;
    let last = 0;
    for (let x = firstX + 1; x < endX; x++) {
      const index = y * width + x;
      if ((edges ? edges[index] : pixels[index * 4 + 3]) === 0) continue;
      first ||= x;
      last = x;
    }
    if (first) {
      left.push([first, y]);
      right.push([last, y]);
    }
  }
  const first = left[0];
  return first ? [...left, ...right.reverse(), first] : [];
}
