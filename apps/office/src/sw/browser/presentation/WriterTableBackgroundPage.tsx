/** @fileoverview Browser presentation of the native table-specific background controls. */
import { Color, COL_TRANSPARENT } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";
import { SvxBrushItem } from "../../../editeng/source/items/frmitems.brush";
import { SID_BACKGRND_DESTINATION } from "../../../svx/inc/svxids";
import { SfxUInt16Item } from "../../../svl/source/items/intitem";
import type { SfxItemSet } from "../../../svl/source/items/itemset";
import { tableBackgroundItems } from "../../source/uibase/shells/tabsh-background";

const destinationLabels = ["Cell", "Row", "Table"] as const;
const channels = ["Red", "Green", "Blue"] as const;

/** Presents the None and Color fills for the native Cell, Row and Table destinations. @param props - Original and changed item sets and invalidation callback. @returns Background tab controls. */
export function WriterTableBackgroundPage({
  original,
  changed,
  onChange,
}: {
  original: SfxItemSet | undefined;
  changed: SfxItemSet;
  onChange: () => void;
}): React.JSX.Element {
  const activeItem =
    changed.GetItemIfSet(SID_BACKGRND_DESTINATION, false) ??
    original?.GetItemIfSet(SID_BACKGRND_DESTINATION, false);
  const active = activeItem instanceof SfxUInt16Item ? activeItem.GetValue() : 0;
  const which = tableBackgroundItems[active] ?? tableBackgroundItems[0];
  const initial = original?.GetItemIfSet(which, false);
  const brush = changed.GetItemIfSet(which, false) ?? initial;
  const color = brush instanceof SvxBrushItem ? brush.GetColor() : COL_TRANSPARENT;
  const values = [color.GetRed(), color.GetGreen(), color.GetBlue()] as const;
  const filled = !color.IsTransparent();

  /** Writes exactly one explicit destination brush. @param value - Chosen native color. @returns Nothing. */
  function setColor(value: Readonly<Color>): void {
    const item = new SvxBrushItem(value, which);
    try {
      if (initial instanceof SvxBrushItem && item.equals(initial)) changed.ClearItem(which);
      else changed.Put(item);
    } finally {
      item.Dispose();
    }
    onChange();
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Background destination"
          className="rounded border border-slate-300 p-1"
          value={active}
          onChange={
            /** Switches native destinations while retaining the other drafts. @param event - Destination selection. @returns Nothing. */
            (event) => {
              changed.Put(
                new SfxUInt16Item(SID_BACKGRND_DESTINATION, Number(event.currentTarget.value)),
              );
              onChange();
            }
          }
        >
          {destinationLabels.map(
            /** Renders one original destination. @param label - Dialog label. @param index - Native index. @returns Option. */
            (label, index) => (
              <option value={index} key={label}>
                {label}
              </option>
            ),
          )}
        </select>
        <button
          type="button"
          className="rounded border px-3 py-1"
          aria-pressed={!filled}
          onClick={
            /** Removes the fill from the active destination. @returns Nothing. */ () =>
              setColor(COL_TRANSPARENT)
          }
        >
          None
        </button>
        <button
          type="button"
          className="rounded border px-3 py-1"
          aria-pressed={filled}
          onClick={
            /** Selects a solid RGB fill. @returns Nothing. */ () => {
              if (!filled) setColor(new Color(0));
            }
          }
        >
          Color
        </button>
      </div>
      {filled ? (
        <fieldset className="flex flex-wrap items-end gap-3 rounded border p-3">
          <legend className="text-sm font-semibold">New</legend>
          <input
            aria-label="Background color"
            type="color"
            value={browserColor(new Color(...values))}
            onChange={
              /** Reads the browser's native opaque RGB value. @param event - Color input. @returns Nothing. */
              (event) =>
                setColor(new Color(Number.parseInt(event.currentTarget.value.slice(1), 16)))
            }
          />
          {channels.map(
            /** Renders one original custom color channel. @param name - Channel name. @param index - RGB index. @returns Number control. */
            (name, index) => (
              <label key={name} className="grid gap-1 text-sm">
                {name}
                <input
                  className="w-16 rounded border border-slate-300 px-2 py-1"
                  type="number"
                  min="0"
                  max="255"
                  value={values[index]}
                  onChange={
                    /** Preserves the other two authored channels. @param event - User's numeric input. @returns Nothing. */
                    (event) => {
                      const next = event.currentTarget.valueAsNumber;
                      if (!Number.isInteger(next) || next < 0 || next > 255) return;
                      const rgb = [...values] as [number, number, number];
                      rgb[index] = next;
                      setColor(new Color(...rgb));
                    }
                  }
                />
              </label>
            ),
          )}
        </fieldset>
      ) : null}
    </div>
  );
}
