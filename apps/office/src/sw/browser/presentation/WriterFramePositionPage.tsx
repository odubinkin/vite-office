/** @fileoverview Presents the represented controls of Writer's frame Position and Size and Options pages. */
import { useId } from "react";
import { SvxFrameDirection as D } from "../../../editeng/inc/frmdir";
import { HoriOrientation as H } from "../../../offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation as R } from "../../../offapi/com/sun/star/text/RelOrientation";
import { VertOrientation as V } from "../../../offapi/com/sun/star/text/VertOrientation";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import { RndStdIds as A } from "../../../svx/inc/swframetypes";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import { SwFormatFrameSize, SwFrameSize } from "../../inc/fmtfsize";
import { MINLAY } from "../../inc/swtypes";
import {
  ChangeFramePageAnchor,
  GetPageFrameRelations,
  type SwFramePageInput,
  type SwFramePageValues,
} from "../../source/ui/frmdlg/frmpage";

/** Display choices indexed by native enum values. */
type Labels = readonly (readonly [number, string])[];
const anchors = [
  [A.FLY_AT_PAGE, "To page"],
  [A.FLY_AT_PARA, "To paragraph"],
  [A.FLY_AT_CHAR, "To character"],
  [A.FLY_AS_CHAR, "As character"],
  [A.FLY_AT_FLY, "To frame"],
] as const;
const protections = [
  ["protectContent", "Contents"],
  ["protectPosition", "Position"],
  ["protectSize", "Size"],
] as const;
const directions: Labels = [
  [D.Horizontal_LR_TB, "Left-to-right (horizontal)"],
  [D.Horizontal_RL_TB, "Right-to-left (horizontal)"],
  [D.Vertical_RL_TB, "Right-to-left (vertical)"],
  [D.Vertical_LR_TB, "Left-to-right (vertical)"],
  [D.Environment, "Use superordinate object settings"],
];
const horizontal: Labels = [
  [H.LEFT, "Left"],
  [H.CENTER, "Center"],
  [H.RIGHT, "Right"],
  [H.NONE, "From Left"],
];
const vertical: Labels = [
  [V.TOP, "Top"],
  [V.CENTER, "Center"],
  [V.BOTTOM, "Bottom"],
  [V.NONE, "From Top"],
];
const pageVertical: Labels = [
  [V.TOP, "Top"],
  [V.BOTTOM, "Bottom"],
  [V.CENTER, "Center"],
  [V.NONE, "From Top"],
];
const inlineVertical: Labels = [
  ...vertical,
  [V.CHAR_TOP, "Character Top"],
  [V.CHAR_CENTER, "Character Center"],
  [V.CHAR_BOTTOM, "Character Bottom"],
  [V.LINE_TOP, "Row Top"],
  [V.LINE_CENTER, "Row Center"],
  [V.LINE_BOTTOM, "Row Bottom"],
];
const references: Labels = [
  [R.FRAME, "Entire paragraph"],
  [R.PRINT_AREA, "Paragraph text area"],
  [R.PAGE_FRAME, "Entire page"],
  [R.PAGE_PRINT_AREA, "Page text area"],
];

/** Shared in-dialog properties draft and metric unit. */
type FramePageProps = Readonly<{
  input: SwFramePageInput;
  value: SwFramePageValues;
  unit: FieldUnit;
  resetKey: number;
  change: (change: Partial<SwFramePageValues>) => void;
}>;

