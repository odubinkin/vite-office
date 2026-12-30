/** @fileoverview Browser presentation of the CUI hyperlink pages used by the Calc cell edit shell. */
import { useLayoutEffect, useRef, useState } from "react";
import { HyperlinkInternetTP } from "../../../cui/source/dialogs/hyperlinkinternettabpage";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import { useDialogTabs } from "../../../vcl/browser/tab-control";
import { SfxFrame } from "../../../sfx2/source/view/frame";
import type { CalcHyperlink } from "../controller/calc-hyperlink";

const pages = ["Internet", "Mail", "Document"] as const;
const frames: string[] = [];
SfxFrame.GetDefaultTargetList(frames);
const entryClass = "min-w-0 rounded border border-slate-300 px-2 py-1";
const groupClass = "grid gap-2 rounded border border-slate-300 p-3";

/** Destination pages for the represented source hyperlink types. */
type Page = (typeof pages)[number];

/** Opens the native hyperlink page selected by the current URL scheme. @param props - Initial data and dialog completion. @returns Browser hyperlink dialog. */
export function ScHyperlinkDialog({
  initial,
  onAccept,
  onCancel,
}: {
  readonly initial: CalcHyperlink;
  readonly onAccept: (result: CalcHyperlink) => void;
  readonly onCancel: () => void;
}): React.JSX.Element {
  const isMail = /^mailto:/iu.test(initial.url);
  const [initialRecipient, initialMailQuery] = isMail ? initial.url.slice(7).split(/\?(.*)/su) : [];
  const documentLink = !isMail && (initial.url.startsWith("#") || initial.url.startsWith("file:"));
  const [initialPath, initialMark] = documentLink ? initial.url.split(/#(.*)/su) : [];
  const {
    activeTab: page,
    setActiveTab: setPage,
    list,
    panel,
    tabIdentity: id,
    onKeyDownCapture,
  } = useDialogTabs<Page>(isMail ? "Mail" : documentLink ? "Document" : "Internet", false);
  const destinationInput = useRef<HTMLInputElement>(null);
  const [vertical, setVertical] = useState(false);
  useLayoutEffect(
    /** HyperlinkDialog::Activate focuses the destination only on opening. @returns Media listener cleanup. */ () => {
      destinationInput.current?.focus();
      const wide = window.matchMedia?.("(min-width: 40rem)");
      if (!wide) return;
      /** Follow the shared dialog tab layout. @returns Nothing. */
      function updateOrientation(): void {
        setVertical(wide.matches);
      }
      updateOrientation();
      wide.addEventListener("change", updateOrientation);
      return /** Detaches the orientation listener. @returns Nothing. */ () =>
        wide.removeEventListener("change", updateOrientation);
    },
    [],
  );
  const { handlers, heldCancel } = useDialogButtonKeys(onCancel);
  const { caption, ...mnemonics } = useDialogMnemonics();
  const [internet] = useState(
    /** Initializes the session preference once per dialog. @returns Internet page. */ () =>
      new HyperlinkInternetTP(page === "Internet" ? initial.url : ""),
  );
  const [link, setLink] = useState(internet.GetTarget());
  const [removeQuery, setRemoveQuery] = useState(internet.IsRemoveQueryString());
  const [recipient, setRecipient] = useState(initialRecipient ?? "");
  const [subject, setSubject] = useState(
    new URLSearchParams(initialMailQuery).get("subject") ?? "",
  );
  const [path, setPath] = useState(initialPath ?? "");
  const [mark, setMark] = useState(initialMark ?? "");
  const [name, setName] = useState(initial.name);
  const [target, setTarget] = useState(initial.target);
  const destination =
    page === "Internet"
      ? link.trim()
      : page === "Document"
        ? path.trim() + (mark.trim() ? "#" + mark.trim() : "")
        : recipient.trim() &&
          "mailto:" + recipient.trim() + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  const url =
    page === "Internet" &&
    destination &&
    !/^[a-z][a-z\d+.-]*:/iu.test(destination) &&
    !destination.startsWith("#")
      ? "http://" + destination
      : destination;

  return (
    <form
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[min(42rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2"
      role="dialog"
      aria-label="Hyperlink"
      aria-modal="true"
      data-office-modal-panel="true"
      onSubmit={
        /** Accepts the selected hyperlink page. @param event - Browser form submit. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (url) onAccept({ url, name, target });
        }
      }
      {...handlers}
      onKeyDownCapture={
        /** Route page travel before dialog responses and keep Tab inside the notebook. @param event - Form key. @returns Nothing. */
        (event) => {
          if (event.defaultPrevented || event.nativeEvent.isComposing) return;
          onKeyDownCapture(event);
          if (event.defaultPrevented) return;
          if (event.key === "Tab") {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            const tab = list.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
            const last = Array.from(
              event.currentTarget.querySelectorAll<HTMLButtonElement>(
                ".office-dialog-actions button:enabled",
              ),
            ).at(-1);
            if (tab && last && event.target === (event.shiftKey ? tab : last)) {
              event.preventDefault();
              (event.shiftKey ? last : tab).focus();
            }
            return;
          }
          handlers.onKeyDownCapture(event);
        }
      }
      onKeyDown={
        /** Keep field shortcuts local to the modal. @param event - Form key. @returns Nothing. */ (
          event,
        ) => {
          mnemonics.onKeyDown(event);
          event.stopPropagation();
        }
      }
      onKeyUp={mnemonics.onKeyUp}
    >
      <DialogHeader title="Hyperlink" onClose={onCancel} />
      <div className="office-dialog-content office-dialog-tabbed">
        <div className="office-dialog-tabs-layout">
          <div
            ref={list}
            role="tablist"
            aria-orientation={vertical ? "vertical" : "horizontal"}
            data-dialog-cursor=""
            className="office-dialog-tablist flex shrink-0 border-b sm:w-36 sm:flex-col sm:border-b-0 sm:border-r"
            aria-label="Hyperlink type"
          >
            {pages.map(
              /** Shows a hyperlink page from CUI. @param value - Page label. @returns Page selector. */ (
                value,
              ) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  tabIndex={page === value ? 0 : -1}
                  id={`${id}-${value}`}
                  aria-controls={`${id}-panel`}
                  aria-selected={page === value}
                  className="shrink-0 border px-3 py-2 text-left"
                  onClick={
                    /** Selects the hyperlink destination type. @returns Nothing. */ () =>
                      setPage(value)
                  }
                >
                  {value}
                </button>
              ),
            )}
          </div>
          <div
            ref={panel}
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-${page}`}
            className="office-dialog-scroll grid min-w-0 content-start gap-3"
          >
            {page === "Internet" && (
              <fieldset className={groupClass}>
                <legend>Hyperlink Settings</legend>
                <label className="grid gap-1">
                  {caption("Text", "X")}
                  <input
                    aria-label="Text"
                    aria-keyshortcuts="Alt+X"
                    className={entryClass}
                    value={name}
                    onChange={
                      /** Updates the field representation. @param event - Text edit. @returns Nothing. */ (
                        event,
                      ) => setName(event.currentTarget.value)
                    }
                  />
                </label>
                <label className="grid gap-1">
                  Link
                  <input
                    className={entryClass}
                    ref={destinationInput}
                    value={link}
                    onChange={
                      /** Applies the source target-change handler. @param event - URL edit. @returns Nothing. */ (
                        event,
                      ) => {
                        internet.ModifiedTargetHdl_Impl(event.currentTarget.value);
                        setLink(internet.GetTarget());
                      }
                    }
                  />
                </label>
                <label className="flex gap-2">
                  <input
                    type="checkbox"
                    aria-keyshortcuts="Alt+Q"
                    aria-label="Remove query string"
                    checked={removeQuery}
                    onChange={
                      /** Applies the source query-removal checkbox. @param event - Checkbox change. @returns Nothing. */ (
                        event,
                      ) => {
                        internet.ClickRemoveQueryStringHdl_Impl(event.currentTarget.checked);
                        setRemoveQuery(internet.IsRemoveQueryString());
                        setLink(internet.GetTarget());
                      }
                    }
                  />
                  {caption("Remove query string", "Q")}
                </label>
              </fieldset>
            )}
            {page === "Mail" && (
              <fieldset className={groupClass}>
                <legend>Mail</legend>
                <label className="grid gap-1">
                  {caption("Recipient", "C")}
                  <input
                    aria-label="Recipient"
                    aria-keyshortcuts="Alt+C"
                    className={entryClass}
                    ref={destinationInput}
                    value={recipient}
                    onChange={
                      /** Updates the mail recipient. @param event - Recipient edit. @returns Nothing. */ (
                        event,
                      ) => setRecipient(event.currentTarget.value)
                    }
                  />
                </label>
                <label className="grid gap-1">
                  {caption("Subject", "S")}
                  <input
                    aria-label="Subject"
                    aria-keyshortcuts="Alt+S"
                    className={entryClass}
                    value={subject}
                    onChange={
                      /** Updates the optional subject. @param event - Subject edit. @returns Nothing. */ (
                        event,
                      ) => setSubject(event.currentTarget.value)
                    }
                  />
                </label>
              </fieldset>
            )}
            {page === "Document" && (
              <>
                <fieldset className={groupClass}>
                  <legend>Document</legend>
                  <label className="grid gap-1">
                    {caption("Path", "P")}
                    <input
                      aria-label="Path"
                      aria-keyshortcuts="Alt+P"
                      className={entryClass}
                      ref={destinationInput}
                      value={path}
                      onChange={
                        /** Updates the optional linked document URL. @param event - Path edit. @returns Nothing. */ (
                          event,
                        ) => setPath(event.currentTarget.value)
                      }
                    />
                  </label>
                </fieldset>
                <fieldset className={groupClass}>
                  <legend>Target in Document</legend>
                  <label className="grid gap-1">
                    {caption("Target", "E")}
                    <input
                      aria-label="Target"
                      aria-keyshortcuts="Alt+E"
                      className={entryClass}
                      value={mark}
                      onChange={
                        /** Updates the address or name in the target document. @param event - Target edit. @returns Nothing. */ (
                          event,
                        ) => setMark(event.currentTarget.value)
                      }
                    />
                  </label>
                  <output aria-label="URL" className="break-all">
                    {destination}
                  </output>
                </fieldset>
              </>
            )}
            <fieldset className={groupClass}>
              <legend>Further Settings</legend>
              <label className="grid gap-1">
                {caption("Frame", "R")}
                <input
                  aria-label="Frame"
                  aria-keyshortcuts="Alt+R"
                  className={entryClass}
                  list={`${id}-frames`}
                  value={target}
                  onChange={
                    /** Updates the original target-frame string. @param event - Frame edit. @returns Nothing. */ (
                      event,
                    ) => setTarget(event.currentTarget.value)
                  }
                />
              </label>
              <datalist id={`${id}-frames`}>
                {frames.map(
                  /** Shows an original frame option. @param frame - Native target value. @returns Datalist option. */ (
                    frame,
                  ) => (
                    <option key={frame} value={frame} />
                  ),
                )}
              </datalist>
              {page !== "Internet" && (
                <label className="grid gap-1">
                  {caption("Text", "X")}
                  <input
                    aria-label="Text"
                    aria-keyshortcuts="Alt+X"
                    className={entryClass}
                    value={name}
                    onChange={
                      /** Updates the field representation. @param event - Text edit. @returns Nothing. */ (
                        event,
                      ) => setName(event.currentTarget.value)
                    }
                  />
                </label>
              )}
            </fieldset>
          </div>
        </div>
      </div>
      <div className="office-dialog-actions">
        <button
          type="button"
          className="office-dialog-secondary data-[held=true]:brightness-90"
          aria-keyshortcuts="Alt+C"
          aria-label="Cancel"
          data-held={heldCancel}
          onClick={onCancel}
        >
          {caption("Cancel", "C")}
        </button>
        <button
          type="submit"
          className="office-dialog-primary data-[held=true]:brightness-90"
          aria-label="OK"
          aria-keyshortcuts="Alt+O"
          value="accept"
          data-held={heldCancel === false}
          disabled={!url}
        >
          {caption("OK", "O")}
        </button>
      </div>
    </form>
  );
}
