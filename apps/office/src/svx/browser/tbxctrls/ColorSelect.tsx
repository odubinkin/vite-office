/** @fileoverview Shared palette binding for consumed native toolbox defaults and document-owned recent colors. */
import type { ReactNode } from "react";
import { useToolboxColor } from "./use-toolbox-color";
import { ColorControl } from "./ColorControl";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { createBrowserColorItem } from "./color-item";
import { SID_TABLE_CELL_BACKGROUND_COLOR } from "../../inc/svxids";
import { COL_DEFAULT_FONT, COL_DEFAULT_HIGHLIGHT, COL_DEFAULT_FRAMELINE } from "../../inc/xdef";
import type { SfxObjectShell } from "../../../sfx2/source/doc/objsh";
import { NamedColor } from "../../../sfx2/inc/namedcolor";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { browserColor } from "../../../vcl/browser/color";
/** Uses the actual shared Writer palette over native toolbox state and recent-color ownership. @param props - Borrowed shell,slot and command ports. @returns Palette. */
export function ColorSelect({
  objectShell,
  slotId,
  label,
  value,
  enabled,
  onSelect,
  onApply,
  icon,
}: {
  readonly objectShell: SfxObjectShell;
  readonly slotId: 10017 | 10186 | 10202 | typeof SID_TABLE_CELL_BACKGROUND_COLOR;
  readonly icon?: ReactNode;
  readonly label: string;
  readonly value: unknown;
  readonly enabled: boolean;
  readonly onSelect: (item: SvxColorItem) => void;
  readonly onApply: () => void;
}): React.JSX.Element {
  const background = slotId === 10186 || slotId === SID_TABLE_CELL_BACKGROUND_COLOR,
    font = slotId === 10017,
    defaultColor = font
      ? COL_DEFAULT_FONT
      : slotId === 10202
        ? COL_DEFAULT_FRAMELINE
        : COL_DEFAULT_HIGHLIGHT;
  const applyColor = useToolboxColor(
    objectShell,
    slotId,
    defaultColor,
    font ? "Dark Red 2" : slotId === 10202 ? "Blue" : "Yellow",
  );
  return (
    <ColorControl
      shareRecentColors
      hideAutomatic={slotId === 10202}
      label={label}
      property={background ? "highlight" : "color"}
      icon={icon}
      value={
        value instanceof SvxColorItem
          ? browserColor(value.GetValue())
          : background
            ? "transparent"
            : "auto"
      }
      fallback={browserColor(defaultColor)}
      disabled={!enabled}
      applyColor={applyColor}
      onApply={onApply}
      onColor={
        /** Records native recent color before dispatching the selected toolbox item. @param property - Palette property. @param selected - RGB/default choice. @returns Nothing. */ (
          _property,
          selected,
        ) => {
          const item = createBrowserColorItem(selected, slotId),
            name = unicode(selected),
            color = new NamedColor(item.GetValue(), name);
          try {
            objectShell.SetRecentColor(slotId, color);
            onSelect(item);
          } finally {
            color.Dispose();
            name.dispose();
          }
        }
      }
    />
  );
}
