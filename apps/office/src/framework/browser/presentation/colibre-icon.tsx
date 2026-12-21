/** @fileoverview Isolated rendering of pinned small command images. */
import type { CommandIcon } from "./CommandToolbar";

/** Fits a native SVG into the shared toolbar viewport, isolating its paint and fragment IDs. @param href - Pinned Colibre asset URL. @returns Toolbar glyph. */
export function glyph(href: string): CommandIcon {
  return /** Renders a decorative icon under the button's accessible label. @param props - Command dimensions. @param props.size - Pixel size. @returns SVG viewport. */ function ColibreIcon({
    size = 16,
  }) {
    return (
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 16 16"
        className="office-colibre pointer-events-none"
      >
        <image href={href} width="16" height="16" />
      </svg>
    );
  };
}
