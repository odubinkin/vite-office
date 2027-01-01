/** @fileoverview Maps the worksheet's modified pointer gesture to the hit EditEngine URL field. */
import type { PointerEvent } from "react";
import type { WindowTracking } from "../../../vcl/browser/use-window-tracking";
import type { ScAddress } from "../../inc/address";
import type { CalcHyperlink } from "../controller/calc-hyperlink";

/** Platform state required for native URL pointer admission. */
interface HyperlinkGesture {
  readonly button: number;
  readonly altKey: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly target: EventTarget | null;
}

/** Read-only grid gesture admission and destination dispatch. */
export interface CalcGridHyperlinkProps {
  readonly referenceMode?: boolean;
  readonly auditCell?: ((position: ScAddress) => void) | undefined;
  readonly onOpenHyperlink?: (link: Pick<CalcHyperlink, "url" | "target">) => boolean;
}

/** Gets the URL field hit by a modified primary button. @param props - Worksheet gesture admission. @param event - Platform mouse event. @returns Hit URL field. */
function hitCalcGridHyperlink(props: CalcGridHyperlinkProps, event: HyperlinkGesture) {
  if (
    !props.onOpenHyperlink ||
    props.referenceMode ||
    props.auditCell ||
    event.button !== 0 ||
    event.altKey ||
    (!event.ctrlKey && !event.metaKey) ||
    !(event.target instanceof Element)
  )
    return null;
  return event.target.closest<HTMLElement>("[data-calc-hyperlink]");
}

/** Records URLDOWN and the click modifiers on press, then resolves the destination at release.
 * @param props - Worksheet gesture admission and dispatch.
 * @param event - Initial primary press.
 * @param tracking - Grid tracking lifetime.
 * @returns Whether the URL gesture owns this press.
 */
export function beginCalcGridHyperlink(
  props: CalcGridHyperlinkProps,
  event: PointerEvent<HTMLDivElement>,
  tracking: WindowTracking,
): boolean {
  if (!hitCalcGridHyperlink(props, event)) return false;
  const grid = event.currentTarget.closest('[role="grid"]');
  const newWindow = event.shiftKey;
  tracking.StartTracking(event, {
    allowRepeatedPress: true,
    /** The current selection stays in place. @returns Nothing. */
    onStart: () => {},
    /** Only the release position determines the link. @returns Nothing. */
    onMove: () => {},
    /** Opens the released field in this grid. @param cancelled - Interrupted gesture. @param pointer - Physical release. @returns Nothing. */
    onEnd: (cancelled, pointer) => {
      if (
        cancelled ||
        !pointer ||
        pointer.button !== 0 ||
        pointer.altKey ||
        !(pointer.target instanceof Element) ||
        !grid?.contains(pointer.target)
      )
        return;
      const hit = pointer.target.closest<HTMLElement>("[data-calc-hyperlink]");
      const url = hit?.dataset.calcHyperlink;
      if (url)
        props.onOpenHyperlink?.({
          url,
          target: newWindow ? "_blank" : (hit.dataset.calcHyperlinkTarget ?? ""),
        });
    },
  });
  return true;
}
