/** @fileoverview Browser anchor for the native Calc header AutoFilter popup. */
import { useState } from "react";
import type { ScSplitPos } from "../../source/ui/inc/viewdata";
import type { ScAddress } from "../../inc/address";
import type { CalcAutoFilterWorkflow } from "../workflows/calc-autofilter-workflow";
import { columnLabel } from "./calc-grid-axis";
import { ScAutoFilterPopup } from "./ScAutoFilterPopup";
import { useCalcDialog } from "./use-calc-dialog";

/** Native header and owning sheet workflow. */
export interface ScAutoFilterButtonProps {
  readonly workflow: CalcAutoFilterWorkflow;
  readonly position: ScAddress;
  readonly pane: ScSplitPos;
  readonly rtl: boolean;
  readonly width: number;
  readonly rowHeight: number;
  readonly zoom: number;
}

/** Renders the original filter button and anchors a single live popup. @param props - Actual header binding. @returns Native control. */
export function ScAutoFilterButton({
  workflow,
  position,
  pane,
  rtl,
  width,
  rowHeight,
  zoom,
}: ScAutoFilterButtonProps): React.JSX.Element {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const active = useCalcDialog(workflow.popups);
  const shown =
    active?.request.pane === pane && active.request.position.equals(position) ? active : undefined;
  const filtered = workflow.HasFilterCriterion(position);
  // ScDPFieldButton::getPopupBoundingBox receives the cell without its grid lines.
  const scale = (size: number) => Math.max(0, zoom > 1 ? Math.trunc(zoom * (size - 1)) : size);
  const w = scale(Math.min(18, Math.floor((width - 1) / 2)));
  const h = scale(Math.min(18, rowHeight - 1));
  const x = Math.floor(w / 2),
    y = Math.floor(h / 2);
  /** Mirrors AutoFilterPopupEndAction by returning keyboard input to the owning pane. @returns Nothing. */
  function cancelPopup(): void {
    if (!shown) return;
    anchor?.closest<HTMLElement>('[role="grid"]')?.focus({ preventScroll: true });
    workflow.popups.Cancel(shown.id);
  }
  /** Opens the filter or releases the currently pressed header. @returns Nothing. */
  function toggle(): void {
    if (shown) cancelPopup();
    else void workflow.OpenPopup(position, pane);
  }
  const label = `${columnLabel(position.Col())}${position.Row() + 1}`;
  return (
    <>
      <button
        ref={setAnchor}
        type="button"
        className="absolute z-[4] overflow-hidden p-0"
        style={{
          left: rtl ? 0 : undefined,
          right: rtl ? undefined : 0,
          top: rowHeight - 1 - h,
          width: w,
          height: h,
          backgroundColor: filtered ? "Highlight" : shown ? "GrayText" : "ButtonFace",
          color: filtered ? "HighlightText" : "ButtonText",
          boxShadow: "inset 0 0 0 1px ButtonText",
        }}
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
        onMouseDown={
          /** Handles the primary press before release, as in ScGridWindow::DoAutoFilterButton. @param event - Mouse press. @returns Nothing. */ (
            event,
          ) => {
            event.stopPropagation();
            if (event.button !== 0 || event.detail === 2) return;
            event.preventDefault();
            toggle();
          }
        }
        onClick={
          /** Preserves keyboard and assistive activation without repeating the mouse press. @param event - Button click. @returns Nothing. */ (
            event,
          ) => {
            event.stopPropagation();
            if (event.detail === 0) toggle();
          }
        }
      >
        <svg aria-hidden="true" width={w} height={h} fill="currentColor">
          <polygon
            points={`${x - 4},${y - 2} ${x + 4},${y - 2} ${x},${y + 2}`}
            stroke="currentColor"
          />
          {filtered && <rect x={w - 5} y={h - 5} width={3} height={3} />}
        </svg>
      </button>
      {shown && anchor && (
        <ScAutoFilterPopup
          key={shown.id}
          label={label}
          anchor={anchor}
          request={shown.request}
          onCancel={cancelPopup}
          onAccept={
            /** Applies the filter and leaves the grid ready for keyboard input. @param result - Checklist response. @returns Nothing. */ (
              result,
            ) => {
              anchor.closest<HTMLElement>('[role="grid"]')?.focus({ preventScroll: true });
              workflow.popups.Complete(shown.id, result);
            }
          }
        />
      )}
    </>
  );
}
