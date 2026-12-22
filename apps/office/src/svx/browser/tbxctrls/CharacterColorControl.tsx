/** @fileoverview Character split buttons share a document's chosen paint color independently of selection state. */
import { type ComponentProps } from "react";
import { SID_ATTR_CHAR_COLOR, SID_ATTR_CHAR_BACK_COLOR } from "../../../editeng/inc/editids";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { NamedColor } from "../../../sfx2/inc/namedcolor";
import type { SfxObjectShell } from "../../../sfx2/source/doc/objsh";
import { useToolboxColor } from "./use-toolbox-color";
import { COL_DEFAULT_FONT, COL_DEFAULT_HIGHLIGHT } from "../../inc/xdef";
import { ColorControl } from "./ColorControl";
import { createBrowserColorItem } from "./color-item";

/** Connects toolbar and sidebar to the same native recent-color slots. @param props - Selection value and dispatch callback. @returns Split button with a separate apply color. */
export function CharacterColorControl({
  objectShell,
  ...props
}: Omit<ComponentProps<typeof ColorControl>, "onApply" | "applyColor"> & {
  objectShell?: SfxObjectShell | undefined;
}): React.JSX.Element {
  const font = props.property === "color";
  const slot = font ? SID_ATTR_CHAR_COLOR : SID_ATTR_CHAR_BACK_COLOR;
  const paint = useToolboxColor(
    objectShell,
    slot,
    font ? COL_DEFAULT_FONT : COL_DEFAULT_HIGHLIGHT,
    font ? "Dark Red 2" : "Yellow",
  );
  return (
    <ColorControl
      {...props}
      shareRecentColors
      applyColor={paint}
      onApply={() =>
        props.onColor(props.property, font && paint === "transparent" ? "auto" : paint)
      }
      onColor={(property, value) => {
        if (objectShell) {
          const item = createBrowserColorItem(value, slot);
          const name = unicode(value);
          const color = new NamedColor(item.GetValue(), name);
          try {
            objectShell.SetRecentColor(slot, color);
          } finally {
            color.Dispose();
            name.dispose();
            item.Dispose();
          }
        }
        props.onColor(property, value);
      }}
    />
  );
}
