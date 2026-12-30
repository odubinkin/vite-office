/** @fileoverview Presents native border-page widgets without owning their draft or item deltas. */
import { SvxShadowLocation as Shadow } from "../../../editeng/inc/svxenum";
import { lineStyleImage } from "../../../svtools/browser/control/line-style";
import type { MetricSpinButtonProps } from "../../../svtools/browser/control/MetricSpinButton";
import { convert, Length, toTwips } from "../../../o3tl/inc/unit_conversion";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { Color } from "../../../tools/inc/color";
import { useState, type CSSProperties, type ComponentType } from "react";
import type { SvxBorderTabPage } from "../../source/tabpages/border";
import { FrameSelectorView } from "../../../svx/browser/dialog/FrameSelectorView";
import type { SvxBorderLine } from "../../../editeng/source/items/borderline";
import { SvxBorderLineStyle as Style } from "../../../editeng/source/items/borderline";

/** Maps module units to the native spacing fields, including Calc's one-point cell margin. @param page - Border owner. @param unit - Module display unit. @returns Field unit. */
function distanceUnit(page: SvxBorderTabPage, unit: FieldUnit): FieldUnit {
  if (unit === FieldUnit.M || unit === FieldUnit.KM) return FieldUnit.MM;
  if (page.UsesMarginItem()) {
    if (unit === FieldUnit.CM) return FieldUnit.MM;
    if ([FieldUnit.PICA, FieldUnit.INCH, FieldUnit.FOOT, FieldUnit.MILE].includes(unit))
      return FieldUnit.POINT;
  }
  return unit === FieldUnit.FOOT || unit === FieldUnit.MILE ? FieldUnit.INCH : unit;
}

/** Configures borderpage.ui distance adjustments, preserving native millimetre precision. @param page - Border owner. @param requested - Module unit. @param shadow - Apply the shadow minimum. @returns Storage unit and display parameters. */
function distanceSettings(page: SvxBorderTabPage, requested: FieldUnit, shadow = false) {
  const unit = distanceUnit(page, requested);
  const margin = page.UsesMarginItem();
  const storage = unit === FieldUnit.MM ? (margin ? Length.mm100 : Length.mm10) : Length.twip;
  const adjustment =
    unit === FieldUnit.MM ? { digits: margin ? 2 : 1, step: 50n, page: 500n } : undefined;
  return {
    storage,
    field: {
      unit,
      adjustment,
      minimum: shadow ? Number(convert(5n, Length.mm10, storage)) : 0,
      maximum: Number(convert(50n, Length.mm, storage)),
    },
  };
}

/** Binds shadow distances without rewriting untouched twip values. @param props - Border owner, physical value and input binding. @returns Shadow spin control. */
export function ShadowDistance({
  page,
  unit,
  MetricSpinButton,
  value,
  onValueChange,
  ...input
}: MetricSpinButtonProps & {
  page: SvxBorderTabPage;
  unit: FieldUnit;
  MetricSpinButton: ComponentType<MetricSpinButtonProps>;
}): React.JSX.Element {
  const { storage, field } = distanceSettings(page, unit, true);
  return (
    <MetricSpinButton
      {...input}
      {...field}
      value={value === undefined ? undefined : Number(convert(BigInt(value), Length.twip, storage))}
      onValueChange={
        /** Converts edits to document units. @param scaled - Field value. @returns Nothing. */ (
          scaled,
        ) => onValueChange(Number(toTwips(BigInt(scaled), storage)))
      }
    />
  );
}

// borderpage.ui adjustment1 stores hundredths of a point.
const widthAdjustment = { digits: 2, step: 25n, page: 100n } as const;

