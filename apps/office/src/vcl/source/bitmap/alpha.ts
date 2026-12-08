/** @fileoverview The VCL alpha-mask operation used by the contour pipette. */

/** Combines the new binary mask with the original alpha, preserving the native treatment of partial alpha. @param mask - New color-key opacity. @param pixels - Original RGBA samples receiving the output alpha. @returns Nothing. */
export function AlphaCombineOr(mask: Uint8Array, pixels: Uint8ClampedArray): void {
  for (let index = 0; index < mask.length; index++) {
    const alpha = index * 4 + 3;
    pixels[alpha] = mask[index] === 255 && pixels[alpha] === 255 ? 255 : 0;
  }
}
