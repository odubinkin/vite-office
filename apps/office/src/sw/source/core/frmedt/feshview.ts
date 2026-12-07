/** @fileoverview Writer's native layout-object traversal from feshview.cxx. */
import { GetFlyFrameFormats, type SwNavigatorFlyType } from "../doc/docfly";
import type { SwFEShell, SwFlyNavigationPoint } from "./fetab";

/** Traverses native fly objects in physical reading order. @param shell - Active frame-editing shell. @param type - Native fly category. @param forward - Direction. @param cursor - Painted text cursor position. @returns Whether a fly was selected. */
export function GotoObj(
  shell: SwFEShell,
  type: SwNavigatorFlyType,
  forward: boolean,
  cursor: SwFlyNavigationPoint | undefined,
): boolean {
  const selected = shell.GetSelectedFlyFrame();
  const start = selected ? shell.GetFlyPosition(selected) : cursor;
  const positioned = GetFlyFrameFormats(shell.GetDoc()).flatMap(
    /** Resolves actual physical position for selectable objects. @param fly - Native connected fly. @returns Positioned fly or empty. */
    (fly) => {
      const position = shell.GetFlyPosition(fly.format);
      return position ? [{ ...fly, ...position }] : [];
    },
  );
  const direction = forward ? 1 : -1;
  positioned.sort(
    /** Compares in the source physical reading order. @param first - First object. @param second - Second object. @returns Directional comparison. */
    (first, second) => direction * (first.y - second.y || first.x - second.x),
  );
  const eligible = positioned.filter(
    /** Matches the requested native fly kind. @param fly - Positioned object. @returns Whether eligible. */
    (fly) => fly.type === type,
  );
  const sameRow =
    start &&
    eligible.some(
      /** Detects the native same-height secondary scan. @param fly - Type-matched object. @returns Whether ahead on the same row. */
      (fly) => fly.y === start.y && direction * (fly.x - start.x) > 0,
    );
  const match =
    start &&
    (sameRow
      ? positioned.find(
          /** Preserves the source scan across frame kinds on the same row. @param fly - Represented object. @returns Whether ahead horizontally. */
          (fly) => fly.y === start.y && direction * (fly.x - start.x) > 0,
        )
      : eligible.find(
          /** Selects the closest object in the requested vertical direction. @param fly - Type-matched object. @returns Whether ahead vertically. */
          (fly) => direction * (fly.y - start.y) > 0,
        ));
  const target = match || eligible[0];
  return target ? shell.GotoFly(target.format) : false;
}
