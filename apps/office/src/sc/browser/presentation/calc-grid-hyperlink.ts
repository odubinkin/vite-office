/** @fileoverview Maps the worksheet's modified pointer gesture to the hit EditEngine URL field. */
import type { MouseEvent } from "react";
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
export function hitCalcGridHyperlink(props: CalcGridHyperlinkProps, event: HyperlinkGesture) {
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

/** Creates the shared activation handler for the rendered cell layers. @param props - Worksheet gesture admission and dispatch. @returns Grid click handler. */
export function calcGridHyperlinkClick(props: CalcGridHyperlinkProps) {
  return /** Opens only the field hit by the pointer. @param event - Worksheet click. @returns Nothing. */ (
    event: MouseEvent<HTMLDivElement>,
  ) => {
    const hit = hitCalcGridHyperlink(props, event);
    const url = hit?.dataset.calcHyperlink;
    if (url)
      props.onOpenHyperlink?.({
        url,
        target: event.shiftKey ? "_blank" : (hit.dataset.calcHyperlinkTarget ?? ""),
      });
  };
}
