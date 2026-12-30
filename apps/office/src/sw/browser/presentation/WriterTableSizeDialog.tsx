/** @fileoverview Common Writer row and column sizing modal and native button responses. */
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Modal controls from rowheight.ui and columnwidth.ui. */
type Action = "Help" | "Cancel" | "OK";

/** Retains the owning shell's unapplied draft until a complete OK response. @param props - Native size fields, help and completion handlers. @returns Sizing dialog. */
export function WriterTableSizeDialog({
  title,
  helpText,
  onCancel,
  onSubmit,
  children,
}: Readonly<{
  title: string;
  helpText: string;
  onCancel: () => void;
  onSubmit: () => void;
  children: ReactNode | ((caption: ReturnType<typeof useDialogMnemonics>["caption"]) => ReactNode);
}>): React.JSX.Element {
  const { handlers, heldCancel, heldButtonValue } = useDialogButtonKeys(onCancel);
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  const [active, setActive] = useState<Action>("OK");
  const note = useRef<HTMLParagraphElement>(null);
  const [help, setHelp] = useState(false);
  useLayoutEffect(
    /** Reveal the help once without pulling focus back on later edits. @returns Nothing. */ () => {
      if (help) note.current?.scrollIntoView?.({ block: "nearest" });
    },
    [help],
  );
  const held =
    heldCancel === undefined
      ? undefined
      : heldButtonValue === "help"
        ? "Help"
        : heldCancel
          ? "Cancel"
          : "OK";
  /** Focus temporarily makes a push button the default. @param label - Resource label. @returns Button caption and interaction attributes. */
  function action(label: Action) {
    const letter = label.charAt(0);
    return {
      "aria-label": label,
      "aria-keyshortcuts": "Alt+" + letter,
      "data-held": held === label,
      className:
        (label === "Help" ? "mr-auto " : "") +
        (active === label ? "office-dialog-primary" : "office-dialog-secondary") +
        " data-[held=true]:brightness-90",
      /** Marks this response as the default. @returns Nothing. */
      onFocus() {
        setActive(label);
      },
      children: caption(label, letter),
    };
  }
  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 max-sm:p-2"
    >
      <form
        {...handlers}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        data-writer-modal-panel="true"
        className="office-dialog-panel writer-table-operation w-full max-w-sm!"
        onSubmit={
          /** Commits the native size draft. @param event - Submit event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            onSubmit();
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div className="office-dialog-content @container">
          {typeof children === "function" ? children(caption) : children}
          {help && (
            <p role="note" className="text-sm" ref={note}>
              {helpText}
            </p>
          )}
        </div>
        <div
          className="office-dialog-actions"
          onBlur={
            /** Restore OK when leaving the response group. @param event - Focus change. @returns Nothing. */ (
              event,
            ) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setActive("OK");
            }
          }
        >
          <button
            type="button"
            value="help"
            {...action("Help")}
            onClick={
              /** Shows help without changing the draft. @returns Nothing. */ () => {
                setHelp(true);
                note.current?.scrollIntoView?.({ block: "nearest" });
              }
            }
          />
          <button type="button" {...action("Cancel")} onClick={onCancel} />
          <button type="submit" value="accept" {...action("OK")} />
        </div>
      </form>
    </div>
  );
}
