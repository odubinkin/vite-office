/** @fileoverview Calc projection of the native Zoom & View Layout dialog. */
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { SvxZoomEnableFlags, SvxZoomItem, SvxZoomType } from "../../../sfx2/inc/zoomitem";
import { MAXZOOM, MINZOOM } from "../../source/ui/view/tabview2.zoom";
import type { CalcZoomRequest, CalcZoomResult } from "../controller/calc-zoom";

const choices = [
  [SvxZoomType.OPTIMAL, SvxZoomEnableFlags.OPTIMAL, "Optimal"],
  [SvxZoomType.WHOLEPAGE, SvxZoomEnableFlags.WHOLEPAGE, "Fit width and height"],
  [SvxZoomType.PAGEWIDTH, SvxZoomEnableFlags.PAGEWIDTH, "Fit width"],
  [SvxZoomType.PERCENT, SvxZoomEnableFlags.N100, "100%"],
] as const;
const custom = "custom";
const title = "Zoom & View Layout";

/** Shows the original Zoom Factor group and emits the native zoom item. @param props - Source request and dialog responses. @returns Modal dialog. */
export function ScZoomDlg({
  model: { item, customZoom },
  onAccept,
  onCancel,
}: {
  readonly model: CalcZoomRequest;
  readonly onAccept: (result: CalcZoomResult) => void;
  readonly onCancel: () => void;
}) {
  const { handlers, heldCancel } = useDialogButtonKeys();
  const name = useId();
  const type =
    item.GetType() === SvxZoomType.PAGEWIDTH_NOBORDER ? SvxZoomType.PERCENT : item.GetType();
  const value = item.GetValue();
  const [factor, setFactor] = useState<SvxZoomType | typeof custom>(
    type === SvxZoomType.PERCENT && value !== 100 ? custom : type,
  );
  const [amount, setAmount] = useState(
    String(type === SvxZoomType.PERCENT && value === 100 ? customZoom : value),
  );
  const [modified, setModified] = useState(false);
  const spin = useRef<HTMLInputElement>(null);

  useLayoutEffect(
    /** Moves to the spin button when the Custom factor becomes active. @returns Nothing. */
    () => {
      if (factor === custom) spin.current?.focus();
    },
    [factor],
  );

  /** Stages the current radio choice. @param next - Selected zoom factor. @returns Nothing. */
  function select(next: typeof factor) {
    setFactor(next);
    setModified(true);
  }

  /** Completes the original modified-only dialog response. @returns Nothing. */
  function apply() {
    if (!modified) {
      onCancel();
      return;
    }
    const percent = Math.min(MAXZOOM, Math.max(MINZOOM, Math.round(Number(amount))));
    if (factor === custom && (!amount || !Number.isFinite(percent))) return;
    onAccept({
      item: new SvxZoomItem(
        factor === custom ? SvxZoomType.PERCENT : factor,
        factor === custom ? percent : factor === SvxZoomType.PERCENT ? 100 : 0,
      ),
      customZoom: amount ? percent : customZoom,
    });
  }

  return (
    <form
      {...handlers}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      noValidate
      className="office-dialog-panel fixed left-1/2 z-50 w-96"
      onSubmit={
        /** Accepts the selected factor. @param event - Form submission. @returns Nothing. */
        (event) => {
          event.preventDefault();
          apply();
        }
      }
      onKeyDown={
        /** Routes the original Cancel response on Escape. @param event - Dialog key. @returns Nothing. */
        (event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <div className="office-dialog-body">
        <fieldset
          onFocus={revealDialogOption}
          className="space-y-2 rounded border border-slate-200 px-3 pb-3"
        >
          <legend className="font-medium">Zoom Factor</legend>
          {choices.map(
            /** Projects an available native factor radio button. @param choice - Mode, source flag and label. @returns Radio choice. */
            ([mode, flag, label]) => (
              <label key={mode} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={name}
                  checked={factor === mode}
                  autoFocus={factor === mode}
                  disabled={!(item.GetValueSet() & flag)}
                  onChange={/** Chooses this factor. @returns Nothing. */ () => select(mode)}
                />
                {label}
              </label>
            ),
          )}
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={name}
                checked={factor === custom}
                onChange={
                  /** Activates the numeric factor. @returns Nothing. */ () => select(custom)
                }
              />
              Custom:
            </label>
            <input
              ref={spin}
              aria-label="Custom zoom"
              type="number"
              min={MINZOOM}
              max={MAXZOOM}
              step={1}
              value={amount}
              disabled={factor !== custom}
              className="w-16 rounded border border-slate-300 px-2 py-1"
              onChange={
                /** Stages the current spin value. @param event - Input change. @returns Nothing. */
                (event) => {
                  setAmount(event.currentTarget.value);
                  setModified(true);
                }
              }
            />
            <span aria-hidden="true">%</span>
          </div>
        </fieldset>
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="mr-auto" disabled>
          Help
        </button>
        <button type="button" className="office-dialog-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button
          type="submit"
          className="office-dialog-primary data-[held=true]:brightness-90"
          data-held={heldCancel === false}
        >
          OK
        </button>
      </div>
    </form>
  );
}
