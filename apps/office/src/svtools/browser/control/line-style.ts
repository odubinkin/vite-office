/** @fileoverview SvtLineListBox line samples using the native BorderWidthImpl geometry. */
import {
  SvxBorderLine,
  SvxBorderLineStyle as Style,
} from "../../../editeng/source/items/borderline";

/** Native source line-style names in numeric identity order. */
export const lineStyleNames: Readonly<Record<Style, string>> = {
  [Style.NONE]: "None",
  [Style.SOLID]: "Solid",
  [Style.DOTTED]: "Dotted",
  [Style.DASHED]: "Dashed",
  [Style.DOUBLE]: "Double",
  [Style.THINTHICK_SMALLGAP]: "Thin Thick, Small Gap",
  [Style.THINTHICK_MEDIUMGAP]: "Thin Thick, Medium Gap",
  [Style.THINTHICK_LARGEGAP]: "Thin Thick, Large Gap",
  [Style.THICKTHIN_SMALLGAP]: "Thick Thin, Small Gap",
  [Style.THICKTHIN_MEDIUMGAP]: "Thick Thin, Medium Gap",
  [Style.THICKTHIN_LARGEGAP]: "Thick Thin, Large Gap",
  [Style.EMBOSSED]: "Embossed",
  [Style.ENGRAVED]: "Engraved",
  [Style.OUTSET]: "Outset",
  [Style.INSET]: "Inset",
  [Style.FINE_DASHED]: "Fine Dashed",
  [Style.DOUBLE_THIN]: "Double Thin",
  [Style.DASH_DOT]: "Dash Dot",
  [Style.DASH_DOT_DOT]: "Dash Dot Dot",
};

// GetDashing in svtools/source/control/ctrlbox.cxx, in device pixels.
const patterns: Partial<Record<Style, string>> = {
  [Style.DOTTED]: "1 2",
  [Style.DASHED]: "16 5",
  [Style.FINE_DASHED]: "6 2",
  [Style.DASH_DOT]: "16 5 5 5",
  [Style.DASH_DOT_DOT]: "16 5 5 5 5 5",
};

/** Builds the field image used by both the picker and its selected entry. @param style - Native style. @param hundredths - Width in hundredths of a point. @returns CSS image URL. */
export function lineStyleImage(style: Style, hundredths: number): string {
  const widths = SvxBorderLine.getWidthImpl(style);
  const twips = Math.round(hundredths / 5);
  // SvtLineListBox rounds each component up to a whole pixel (15 twips at 96 dpi).
  const first = Math.ceil(widths.GetLine1(twips) / 15);
  const second = Math.ceil(widths.GetLine2(twips) / 15);
  const gap = second ? Math.ceil(widths.GetGap(twips) / 15) : 0;
  const height = first + gap + second;
  if (!height) return "none";
  // CUI uses the window text color, independent of the selected document color.
  // For black, threeDLightColor and threeDMediumColor add 83 and 42 respectively.
  const raised = style === Style.EMBOSSED,
    recessed = style === Style.ENGRAVED;
  const dash = patterns[style];
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="${height}" shape-rendering="crispEdges">` +
    `<rect width="120" height="${height}" fill="${raised || recessed ? "#2a2a2a" : "white"}"/>` +
    `<path d="M0 ${first / 2}h120" stroke="${raised ? "#535353" : "black"}" stroke-width="${first}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>` +
    (second
      ? `<rect y="${first + gap}" width="120" height="${second}" fill="${recessed ? "#535353" : "black"}"/>`
      : "") +
    "</svg>";
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
