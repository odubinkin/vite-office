/** @fileoverview Browser anchor for the native Calc header AutoFilter popup. */
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ScAddress } from "../../inc/address";
import type { CalcAutoFilterWorkflow } from "../workflows/calc-autofilter-workflow";
import { columnLabel } from "./calc-grid-axis";
import { ScAutoFilterPopup } from "./ScAutoFilterPopup";
import { useCalcDialog } from "./use-calc-dialog";

/** Native header and owning sheet workflow. */
export interface ScAutoFilterButtonProps {
  readonly workflow: CalcAutoFilterWorkflow;
  readonly position: ScAddress;
  readonly rtl: boolean;
}

/** Renders the original filter button and anchors a single live popup. @param props - Actual header binding. @returns Native control. */
export function ScAutoFilterButton({
  workflow,
  position,
  rtl,
}: ScAutoFilterButtonProps): React.JSX.Element {
  const [anchor, setAnchor] = useState<HTMLButtonElement>();
  const [id, setId] = useState<number>();
  const active = useCalcDialog(workflow.popups);
  const shown = active && active.id === id ? active : undefined;
  const label = `${columnLabel(position.Col())}${position.Row() + 1}`;
  return (
    <>
      <button
        type="button"
        className="absolute bottom-px z-[4] grid size-[16px] place-items-center rounded-sm border border-slate-300 bg-white text-slate-700"
        style={{ left: rtl ? 1 : undefined, right: rtl ? undefined : 1 }}
        aria-label={`AutoFilter ${label}`}
        aria-haspopup="dialog"
        aria-expanded={Boolean(shown)}
        onPointerDown={
          /** Keeps filter interaction separate from cell selection. @param event - Grid pointer. @returns Nothing. */ (
            event,
          ) => event.stopPropagation()
        }
        onKeyDown={
          /** Lets the browser activate the button without moving the grid cursor. @param event - Grid keyboard event. @returns Nothing. */ (
            event,
          ) => event.stopPropagation()
        }
        onClick={
          /** Opens or closes the anchored list. @param event - Button click. @returns Nothing. */ (
            event,
          ) => {
            event.stopPropagation();
            if (shown) workflow.popups.Cancel(shown.id);
            else {
              setAnchor(event.currentTarget);
              void workflow.OpenPopup(position);
              setId(workflow.popups.GetSnapshot()?.id);
            }
          }
        }
      >
        <ChevronDown size={13} aria-hidden="true" />
      </button>
      {shown && anchor && (
        <ScAutoFilterPopup
          key={shown.id}
          label={label}
          anchor={anchor}
          request={shown.request}
          onCancel={
            /** Dismisses the filter list without changing criteria. @returns Whether closed. */ () =>
              workflow.popups.Cancel(shown.id)
          }
          onAccept={
            /** Applies the source popup response. @param result - Checklist response. @returns Whether applied. */ (
              result,
            ) => workflow.popups.Complete(shown.id, result)
          }
        />
      )}
    </>
  );
}