/** Presents the represented source Size, Anchor, Protect and Position controls. @param props - Original frame context and edited fields. @returns Position and Size page. */
export function WriterFramePositionPage({
  input,
  value,
  unit,
  resetKey,
  change,
}: FramePageProps): React.JSX.Element {
  const id = useId();
  const inline = value.anchor === A.FLY_AS_CHAR;
  const bound = value.anchor === A.FLY_AT_FLY;
  const page = value.anchor === A.FLY_AT_PAGE;
  const htmlPage = page && input.wrap.htmlMode;
  const pageHorizontal: Labels = [
    [H.LEFT, value.mirror ? "Inside" : "Left"],
    [H.RIGHT, value.mirror ? "Outside" : "Right"],
    [H.CENTER, "Center"],
    [H.NONE, value.mirror ? "From inside" : "From Left"],
  ];
  const pageLabels: Readonly<Record<number, string>> = {
    [R.PAGE_FRAME]: "Entire page",
    [R.PAGE_PRINT_AREA]: "Page text area",
    [R.PAGE_LEFT]: value.mirror ? "Inner page border" : "Left of page text area",
    [R.PAGE_RIGHT]: value.mirror ? "Outer page border" : "Right of page text area",
  };
  /** Presents only the source relations for this page axis. @param horizontalAxis - Whether the axis is horizontal. @returns Original relation labels. */
  function pageReferences(horizontalAxis: boolean): Labels {
    return GetPageFrameRelations(horizontalAxis, htmlPage).map(
      /** Pairs a source ID with its corresponding native label. @param id - Native relation. @returns Labeled option. */
      (id) => [id, pageLabels[id] as string],
    );
  }
  const availableRefs: Labels = bound
    ? [[R.FRAME, "Entire frame"], [R.PRINT_AREA, "Frame text area"], ...references.slice(2)]
    : references;
  return (
    <div className="grid gap-4 text-sm">
      <fieldset className="grid gap-2 rounded border p-3">
        <legend className="font-semibold">Size</legend>
        {(["width", "height"] as const).map(
          /** Presents one native size and its AutoSize and relative controls. @param axis - Dimension. @returns Dimension fields. */
          (axis) => {
            const name = axis === "width" ? "Width" : "Height";
            const type = axis === "width" ? "widthType" : "heightType";
            const percent = axis === "width" ? "widthPercent" : "heightPercent";
            const relation = axis === "width" ? "widthPercentRelation" : "heightPercentRelation";
            const pageRelative = value[relation] === R.PAGE_FRAME;
            const reference =
              axis === "width"
                ? pageRelative
                  ? input.maxWidth
                  : input.printWidth
                : pageRelative
                  ? input.maxHeight
                  : input.printHeight;
            const relative = value[percent] > 0 && value[percent] !== SwFormatFrameSize.SYNCED;
            return (
              <div key={axis} className="grid grid-cols-[1fr_8rem_1fr_1fr] items-center gap-2">
                <label htmlFor={`${id}-${axis}`}>{name}</label>
                {relative ? (
                  <input
                    id={`${id}-${axis}`}
                    aria-label={`${name} percentage`}
                    type="number"
                    min={1}
                    max={254}
                    className="rounded border px-2 py-1"
                    value={value[percent]}
                    onChange={
                      /** Sets the native non-sentinel percentage. @param event - Number field. @returns Nothing. */
                      (event) => {
                        const next = event.currentTarget.valueAsNumber;
                        if (next >= 1 && next <= 254)
                          change({ [percent]: next, [axis]: Math.round((reference * next) / 100) });
                      }
                    }
                  />
                ) : (
                  <MetricSpinButton
                    id={`${id}-${axis}`}
                    aria-label={name}
                    unit={unit}
                    minimum={MINLAY}
                    maximum={axis === "width" ? input.maxWidth : input.maxHeight}
                    value={value[axis]}
                    resetKey={resetKey}
                    className="w-full rounded border px-2 py-1"
                    onValueChange={
                      /** Changes the native physical size. @param length - Twips. @returns Nothing. */
                      (length) => change({ [axis]: length })
                    }
                  />
                )}
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    aria-label={`Relative ${axis}`}
                    checked={relative}
                    onChange={
                      /** Converts between displayed physical and relative measurements. @param event - Toggle. @returns Nothing. */
                      (event) => {
                        if (event.currentTarget.checked)
                          change({
                            [percent]: Math.max(
                              1,
                              Math.min(
                                254,
                                Math.round((value[axis] * 100) / Math.max(1, reference)),
                              ),
                            ),
                          });
                        else
                          change({
                            [percent]: 0,
                            ...(relative
                              ? { [axis]: Math.round((reference * value[percent]) / 100) }
                              : {}),
                          });
                      }
                    }
                  />
                  Relative
                </label>
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    aria-label={`AutoSize ${axis}`}
                    checked={value[type] !== SwFrameSize.Fixed}
                    onChange={
                      /** Keeps the entered size as a native minimum when AutoSize is checked. @param event - Toggle. @returns Nothing. */
                      (event) =>
                        change({
                          [type]: event.currentTarget.checked
                            ? SwFrameSize.Minimum
                            : SwFrameSize.Fixed,
                        })
                    }
                  />
                  AutoSize
                </label>
                {relative && (
                  <div className="col-start-2 col-span-3">
                    <FrameSelect
                      label={`${name} relative to`}
                      options={[
                        [R.FRAME, "Paragraph text area"],
                        [R.PAGE_FRAME, "Entire page"],
                      ]}
                      value={value[relation]}
                      onChange={
                        /** Stores the native size basis. @param next - Frame or page extent. @returns Nothing. */ (
                          next,
                        ) => change({ [relation]: next })
                      }
                    />
                  </div>
                )}
              </div>
            );
          },
        )}
      </fieldset>
      <fieldset className="flex flex-wrap gap-3 rounded border p-3">
        <legend className="font-semibold">Anchor</legend>
        {anchors.map(
          /** Shows a represented source anchor category. @param entry - Native category and label. @returns Anchor radio. */
          ([anchor, label]) => (
            <label key={anchor} className="flex items-center gap-1">
              <input
                type="radio"
                name={`${id}-anchor`}
                checked={value.anchor === anchor}
                disabled={anchor === A.FLY_AT_FLY && !input.canAnchorToFrame}
                onChange={
                  /** Edits the anchor category without changing the model. @returns Nothing. */
                  () => change(ChangeFramePageAnchor(input, value, anchor))
                }
              />
              {label}
            </label>
          ),
        )}
      </fieldset>
      <fieldset className="flex flex-wrap gap-3 rounded border p-3">
        <legend className="font-semibold">Protect</legend>
        {protections.map(
          /** Shows a native bit from the original protection item. @param entry - Property and label. @returns Protection control. */
          ([key, label]) => (
            <label key={key} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={value[key]}
                onChange={
                  /** Changes only one native protection bit. @param event - Toggle. @returns Nothing. */
                  (event) => change({ [key]: event.currentTarget.checked })
                }
              />
              {label}
            </label>
          ),
        )}
      </fieldset>
      <fieldset className="grid gap-2 rounded border p-3">
        <legend className="font-semibold">Position</legend>
        {!inline && (
          <div className="grid grid-cols-3 gap-2">
            <FrameSelect
              label="Horizontal"
              options={htmlPage ? [[H.NONE, "From Left"]] : page ? pageHorizontal : horizontal}
              value={value.horizontal}
              onChange={
                /** Selects native horizontal alignment. @param next - Alignment. @returns Nothing. */ (
                  next,
                ) => change({ horizontal: next })
              }
            />
            <FrameSelect
              label="Horizontal relative to"
              options={page ? pageReferences(true) : availableRefs}
              value={value.horizontalRelation}
              onChange={
                /** Selects the horizontal reference. @param next - Relation. @returns Nothing. */ (
                  next,
                ) => change({ horizontalRelation: next })
              }
            />
            <MetricSpinButton
              aria-label="Horizontal offset"
              unit={unit}
              value={value.horizontalPosition}
              minimum={-input.maxWidth}
              maximum={input.maxWidth}
              resetKey={resetKey}
              disabled={value.horizontal !== H.NONE}
              onValueChange={
                /** Sets the native horizontal offset. @param length - Twips. @returns Nothing. */ (
                  length,
                ) => change({ horizontalPosition: length })
              }
            />
          </div>
        )}
        <div className="grid grid-cols-3 gap-2">
          <FrameSelect
            label="Vertical"
            options={
              htmlPage
                ? [[V.NONE, "From Top"]]
                : page
                  ? pageVertical
                  : inline
                    ? inlineVertical
                    : vertical
            }
            value={value.vertical}
            onChange={
              /** Selects native vertical alignment. @param next - Alignment. @returns Nothing. */ (
                next,
              ) => change({ vertical: next })
            }
          />
          <FrameSelect
            label="Vertical relative to"
            options={
              inline
                ? [
                    [R.FRAME, "Baseline"],
                    [R.CHAR, "Character"],
                    [R.TEXT_LINE, "Row"],
                  ]
                : page
                  ? pageReferences(false)
                  : availableRefs
            }
            value={value.verticalRelation}
            onChange={
              /** Selects the vertical reference. @param next - Relation. @returns Nothing. */ (
                next,
              ) => change({ verticalRelation: next })
            }
          />
          <MetricSpinButton
            aria-label="Vertical offset"
            unit={unit}
            value={value.verticalPosition}
            minimum={-input.maxHeight}
            maximum={input.maxHeight}
            resetKey={resetKey}
            disabled={value.vertical !== V.NONE}
            onValueChange={
              /** Sets the native vertical offset. @param length - Twips. @returns Nothing. */ (
                length,
              ) => change({ verticalPosition: length })
            }
          />
        </div>
        {!inline && !htmlPage && (
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={value.mirror}
              onChange={
                /** Toggles the original horizontal mirror rule. @param event - Toggle. @returns Nothing. */
                (event) => change({ mirror: event.currentTarget.checked })
              }
            />
            Mirror on even pages
          </label>
        )}
        {input.showFlySplit && (
          <label className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={value.flySplit}
              disabled={value.anchor !== A.FLY_AT_PARA}
              onChange={
                /** Sets the native frame split item. @param event - Toggle. @returns Nothing. */
                (event) => change({ flySplit: event.currentTarget.checked })
              }
            />
            Allow frame to split across pages
          </label>
        )}
      </fieldset>
    </div>
  );
}

