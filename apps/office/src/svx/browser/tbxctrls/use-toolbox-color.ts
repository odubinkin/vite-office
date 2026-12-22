/** @fileoverview Document color observer and native slot preferences from tbxcolorupdate.cxx. */
import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { Color } from "../../../tools/inc/color";
import { getToolboxColor, setToolboxColor } from "./palette-manager";
import { NamedColor } from "../../../sfx2/inc/namedcolor";
import type { SfxObjectShell } from "../../../sfx2/source/doc/objsh";
import { type SfxHint, SfxHintId } from "../../../svl/inc/hint";
import type { SfxBroadcaster } from "../../../svl/source/notify/SfxBroadcaster";
import { SfxListener } from "../../../svl/source/notify/lstner";
import { browserColor } from "../../../vcl/browser/color";

/** Initializes a missing paint slot and tracks changes independently of selection updates. @param objectShell - Document owner. @param slot - Toolbox slot. @param defaultColor - Native initial color. @param defaultName - Initial name. @returns CSS indicator color. */
export function useToolboxColor(
  objectShell: SfxObjectShell | undefined,
  slot: number,
  defaultColor: Readonly<Color>,
  defaultName: string,
): string {
  useLayoutEffect(
    /** Seeds the native split button once per document without replacing an earlier choice. @returns Nothing. */
    () => {
      if (!objectShell) return;
      const previous = objectShell.GetRecentColor(slot);
      if (previous) {
        previous.Dispose();
        return;
      }
      const saved = getToolboxColor(slot);
      const name = unicode(saved?.name ?? defaultName);
      const color = new NamedColor(saved?.color ?? defaultColor, name);
      try {
        objectShell.SetRecentColor(slot, color, false);
      } finally {
        color.Dispose();
        name.dispose();
      }
    },
    [defaultColor, defaultName, objectShell, slot],
  );
  const subscribe = useCallback(
    /** Observes changes from other placements of the same slot. @param changed - React snapshot invalidation. @returns Listener cleanup. */
    (changed: () => void) => {
      if (!objectShell) return () => {};
      /** Keeps the paint indicator synchronized across mounted controls. */
      class Listener extends SfxListener {
        /** Forwards document color updates only. @param source - Document owner. @param hint - Broadcast. @returns Nothing. */
        public override Notify(source: SfxBroadcaster, hint: SfxHint): void {
          if (source !== objectShell || hint.GetId() !== SfxHintId.ColorsChanged) return;
          const current = objectShell?.GetRecentColor(slot);
          if (!current) return;
          try {
            setToolboxColor(slot, text(current.m_aName), current.m_aColor);
          } finally {
            current.Dispose();
          }
          changed();
        }
      }
      const listener = new Listener();
      listener.StartListening(objectShell);
      return () => listener.Dispose();
    },
    [objectShell, slot],
  );
  return useSyncExternalStore(
    subscribe,
    /** Reads a copy of the slot's NamedColor and releases it. @returns Paint value for primary activation. */
    () => {
      const recent = objectShell?.GetRecentColor(slot);
      try {
        const color = recent?.m_aColor ?? defaultColor;
        return browserColor(color);
      } finally {
        recent?.Dispose();
      }
    },
  );
}