/** Native source line-style names in numeric identity order. */
const styleNames: Readonly<Record<Style, string>> = {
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
const borderImages = import.meta.glob<string>(
  "../../../icon-themes/colibre_svg/svx/res/{pr,sh}0*.svg",
  {
    eager: true,
    import: "default",
    query: "?url",
  },
);

/** Renders the single-row preset icon view. @param props - Native page and draft notification. @param props.page - Border settings. @param props.onChange - Publishes a preset edit. @returns Arrangement controls. */
function BorderPresets({
  page,
  onChange,
}: {
  page: SvxBorderTabPage;
  onChange: () => void;
}): React.JSX.Element {
  const names = page.GetPresetNames();
  const [selected, setSelected] = useState<number>();
  return (
    <BorderIconView
      title="Border presets"
      size={15}
      icons={names.map(
        /** Binds a native preset. @param name - Arrangement label. @param index - Icon index. @returns Icon binding. */ (
          name,
          index,
        ) => {
          const preset = index + 1;
          return {
            name,
            imageId: "pr0" + page.GetPresetImageId(preset),
            pressed: selected === preset && page.GetPreset() === preset,
            /** Applies the arrangement. @returns Nothing. */
            select() {
              page.SelPreHdl_Impl(preset);
              setSelected(preset);
              onChange();
            },
          };
        },
      )}
      onLeave={
        /** Clears the transient preset highlight. @returns Nothing. */ () => setSelected(undefined)
      }
    />
  );
}

const shadowPositions = [
  [Shadow.NONE, "No Shadow", "sh01"],
  [Shadow.BottomRight, "Cast Shadow to Bottom Right", "sh02"],
  [Shadow.TopRight, "Cast Shadow to Top Right", "sh04"],
  [Shadow.BottomLeft, "Cast Shadow to Bottom Left", "sh03"],
  [Shadow.TopLeft, "Cast Shadow to Top Left", "sh05"],
] as const;

/** Displays the persistent shadow selection, leaving a mixed location blank. @param props - Native location, labels and item update. @returns Position controls. */
export function ShadowPosition({
  value,
  label,
  onChange,
}: {
  value: Shadow | undefined;
  label?: (key: string, fallback: string) => string;
  onChange: (value: Shadow) => void;
}): React.JSX.Element {
  const title = label?.("shadow-position", "Position") ?? "Position";
  return (
    <div className="col-span-full grid gap-1 text-sm">
      {title}
      <BorderIconView
        title={title}
        size={16}
        icons={shadowPositions.map(
          /** Binds the native position. @param entry - Location, title and image. @returns Icon binding. */ ([
            id,
            text,
            imageId,
          ]) => ({
            name: label?.(`shadow-position.${id}`, text) ?? text,
            imageId,
            pressed: id === value,
            /** Publishes the location. @returns Nothing. */
            select() {
              onChange(id);
            },
          }),
        )}
      />
    </div>
  );
}

/** Renders one native icon row with independent cursor and selection. @param props - Icon view bindings. @returns Keyboard-navigable row. */
function BorderIconView({
  title,
  icons,
  size,
  onLeave,
}: {
  title: string;
  icons: readonly { name: string; imageId: string; pressed: boolean; select: () => void }[];
  size: number;
  onLeave?: () => void;
}): React.JSX.Element {
  const [cursor, setCursor] = useState(
    /** Starts on the selected icon. @returns Initial cursor. */ () =>
      Math.max(
        0,
        icons.findIndex(
          /** Checks selection. @param icon - Icon binding. @returns Selected state. */ (icon) =>
            icon.pressed,
        ),
      ),
  );
  return (
    <div
      className="grid grid-cols-5 gap-1 max-w-44"
      role="group"
      aria-label={title}
      onBlur={
        /** FocusOutPresets clears only the highlight, preserving the applied draft. @param event - Focus transfer. @returns Nothing. */ (
          event,
        ) => {
          if (!event.currentTarget.contains(event.relatedTarget)) onLeave?.();
        }
      }
    >
      {icons.map(
        /** Draws a Colibre icon. @param icon - Native description. @param index - Zero-based row position. @returns Icon button. */ (
          { name, imageId, pressed, select },
          index,
        ) => {
          const image = borderImages[`../../../icon-themes/colibre_svg/svx/res/${imageId}.svg`];
          return (
            <button
              key={name}
              type="button"
              data-office-tooltip={name}
              aria-label={name}
              tabIndex={cursor === index ? 0 : -1}
              aria-pressed={pressed}
              className="grid h-8 min-w-0 place-items-center rounded border border-slate-300 bg-white hover:bg-slate-50 aria-pressed:border-indigo-500 aria-pressed:bg-indigo-100"
              onFocus={
                /** Remembers the icon view cursor independently of selection. @returns Nothing. */ () =>
                  setCursor(index)
              }
              onKeyDown={
                /** Routes native icon view travel without wrapping at either end. @param event - Icon key. @returns Nothing. */ (
                  event,
                ) => {
                  if (event.altKey || event.nativeEvent.isComposing) return;
                  let next: number;
                  switch (event.key) {
                    case "ArrowLeft":
                      next = Math.max(0, index - 1);
                      break;
                    case "ArrowRight":
                      next = Math.min(icons.length - 1, index + 1);
                      break;
                    case "Home":
                      next = 0;
                      break;
                    case "End":
                      next = icons.length - 1;
                      break;
                    default:
                      return;
                  }
                  event.preventDefault();
                  event.stopPropagation();
                  const button = event.currentTarget.parentElement?.children[next];
                  if (!(button instanceof HTMLButtonElement)) return;
                  button.focus();
                  if (!(event.key.startsWith("Arrow") && (event.ctrlKey || event.metaKey)))
                    button.click();
                }
              }
              onClick={select}
            >
              <svg aria-hidden="true" width={size} height={size}>
                <image href={image} width={size} height={size} />
              </svg>
            </button>
          );
        },
      )}
    </div>
  );
}

/** Presents the owned native border page. @param props - Page and display invalidation. @returns Native widget presentation. */
export function BorderTabPage({
  page,
  unit = FieldUnit.CM,
  resetKey,
  onChange,
  formatLine,
  MetricSpinButton,
  mergeLabel = "Merge adjacent line styles",
  onMergeChange = onChange,
  shadowControls,
}: Readonly<{
  page: SvxBorderTabPage;
  unit?: FieldUnit;
  resetKey?: unknown;
  onChange: () => void;
  mergeLabel?: string;
  onMergeChange?: () => void;
  shadowControls?: React.ReactNode;
  formatLine: (line: SvxBorderLine | undefined) => string;
  MetricSpinButton: ComponentType<MetricSpinButtonProps>;
}>): React.JSX.Element {
  const { storage, field } = distanceSettings(page, unit);
  const displayUnit = field.unit;
  const unitLabel =
    displayUnit === FieldUnit.INCH
      ? "in"
      : displayUnit === FieldUnit.POINT
        ? "pt"
        : FieldUnit[displayUnit].toLowerCase();
  const color = "#" + (page.GetLineColor().toUInt32() & 0xffffff).toString(16).padStart(6, "0");
  return (
    <div className="grid min-w-0 gap-3">
      <fieldset className="grid gap-2 rounded border p-3">
        <legend className="text-sm font-bold">Line Arrangement</legend>
        <span className="text-sm">Presets</span>
        <BorderPresets page={page} onChange={onChange} />
        <span className="text-sm">User-defined</span>
        <FrameSelectorView
          selector={page.frameSelector}
          formatLine={formatLine}
          onChange={
            /** Exchanges line edits and redraws cursor changes. @param edited - Whether line state may have changed. @returns Nothing. */ (
              edited,
            ) => {
              if (edited) page.LinesChanged_Impl();
              onChange();
            }
          }
        />
      </fieldset>
      <fieldset className="grid gap-2 rounded border p-3">
        <legend className="text-sm font-bold">Line</legend>
        <label className="grid gap-1 text-sm">
          Style
          <select
            aria-label="Border line style"
            className="office-line-style min-w-0 rounded border px-2 py-1"
            title={styleNames[page.GetLineStyle()]}
            style={{ backgroundImage: lineStyleImage(page.GetLineStyle(), page.GetLineWidth()) }}
            value={page.GetLineStyle()}
            onKeyDown={
              /** Keep activation and dismissal local to the open picker. @param event - Picker key. @returns Nothing. */ (
                event,
              ) => {
                if (
                  event.target instanceof HTMLOptionElement ||
                  (globalThis.CSS?.supports?.("selector(:open)") &&
                    event.currentTarget.matches(":open")) ||
                  ((event.key === " " || event.key === "Enter") &&
                    globalThis.CSS?.supports?.("appearance", "base-select"))
                )
                  event.stopPropagation();
              }
            }
            onChange={
              /** Dispatches source selected-line style transition. @param event - Style selection. @returns Nothing. */ (
                event,
              ) => {
                page.SelStyleHdl_Impl(Number(event.target.value));
                onChange();
              }
            }
          >
            {page.GetLineStyles().map(
              /** Presents a native line style. @param style - Source style identity. @returns Option. */ (
                style,
              ) => (
                <option
                  key={style}
                  value={style}
                  style={
                    { "--line-sample": lineStyleImage(style, page.GetLineWidth()) } as CSSProperties
                  }
                >
                  {styleNames[style]}
                </option>
              ),
            )}
          </select>
        </label>
        <label className="flex items-center justify-between gap-2 text-sm">
          Color
          <input
            aria-label="Border line color"
            aria-keyshortcuts="Alt+C"
            type="color"
            value={color}
            onChange={
              /** Dispatches selected-line RGB. @param event - Color input. @returns Nothing. */ (
                event,
              ) => {
                page.SelColHdl_Impl(new Color(parseInt(event.target.value.slice(1), 16)));
                onChange();
              }
            }
          />
        </label>
        <label className="grid gap-1 text-sm">
          Thickness
          <select
            aria-label="Border thickness"
            className="rounded border px-2 py-1"
            value={page.IsCustomWidth() ? -1 : page.GetLineWidth()}
            onChange={
              /** Dispatches native predefined/custom thickness. @param event - Width selection. @returns Nothing. */ (
                event,
              ) => {
                page.ModifyWidthLBHdl_Impl(Number(event.target.value));
                onChange();
              }
            }
          >
            {page.GetLineWidths().map(
              /** Presents a source predefined point width. @param width - Hundredths of a point. @returns Option. */ (
                width,
              ) => (
                <option key={width} value={width}>
                  {
                    (
                      {
                        5: "Hairline",
                        50: "Very thin",
                        75: "Thin",
                        150: "Medium",
                        225: "Thick",
                        450: "Extra thick",
                      } as Record<number, string>
                    )[width]
                  }{" "}
                  ({width / 100}pt)
                </option>
              ),
            )}
            <option value={-1}>Custom</option>
          </select>
        </label>
        {page.IsCustomWidth() ? (
          <label className="grid gap-1 text-sm">
            Thickness (pt)
            <MetricSpinButton
              aria-label="Border thickness (pt)"
              className="min-w-0 rounded border px-2 py-1"
              unit={FieldUnit.POINT}
              adjustment={widthAdjustment}
              resetKey={resetKey}
              minimum={page.GetLineStyle() === Style.DOUBLE_THIN ? 110 : 5}
              maximum={900}
              value={page.GetLineWidth()}
              onValueChange={
                /** Applies normalized width to selected borders. @param value - Hundredths of a point. @returns Nothing. */ (
                  value,
                ) => {
                  page.ModifyWidthMFHdl_Impl(value);
                  onChange();
                }
              }
            />
          </label>
        ) : null}
      </fieldset>
      {page.IsDistanceVisible() ? (
        <fieldset className="grid grid-cols-2 gap-2 rounded border p-3">
          <legend className="text-sm font-bold">Padding</legend>
          {(
            [
              [2, "Left"],
              [3, "Right"],
              [0, "Top"],
              [1, "Bottom"],
            ] as const
          ).map(
            /** Presents one independently saved native padding metric. @param entry - Native edge and source label. @returns Metric field. */ ([
              edge,
              name,
            ]) => {
              const value = page.GetDistance(edge, storage);
              return (
                <label key={edge} className="grid gap-1 text-sm">
                  {name}
                  <MetricSpinButton
                    {...field}
                    aria-label={`${name} padding (${unitLabel})`}
                    className="min-w-0 rounded border px-2 py-1"
                    resetKey={resetKey}
                    value={value}
                    onValueChange={
                      /** Dispatches padding with the original field precision. @param scaled - Distance. @returns Nothing. */
                      (scaled) => {
                        page.ModifyDistanceHdl_Impl(edge, scaled, storage);
                        onChange();
                      }
                    }
                  />
                </label>
              );
            },
          )}
          <label className="col-span-2 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={page.IsSynchronized()}
              onChange={
                /** Dispatches native Synchronize. @param event - Checkbox event. @returns Nothing. */ (
                  event,
                ) => {
                  page.SyncHdl_Impl(event.target.checked);
                  onChange();
                }
              }
            />
            Synchronize
          </label>
        </fieldset>
      ) : null}
      {shadowControls}
      {page.HasRemoveAdjacent() && (
        <label className="flex items-center gap-2 rounded border p-3 text-sm">
          <input
            type="checkbox"
            disabled={!page.CanRemoveAdjacent()}
            checked={page.GetRemoveAdjacent()}
            onChange={
              /** Sets the native adjacent-border removal option. @param event - Checkbox event. @returns Nothing. */
              (event) => {
                page.SetRemoveAdjacent(event.currentTarget.checked);
                onChange();
              }
            }
          />
          Remove adjacent cell borders
        </label>
      )}
      {page.IsMergeAdjacentVisible() ? (
        <fieldset className="rounded border p-3">
          <legend className="text-sm font-bold">Properties</legend>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={page.GetMergeAdjacentState() === true}
              aria-checked={
                page.GetMergeAdjacentState() === undefined ? "mixed" : page.GetMergeAdjacentState()
              }
              ref={
                /** Projects native indeterminate checkbox state. @param element - DOM device. @returns Nothing. */
                (element) => {
                  if (element !== null)
                    element.indeterminate = page.GetMergeAdjacentState() === undefined;
                }
              }
              onChange={
                /** Dispatches the native table merging checkbox. @param event - Checkbox. @returns Nothing. */
                (event) => {
                  page.SetMergeAdjacentState(event.target.checked);
                  onMergeChange();
                }
              }
            />
            {mergeLabel}
          </label>
        </fieldset>
      ) : null}
    </div>
  );
}
