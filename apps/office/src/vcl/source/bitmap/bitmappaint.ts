/** @fileoverview The VCL bitmap color-key alpha mask used by the contour pipette. */

/** Color channels in the decoded bitmap's original device color space. */
export type BitmapRGB = readonly [red: number, green: number, blue: number];

/** Reads one decoded color sample. @param pixels - RGBA raster. @param offset - Byte position of its red channel. @returns Original RGB channels. */
export function GetBitmapColor(pixels: Uint8ClampedArray, offset: number): BitmapRGB {
  return [pixels[offset] ?? 0, pixels[offset + 1] ?? 0, pixels[offset + 2] ?? 0];
}

/** Builds the binary color-key mask using the original inclusive per-channel tolerance. @param pixels - Original RGBA samples. @param color - Chosen RGB. @param tolerance - Original eight-bit tolerance. @returns Opaque and transparent mask samples in row order. */
export function CreateAlphaMask(
  pixels: Uint8ClampedArray,
  [r, g, b]: BitmapRGB,
  tolerance: number,
): Uint8Array {
  const mask = new Uint8Array(pixels.length / 4);
  for (let sample = 0, index = 0; sample < mask.length; sample++, index += 4) {
    const match =
      Math.abs((pixels[index] ?? 0) - r) <= tolerance &&
      Math.abs((pixels[index + 1] ?? 0) - g) <= tolerance &&
      Math.abs((pixels[index + 2] ?? 0) - b) <= tolerance;
    mask[sample] = match ? 0 : 255;
  }
  return mask;
}
