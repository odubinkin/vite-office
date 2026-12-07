/** @fileoverview Original VCL color-key tolerance and binary alpha combination. */
import { expect, it } from "vitest";
import { AlphaCombineOr } from "./alpha";
import { CreateAlphaMask } from "./bitmappaint";

it("creates a channel-wise color key and clears prior partial alpha", /** Exercises native inclusive tolerance and binary AlphaCombineOr. @returns Nothing. */ () => {
  const pixels = new Uint8ClampedArray([
    25, 30, 35, 255, 29, 26, 31, 255, 30, 30, 35, 255, 90, 10, 80, 128,
  ]);
  const mask = CreateAlphaMask(pixels, [25, 30, 35], 4);
  expect([...mask]).toEqual([0, 0, 255, 255]);
  AlphaCombineOr(mask, pixels);
  expect([pixels[3], pixels[7], pixels[11], pixels[15]]).toEqual([0, 0, 255, 0]);
});
