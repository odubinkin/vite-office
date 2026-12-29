/** @fileoverview Native Show Changes modeless dialog and original redline filter controls. */
import { useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from "react";
import { glyph } from "../../../../framework/browser/presentation/colibre-icon";
import timeField from "../../../../icon-themes/colibre_svg/cmd/sc_timefield.svg";
import { ScReferenceRow } from "../ScReferenceRow";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScAddress, ScRange } from "../../../inc/address";
import {
  FormatChangeDateTime,
  ScChangeDateMode,
  ScChangeViewSettings,
} from "../../../source/core/tool/chgviset";
import type { ScHighlightChgDlg as Model } from "../../../source/ui/miscdlgs/highred";
import { referenceRange, type ReferenceAnchor } from "../reference-range";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

const Clock = glyph(timeField);
const dateModes = ["earlier than", "since", "equal to", "not equal to", "between", "since saving"];

/** Presents one date/time pair from the shared redline filter controls. @param props - Field label and current value. @returns Date, time and clock controls. */
function ChangeDateFields({
  label,
  value,
  timeEnabled,
  onChange,
}: {
  readonly label: string;
  readonly value: string;
  readonly timeEnabled: boolean;
  readonly onChange: (value: string) => void;
}): React.JSX.Element {
  const [day = "", time = "00:00:00"] = value.split("T");
  return (
    <div className="flex flex-wrap gap-2">
      <input
        type="date"
        aria-label={label + " Date"}
        value={day}
        onChange={
          /** Updates the calendar date. @param event - Date change. @returns Nothing. */ (event) =>
            onChange(event.currentTarget.value ? event.currentTarget.value + "T" + time : "")
        }
      />
      <input
        type="time"
        step={1}
        aria-label={label + " Time"}
        value={time.slice(0, 8)}
        disabled={!timeEnabled}
        onChange={
          /** Updates the original time of day. @param event - Time change. @returns Nothing. */ (
            event,
          ) => onChange(day + "T" + (event.currentTarget.value || "00:00:00"))
        }
      />
      <button
        type="button"
        title="Set current time and date"
        aria-label={`Set current ${label.toLowerCase()} time and date`}
        className="office-dialog-secondary inline-flex size-10 shrink-0 items-center justify-center !p-0"
        onClick={
          /** Uses the current time and date. @returns Nothing. */ () =>
            onChange(FormatChangeDateTime(new Date()))
        }
      >
        <Clock />
      </button>
    </div>
  );
}

