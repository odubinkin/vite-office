/** @fileoverview Browser presentation of the CUI hyperlink pages used by the Calc cell edit shell. */
import { useState } from "react";
import { HyperlinkInternetTP } from "../../../cui/source/dialogs/hyperlinkinternettabpage";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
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
  const [page, setPage] = useState<Page>(isMail ? "Mail" : documentLink ? "Document" : "Internet");
  const [internet] = useState(new HyperlinkInternetTP(page === "Internet" ? initial.url : ""));
  const [link, setLink] = useState(internet.GetTarget());
  const [removeQuery, setRemoveQuery] = useState(false);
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
      onKeyDown={
        /** Routes Escape to the current modal owner. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
          }
        }
      }
    >
      <DialogHeader title="Hyperlink" onClose={onCancel} />
      <div className="office-dialog-content office-dialog-tabbed gap-4">
        <div
          className="flex w-28 shrink-0 flex-col items-stretch gap-1"
          aria-label="Hyperlink type"
        >
          {pages.map(
            /** Shows a hyperlink page from CUI. @param value - Page label. @returns Page selector. */ (
              value,
            ) => (
              <button
                key={value}
                type="button"
                aria-pressed={page === value}
                className={
                  page === value
                    ? "rounded bg-indigo-100 px-3 py-2 text-left"
                    : "rounded px-3 py-2 text-left hover:bg-slate-100"
                }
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
        <div className="grid min-w-0 flex-1 gap-3">
          {page === "Internet" && (
            <fieldset className={groupClass}>
              <legend>Hyperlink Settings</legend>
              <label className="grid gap-1">
                Text
                <input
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
                  autoFocus
                  className={entryClass}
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
                Remove query string
              </label>
            </fieldset>
          )}
          {page === "Mail" && (
            <fieldset className={groupClass}>
              <legend>Mail</legend>
              <label className="grid gap-1">
                Recipient
                <input
                  className={entryClass}
                  value={recipient}
                  onChange={
                    /** Updates the mail recipient. @param event - Recipient edit. @returns Nothing. */ (
                      event,
                    ) => setRecipient(event.currentTarget.value)
                  }
                />
              </label>
              <label className="grid gap-1">
                Subject
                <input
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
                  Path
                  <input
                    className={entryClass}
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
                  Target
                  <input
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
              Frame
              <input
                className={entryClass}
                list="calc-hyperlink-frames"
                value={target}
                onChange={
                  /** Updates the original target-frame string. @param event - Frame edit. @returns Nothing. */ (
                    event,
                  ) => setTarget(event.currentTarget.value)
                }
              />
            </label>
            <datalist id="calc-hyperlink-frames">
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
                Text
                <input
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
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary" disabled={!url}>
          OK
        </button>
      </div>
    </form>
  );
}
