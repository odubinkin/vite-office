/** @fileoverview Original Calc Character position, scaling and spacing controls over EditEngine items. */
import { useState } from "react";
import * as EE from "../../../../editeng/inc/eeitem";
import { SvxAutoKernItem } from "../../../../editeng/inc/autokernitem";
import { SvxCharScaleWidthItem } from "../../../../editeng/inc/charscaleitem";
import {
  DFLT_ESC_AUTO_SUB,
  DFLT_ESC_AUTO_SUPER,
  DFLT_ESC_PROP,
  DFLT_ESC_SUB,
  DFLT_ESC_SUPER,
  SvxEscapementItem,
} from "../../../../editeng/inc/escapementitem";
import { SvxKerningItem } from "../../../../editeng/inc/kernitem";
import { SvxOpticalSizingItem } from "../../../../editeng/inc/opticalsizingitem";
import { SvxEscapement } from "../../../../editeng/inc/svxenum";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { MapUnit } from "../../../../tools/inc/mapunit";
import { LogicToLogic } from "../../../../vcl/source/outdev/map";
import type { ScCharDlg } from "../../../source/ui/miscdlgs/textdlgs";

const field = "w-24 rounded border border-slate-300 px-2 py-1";

/** Presents the original Position page fields supported by the Calc edit pool. @param props - Native selection and typed change owner. @returns Position page. */
export function CharacterPositionTabPage({
  model,
  onChange,
}: {
  readonly model: ScCharDlg;
  readonly onChange: (items: readonly SfxPoolItem[]) => void;
}): React.JSX.Element {
  const [spacingDraft, setSpacingDraft] = useState<string>();
  const escape = model.GetItem<SvxEscapementItem>(EE.EE_CHAR_ESCAPEMENT);
  const mode = escape?.GetEscapement();
  const scripted = mode === SvxEscapement.Superscript || mode === SvxEscapement.Subscript;
  const lower = mode === SvxEscapement.Subscript;
  const displacement = escape?.GetEsc();
  const automatic = displacement === DFLT_ESC_AUTO_SUB || displacement === DFLT_ESC_AUTO_SUPER;
  const relative = escape?.GetProportionalHeight();
  const scale = model.GetItem<SvxCharScaleWidthItem>(EE.EE_CHAR_FONTWIDTH)?.GetValue();
  const kerning = model.GetItem<SvxKerningItem>(EE.EE_CHAR_KERNING)?.GetValue();
  const pair = model.GetItem<SvxAutoKernItem>(EE.EE_CHAR_PAIRKERNING)?.GetValue();
  const optical = model.GetItem<SvxOpticalSizingItem>(EE.EE_CHAR_OPTICALSIZING)?.GetValue();
  const metric = model.items.GetPool().GetMetric(EE.EE_CHAR_KERNING);
  const points =
    kerning === undefined
      ? undefined
      : Number(LogicToLogic(BigInt(kerning) * 10n, metric, MapUnit.MapPoint)) / 10;
  const minSpacing = Math.min(-1000, points ?? 0);
  const maxSpacing = Math.max(1000, points ?? 0);

  /** Stages the signed original escapement and relative character height. @param offset - Native offset or automatic sentinel. @param size - Relative character height. @returns Nothing. */
  function setPosition(offset: number, size: number): void {
    onChange([new SvxEscapementItem(offset, size, EE.EE_CHAR_ESCAPEMENT)]);
  }

  return (
    <div className="grid gap-3 text-sm sm:grid-cols-2">
      <fieldset className="grid content-start gap-2 rounded border p-3">
        <legend className="px-1 font-medium">Position</legend>
        {(
          [
            [SvxEscapement.Superscript, "Superscript"],
            [SvxEscapement.Off, "Normal"],
            [SvxEscapement.Subscript, "Subscript"],
          ] as const
        ).map(
          /** Renders a native character position choice. @param entry - Position and label. @returns Radio control. */
          ([value, label]) => (
            <label key={value} className="flex items-center gap-2">
              <input
                type="radio"
                name="character-position"
                checked={mode === value}
                onChange={
                  /** Applies the standard native position defaults. @returns Nothing. */ () =>
                    onChange([new SvxEscapementItem(value, EE.EE_CHAR_ESCAPEMENT)])
                }
              />
              {label}
            </label>
          ),
        )}
        <label className="flex items-center justify-between gap-2">
          Raise/lower by (%)
          <input
            className={field}
            type="number"
            min={1}
            max={100}
            disabled={!scripted || automatic}
            value={
              automatic
                ? Math.trunc((lower ? 0.2 : 0.8) * (100 - (relative ?? DFLT_ESC_PROP)))
                : Math.abs(displacement ?? 0)
            }
            onChange={
              /** Changes the manual signed native displacement. @param event - Numeric input. @returns Nothing. */ (
                event,
              ) => {
                const value = event.currentTarget.valueAsNumber;
                if (value >= 1 && value <= 100)
                  setPosition(lower ? -value : value, relative ?? DFLT_ESC_PROP);
              }
            }
          />
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={automatic || !scripted}
            disabled={!scripted}
            onChange={
              /** Selects automatic or default manual offset. @param event - Control event. @returns Nothing. */ (
                event,
              ) => {
                const offset = event.currentTarget.checked
                  ? lower
                    ? DFLT_ESC_AUTO_SUB
                    : DFLT_ESC_AUTO_SUPER
                  : lower
                    ? DFLT_ESC_SUB
                    : DFLT_ESC_SUPER;
                setPosition(offset, relative ?? DFLT_ESC_PROP);
              }
            }
          />
          Automatic
        </label>
        <label className="flex items-center justify-between gap-2">
          Relative font size (%)
          <input
            className={field}
            type="number"
            min={1}
            max={100}
            disabled={!scripted}
            value={relative ?? ""}
            onChange={
              /** Updates relative size without changing the displacement. @param event - Numeric entry. @returns Nothing. */ (
                event,
              ) => {
                const value = event.currentTarget.valueAsNumber;
                if (value >= 1 && value <= 100 && displacement !== undefined)
                  setPosition(displacement, value);
              }
            }
          />
        </label>
      </fieldset>
      <div className="grid content-start gap-3">
        <fieldset className="rounded border p-3">
          <legend className="px-1 font-medium">Scaling</legend>
          <label className="flex items-center justify-between gap-2">
            Scale width (%)
            <input
              className={field}
              type="number"
              min={1}
              max={999}
              value={scale ?? 100}
              onChange={
                /** Stages the original horizontal character scale percentage. @param event - Numeric entry. @returns Nothing. */ (
                  event,
                ) => {
                  const value = event.currentTarget.valueAsNumber;
                  if (value >= 1 && value <= 999)
                    onChange([new SvxCharScaleWidthItem(value, EE.EE_CHAR_FONTWIDTH)]);
                }
              }
            />
          </label>
        </fieldset>
        <fieldset className="grid gap-2 rounded border p-3">
          <legend className="px-1 font-medium">Spacing</legend>
          <label className="flex items-center justify-between gap-2">
            Spacing (pt)
            <input
              className={field}
              type="number"
              min={minSpacing}
              max={maxSpacing}
              step={0.1}
              value={spacingDraft ?? points ?? ""}
              onChange={
                /** Converts signed point spacing to the original EditEngine pool metric. @param event - Numeric entry. @returns Nothing. */ (
                  event,
                ) => {
                  const value = event.currentTarget.valueAsNumber;
                  setSpacingDraft(event.currentTarget.value);
                  if (value >= minSpacing && value <= maxSpacing) {
                    const tenths = LogicToLogic(
                      BigInt(Math.round(value * 10)),
                      MapUnit.MapPoint,
                      metric,
                    );
                    const integral = (tenths + (tenths < 0n ? -5n : 5n)) / 10n;
                    const native = Number(BigInt.asIntN(16, integral));
                    onChange([new SvxKerningItem(native, EE.EE_CHAR_KERNING)]);
                  }
                }
              }
            />
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              ref={
                /** Projects a native mixed item to the browser checkbox. @param input - Native control. @returns Nothing. */ (
                  input,
                ) => {
                  if (input) input.indeterminate = pair === undefined;
                }
              }
              checked={pair ?? false}
              onChange={
                /** Stages a concrete pair-kerning flag. @param event - Browser checkbox. @returns Nothing. */ (
                  event,
                ) =>
                  onChange([
                    new SvxAutoKernItem(event.currentTarget.checked, EE.EE_CHAR_PAIRKERNING),
                  ])
              }
            />
            Pair kerning
          </label>
        </fieldset>
        <fieldset className="rounded border p-3">
          <legend className="px-1 font-medium">Optical sizing</legend>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={optical ?? false}
              onChange={
                /** Updates the original variable-font optical-size item. @param event - Browser checkbox. @returns Nothing. */ (
                  event,
                ) =>
                  onChange([
                    new SvxOpticalSizingItem(event.currentTarget.checked, EE.EE_CHAR_OPTICALSIZING),
                  ])
              }
            />
            Auto
          </label>
        </fieldset>
      </div>
    </div>
  );
}
