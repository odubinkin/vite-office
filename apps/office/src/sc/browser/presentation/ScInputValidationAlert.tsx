/** @fileoverview Browser message dialog for native Calc input validation. */
import { useId } from "react";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import type { SfxDialogRequest } from "../../../sfx2/source/dialog/basedlgs";
import { ScValidErrorStyle } from "../../source/core/data/validat";
import type { ScValidityAlert } from "../../source/ui/app/inputhdl.validation";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Renders pending native input feedback and executes the source response. @param props - View and pending alert. @returns Visible feedback or null. */
export function ScInputValidationAlert({
  controller,
  alert,
}: {
  readonly controller: CalcViewController;
  readonly alert: SfxDialogRequest<ScValidityAlert> | undefined;
}): React.JSX.Element | null {
  if (!alert)
    return controller.error ? (
      <p
        role="alert"
        className="absolute bottom-12 left-4 z-40 rounded-lg bg-red-50 p-3 text-sm text-red-700"
      >
        {controller.error}
      </p>
    ) : null;

  return <ValidationQuestion key={alert.id} alert={alert} controller={controller} />;
}

/** Keeps a held response local to its originating validation request. @param props - Sheet controller and request. @returns Modal question. */
function ValidationQuestion({
  alert,
  controller,
}: {
  readonly controller: CalcViewController;
  readonly alert: SfxDialogRequest<ScValidityAlert>;
}): React.JSX.Element {
  const description = useId();
  const { title, message, style } = alert.request;
  const warning = style === ScValidErrorStyle.Warning;
  const stop = style === ScValidErrorStyle.Stop;
  const respond =
    /** Completes this exact native dialog request. @param accept - Whether the edit is accepted. @returns Nothing. */ (
      accept: boolean,
    ) => {
      controller.inputHandler.validityAlerts.Complete(alert.id, accept);
    };
  const cancel = /** Discards the invalid draft. @returns Nothing. */ () => respond(false);
  const { handlers, heldCancel } = useDialogButtonKeys(cancel);
  return (
    <form
      {...handlers}
      data-office-modal-panel="true"
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
      aria-describedby={description}
      className="office-dialog-panel fixed left-1/2 z-[62] w-96 [overflow-wrap:anywhere]"
      onSubmit={
        /** Applies the default button response. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          respond(!stop && !warning);
        }
      }
    >
      <DialogHeader title={title} onClose={cancel} />
      <p id={description} className="office-dialog-content whitespace-pre-wrap">
        {message}
      </p>
      <div className="office-dialog-actions">
        {!stop && (
          <button
            type={warning ? "button" : "submit"}
            value="accept"
            className="office-dialog-primary data-[held=true]:brightness-90"
            data-held={heldCancel === false}
            autoFocus={!warning}
            onClick={
              warning
                ? /** Accepts the Warning override. @returns Nothing. */ () => respond(true)
                : undefined
            }
          >
            OK
          </button>
        )}
        {(warning || stop) && (
          <button
            type="submit"
            className="office-dialog-secondary data-[held=true]:brightness-90"
            data-held={heldCancel}
            autoFocus
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