/** Shows the represented text direction setting from the native Options Properties group. @param props - Editable native frame state. @returns Frame Options controls. */
export function WriterFrameOptionsPage({
  value,
  change,
}: Pick<FramePageProps, "value" | "change">): React.JSX.Element {
  return (
    <fieldset className="rounded border p-3 text-sm">
      <legend className="font-semibold">Properties</legend>
      <FrameSelect
        label="Text direction"
        options={directions}
        value={value.direction}
        onChange={
          /** Selects the pooled native frame direction. @param next - Direction. @returns Nothing. */ (
            next,
          ) => change({ direction: next as D })
        }
      />
    </fieldset>
  );
}

/** Reads one source combo using its original numeric IDs. @param props - Native selection and choices. @returns Labeled choice. */
function FrameSelect({
  label,
  options,
  value,
  onChange,
}: Readonly<{
  label: string;
  options: Labels;
  value: number;
  onChange: (value: number) => void;
}>): React.JSX.Element {
  return (
    <label className="grid gap-1">
      {label}
      <select
        className="min-w-0 rounded border px-2 py-1"
        value={value}
        onChange={
          /** Applies the numeric resource ID. @param event - Selection. @returns Nothing. */
          (event) => onChange(Number(event.currentTarget.value))
        }
      >
        {!options.some(
          /** Checks whether the imported entry is represented. @param option - Combo item. @returns Whether it matches. */ ([
            key,
          ]) => key === value,
        ) && <option value={value} hidden />}
        {options.map(
          /** Renders an original combo entry. @param option - Native choice. @returns Option. */ ([
            key,
            name,
          ]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ),
        )}
      </select>
    </label>
  );
}