/** Renders Show Changes and its original modeless worksheet reference edit. @param props - Dialog model and view bindings. @returns Source child window. */
export function ScHighlightChgDlg({
  model,
  referenceInput,
  onReference,
  onAccept,
  onCancel,
}: {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onAccept: (result: ScChangeViewSettings) => void;
  readonly onCancel: () => void;
}): React.JSX.Element {
  const [draft, setDraft] = useState(
    /** Copies the original view options into a draft. @returns Independent settings. */ () =>
      new ScChangeViewSettings(model.settings),
  );
  const [range, setRange] = useState(
    /** Uses the first original accepted reference in the range edit. @returns Text. */ () =>
      model.settings.ranges.empty() ? "" : model.Format(model.settings.ranges.front()),
  );
  const [picking, setPicking] = useState(false);
  const panel = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const anchor = useRef<ReferenceAnchor>(undefined);

  /** Mutates the draft without changing the document until OK. @param key - Changed setting. @param value - New value. @returns Nothing. */
  function update<Key extends keyof ScChangeViewSettings>(
    key: Key,
    value: ScChangeViewSettings[Key],
  ): void {
    const next = new ScChangeViewSettings(draft);
    next[key] = value;
    setDraft(next);
  }

  /** Copies the native pointed range into the active reference edit. @param from - First cell. @param to - Last cell. @returns Nothing. */
  function showRange(from: ReferenceAnchor, to: ScAddress): void {
    const selection = referenceRange(model.document, from, to);
    setRange(model.Format(selection));
    onReference(selection);
  }

  useLayoutEffect(
    /** Focuses the source child when it opens. @returns Nothing. */ () => panel.current?.focus(),
    [],
  );
  useLayoutEffect(
    /** Keeps the focused range visible when the other controls return above it. @returns Nothing. */ () => {
      const field = input.current;
      if (field && field.ownerDocument.activeElement === field)
        field.scrollIntoView?.({ block: "nearest" });
    },
    [picking],
  );
  useImperativeHandle(
    referenceInput,
    /** Routes grid gestures to the permitted range filter. @returns Native reference input. */ () => ({
      /** Starts the range edit selection. @param position - Pointed cell. @param kind - Initial sheet hit. @returns Nothing. */
      Start(position, kind) {
        if (!picking || !draft.showChanges || !draft.hasRange) return;
        anchor.current = { position, kind };
        showRange(anchor.current, position);
      },
      /** Extends the selected range. @param position - Last pointed cell. @returns Nothing. */
      Move(position) {
        if (anchor.current) showRange(anchor.current, position);
      },
      /** Finishes grid input and returns focus. @returns Nothing. */
      End() {
        if (!anchor.current) return;
        anchor.current = undefined;
        input.current?.focus();
      },
    }),
  );
  const dateMode = draft.dateMode;
  const wholeDay = dateMode === ScChangeDateMode.Equal || dateMode === ScChangeDateMode.NotEqual;
  return (
    <form
      ref={panel}
      role="dialog"
      aria-label="Show Changes"
      tabIndex={-1}
      className={`office-dialog-panel fixed top-20 z-[60] ${picking ? "right-4 w-[26rem]" : "left-1/2 w-[36rem] -translate-x-1/2"}`}
      onKeyDown={
        /** Cancels the original modeless window on Escape. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            if (picking) setPicking(false);
            else onCancel();
          }
        }
      }
      onSubmit={
        /** Accepts the current source filters. @param event - Native form submit. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (picking) {
            setPicking(false);
            input.current?.focus();
            return;
          }
          onAccept(model.GetResult(draft, range));
        }
      }
    >
      <DialogHeader title="Show Changes" onClose={onCancel} />
      <div className="office-dialog-content space-y-3">
        <label hidden={picking}>
          <input
            type="checkbox"
            checked={draft.showChanges}
            onChange={
              /** Toggles the native mark display. @param event - New checkbox. @returns Nothing. */ (
                event,
              ) => update("showChanges", event.currentTarget.checked)
            }
          />{" "}
          Show changes in spreadsheet
        </label>
        <fieldset
          disabled={!draft.showChanges}
          className={picking ? "!border-0 !p-0" : "grid gap-2"}
        >
          <legend hidden={picking}>Filter Settings</legend>
          <div hidden={picking} className="space-y-2">
            <label>
              <input
                type="checkbox"
                checked={draft.hasDate}
                onChange={
                  /** Toggles date admission. @param event - New checkbox. @returns Nothing. */ (
                    event,
                  ) => update("hasDate", event.currentTarget.checked)
                }
              />{" "}
              Date
            </label>
            <fieldset disabled={!draft.hasDate} className="grid gap-2">
              <select
                aria-label="Date Condition"
                value={Math.min(dateMode, ScChangeDateMode.Save)}
                onChange={
                  /** Changes the native date comparison. @param event - Selected option. @returns Nothing. */ (
                    event,
                  ) => update("dateMode", Number(event.currentTarget.value))
                }
              >
                {dateModes.map(
                  /** Renders the source date comparison. @param label - Choice. @param index - Native id. @returns Option. */ (
                    label,
                    index,
                  ) => (
                    <option key={label} value={index}>
                      {label}
                    </option>
                  ),
                )}
              </select>
              {dateMode !== ScChangeDateMode.Save && (
                <ChangeDateFields
                  label="Start"
                  value={draft.firstDate}
                  timeEnabled={!wholeDay}
                  onChange={
                    /** Changes the lower date limit. @param value - Date and time. @returns Nothing. */ (
                      value,
                    ) => update("firstDate", value)
                  }
                />
              )}
              {dateMode === ScChangeDateMode.Between && (
                <ChangeDateFields
                  label="End"
                  value={draft.lastDate}
                  timeEnabled
                  onChange={
                    /** Changes the upper date limit. @param value - Date and time. @returns Nothing. */ (
                      value,
                    ) => update("lastDate", value)
                  }
                />
              )}
            </fieldset>
            <div className="grid items-center gap-2 sm:grid-cols-[7rem_minmax(0,1fr)]">
              <label>
                <input
                  type="checkbox"
                  aria-label="Filter by author"
                  checked={draft.hasAuthor}
                  onChange={
                    /** Toggles source author filtering. @param event - New checkbox. @returns Nothing. */ (
                      event,
                    ) => update("hasAuthor", event.currentTarget.checked)
                  }
                />{" "}
                Author
              </label>
              <select
                aria-label="Author"
                disabled={!draft.hasAuthor}
                value={draft.author}
                onChange={
                  /** Chooses the original tracked author. @param event - Selected author. @returns Nothing. */ (
                    event,
                  ) => update("author", event.currentTarget.value)
                }
              >
                {model.authors.map(
                  /** Renders one known author. @param name - Author. @returns Option. */ (
                    name,
                  ) => (
                    <option key={name}>{name}</option>
                  ),
                )}
              </select>
            </div>
            <div className="grid items-center gap-2 sm:grid-cols-[7rem_minmax(0,1fr)]">
              <label>
                <input
                  type="checkbox"
                  aria-label="Filter by comment"
                  checked={draft.hasComment}
                  onChange={
                    /** Toggles comment search. @param event - Checkbox. @returns Nothing. */ (
                      event,
                    ) => update("hasComment", event.currentTarget.checked)
                  }
                />{" "}
                Comment
              </label>
              <input
                aria-label="Comment"
                disabled={!draft.hasComment}
                value={draft.comment}
                onChange={
                  /** Stages the native regular expression. @param event - Comment pattern. @returns Nothing. */ (
                    event,
                  ) => update("comment", event.currentTarget.value)
                }
              />
            </div>
          </div>
          <div
            className={picking ? "" : "grid items-center gap-2 sm:grid-cols-[7rem_minmax(0,1fr)]"}
          >
            <label hidden={picking}>
              <input
                type="checkbox"
                aria-label="Filter by range"
                checked={draft.hasRange}
                onChange={
                  /** Toggles source range filtering. @param event - Checkbox. @returns Nothing. */ (
                    event,
                  ) => update("hasRange", event.currentTarget.checked)
                }
              />{" "}
              Range
            </label>
            <ScReferenceRow
              label={picking ? "Expand Show Changes" : "Select range"}
              collapsed={picking}
              disabled={!draft.hasRange}
              onCollapse={setPicking}
            >
              <input
                className="flex-1"
                ref={input}
                aria-label="Range"
                disabled={!draft.hasRange}
                value={range}
                onChange={
                  /** Stages the entered sheet reference. @param event - Range spelling. @returns Nothing. */ (
                    event,
                  ) => setRange(event.currentTarget.value)
                }
              />
            </ScReferenceRow>
          </div>
          <div hidden={picking} className="grid gap-2">
            <label>
              <input
                type="checkbox"
                checked={draft.showAccepted}
                onChange={
                  /** Toggles accepted marks. @param event - Checkbox. @returns Nothing. */ (
                    event,
                  ) => update("showAccepted", event.currentTarget.checked)
                }
              />{" "}
              Show accepted changes
            </label>
            <label>
              <input
                type="checkbox"
                checked={draft.showRejected}
                onChange={
                  /** Toggles rejection marks. @param event - Checkbox. @returns Nothing. */ (
                    event,
                  ) => update("showRejected", event.currentTarget.checked)
                }
              />{" "}
              Show rejected changes
            </label>
          </div>
        </fieldset>
      </div>
      {!picking && (
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      )}
    </form>
  );
}
