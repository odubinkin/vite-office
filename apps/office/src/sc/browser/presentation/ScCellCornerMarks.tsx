/** @fileoverview DOM corner indicators for Calc comments and formulas. */
import { ScAutoFilterButton, type ScAutoFilterButtonProps } from "./ScAutoFilterButton";
import { ScMergeFlagAttr } from "../../inc/attrib";
import { ATTR_MERGE_FLAG } from "../../inc/scitems";
import type { ScPatternAttr } from "../../source/core/data/patattr";
import { COL_LIGHTBLUE } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";

/** Paints the comment indicator at the upper trailing corner. @param props - Sheet direction. @returns Marker. */
export function ScNoteMark({ rtl, zoom }: { rtl: boolean; zoom: number }): React.JSX.Element {
  // DrawNoteMarks includes both endpoints of the device-pixel triangle.
  const size = Math.trunc(zoom * 3 + 3) + 1;
  return (
    <span
      aria-hidden="true"
      data-calc-note-mark=""
      className="pointer-events-none absolute top-0 z-[1] bg-[var(--calc-grid-color)]"
      style={{
        width: size,
        height: size,
        insetInlineEnd: 0,
        direction: rtl ? "rtl" : "ltr",
        transform: rtl ? "scaleX(-1)" : undefined,
        clipPath: "polygon(0 0, 100% 0, 100% 100%)",
      }}
    >
      <span
        className="absolute inset-0 bg-[#bf819e]"
        style={{ clipPath: `polygon(2px 1px, ${size - 1}px 1px, ${size - 1}px ${size - 2}px)` }}
      />
    </span>
  );
}

/** Paints the independent formula indicator at the lower leading corner. @param props - Sheet direction. @returns Marker. */
export function ScFormulaMark({ rtl, zoom }: { rtl: boolean; zoom: number }): React.JSX.Element {
  // DrawFormulaMarks draws both endpoints of the white outline.
  const size = Math.trunc(zoom * 6 + 4) + 1;
  return (
    <span
      aria-hidden="true"
      data-calc-formula-mark=""
      className="pointer-events-none absolute bottom-[2px] z-[1] bg-white"
      style={{
        width: size,
        height: size,
        left: rtl ? undefined : 0,
        right: rtl ? 0 : undefined,
        transform: rtl ? "scaleX(-1)" : undefined,
        clipPath: "polygon(0 0, 0 100%, 100% 100%)",
      }}
    >
      <span
        className="absolute inset-0 bg-current forced-colors:forced-color-adjust-none forced-colors:text-[CanvasText]!"
        style={{
          color: browserColor(COL_LIGHTBLUE),
          clipPath: `polygon(1px 2px, 1px ${size - 1}px, ${size - 2}px ${size - 1}px)`,
        }}
      />
    </span>
  );
}

/** Native corner decorations for one visible cell. */
export interface ScCellCornerMarksProps extends Omit<ScAutoFilterButtonProps, "workflow"> {
  readonly workflow?: ScAutoFilterButtonProps["workflow"] | undefined;
  readonly pattern: ScPatternAttr;
  readonly note: boolean;
  readonly formula: boolean;
}

/** Paints the cell's header button and independent native corner markers. @param props - Rendering and worksheet state. @returns Visible corner controls. */
export function ScCellCornerMarks({
  note,
  formula,
  workflow,
  pattern,
  ...filter
}: ScCellCornerMarksProps): React.JSX.Element | null {
  const flags = workflow && pattern.GetItem(ATTR_MERGE_FLAG);
  const autoFilter = flags instanceof ScMergeFlagAttr && flags.HasAutoFilter();
  if (!autoFilter && !note && !formula) return null;
  return (
    <>
      {workflow && autoFilter && <ScAutoFilterButton {...filter} workflow={workflow} />}
      {note && <ScNoteMark rtl={filter.rtl} zoom={filter.zoom} />}
      {formula && <ScFormulaMark rtl={filter.rtl} zoom={filter.zoom} />}
    </>
  );
}
