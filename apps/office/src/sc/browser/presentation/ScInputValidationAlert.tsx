/** @fileoverview Browser message dialog for native Calc input validation. */
import { useId } from "react";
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
  const description = useId();
  if (!alert)
    return controller.error ? (
      <p
        role="alert"
        className="absolute bottom-12 left-4 z-40 rounded-lg bg-red-50 p-3 text-sm text-red-700"
      >
        {controller.error}
      </p>
    ) : null;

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
  return (
    <form
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
      aria-describedby={description}
      className="office-dialog-panel fixed left-1/2 top-1/3 z-50 w-96 max-w-[calc(100vw-2rem)] -translate-x-1/2"
      onKeyDown={
        /** Dismisses a native validity alert with Escape. @param event - Key event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          cancel();
        }
      }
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
      <p id={description} className="whitespace-pre-wrap px-4 py-3">
        {message}
      </p>
      <div className="office-dialog-actions">
        {!stop && (
          <button
            type={warning ? "button" : "submit"}
            className="office-dialog-primary"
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
          <button type="submit" className="office-dialog-secondary" autoFocus>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
