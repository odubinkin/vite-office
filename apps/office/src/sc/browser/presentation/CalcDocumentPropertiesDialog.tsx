/** @fileoverview Browser notebook for the native Sfx document information and Calc statistics pages. */
import { useId, useReducer, useRef, useState } from "react";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { descriptionFields } from "../../../sfx2/source/dialog/dinfdlg";
import {
  customPropertyNames,
  customPropertyTypes,
} from "../../../sfx2/source/dialog/dinfdlg.custom";
import {
  documentFontFields,
  type DocumentFontField,
} from "../../../sfx2/source/dialog/documentfontsdialog";
import type { CalcDocumentInfoDialog } from "../workflows/calc-document-properties-workflow";

const tabs = ["General", "Description", "Custom Properties", "Font", "Statistics"] as const;
const input = "min-w-0 rounded border border-slate-300 px-2 py-1";
const button = "rounded border border-slate-300 px-3 py-1";

/** Active notebook request and modal responses. */
interface Props {
  readonly model: CalcDocumentInfoDialog;
  readonly onAccept: () => void;
  readonly onCancel: () => void;
}

/** Renders the native page order and stages edits until OK. @param props - Notebook request and responses. @returns Modal. */
export function CalcDocumentPropertiesDialog({ model, onAccept, onCancel }: Props) {
  const id = useId(),
    tabList = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0),
    [error, setError] = useState("");
  const [, refresh] = useReducer(
    /** Refreshes after a change to the short-lived notebook draft. @param value - Revision. @returns Next revision. */
    (value: number) => value + 1,
    0,
  );
  const page = tabs[tab];
  const title = `Properties of “${model.title}”`;

  /** Accepts only a valid complete notebook. @returns Nothing. */
  function apply() {
    const invalid = model.readOnly ? "" : model.custom.Validate();
    setError(invalid);
    if (invalid) setTab(2);
    else onAccept();
  }

  return (
    <form
      role="dialog"
      aria-label={title}
      aria-modal="true"
      noValidate
      className="office-dialog-panel fixed left-1/2 z-[60] w-[46rem]"
      onSubmit={
        /** Handles the notebook confirmation. @param event - Form submission. @returns Nothing. */
        (event) => {
          event.preventDefault();
          apply();
        }
      }
      onKeyDown={
        /** Cancels the current notebook. @param event - Key event. @returns Nothing. */
        (event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <DialogHeader
        title={<span className="[overflow-wrap:anywhere]">{title}</span>}
        onClose={onCancel}
      />
      <div
        ref={tabList}
        role="tablist"
        aria-label="Document properties pages"
        className="flex shrink-0 flex-wrap gap-1 border-b border-slate-200 px-3"
        onKeyDown={
          /** Implements roving tab focus and activation. @param event - Key event. @returns Nothing. */
          (event) => {
            const next =
              event.key === "ArrowRight"
                ? (tab + 1) % tabs.length
                : event.key === "ArrowLeft"
                  ? (tab + tabs.length - 1) % tabs.length
                  : event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? tabs.length - 1
                      : undefined;
            if (next === undefined) return;
            event.preventDefault();
            setTab(next);
            tabList.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
          }
        }
      >
        {tabs.map(
          /** Renders a source notebook tab. @param label - Tab title. @param index - Tab index. @returns Tab. */
          (label, index) => (
            <button
              type="button"
              role="tab"
              key={label}
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={index === tab}
              autoFocus={index === 0}
              tabIndex={index === tab ? 0 : -1}
              className="rounded-t px-3 py-2 aria-selected:bg-slate-100"
              onClick={/** Selects this page. @returns Nothing. */ () => setTab(index)}
            >
              {label}
            </button>
          ),
        )}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel-${tab}`}
        aria-labelledby={`${id}-tab-${tab}`}
        tabIndex={0}
        key={tab}
        className="office-dialog-body"
      >
        {page === "General" && (
          <>
            <PropertyValues values={model.info.general} />
            <button
              type="button"
              className={`${button} mt-3`}
              disabled={model.readOnly || model.info.IsUserDataReset()}
              onClick={
                /** Stages removal of the recorded personal metadata. @returns Nothing. */
                () => {
                  model.info.ResetUserData();
                  refresh();
                }
              }
            >
              Reset Properties
            </button>
            {model.info.IsUserDataReset() && (
              <p role="status" className="mt-2">
                Properties will be reset when you click OK.
              </p>
            )}
          </>
        )}
        {page === "Description" && (
          <div className="grid grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)] items-baseline gap-2">
            {descriptionFields.map(
              /** Binds the source fields to their native document-info draft. @param field - Field and label. @returns Form row. */
              ([name, label]) => {
                const props = {
                  id: `${id}-${name}`,
                  value: model.info.description[name],
                  className: input,
                  readOnly: model.readOnly,
                  onChange:
                    /** Stages the edited description field. @param event - Input change. @returns Nothing. */
                    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                      model.info.SetDescription(name, event.currentTarget.value);
                      refresh();
                    },
                };
                return (
                  <div key={name} className="contents">
                    <label htmlFor={props.id}>{label}</label>
                    {name === "Description" ? (
                      <textarea {...props} rows={5} />
                    ) : (
                      <input {...props} />
                    )}
                  </div>
                );
              },
            )}
          </div>
        )}
        {page === "Custom Properties" && <CustomProperties model={model} refresh={refresh} />}
        {page === "Font" && (
          <div className="grid gap-3">
            <fieldset
              disabled={model.readOnly}
              className="space-y-2 rounded border border-slate-200 px-3 pb-3"
            >
              <legend>Font Embedding</legend>
              <FontCheckbox field={documentFontFields[0]} model={model} refresh={refresh} />
              <FontCheckbox field={documentFontFields[1]} model={model} refresh={refresh} />
            </fieldset>
            <fieldset
              disabled={model.readOnly}
              className="space-y-2 rounded border border-slate-200 px-3 pb-3"
            >
              <legend>Font scripts to embed</legend>
              <FontCheckbox field={documentFontFields[2]} model={model} refresh={refresh} />
              <FontCheckbox field={documentFontFields[3]} model={model} refresh={refresh} />
              <FontCheckbox field={documentFontFields[4]} model={model} refresh={refresh} />
            </fieldset>
          </div>
        )}
        {page === "Statistics" && (
          <fieldset className="rounded border border-slate-200 px-3 pb-3">
            <legend>Document: {model.title}</legend>
            <PropertyValues values={model.statistics} />
          </fieldset>
        )}
      </div>
      {error && (
        <p role="alert" className="px-6 text-red-700">
          {error}
        </p>
      )}
      <div className="office-dialog-actions">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary">
          OK
        </button>
      </div>
    </form>
  );
}

/** Renders a General or Statistics property grid. @param props - Label and value rows. @returns Read-only listing. */
function PropertyValues({
  values,
}: {
  readonly values: ReadonlyArray<readonly [string, string | number]>;
}) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2">
      {values.map(
        /** Associates an available document property with its label. @param entry - Label and value. @returns Property row. */
        ([label, value]) => (
          <div key={label} className="contents">
            <dt>{label}</dt>
            <dd className="[overflow-wrap:anywhere]">{value || (value === 0 ? "0" : "—")}</dd>
          </div>
        ),
      )}
    </dl>
  );
}

/** Binds a hosted page to the shared notebook draft. */
type PageProps = { model: CalcDocumentInfoDialog; refresh: () => void };

/** Renders one original Document Fonts checkbox. @param props - Field and draft bindings. @returns Checkbox. */
function FontCheckbox({
  field: [key, label],
  model,
  refresh,
}: PageProps & { field: DocumentFontField }) {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={model.fonts.Get(key)}

        onChange={
          /** Updates the native font flag draft. @param event - Checkbox change. @returns Nothing. */
          (event) => {
            model.fonts.Set(key, event.currentTarget.checked);
            refresh();
          }
        }
      />
      {label}
    </label>
  );
}

/** Renders the source Name, Type, Value and remove controls. @param props - Notebook draft. @returns Custom properties grid. */
function CustomProperties({ model, refresh }: PageProps) {
  const suggestionsId = useId();
  return (
    <>
      <table className="w-full border-separate border-spacing-2 text-left max-sm:block">
        <thead className="max-sm:sr-only">
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Value</th>
            <th />
          </tr>
        </thead>
        <tbody className="max-sm:grid max-sm:gap-3">
          {model.custom.rows.map(
            /** Renders one custom property without changing its imported type until edited. @param row - Draft row. @param index - Current row index. @returns Row. */
            (row, index) => {
              const disabled = model.readOnly;
              return (
                <tr
                  key={row.id}
                  className="max-sm:grid max-sm:grid-cols-1 max-sm:gap-2 max-sm:rounded-lg max-sm:border max-sm:border-slate-200 max-sm:p-2"
                >
                  <td>
                    <span aria-hidden="true" className="font-medium sm:hidden">
                      Name
                    </span>
                    <input
                      aria-label={`Property name ${index + 1}`}
                      list={suggestionsId}
                      className={`${input} w-full`}
                      value={row.name}
                      readOnly={disabled}
                      onChange={
                        /** Stages a property rename. @param event - Text change. @returns Nothing. */ (
                          event,
                        ) => {
                          model.custom.Update(index, { name: event.currentTarget.value });
                          refresh();
                        }
                      }
                    />
                  </td>
                  <td>
                    <span aria-hidden="true" className="font-medium sm:hidden">
                      Type
                    </span>
                    <select
                      aria-label={`Property type ${index + 1}`}
                      className={`${input} w-full`}
                      value={row.kind}
                      disabled={disabled}
                      onChange={
                        /** Stages a type change. @param event - Selected type. @returns Nothing. */ (
                          event,
                        ) => {
                          const kind = event.currentTarget.value as typeof row.kind;
                          model.custom.Update(index, {
                            kind,
                            value: kind === "boolean" ? "false" : "",
                          });
                          refresh();
                        }
                      }
                    >
                      {customPropertyTypes.map(
                        /** Lists an original property type. @param option - Native value and label. @returns Option. */ ([
                          value,
                          label,
                        ]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ),
                      )}
                    </select>
                  </td>
                  <td>
                    <span aria-hidden="true" className="font-medium sm:hidden">
                      Value
                    </span>
                    {row.kind === "boolean" ? (
                      <select
                        aria-label={`Property value ${index + 1}`}
                        className={`${input} w-full`}
                        value={row.value}
                        disabled={disabled}
                        onChange={
                          /** Stages the selected boolean. @param event - Selected value. @returns Nothing. */ (
                            event,
                          ) => {
                            model.custom.Update(index, { value: event.currentTarget.value });
                            refresh();
                          }
                        }
                      >
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </select>
                    ) : (
                      <input
                        aria-label={`Property value ${index + 1}`}
                        className={`${input} w-full`}
                        value={row.value}
                        readOnly={disabled}
                        onChange={
                          /** Stages the entered property value. @param event - Text change. @returns Nothing. */ (
                            event,
                          ) => {
                            model.custom.Update(index, { value: event.currentTarget.value });
                            refresh();
                          }
                        }
                      />
                    )}
                  </td>
                  <td>
                    <button
                      type="button"
                      className={button}
                      disabled={disabled}
                      aria-label={`Remove property ${index + 1}`}
                      onClick={
                        /** Removes the draft row. @returns Nothing. */ () => {
                          model.custom.Remove(index);
                          refresh();
                        }
                      }
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            },
          )}
        </tbody>
      </table>
      <datalist id={suggestionsId}>
        {customPropertyNames.map(
          /** Supplies a source property name suggestion. @param name - Suggested name. @returns Option. */
          (name) => (
            <option key={name} value={name} />
          ),
        )}
      </datalist>
      <button
        type="button"
        className={button}
        disabled={model.readOnly}
        onClick={
          /** Adds another draft row. @returns Nothing. */ () => {
            model.custom.Add();
            refresh();
          }
        }
      >
        Add Property
      </button>
    </>
  );
}
