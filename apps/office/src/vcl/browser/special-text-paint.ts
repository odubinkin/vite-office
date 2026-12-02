/** @fileoverview Browser projection of native special-text ink and offsets for the whole layer and inline text. */
import type { CSSProperties } from "react";
import { COL_BLACK, COL_LIGHTGRAY, COL_WHITE, type Color } from "../../tools/inc/color";
import { browserColor } from "./color";
import { FontRelief } from "../inc/fntstyle";

/** Original ordered one-device-pixel offsets in browser CSS pixel coordinates. */
export const outlineTextOffsets = [
  [-1, -1],
  [1, 1],
  [-1, 0],
  [-1, 1],
  [0, 1],
  [0, -1],
  [1, -1],
  [1, 0],
] as const;

/** Chooses the native auxiliary ink for a character shadow. @param color - Original glyph color. @returns Original shadow ink. */
export function shadowColor(color: Readonly<Color>): Readonly<Color> {
  return color.equals(COL_BLACK) || color.GetLuminance() < 8 ? COL_LIGHTGRAY : COL_BLACK;
}

/** Computes the original integer displacement with the browser's CSS pixel scale. @param height - Font or layer height in CSS pixels. @param contour - Native contour flag. @returns Shadow displacement in CSS pixels. */
export function shadowOffset(height: number, contour: boolean): number {
  return 1 + Math.trunc((height - 24) / 24) + Number(contour);
}

/** Paints native special text on an inline browser run without changing selection or geometry. @param color - Resolved foreground. @param height - CSS font height in pixels. @param contour - Native contour flag. @param shadow - Native shadow flag. @param relief - Native relief, taking precedence. @returns Inline glyph paint. */
export function specialTextInlineStyle(
  color: Readonly<Color>,
  height: number,
  contour: boolean,
  shadow: boolean,
  relief = FontRelief.NONE,
): CSSProperties {
  if (relief !== FontRelief.NONE) {
    const foreground = color.equals(COL_BLACK) ? COL_WHITE : color;
    const tint = foreground.equals(COL_WHITE) ? COL_BLACK : COL_LIGHTGRAY;
    const offset = relief === FontRelief.Engraved ? -1 : 1;
    return {
      textShadow: `${offset}px ${offset}px ${browserColor(tint)}`,
      WebkitTextFillColor: browserColor(foreground),
    };
  }
  if (!contour && !shadow) return {};
  const ink = browserColor(color);
  const layers = contour
    ? outlineTextOffsets.map(
        /** Paints one source-colored raster displacement. @param offset - Whole pixel direction. @returns CSS shadow layer. */
        ([x, y]) => `${x}px ${y}px ${ink}`,
      )
    : [];
  if (shadow) {
    const offset = shadowOffset(height, contour);
    layers.push(`${offset}px ${offset}px ${browserColor(shadowColor(color))}`);
  }
  return {
    textShadow: layers.join(", "),
    WebkitTextFillColor: contour ? browserColor(COL_WHITE) : undefined,
  };
}
