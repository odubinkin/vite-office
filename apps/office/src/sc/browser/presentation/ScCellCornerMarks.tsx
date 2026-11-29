/** @fileoverview DOM corner indicators for Calc comments and formulas. */
import { ScAutoFilterButton, type ScAutoFilterButtonProps } from "./ScAutoFilterButton";
import { ScMergeFlagAttr } from "../../inc/attrib";
import { ATTR_MERGE_FLAG } from "../../inc/scitems";
import type { ScPatternAttr } from "../../source/core/data/patattr";
import { COL_LIGHTBLUE } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";

/** Paints the comment indicator at the upper trailing corner. @param props - Sheet direction. @returns Marker. */
export function ScNoteMark({ rtl }: { rtl: boolean }): React.JSX.Element {
  return (
    <span
      aria-hidden="true"
      data-calc-note-mark=""
      className="pointer-events-none absolute top-0 z-[1] size-[7px] bg-[#ccc]"
      style={{
        insetInlineEnd: 0,
        direction: rtl ? "rtl" : "ltr",
        transform: rtl ? "scaleX(-1)" : undefined,
        clipPath: "polygon(0 0, 100% 0, 100% 100%)",
      }}
    >
      <span
        className="absolute inset-0 bg-[#bf819e]"
        style={{ clipPath: "polygon(2px 1px, 6px 1px, 6px 5px)" }}
      />
    </span>
  );
}

/** Paints the independent formula indicator at the lower leading corner. @param props - Sheet direction. @returns Marker. */
export function ScFormulaMark({ rtl }: { rtl: boolean }): React.JSX.Element {
  return (
    <span
      aria-hidden="true"
      data-calc-formula-mark=""
      className="pointer-events-none absolute bottom-[2px] z-[1] size-[11px] bg-white"
      style={{
        left: rtl ? undefined : 0,
        right: rtl ? 0 : undefined,
        transform: rtl ? "scaleX(-1)" : undefined,
        clipPath: "polygon(0 0, 0 100%, 100% 100%)",
      }}
    >
      <span
        className="absolute inset-0"
        style={{
          backgroundColor: browserColor(COL_LIGHTBLUE),
          clipPath: "polygon(1px 2px, 1px 10px, 9px 10px)",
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
      {note && <ScNoteMark rtl={filter.rtl} />}
      {formula && <ScFormulaMark rtl={filter.rtl} />}
    </>
  );
}
