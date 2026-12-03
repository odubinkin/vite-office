/** @fileoverview Native document information field controls for insertion and editing. */
import { useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { SwDocInfoSubType as Info } from "../../source/core/fields/docufld";
import type { WriterFieldEditPage } from "../../source/uibase/dialog/writer-dialog-controller";
import {
  GetDocInfoCustomProperties,
  type SwDocInfoFieldEditData,
} from "../../source/uibase/fldui/flddinf";
import { SwFieldTypesEnum } from "../../source/uibase/fldui/fldmgr";
import type { SwFieldDlgWrapper } from "../../source/uibase/fldui/fldwrap";
import { WriterFieldNumberFormatList } from "./WriterFieldNumberFormatList";
import { GetFieldNumberFormats } from "../../source/uibase/utlui/numfmtlb";

const standardTypes = [
  [Info.Comment, "Comments"],
  [Info.Create, "Created"],
  [Info.Keys, "Keywords"],
  [Info.Print, "Last printed"],
  [Info.Change, "Modified"],
  [Info.DocNo, "Revision number"],
  [Info.Subject, "Subject"],
  [Info.Title, "Title"],
  [Info.Edit, "Total editing time"],
] as const;
const displays = [
  [Info.SubAuthor, "Author"],
  [Info.SubTime, "Time"],
  [Info.SubDate, "Date"],
] as const;
const framed = "min-w-0 rounded border border-slate-300 bg-white px-2 py-1";
const button = "rounded border border-slate-300 px-3 py-1 hover:bg-slate-50 disabled:opacity-50";

/** Creates an option for a native entry. @param option - Key and label. @returns List option. */
function option([id, label]: readonly [string | number, string]): React.JSX.Element {
  return (
    <option key={id} value={id}>
      {label}
    </option>
  );
}

/** Presents the native document information page. @param props - Owner, active state and optional field edit actions. @returns Document information controls. */
export function WriterDocInfoPage({
  owner,
  active,
  onClose,
  edit,
}: Readonly<{
  owner: SwFieldDlgWrapper;
  active: boolean;
  onClose: () => void;
  edit?: Readonly<{
    initial: SwDocInfoFieldEditData;
    onSubmit: (field: WriterFieldEditPage) => void;
    renderActions: (field?: WriterFieldEditPage) => React.JSX.Element;
  }>;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const document = owner.shell.GetDoc();
  const initial = edit?.initial;
  const [draft, setDraft] = useState<{
    subtype: number;
    name: string;
    format: number | null | undefined;
    automaticLanguage: boolean;
  }>({
    subtype: initial?.subtype ?? Info.Comment,
    name: initial?.name ?? "",
    format: initial?.format || undefined,
    automaticLanguage: initial?.automaticLanguage ?? true,
  });
  const type = draft.subtype & Info.LowerMask;
  const custom = type === Info.Custom;
  const properties = active && (!edit || custom) ? GetDocInfoCustomProperties(document) : [];
  const property = properties.find(
    /** Matches the selected property. @param entry - Available property. @returns Whether selected. */ (
      entry,
    ) => entry.name === draft.name,
  );
  const types = standardTypes.filter(
    /** Lists types appropriate for edit or the document mode. @param entry - Type and caption. @returns Whether shown. */ ([
      id,
    ]) =>
      (!edit || id === type) &&
      (owner.HasFunctionsPage() || (id !== Info.Subject && id !== Info.Edit && id !== Info.Print)),
  );
  const stamped = type === Info.Create || type === Info.Change || type === Info.Print;
  const display = draft.subtype & Info.SubMask || Info.SubAuthor;
  const formatKind = custom
    ? property?.formatKind
    : type === Info.Edit || (stamped && display === Info.SubTime)
      ? "time"
      : stamped && display === Info.SubDate
        ? "date"
        : undefined;
  const originalDisplay = (initial?.subtype ?? 0) & Info.SubMask;
  const formats =
    formatKind && active
      ? GetFieldNumberFormats(
          owner,
          formatKind,
          draft.format,
          stamped && originalDisplay === display,
          !custom,
        )
      : undefined;
  const fixed = Boolean(draft.subtype & Info.SubFixed);
  const value = {
    subtype: type | (stamped ? display : 0) | (fixed ? Info.SubFixed : 0),
    format: formats?.selected ?? 0,
    name: draft.name,
    automaticLanguage: draft.automaticLanguage,
  };
  const field = (custom ? property !== undefined : types.length > 0)
    ? ({ page: "docinfo", value } as const)
    : undefined;
  const propertyId = `custom:${draft.name}`;

  return (
    <form
      className={edit ? "writer-dialog-form" : "grid gap-3"}
      onSubmit={
        /** Sends the selected field values. @param event - Form submission. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (!field) return;
          if (edit) edit.onSubmit(field);
          else owner.Insert({ type: SwFieldTypesEnum.DocumentInfo, ...value });
        }
      }
    >
      <div className={edit ? "writer-dialog-content" : "grid gap-3"}>
        <div className="grid grid-cols-3 gap-2">
          <label className="grid min-w-0 gap-1">
            Type
            <select
              size={6}
              className={framed}
              value={custom ? propertyId : type}
              onChange={
                /** Chooses a field type or property. @param event - Selection. @returns Nothing. */ (
                  event,
                ) => {
                  const selected = event.currentTarget.value;
                  const userDefined = selected.startsWith("custom:");
                  setDraft({
                    subtype:
                      (userDefined ? Info.Custom : Number(selected)) |
                      ((initial?.subtype ?? draft.subtype) & Info.SubFixed),
                    format:
                      initial?.name === selected.slice("custom:".length)
                        ? initial.format || undefined
                        : undefined,
                    automaticLanguage: draft.automaticLanguage,
                    name: userDefined ? selected.slice("custom:".length) : "",
                  });
                }
              }
            >
              {types.map(option)}
              {(properties.length > 0 || custom) && (
                <optgroup label="Custom">
                  {custom && !property && (
                    <option value={propertyId} disabled>
                      {draft.name}
                    </option>
                  )}
                  {properties.map(
                    /** Displays one custom property. @param entry - Property descriptor. @returns Property option. */ ({
                      name,
                    }) => option([`custom:${name}`, name]),
                  )}
                </optgroup>
              )}
            </select>
          </label>
          <label className="grid min-w-0 gap-1">
            Select
            <select
              size={6}
              className={framed}
              disabled={!stamped}
              value={display}
              onChange={
                /** Selects the timestamp component and resets its format. @param event - Selection. @returns Nothing. */ (
                  event,
                ) => {
                  const selected = Number(event.currentTarget.value);
                  setDraft({
                    ...draft,
                    subtype: (draft.subtype & ~Info.SubMask) | selected,
                    format: originalDisplay === selected ? initial?.format || undefined : undefined,
                  });
                }
              }
            >
              {stamped && displays.map(option)}
            </select>
          </label>
          {formats ? (
            <WriterFieldNumberFormatList
              formats={formats}
              automatic={draft.automaticLanguage}
              onChange={
                /** Retains the selected document number format and locale mode. @param format - Format key. @param automaticLanguage - Locale mode. @returns Nothing. */ (
                  format,
                  automaticLanguage,
                ) => setDraft({ ...draft, format, automaticLanguage })
              }
            />
          ) : (
            <label className="grid min-w-0 gap-1">
              Format
              <select size={6} className={framed} disabled />
            </label>
          )}
        </div>
        <label className="flex gap-2">
          <input
            type="checkbox"
            checked={fixed}
            onChange={
              /** Toggles retention of the current field expansion. @param event - Checkbox change. @returns Nothing. */ (
                event,
              ) =>
                setDraft({
                  ...draft,
                  subtype: event.currentTarget.checked
                    ? draft.subtype | Info.SubFixed
                    : draft.subtype & ~Info.SubFixed,
                })
            }
          />
          Fixed content
        </label>
      </div>
      {edit ? (
        edit.renderActions(field)
      ) : (
        <div className="writer-dialog-actions">
          <button
            className="writer-dialog-primary disabled:opacity-50"
            type="submit"
            disabled={!field || !owner.CanInsert()}
          >
            {localization.GetText("writer.fields.insert", "Insert")}
          </button>
          <button className={button} type="button" onClick={onClose}>
            {localization.GetText("writer.fields.close", "Close")}
          </button>
        </div>
      )}
    </form>
  );
}
