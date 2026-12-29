/** @fileoverview Native modal surface for Writer's modeless-search subdialogs. */
import {
  useLayoutEffect,
  useRef,
  type KeyboardEventHandler,
  type ReactNode,
  type RefObject,
} from "react";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Hosts a search subdialog and restores the active search field when it closes. @param props - Form content and native dialog callbacks. @returns Modal search form. */
export function WriterSearchModal(
  props: Readonly<{
    title: string;
    cancelLabel: string;
    okLabel: string;
    reset?: { label: string; run: () => void };
    width: string;
    initialFocus: string;
    restoreFocus: RefObject<HTMLElement | null>;
    onCancel: () => void;
    onAccept: () => void;
    onKeyDownCapture?: KeyboardEventHandler<HTMLFormElement>;
    tabList?: ReactNode;
    bodyRef?: RefObject<HTMLDivElement | null>;
    children: ReactNode;
  }>,
): React.JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null);
  const { initialFocus, restoreFocus, bodyRef } = props;
  useLayoutEffect(
    /** Opens a platform modal and restores its parent field after the parent becomes interactive. @returns Focus cleanup. */ () => {
      const element = dialog.current;
      const invoker = restoreFocus.current;
      if (element && !element.open) {
        if (typeof element.showModal === "function") element.showModal();
        else element.open = true;
        element.querySelector<HTMLElement>(initialFocus)?.focus();
      }
      return /** Defers focus until the parent's inert state is cleared. @returns Nothing. */ () =>
        queueMicrotask(
          /** Focuses the active control on the modeless parent after unmount. @returns Nothing. */ () => {
            if (!element?.isConnected) invoker?.focus();
          },
        );
    },
    [initialFocus, restoreFocus],
  );

  return (
    <dialog
      ref={dialog}
      aria-label={props.title}
      aria-modal="true"
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%_-_2rem)] ${props.width} rounded-2xl border-0 bg-white p-0 shadow-xl backdrop:bg-slate-950/40`}
      onCancel={
        /** Returns no output when the platform dismisses the modal. @param event - Native cancellation. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          props.onCancel();
        }
      }
    >
      <form
        className="office-dialog-panel"
        onSubmit={
          /** Commits edits through the search subdialog. @param event - Form submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            props.onAccept();
          }
        }
        onKeyDownCapture={props.onKeyDownCapture}
        onKeyDown={
          /** Keeps modal key input inside this surface and handles unconsumed Escape. @param event - Key event. @returns Nothing. */ (
            event,
          ) => {
            event.stopPropagation();
            if (event.key === "Escape" && !event.defaultPrevented) {
              event.preventDefault();
              props.onCancel();
            }
          }
        }
      >
        <WriterDialogHeader title={props.title} onClose={props.onCancel} />
        {props.tabList}
        <div ref={bodyRef} className="office-dialog-body grid grid-cols-1 gap-3">
          {props.children}
        </div>
        <footer className="office-dialog-actions">
          {props.reset && (
            <button type="button" className="mr-auto" onClick={props.reset.run}>
              {props.reset.label}
            </button>
          )}
          <button type="button" onClick={props.onCancel}>
            {props.cancelLabel}
          </button>
          <button type="submit" className="office-dialog-primary">
            {props.okLabel}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
