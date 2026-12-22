/** @fileoverview Character split buttons share a document's chosen paint color independently of selection state. */
import { useCallback, useEffect, useSyncExternalStore, type ComponentProps } from "react";
import { SID_ATTR_CHAR_COLOR, SID_ATTR_CHAR_BACK_COLOR } from "../../../editeng/inc/editids";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { NamedColor } from "../../../sfx2/inc/namedcolor";
import type { SfxObjectShell } from "../../../sfx2/source/doc/objsh";
import { type SfxHint, SfxHintId } from "../../../svl/inc/hint";
import type { SfxBroadcaster } from "../../../svl/source/notify/SfxBroadcaster";
import { SfxListener } from "../../../svl/source/notify/lstner";
import { browserColor } from "../../../vcl/browser/color";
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
  const defaultColor = font ? COL_DEFAULT_FONT : COL_DEFAULT_HIGHLIGHT;
  useEffect(
    /** Seeds the native split button once per document without replacing an earlier choice. @returns Nothing. */
    () => {
      if (!objectShell) return;
      const previous = objectShell.GetRecentColor(slot);
      if (previous) {
        previous.Dispose();
        return;
      }
      const name = unicode(font ? "Dark Red 2" : "Yellow");
      const color = new NamedColor(defaultColor, name);
      try {
        objectShell.SetRecentColor(slot, color, false);
      } finally {
        color.Dispose();
        name.dispose();
      }
    },
    [defaultColor, font, objectShell, slot],
  );
  const subscribe = useCallback(
    /** Observes changes from other placements of the same slot. @param changed - React snapshot invalidation. @returns Listener cleanup. */
    (changed: () => void) => {
      if (!objectShell) return () => {};
      /** Keeps the paint indicator synchronized across mounted controls. */
      class Listener extends SfxListener {
        /** Forwards document color updates only. @param source - Document owner. @param hint - Broadcast. @returns Nothing. */
        public override Notify(source: SfxBroadcaster, hint: SfxHint): void {
          if (source === objectShell && hint.GetId() === SfxHintId.ColorsChanged) changed();
        }
      }
      const listener = new Listener();
      listener.StartListening(objectShell);
      return () => listener.Dispose();
    },
    [objectShell],
  );
  const paint = useSyncExternalStore(
    subscribe,
    /** Reads a copy of the slot's NamedColor and releases it. @returns Paint value for primary activation. */
    () => {
      const recent = objectShell?.GetRecentColor(slot);
      try {
        const color = recent?.m_aColor ?? defaultColor;
        if (font && color.GetAlpha() === 0) return "auto";
        return browserColor(color);
      } finally {
        recent?.Dispose();
      }
    },
  );
  return (
    <ColorControl
      {...props}
      shareRecentColors
      applyColor={paint === "auto" ? "transparent" : paint}
      onApply={() => props.onColor(props.property, paint)}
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
