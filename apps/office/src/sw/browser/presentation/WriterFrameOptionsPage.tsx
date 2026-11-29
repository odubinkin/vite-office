/** @fileoverview Presents the native Writer frame Options page. */
import { SvxFrameDirection as D } from "../../../editeng/inc/frmdir";
import { SdrTextVertAdjust as A } from "../../../svx/inc/sdtaitm";
import type { SwFramePageInput, SwFramePageValues } from "../../source/ui/frmdlg/frmpage";
import { FrameSelect } from "./WriterFramePositionPage";

const directions = [
  [D.Horizontal_LR_TB, "Left-to-right (horizontal)"],
  [D.Horizontal_RL_TB, "Right-to-left (horizontal)"],
  [D.Vertical_RL_TB, "Right-to-left (vertical)"],
  [D.Vertical_LR_TB, "Left-to-right (vertical)"],
  [D.Environment, "Use superordinate object settings"],
] as const;

const alignments = [
  [A.TOP, "Top"],
  [A.CENTER, "Centered"],
  [A.BOTTOM, "Bottom"],
] as const;

/** Presents the represented source Accessibility, Content Alignment and Properties groups. @param props - Original frame mode and edited values. @returns Native Options controls. */
export function WriterFrameOptionsPage({
  input,
  value,
  formatUsed = false,
  change,
}: Readonly<{
  input: SwFramePageInput;
  value: SwFramePageValues;
  formatUsed?: boolean;
  change: (values: Partial<SwFramePageValues>) => void;
}>): React.JSX.Element {
  return (
    <div className="grid gap-4 text-sm">
      {!formatUsed && (
        <fieldset className="grid gap-2 rounded border p-3">
          <legend className="font-semibold">Accessibility</legend>
          <label className="grid gap-1">
            Name
            <input
              className="rounded border px-2 py-1"
              type="text"
              value={value.frameName}
              onChange={
                /** Stores the authored name until dialog acceptance. @param event - Native input. @returns Nothing. */
                (event) => change({ frameName: event.currentTarget.value })
              }
            />
          </label>
        </fieldset>
      )}
      <fieldset className="rounded border p-3">
        <legend className="font-semibold">Content Alignment</legend>
        <FrameSelect
          label="Vertical alignment"
          options={alignments}
          value={value.contentAlignment}
          onChange={
            /** Changes the original fly content alignment. @param next - Native alignment. @returns Nothing. */
            (next) => change({ contentAlignment: next as A })
          }
        />
      </fieldset>
      <fieldset className="grid gap-2 rounded border p-3">
        <legend className="font-semibold">Properties</legend>
        {!input.wrap.htmlMode && (
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={value.print}
              onChange={
                /** Changes the original Print flag. @param event - Checkbox. @returns Nothing. */
                (event) => change({ print: event.currentTarget.checked })
              }
            />
            Print
          </label>
        )}
        <FrameSelect
          label="Text direction"
          options={directions}
          value={value.direction}
          onChange={
            /** Stores the original direction. @param next - Native direction. @returns Nothing. */
            (next) => change({ direction: next as D })
          }
        />
      </fieldset>
    </div>
  );
}
