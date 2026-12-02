/** @fileoverview Browser controls for the Writer Page Style Footnote Area page. */
import { useId, useRef } from "react";
import { BorderLineStyle } from "../../../offapi/com/sun/star/table/BorderLineStyle";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import { FieldUnit } from "../../../tools/inc/fldunit";
import {
  FOOTNOTE_MAX_LINE_WIDTH,
  type SwFootNotePage,
  type SwFootnoteHeight,
} from "../../source/ui/misc/pgfnote";

const fieldClass = "min-w-0 rounded-md border border-slate-300 px-2 py-1.5 font-normal";
const lineStyles = [
  [BorderLineStyle.NONE, "None"],
  [BorderLineStyle.SOLID, "Solid"],
  [BorderLineStyle.DOTTED, "Dotted"],
  [BorderLineStyle.DASHED, "Dashed"],
] as const;
const positions = ["Left", "Centered", "Right"] as const;

/** Presents the native Footnote Area and Separator Line groups. @param props - Native settings owner and dialog conventions. @returns Footnote tab. */
export function WriterPageFootnote({
  page,
  unit,
  label,
  onChange,
}: Readonly<{
  page: SwFootNotePage;
  unit: FieldUnit;
  label: (key: string, fallback: string) => string;
  onChange: () => void;
}>): React.JSX.Element {
  const id = useId();
  const area = useRef<HTMLFieldSetElement>(null);
  const value = page.GetValue();
  const limited = page.IsHeightLimited();
  const heightLabel = label("footnote-height", "Maximum footnote height");

  /** Renders one area metric using the original shared height limit. @param field - Bound metric. @param text - Label. @returns Metric editor. */
  function height(field: SwFootnoteHeight, text: string): React.JSX.Element {
    return (
      <MetricSpinButton
        aria-label={text}
        disabled={field === "maxHeight" && !limited}
        unit={unit}
        value={value[field]}
        maximum={page.GetMaximum(field)}
        className={fieldClass}
        onValueChange={
          /** Updates the original control and redraws dependent bounds. @param twips - Changed length. @returns Nothing. */ (
            twips,
          ) => {
            page.SetValue(field, twips);
            onChange();
          }
        }
      />
    );
  }

  return (
    <div className="grid gap-4">
      <fieldset ref={area} className="grid gap-3 rounded-lg border border-slate-200 p-3 text-sm">
        <legend>{label("footnote-area", "Footnote Area")}</legend>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name={id}
            checked={!limited}
            onChange={
              /** Uses automatic page height. @returns Nothing. */ () => {
                page.SetHeightLimited(false);
                onChange();
              }
            }
          />
          {label("footnote-automatic", "Not larger than page area")}
        </label>
        <div className="grid grid-cols-2 items-center gap-3">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name={id}
              checked={limited}
              onChange={
                /** Enables and focuses the native maximum height field. @returns Nothing. */ () => {
                  page.SetHeightLimited(true);
                  onChange();
                  queueMicrotask(
                    /** Focuses the now enabled maximum height control. @returns Nothing. */ () =>
                      area.current?.querySelector<HTMLInputElement>('[role="spinbutton"]')?.focus(),
                  );
                }
              }
            />
            {heightLabel}
          </label>
          {height("maxHeight", heightLabel)}
          <span>{label("footnote-space-to-text", "Space to text")}</span>
          {height("topDistance", label("footnote-space-to-text", "Space to text"))}
        </div>
      </fieldset>
      <fieldset className="grid grid-cols-2 items-center gap-3 rounded-lg border border-slate-200 p-3 text-sm">
        <legend>{label("footnote-separator", "Separator Line")}</legend>
        <label htmlFor={`${id}-position`}>{label("footnote-position", "Position")}</label>
        <select
          className={fieldClass}
          id={`${id}-position`}
          value={value.adjustment}
          onChange={
            /** Updates the native horizontal alignment. @param event - Selected position. @returns Nothing. */ (
              event,
            ) => {
              page.SetValue("adjustment", Number(event.currentTarget.value) as 0 | 1 | 2);
              onChange();
            }
          }
        >
          {positions.map(
            /** Renders native alignment choices in combo order. @param position - Source label. @param index - Native value. @returns Option. */
            (position, index) => (
              <option key={position} value={index}>
                {label(`footnote-position-${position.toLowerCase()}`, position)}
              </option>
            ),
          )}
        </select>
        <label htmlFor={`${id}-style`}>{label("footnote-line-style", "Style")}</label>
        <select
          className={fieldClass}
          id={`${id}-style`}
          value={value.lineStyle}
          onChange={
            /** Sets the selected native separator line style. @param event - Style selection. @returns Nothing. */ (
              event,
            ) => {
              page.SetValue("lineStyle", Number(event.currentTarget.value) as BorderLineStyle);
              onChange();
            }
          }
        >
          {lineStyles.map(
            /** Renders one native line style. @param style - Border enum and resource label. @returns Option. */
            ([style, text]) => (
              <option key={style} value={style}>
                {label(`footnote-line-${text.toLowerCase()}`, text)}
              </option>
            ),
          )}
        </select>
        <label htmlFor={`${id}-width`}>{label("footnote-thickness", "Thickness")}</label>
        <MetricSpinButton
          className={fieldClass}
          id={`${id}-width`}
          unit={FieldUnit.POINT}
          value={value.lineWidth}
          maximum={FOOTNOTE_MAX_LINE_WIDTH}
          onValueChange={
            /** Sets the separator line thickness. @param twips - Thickness. @returns Nothing. */ (
              twips,
            ) => {
              page.SetValue("lineWidth", twips);
              onChange();
            }
          }
        />
        <label htmlFor={`${id}-color`}>{label("footnote-color", "Color")}</label>
        <input
          type="color"
          id={`${id}-color`}
          value={`#${value.lineColor.toString(16).padStart(6, "0")}`}
          onChange={
            /** Sets the separator color through the native browser picker. @param event - Selected RGB. @returns Nothing. */ (
              event,
            ) => {
              page.SetValue("lineColor", Number.parseInt(event.currentTarget.value.slice(1), 16));
              onChange();
            }
          }
        />
        <label htmlFor={`${id}-length`}>{label("footnote-length", "Length")}</label>
        <div className="flex items-center gap-2">
          <input
            className={fieldClass}
            type="number"
            id={`${id}-length`}
            min={0}
            max={100}
            value={Math.round(value.relativeWidth * 100)}
            onChange={
              /** Sets relative line length from the native percent edit. @param event - Entered percentage. @returns Nothing. */ (
                event,
              ) => {
                page.SetValue(
                  "relativeWidth",
                  Math.min(100, Math.max(0, Number(event.currentTarget.value))) / 100,
                );
                onChange();
              }
            }
          />
          <span aria-hidden="true">%</span>
        </div>
        <span>{label("footnote-content-space", "Spacing to footnote contents")}</span>
        {height("bottomDistance", label("footnote-content-space", "Spacing to footnote contents"))}
      </fieldset>
    </div>
  );
}
