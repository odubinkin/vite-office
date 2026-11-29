/** @fileoverview Source Automatic and No Fill labels and browser filter color swatches. */
import { COL_AUTO } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";
import type { ScDBQueryColorItem } from "../../source/core/tool/queryparam";

/** Returns the original automatic label or the explicit RGB value. @param color - Query color. @returns Browser color choice. */
export function FilterColorLabel(color: ScDBQueryColorItem): string {
  if (color.value.equals(COL_AUTO)) return color.type === "text-color" ? "Automatic" : "No Fill";
  return "#" + (color.value.toUInt32() & 0xffffff).toString(16).padStart(6, "0").toUpperCase();
}

/** Displays the source color indicator, including the automatic color checkerboard. @param props - Original operand. @returns Color swatch. */
export function ScFilterColor({ color }: { color: ScDBQueryColorItem }): React.JSX.Element {
  const automatic = color.value.equals(COL_AUTO);
  return (
    <span
      aria-hidden="true"
      className="inline-block h-4 w-6 shrink-0 rounded-sm border border-slate-400"
      style={
        automatic
          ? {
              backgroundImage: "repeating-conic-gradient(#fff 0% 25%, #e2e8f0 0% 50%)",
              backgroundSize: "8px 8px",
            }
          : { backgroundColor: browserColor(color.value) }
      }
    />
  );
}
