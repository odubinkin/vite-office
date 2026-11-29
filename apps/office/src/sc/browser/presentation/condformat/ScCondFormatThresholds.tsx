/** @fileoverview Threshold controls for the original conditional-format color pages. */
import type { Ref } from "react";
import { ScColorScaleEntryType, ScIconSetType } from "../../../inc/colorscale";
import { ScConditionMode } from "../../../inc/conditio";
import {
  conditionChoices,
  dataBarChoices,
  iconSetChoices,
  scaleChoices,
  type ConditionalRuleDraft,
} from "../../../source/ui/condformat/condformatdlgentry";
import { ScCellIconSet } from "../ScCellIconSet";

const control = "min-w-0 rounded-md border border-slate-300 bg-white px-2 py-1";

/** Active color rule fields and callbacks. */
interface Props {
  readonly rule: ConditionalRuleDraft;
  readonly optionsButton: Ref<HTMLButtonElement>;
  readonly onChange: (draft: ConditionalRuleDraft) => void;
  readonly onOptions: () => void;
}

/** Presents the original scale, bar or icon threshold controls. @param props - Active color rule and response callbacks. @returns Threshold group. */
export function ScCondFormatThresholds({
  rule,
  optionsButton,
  onChange,
  onOptions,
}: Props): React.JSX.Element {
  return (
    <div className="grid gap-2">
      {rule.stops.map(
        /** Renders controls for one data bar, color scale, or icon threshold. @param stop - Current threshold settings. @param number - Threshold index. @returns Threshold editor. */ (
          stop,
          number,
        ) => {
          const bar = rule.kind === "databar";
          const icons = rule.kind === "iconset";
          const choices = icons
            ? iconSetChoices
            : bar
              ? dataBarChoices.filter(
                  /** Keeps the selected stop type and removes the incompatible endpoint type. @param entry - Threshold type option. @returns Whether the threshold option is available. */ ([
                    type,
                  ]) =>
                    type === stop.type ||
                    type !== (number === 0 ? ScColorScaleEntryType.MAX : ScColorScaleEntryType.MIN),
                )
              : scaleChoices;
          const label = icons
            ? `Icon ${number + 1}`
            : number === 0
              ? "Minimum"
              : number === rule.stops.length - 1
                ? "Maximum"
                : "Middle";
          const update =
            /** Replaces the selected data bar or color scale stop in the staged rule. @param replacement - Updated stop values. @returns Nothing. */ (
              replacement: typeof stop,
            ) =>
              onChange({
                ...rule,
                stops: rule.stops.map(
                  /** Replaces the stop at the selected position only. @param value - Existing stop. @param i - Stop index. @returns Updated or original stop. */ (
                    value,
                    i,
                  ) => (i === number ? replacement : value),
                ),
              });
          const typeEdit = (
            <select
              aria-label={label + " type"}
              value={stop.type}
              className={control}
              onChange={
                /** Updates `type`. @param event - Control change event. @returns Nothing. */ (
                  event,
                ) => update({ ...stop, type: Number(event.target.value) })
              }
            >
              {choices.map(
                /** Renders the `type` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                  type,
                  caption,
                ]) => (
                  <option key={type} value={type}>
                    {caption}
                  </option>
                ),
              )}
            </select>
          );
          const valueEdit = (
            <input
              aria-label={label + " value"}
              className={control}
              value={stop.value}
              disabled={
                stop.type === ScColorScaleEntryType.AUTO ||
                stop.type === ScColorScaleEntryType.MIN ||
                stop.type === ScColorScaleEntryType.MAX
              }
              onChange={
                /** Updates `value`. @param event - Control change event. @returns Nothing. */ (
                  event,
                ) => update({ ...stop, value: event.target.value })
              }
            />
          );
          return (
            <div
              key={label}
              className={
                icons
                  ? "grid grid-cols-[1.25rem_auto_1fr_1fr] gap-1"
                  : "grid grid-cols-[1fr_1fr_auto] gap-1"
              }
            >
              {icons && (
                <span className="relative">
                  <ScCellIconSet
                    info={{
                      eIconSetType: rule.iconSetType ?? ScIconSetType.IconSet_3Arrows,
                      nIconIndex: number,
                      mbShowValue: true,
                      mnHeight: 240,
                      eConditionMode: stop.mode ?? ScConditionMode.Equal,
                    }}
                  />
                </span>
              )}
              {icons && (
                <select
                  aria-label={label + " comparison"}
                  value={stop.mode ?? ScConditionMode.EqGreater}
                  className={control}
                  onChange={
                    /** Updates `mode`. @param event - Control change event. @returns Nothing. */ (
                      event,
                    ) => update({ ...stop, mode: Number(event.target.value) })
                  }
                >
                  {conditionChoices.slice(0, 6).map(
                    /** Renders the `mode` option for the source entry. @param entry - Source entry. @returns Rendered element. */ ([
                      mode,
                      caption,
                    ]) => (
                      <option key={mode} value={mode}>
                        {caption}
                      </option>
                    ),
                  )}
                </select>
              )}
              {bar && <span>{label}</span>}
              {icons ? (
                <>
                  {valueEdit}
                  {typeEdit}
                </>
              ) : (
                <>
                  {typeEdit}
                  {valueEdit}
                </>
              )}
              {!bar && !icons && (
                <input
                  type="color"
                  aria-label={label + " color"}
                  value={stop.color}
                  onChange={
                    /** Updates `color`. @param event - Control change event. @returns Nothing. */ (
                      event,
                    ) => update({ ...stop, color: event.target.value })
                  }
                />
              )}
            </div>
          );
        },
      )}
      {rule.kind === "databar" && (
        <button
          type="button"
          ref={optionsButton}
          className="office-dialog-secondary justify-self-start"
          onClick={onOptions}
        >
          More Options...
        </button>
      )}
    </div>
  );
}
