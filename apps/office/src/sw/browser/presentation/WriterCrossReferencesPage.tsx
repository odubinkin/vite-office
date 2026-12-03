/** @fileoverview Native browser controls for the Writer Cross-references page. */
import { useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import type { WriterFieldEditPage } from "../../source/uibase/dialog/writer-dialog-controller";
import { RefFieldFormat } from "../../inc/reffld";
import { ReferencesSubtype } from "../../inc/reffldsubtype";
import { getWriterSelectedTextRange } from "../../source/core/crsr/pam";
import { GetTextNodeExpandedText } from "../../source/core/txtnode/ndtxt-hints";
import { CanInsertRefMark } from "../../source/uibase/fldui/fldmgr";
import {
  GetReferenceEditSources,
  GetReferenceFieldData,
  GetReferenceFormatLabel,
  GetReferenceFormats,
  GetReferenceSourceId,
  GetReferenceSources,
  type SwReferenceFieldEditData,
} from "../../source/uibase/fldui/fldref";
import type { SwFieldDlgWrapper } from "../../source/uibase/fldui/fldwrap";

/** Displays the live reference source, target filter and native field parameters. @param props - Page owner and child close action. @returns Reference page form. */
export function WriterCrossReferencesPage({
  owner,
  active,
  onClose,
  edit,
}: Readonly<{
  owner: SwFieldDlgWrapper;
  active: boolean;
  onClose: () => void;
  edit?: Readonly<{
    initial: SwReferenceFieldEditData;
    onSubmit: (value: WriterFieldEditPage) => void;
    renderActions: (value?: WriterFieldEditPage) => React.JSX.Element;
  }>;
}>): React.JSX.Element | null {
  const locale = useBrowserLocalization();
  const initial = edit?.initial;
  const [type, setType] = useState(initial ? GetReferenceSourceId(initial) : "set");
  const [filter, setFilter] = useState("");
  const [nameOverride, setNameOverride] = useState<string>();
  const [targetId, setTargetId] = useState(
    initial?.source === ReferencesSubtype.SequenceField
      ? String(initial.sequenceNumber ?? 0)
      : initial?.name,
  );
  const [chosenFormat, setChosenFormat] = useState(initial?.format);
  if (!active) return null;
  const sources = GetReferenceSources(owner.shell.GetDoc(), locale.locale);
  const types = initial ? GetReferenceEditSources(sources, initial) : sources;
  const source =
    types.find(
      /** Resolves the current live source. @param entry - Available type. @returns Whether selected. */ (
        entry,
      ) => entry.id === type,
    ) ?? types[0];
  if (!source) return null;
  const query = filter.replace(/^ +| +$/gu, "").toLocaleLowerCase(locale.locale);
  const targets = source.targets.filter(
    /** Matches the same case-insensitive substring as the source dialog. @param target - Current candidate. @returns Whether shown. */ (
      target,
    ) => target.label.toLocaleLowerCase(locale.locale).includes(query),
  );
  const target =
    targets.find(
      /** Retains a previous choice that remains visible. @param entry - Visible target. @returns Whether selected. */ (
        entry,
      ) => entry.id === targetId,
    ) ?? (edit ? undefined : targets[0]);
  const originalSource = initial !== undefined && source.id === GetReferenceSourceId(initial);
  const fallbackName =
    originalSource && initial
      ? source.sequenceName === undefined
        ? initial.name
        : String((initial.sequenceNumber ?? 0) + 1)
      : "";
  const name = nameOverride ?? (source.set ? "" : (target?.label ?? fallbackName));
  const formats = [...GetReferenceFormats(source)];
  if (
    originalSource &&
    initial &&
    !formats.some(
      /** Checks whether an imported format is available in the normal list. @param item - Native format choice. @returns Whether found. */ ([
        id,
      ]) => id === initial.format,
    )
  )
    formats.push([initial.format, GetReferenceFormatLabel(initial.format)]);
  const format = formats.some(
    /** Keeps the selected format when supported by the current source. @param choice - Native format option. @returns Whether selected. */ ([
      id,
    ]) => id === chosenFormat,
  )
    ? (chosenFormat ?? RefFieldFormat.Page)
    : (formats[0]?.[0] ?? RefFieldFormat.Page);
  const selected = getWriterSelectedTextRange(owner.shell.GetCursor());
  const value =
    source.set && selected
      ? GetTextNodeExpandedText(selected.node, selected.start, selected.end)
      : "";
  const canSubmit =
    owner.CanInsert() &&
    (source.set
      ? CanInsertRefMark(owner.shell, name)
      : source.sequenceName === undefined
        ? name !== ""
        : target !== undefined || initial !== undefined);

  const page: WriterFieldEditPage | undefined =
    edit && canSubmit
      ? {
          page: "reference",
          value: {
            name: source.sequenceName ?? name,
            source: source.source,
            format,
            ...(source.sequenceName === undefined
              ? {}
              : {
                  sequenceNumber: target ? Number(target.id) : (initial?.sequenceNumber ?? 0),
                  selectedSequence: target !== undefined,
                }),
          },
        }
      : undefined;

  /** Sends the current reference through the native edit or insert path. @returns Nothing. */
  function insert(): void {
    if (edit) {
      if (page) edit.onSubmit(page);
    } else if (canSubmit && source) {
      owner.Insert(GetReferenceFieldData(source, name, target?.id ?? "", format));
    }
  }

  return (
    <form
      className={edit ? "writer-dialog-form" : "grid gap-3"}
      onSubmit={
        /** Keeps the native child open after insertion. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          insert();
        }
      }
    >
      <div className={edit ? "writer-dialog-content" : "grid gap-3"}>
        <div className="grid grid-cols-3 items-start gap-2">
          <label className="grid gap-1">
            Type
            <select
              size={7}
              value={source.id}
              onChange={
                /** Selects the new source and keeps a matching target. @param event - Type change. @returns Nothing. */ (
                  event,
                ) => {
                  setType(event.currentTarget.value);
                  setNameOverride(undefined);
                  setTargetId(source.set ? name : target?.id);
                }
              }
            >
              {types.map(
                /** Displays a native reference source. @param entry - Available type. @returns Type option. */ (
                  entry,
                ) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.label}
                  </option>
                ),
              )}
            </select>
          </label>
          <div className="grid gap-1">
            <label className="grid gap-1">
              Selection
              <select
                size={7}
                value={source.set ? (targetId ?? name) : (nameOverride ?? target?.id ?? "")}
                disabled={targets.length === 0}
                onChange={
                  /** Reflects the selected target in Name. @param event - List selection. @returns Nothing. */ (
                    event,
                  ) => {
                    setTargetId(event.currentTarget.value);
                    if (!source.set) setNameOverride(undefined);
                  }
                }
                onDoubleClick={insert}
              >
                {targets.map(
                  /** Displays one live target. @param entry - Reference target. @returns Target option. */ (
                    entry,
                  ) => (
                    <option key={entry.id} value={entry.id}>
                      {entry.label}
                    </option>
                  ),
                )}
              </select>
            </label>
            <input
              aria-label="Filter"
              placeholder="Filter"
              value={filter}
              onChange={
                /** Refilters targets and resynchronizes the displayed Name. @param event - Filter change. @returns Nothing. */ (
                  event,
                ) => {
                  setFilter(event.currentTarget.value);
                  if (!source.set) setNameOverride(undefined);
                }
              }
            />
          </div>
          <label className="grid gap-1">
            Refer using:
            <select
              size={7}
              disabled={formats.length === 0}
              value={format}
              onChange={
                /** Selects the native expansion format. @param event - Format change. @returns Nothing. */ (
                  event,
                ) => setChosenFormat(Number(event.currentTarget.value) as RefFieldFormat)
              }
              onDoubleClick={insert}
            >
              {formats.map(
                /** Presents one original format. @param option - Native identity and label. @returns Format option. */ ([
                  id,
                  label,
                ]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ),
              )}
            </select>
          </label>
        </div>
        <label className="grid gap-1">
          Name
          <input
            value={name}
            disabled={source.sequenceName !== undefined}
            onChange={
              /** Retains an explicitly entered reference name. @param event - Name change. @returns Nothing. */ (
                event,
              ) => setNameOverride(event.currentTarget.value)
            }
          />
        </label>
        <label className="grid gap-1">
          Value
          <input value={value} disabled readOnly />
        </label>
      </div>
      {edit ? (
        edit.renderActions(page)
      ) : (
        <div className="writer-dialog-actions">
          <button className="writer-dialog-primary disabled:opacity-50" disabled={!canSubmit}>
            {locale.GetText("writer.fields.insert", "Insert")}
          </button>
          <button type="button" onClick={onClose}>
            {locale.GetText("writer.fields.close", "Close")}
          </button>
        </div>
      )}
    </form>
  );
}
