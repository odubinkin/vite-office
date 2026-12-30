/** @fileoverview Presents native border-page widgets without owning their draft or item deltas. */
import { SvxShadowLocation as Shadow } from "../../../editeng/inc/svxenum";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { Color } from "../../../tools/inc/color";
import { useRef, useState, type ComponentType } from "react";
import type { SvxBorderTabPage } from "../../source/tabpages/border";
import {
  FrameBorderType as Edge,
  FrameBorderState as State,
} from "../../../svx/source/dialog/frmsel";
import type { SvxBorderLine } from "../../../editeng/source/items/borderline";
import { SvxBorderLineStyle as Style } from "../../../editeng/source/items/borderline";

/** Native source line-style names in numeric identity order. */
const styleNames: Readonly<Record<Style, string>> = {
  [Style.NONE]: "None",
  [Style.SOLID]: "Solid",
  [Style.DOTTED]: "Dotted",
  [Style.DASHED]: "Dashed",
  [Style.DOUBLE]: "Double",
  [Style.THINTHICK_SMALLGAP]: "Thin-thick, small gap",
  [Style.THINTHICK_MEDIUMGAP]: "Thin-thick, medium gap",
  [Style.THINTHICK_LARGEGAP]: "Thin-thick, large gap",
  [Style.THICKTHIN_SMALLGAP]: "Thick-thin, small gap",
  [Style.THICKTHIN_MEDIUMGAP]: "Thick-thin, medium gap",
  [Style.THICKTHIN_LARGEGAP]: "Thick-thin, large gap",
  [Style.EMBOSSED]: "Embossed",
  [Style.ENGRAVED]: "Engraved",
  [Style.OUTSET]: "Outset",
  [Style.INSET]: "Inset",
  [Style.FINE_DASHED]: "Fine dashed",
  [Style.DOUBLE_THIN]: "Double thin",
  [Style.DASH_DOT]: "Dash dot",
  [Style.DASH_DOT_DOT]: "Dash dot dot",
};
/** Browser hit regions for the six supported native edges. */
const geometry = {
  [Edge.Left]: {
    name: "Left",
    left: "15%",
    top: "50%",
    width: "1rem",
    height: "70%",
    vertical: true,
  },
  [Edge.Right]: {
    name: "Right",
    left: "85%",
    top: "50%",
    width: "1rem",
    height: "70%",
    vertical: true,
  },
  [Edge.Top]: {
    name: "Top",
    left: "50%",
    top: "15%",
    width: "70%",
    height: "1rem",
    vertical: false,
  },
  [Edge.Bottom]: {
    name: "Bottom",
    left: "50%",
    top: "85%",
    width: "70%",
    height: "1rem",
    vertical: false,
  },
  [Edge.Horizontal]: {
    name: "Horizontal",
    left: "50%",
    top: "50%",
    width: "70%",
    height: "1rem",
    vertical: false,
  },
  [Edge.Vertical]: {
    name: "Vertical",
    left: "50%",
    top: "50%",
    width: "1rem",
    height: "70%",
    vertical: true,
  },
  [Edge.TLBR]: {
    name: "Top-left to bottom-right",
    left: "50%",
    top: "50%",
    width: "81%",
    height: "1rem",
    vertical: false,
  },
  [Edge.BLTR]: {
    name: "Bottom-left to top-right",
    left: "50%",
    top: "50%",
    width: "81%",
    height: "1rem",
    vertical: false,
  },
} as const;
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
  MetricSpinButton: ComponentType<{
    "aria-label": string;
    className: string;
    unit: FieldUnit;
    resetKey: unknown;
    minimum: number;
    maximum: number;
    value: number | undefined;
    onValueChange: (twips: number) => void;
  }>;
}>): React.JSX.Element {
  const displayUnit = unit === FieldUnit.M || unit === FieldUnit.KM ? FieldUnit.MM : unit;
  const unitLabel = displayUnit === FieldUnit.INCH ? "in" : FieldUnit[displayUnit].toLowerCase();
  const selector = page.frameSelector;
  const pointerFocus = useRef(false);
  const color = "#" + (page.GetLineColor().toUInt32() & 0xffffff).toString(16).padStart(6, "0");
  return (
    <div className="grid min-w-0 gap-3">
      <fieldset className="grid gap-2 rounded border p-3">
        <legend className="text-sm font-bold">Line Arrangement</legend>
        <span className="text-sm">Presets</span>
        <BorderPresets page={page} onChange={onChange} />
        <span className="text-sm">User-defined</span>
        <div
          className="relative h-32 w-full max-w-56 rounded bg-slate-50 outline-offset-2 focus:outline-indigo-600"
          role="group"
          aria-label="User-defined borders"
          tabIndex={0}
          onMouseDown={
            /** Defers device focus to source mouse dispatch, including empty hits. @param event - Pointer press. @returns Nothing. */ (
              event,
            ) => event.preventDefault()
          }
          onClickCapture={
            /** Resolves every overlapping native line region for a pointer activation. @param event - Browser click with device coordinates. @returns Nothing. */ (
              event,
            ) => {
              if (event.detail === 0) return;
              event.stopPropagation();
              const clicked = selector.GetEnabledBorders().filter(
                /** Tests one source line region without browser stacking priority. @param edge - Enabled native edge. @returns Whether the pointer hits this region. */ (
                  edge,
                ) => {
                  const control = event.currentTarget.querySelector(
                    `[data-writer-border-edge="${edge}"]`,
                  ) as HTMLButtonElement;
                  if (edge === Edge.TLBR || edge === Edge.BLTR) {
                    const frame = event.currentTarget.getBoundingClientRect();
                    const x = event.clientX - frame.left - frame.width / 2;
                    const y = event.clientY - frame.top - frame.height / 2;
                    const slope = ((edge === Edge.TLBR ? 1 : -1) * frame.height) / frame.width;
                    return Math.abs(x) <= frame.width * 0.35 && Math.abs(y - slope * x) <= 8;
                  }
                  const rect = control.getBoundingClientRect();
                  return (
                    event.clientX >= rect.left &&
                    event.clientX <= rect.right &&
                    event.clientY >= rect.top &&
                    event.clientY <= rect.bottom
                  );
                },
              );
              selector.MouseButtonDown(clicked, event.shiftKey || event.ctrlKey || event.metaKey);
              pointerFocus.current = true;
              try {
                event.currentTarget.focus();
              } finally {
                pointerFocus.current = false;
              }
              page.LinesChanged_Impl();
              onChange();
            }
          }
          onFocus={
            /** Applies source keyboard focus without applying any line. @param event - Focus event. @returns Nothing. */ (
              event,
            ) => {
              if (event.target === event.currentTarget) {
                if (!pointerFocus.current) selector.GetFocus();
                onChange();
              }
            }
          }
          onKeyDown={
            /** Dispatches native arrow/space navigation. @param event - Keyboard event. @returns Nothing. */ (
              event,
            ) => {
              if (
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey &&
                !event.metaKey &&
                selector.KeyInput(event.key)
              ) {
                event.preventDefault();
                page.LinesChanged_Impl();
                onChange();
              }
            }
          }
        >
          {selector.GetEnabledBorders().map(
            /** Presents a native line hit region and its independent selection/state. @param edge - Enabled native edge. @returns Border control. */ (
              edge,
            ) => {
              const g = geometry[edge as keyof typeof geometry],
                state = selector.GetFrameBorderState(edge),
                line = selector.GetFrameBorderStyle(edge),
                selected = selector.IsBorderSelected(edge);
              const stroke =
                state === State.DontCare
                  ? "3px solid #94a3b8"
                  : state === State.Hide
                    ? "1px dotted #cbd5e1"
                    : formatLine(line);
              return (
                <button
                  key={edge}
                  type="button"
                  tabIndex={-1}
                  aria-label={`${g.name} border`}
                  aria-pressed={selected}
                  aria-description={
                    state === State.Show ? "Visible" : state === State.Hide ? "Hidden" : "Unchanged"
                  }
                  data-writer-border-state={state}
                  data-writer-border-edge={edge}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded outline-offset-1 aria-pressed:outline aria-pressed:outline-2 aria-pressed:outline-indigo-500"
                  style={{
                    left: g.left,
                    top: g.top,
                    width: g.width,
                    height: g.height,
                    rotate:
                      edge === Edge.TLBR ? "30deg" : edge === Edge.BLTR ? "-30deg" : undefined,
                  }}
                  onMouseDown={
                    /** Keeps mouse activation independent of source keyboard auto-selection. @param event - Mouse event. @returns Nothing. */ (
                      event,
                    ) => event.preventDefault()
                  }
                  onClick={
                    /** Dispatches source mouse selection with modifier extension. @param event - Mouse event. @returns Nothing. */ (
                      event,
                    ) => {
                      selector.MouseButtonDown(
                        [edge],
                        event.shiftKey || event.ctrlKey || event.metaKey,
                      );
                      event.currentTarget.parentElement?.focus();
                      page.LinesChanged_Impl();
                      onChange();
                    }
                  }
                >
                  <span
                    aria-hidden="true"
                    className="absolute block"
                    style={
                      g.vertical
                        ? { height: "100%", left: "50%", top: 0, borderLeft: stroke }
                        : { width: "100%", top: "50%", left: 0, borderTop: stroke }
                    }
                  />
                </button>
              );
            },
          )}
        </div>
      </fieldset>
      <fieldset className="grid gap-2 rounded border p-3">
        <legend className="text-sm font-bold">Line</legend>
        <label className="grid gap-1 text-sm">
          Style
          <select
            aria-label="Border line style"
            className="min-w-0 rounded border px-2 py-1"
            value={page.GetLineStyle()}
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
                <option key={style} value={style}>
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
            <input
              aria-label="Border thickness (pt)"
              className="rounded border px-2 py-1"
              type="number"
              min={page.GetLineStyle() === Style.DOUBLE_THIN ? 1.1 : 0.05}
              max={9}
              step={0.01}
              value={page.GetLineWidth() / 100}
              onChange={
                /** Dispatches native custom width. @param event - Point metric. @returns Nothing. */ (
                  event,
                ) => {
                  page.ModifyWidthMFHdl_Impl(Number(event.target.value) * 100);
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
              const value = page.GetDistance(edge);
              return (
                <label key={edge} className="grid gap-1 text-sm">
                  {name}
                  <MetricSpinButton
                    aria-label={`${name} padding (${unitLabel})`}
                    className="min-w-0 rounded border px-2 py-1"
                    unit={displayUnit}
                    resetKey={resetKey}
                    minimum={0}
                    maximum={Math.round((50 * 1440) / 25.4)}
                    value={value}
                    onValueChange={
                      /** Dispatches physical padding and native synchronization. @param twips - Native distance. @returns Nothing. */
                      (twips) => {
                        page.ModifyDistanceHdl_Impl(edge, twips);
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
