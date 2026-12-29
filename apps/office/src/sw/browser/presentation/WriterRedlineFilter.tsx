/** @fileoverview Filter page of the native Manage Changes notebook. */
import { glyph } from "../../../framework/browser/presentation/colibre-icon";
import image from "../../../icon-themes/colibre_svg/cmd/sc_timefield.svg";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { redlineActionFilters } from "../../source/uibase/misc/redlndlg";
import {
  currentDate,
  redlineDateConditions,
  type WriterRedlineFilterState,
} from "./writer-redline-filter";

const TimeIcon = glyph(image);

/** Renders the source Date, Author, Comment and Action filter controls. @param props - Draft values and change action. @returns Native browser input fields. */
export function WriterRedlineFilter({
  value,
  onChange,
  authors,
}: Readonly<{
  value: WriterRedlineFilterState;
  onChange: (next: WriterRedlineFilterState) => void;
  authors: readonly string[];
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  /** Looks up a filter label. @param key - Native field ID. @param fallback - English label. @returns Localized string. */
  const text =
    /** Localizes a filter page string. @param key - Native resource or tree entry key. @param fallback - English source string. @returns Localized text. */ (
      key: string,
      fallback: string,
    ) => localization.GetText(`writer.redline-filter.${key}`, fallback);
  /** Updates a native draft field. @param key - Field to change. @param next - Field value. @returns Nothing. */
  const update =
    /** Writes one draft value until the Filter page is left. @param key - Native resource or tree entry key. @param next - Updated filter value. @returns Nothing. */ <
      K extends keyof WriterRedlineFilterState,
    >(
      key: K,
      next: WriterRedlineFilterState[K],
    ) => onChange({ ...value, [key]: next });
  return (
    <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-[max-content_minmax(0,1fr)]">
      <label>
        <input
          type="checkbox"
          checked={value.date}
          onChange={
            /** Enables or disables the date criterion. @param e - Browser event. @returns Nothing. */ (
              e,
            ) => update("date", e.target.checked)
          }
        />{" "}
        {text("date", "Date")}
      </label>
      <div className="grid min-w-0 grid-cols-1 gap-2">
        <select
          aria-label={text("date-condition", "Date Condition")}
          disabled={!value.date}
          value={value.condition}
          onChange={
            /** Updates the selected date condition. @param e - Browser event. @returns Nothing. */ (
              e,
            ) => update("condition", e.target.value as WriterRedlineFilterState["condition"])
          }
        >
          {redlineDateConditions.map(
            /** Displays one native date condition. @param condition - Original date condition. @returns Date option. */ (
              condition,
            ) => (
              <option key={condition} value={condition}>
                {text(condition, condition)}
              </option>
            ),
          )}
        </select>
        {value.condition !== "since saving" && (
          <div className="flex flex-wrap gap-1">
            <input
              aria-label={text("start-date", "Start Date")}
              type="date"
              disabled={!value.date}
              value={value.start.slice(0, 10)}
              onChange={
                /** Changes the start date while keeping the current time. @param e - Browser event. @returns Nothing. */ (
                  e,
                ) => update("start", e.target.value + value.start.slice(10))
              }
            />
            <input
              aria-label={text("start-time", "Start Time")}
              type="time"
              step={1}
              disabled={
                !value.date || value.condition === "equal to" || value.condition === "not equal to"
              }
              value={value.start.slice(11)}
              onChange={
                /** Changes the start time while keeping the current date. @param e - Browser event. @returns Nothing. */ (
                  e,
                ) => update("start", value.start.slice(0, 11) + e.target.value)
              }
            />
            <button
              type="button"
              title={text("clock", "Set current time and date")}
              className="office-dialog-secondary inline-flex size-9 shrink-0 items-center justify-center !p-0"
              disabled={!value.date}
              aria-label={text("start-now", "Set current start date and time")}
              onClick={
                /** Sets the first entry to the current local time. @returns Nothing. */ () =>
                  update("start", currentDate())
              }
            >
              <TimeIcon />
            </button>
          </div>
        )}
        {value.condition === "between" && (
          <label className="flex flex-wrap items-center gap-1">
            {text("and", "and")}
            <input
              aria-label={text("end-date", "End Date")}
              type="date"
              disabled={!value.date}
              value={value.end.slice(0, 10)}
              onChange={
                /** Changes the end date while keeping the current time. @param e - Browser event. @returns Nothing. */ (
                  e,
                ) => update("end", e.target.value + value.end.slice(10))
              }
            />
            <input
              aria-label={text("end-time", "End Time")}
              type="time"
              step={1}
              disabled={!value.date}
              value={value.end.slice(11)}
              onChange={
                /** Changes the end time while keeping the current date. @param e - Browser event. @returns Nothing. */ (
                  e,
                ) => update("end", value.end.slice(0, 11) + e.target.value)
              }
            />
            <button
              type="button"
              title={text("clock", "Set current time and date")}
              className="office-dialog-secondary inline-flex size-9 shrink-0 items-center justify-center !p-0"
              disabled={!value.date}
              aria-label={text("end-now", "Set current end date and time")}
              onClick={
                /** Sets the last entry to the current local time. @returns Nothing. */ () =>
                  update("end", currentDate())
              }
            >
              <TimeIcon />
            </button>
          </label>
        )}
      </div>
      <label>
        <input
          type="checkbox"
          checked={value.author}
          onChange={
            /** Enables or disables the author criterion. @param e - Browser event. @returns Nothing. */ (
              e,
            ) => update("author", e.target.checked)
          }
        />{" "}
        {text("author", "Author")}
      </label>
      <select
        aria-label={text("author-name", "Author name")}
        disabled={!value.author}
        value={authors.includes(value.name) ? value.name : (authors[0] ?? "")}
        onChange={
          /** Updates the selected author. @param e - Browser event. @returns Nothing. */ (e) =>
            update("name", e.target.value)
        }
      >
        {authors.map(
          /** Lists one author from the active change history. @param author - Original author's name. @returns Author option. */ (
            author,
          ) => (
            <option key={author}>{author}</option>
          ),
        )}
      </select>
      <label>
        <input
          type="checkbox"
          checked={value.comment}
          onChange={
            /** Enables or disables the comment criterion. @param e - Browser event. @returns Nothing. */ (
              e,
            ) => update("comment", e.target.checked)
          }
        />{" "}
        {text("comment", "Comment")}
      </label>
      <input
        aria-label={text("comment-pattern", "Comment pattern")}
        disabled={!value.comment}
        value={value.pattern}
        onChange={
          /** Updates the comment regular expression. @param e - Browser event. @returns Nothing. */ (
            e,
          ) => update("pattern", e.target.value)
        }
      />
      <label>
        <input
          type="checkbox"
          checked={value.action}
          onChange={
            /** Enables or disables the action criterion. @param e - Browser event. @returns Nothing. */ (
              e,
            ) => update("action", e.target.checked)
          }
        />{" "}
        {text("action", "Action")}
      </label>
      <select
        aria-label={text("action-type", "Action type")}
        disabled={!value.action}
        value={value.category}
        onChange={
          /** Updates the selected action category. @param e - Browser event. @returns Nothing. */ (
            e,
          ) => update("category", e.target.value as WriterRedlineFilterState["category"])
        }
      >
        {redlineActionFilters.map(
          /** Displays one native action category. @param category - Original action category. @returns Action option. */ (
            category,
          ) => (
            <option key={category} value={category}>
              {text(category, category)}
            </option>
          ),
        )}
      </select>
    </div>
  );
}
