/** @fileoverview Browser quick help for the active Calc edit view. */
import type { CSSProperties } from "react";
import type { ScInputTip } from "../../source/ui/app/inputhdl.formula";

/** Renders the primary and secondary tips relative to the active edit. @param props - Tips and editor position. @returns Native quick help surfaces. */
export function ScInputTips(props: {
  readonly tips: readonly ScInputTip[];
  readonly style: CSSProperties;
  readonly height?: number;
}): React.JSX.Element {
  return (
    <div className="pointer-events-none absolute z-30" style={props.style}>
      {props.tips.map(
        /** Places name suggestions above and secondary argument tips below. @param tip - Native quick help. @returns Tooltip. */
        (tip) => (
          <span
            key={String(tip.below)}
            role="tooltip"
            className={`absolute start-0 w-max max-w-[min(36rem,80vw)] whitespace-pre-wrap rounded border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700 shadow ${tip.below ? "" : "bottom-0"}`}
            style={tip.below ? { top: props.height } : undefined}
          >
            {tip.text}
          </span>
        ),
      )}
    </div>
  );
}
