/** @fileoverview Browser controls for the represented native Fields pages and Input list editor. */
import { useEffect, useId, useRef, useState } from "react";
import { pageNumberingOptions } from "../../../cui/source/tabpages/page";
import { SvxNumType as Numbering } from "../../../editeng/inc/svxenum";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { NfIndexTableOffset as NumberFormat } from "../../../svl/inc/zforlist";
import { SwChapterFormat } from "../../source/core/fields/chpfld";
import {
  SwDocInfoSubType as Info,
  SwDocStatSubType as Stat,
} from "../../source/core/fields/docufld";
import { SwJumpEditFormat } from "../../source/core/fields/docufld.jumpedit";
import type {
  WriterFieldEditPage,
  WriterFieldEditResult,
} from "../../source/uibase/dialog/writer-dialog-controller";
import {
  CONDITIONAL_FIELD_SEPARATOR,
  DB_DELIM,
  SwFieldTypesEnum as Type,
  type SwInsertFieldData,
} from "../../source/uibase/fldui/fldmgr";
import type { SwDocumentFieldEditData } from "../../source/uibase/fldui/flddok";
import type { SwFieldDialogPage, SwFieldDlgWrapper } from "../../source/uibase/fldui/fldwrap";
import { WriterCrossReferencesPage } from "./WriterCrossReferencesPage";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Native entry identity and displayed text. */
type Choice = readonly [number, string];
/** State of the currently selected field type controls. */
type FieldDraft = {
  subtype?: number;
  format?: number | undefined;
  name: string;
  content: string;
  otherwise: string;
  level: number;
  offset: number;
  fixed: boolean;
  list: WriterFieldEditResult;
};

const framed = "min-w-0 rounded border border-slate-300 bg-white px-2 py-1";
const panel = "rounded-lg border border-slate-300 bg-white text-slate-800 shadow-xl";
const button = "rounded border border-slate-300 px-3 py-1 hover:bg-slate-50 disabled:opacity-50";
const documentTypes: readonly Choice[] = [
  [Type.Date, "Date"],
  [Type.Chapter, "Heading"],
  [Type.PageNumber, "Page"],
  [Type.DocumentStatistics, "Statistics"],
  [Type.Time, "Time"],
];
const functions: readonly Choice[] = [
  [Type.ConditionalText, "Conditional text"],
  [Type.HiddenParagraph, "Hidden Paragraph"],
  [Type.HiddenText, "Hidden text"],
  [Type.Dropdown, "Input list"],
  [Type.JumpEdit, "Placeholder"],
];
const infoTypes: readonly Choice[] = [
  [Info.Comment, "Comments"],
  [Info.Create, "Created"],
  [Info.Keys, "Keywords"],
  [Info.Print, "Last printed"],
  [Info.Change, "Modified"],
  [Info.DocNo, "Revision number"],
  [Info.Subject, "Subject"],
  [Info.Title, "Title"],
  [Info.Edit, "Total editing time"],
];
const statistics: readonly Choice[] = [
  [Stat.Page, "Pages"],
  [Stat.PageRange, "Pages in range"],
  [Stat.Paragraph, "Paragraphs"],
  [Stat.Word, "Words"],
  [Stat.Character, "Characters"],
  [Stat.Table, "Tables"],
  [Stat.Graphic, "Images"],
  [Stat.OLE, "OLE objects"],
];
const pageNumbers: readonly Choice[] = [
  [Type.PageNumber, "Page number"],
  [Type.PreviousPage, "Previous page"],
  [Type.NextPage, "Next page"],
];
const pageFormats: readonly Choice[] = [
  [Numbering.SVX_NUM_PAGEDESC, "As Page Style"],
  ...pageNumberingOptions.filter(
    /** Omits the unnumbered page style. @param entry - Numbering format. @returns Whether the format numbers pages. */ ([
      value,
    ]) => value !== Numbering.SVX_NUM_NUMBER_NONE,
  ),
];
const chapterFormats: readonly Choice[] = [
  [SwChapterFormat.Number, "Heading number"],
  [SwChapterFormat.Title, "Heading contents"],
  [SwChapterFormat.NumberAndTitle, "Heading number and contents"],
  [SwChapterFormat.NumberNoPrePost, "Heading number without separator"],
  [SwChapterFormat.NumberNoPrePostAndTitle, "Heading number without separator and contents"],
];
const placeholderFormats: readonly Choice[] = [
  [SwJumpEditFormat.Text, "Text"],
  [SwJumpEditFormat.Table, "Table"],
  [SwJumpEditFormat.Frame, "Frame"],
  [SwJumpEditFormat.Graphic, "Image"],
  [SwJumpEditFormat.OLE, "Object"],
];
const stampFormats: readonly Choice[] = [
  [Info.SubAuthor, "Author"],
  [Info.SubTime, "Time"],
  [Info.SubDate, "Date"],
];

/** Displays a native list of field choices. @param props - Available choices and current selection. @returns List box. */
function FieldChoices({
  label,
  choices,
  value,
  onChange,
}: Readonly<{
  label: string;
  choices: readonly Choice[];
  value?: number;
  onChange?: (value: number) => void;
}>): React.JSX.Element {
  return (
    <label className="grid min-w-0 gap-1">
      {label}
      <select
        className={framed}
        size={6}
        disabled={choices.length === 0}
        value={value ?? ""}
        onChange={
          /** Selects the native identity of the active row. @param event - List change. @returns Nothing. */ (
            event,
          ) => onChange?.(Number(event.currentTarget.value))
        }
      >
        {choices.map(
          /** Renders a labeled choice. @param choice - Native identity and caption. @returns List option. */ ([
            id,
            title,
          ]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ),
        )}
      </select>
    </label>
  );
}

/** Edits list choices on the Functions page and in the modal editor. @param props - List draft and change handler. @returns List controls. */
function InputList({
  value,
  onChange,
}: Readonly<{
  value: WriterFieldEditResult;
  onChange: (value: WriterFieldEditResult) => void;
}>): React.JSX.Element {
  const [item, setItem] = useState("");
  const [selected, setSelected] = useState(-1);
  const { items, name } = value;
  const canAdd = item !== "" && !items.includes(item);

  /** Appends the current Item and selects its row. @returns Nothing. */
  function add(): void {
    if (!canAdd) return;
    onChange({ name, items: [...items, item] });
    setSelected(items.length);
  }

  /** Moves the current list row and keeps selection on it. @param offset - Direction of travel. @returns Nothing. */
  function move(offset: number): void {
    const index = selected + offset;
    const reordered = [...items];
    const [entry] = reordered.splice(selected, 1);
    if (entry === undefined) return;
    reordered.splice(index, 0, entry);
    onChange({ name, items: reordered });
    setSelected(index);
  }

  return (
    <div className="grid gap-2">
      <div className="flex items-end gap-2">
        <label className="grid flex-1 gap-1">
          Item
          <input
            className={framed}
            value={item}
            onChange={
              /** Updates the pending list entry. @param event - Input change. @returns Nothing. */ (
                event,
              ) => setItem(event.currentTarget.value)
            }
            onKeyDown={
              /** Adds the entry when Return is pressed. @param event - Input key. @returns Nothing. */ (
                event,
              ) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  add();
                }
              }
            }
          />
        </label>
        <button type="button" className={button} disabled={!canAdd} onClick={add}>
          Add
        </button>
      </div>
      <div className="flex gap-2">
        <label className="grid flex-1 gap-1">
          Items on list
          <select
            className={framed}
            size={5}
            value={selected < 0 ? "" : selected}
            onChange={
              /** Selects a list row by its index. @param event - List change. @returns Nothing. */ (
                event,
              ) => setSelected(Number(event.currentTarget.value))
            }
          >
            {items.map(
              /** Displays one authored list entry. @param entry - Choice text. @param index - Ordered position. @returns Select option. */ (
                entry,
                index,
              ) => (
                <option key={index} value={index}>
                  {entry}
                </option>
              ),
            )}
          </select>
        </label>
        <div className="grid content-end gap-1">
          <button
            type="button"
            className={button}
            disabled={selected < 0}
            onClick={
              /** Removes the selected list entry and selects its predecessor. @returns Nothing. */ () => {
                onChange({
                  name,
                  items: items.filter(
                    /** Keeps all other rows in their original order. @param entry - Choice text. @param index - Ordered position. @returns Whether to keep the entry. */ (
                      _,
                      index,
                    ) => index !== selected,
                  ),
                });
                setSelected(items.length === 1 ? -1 : Math.max(0, selected - 1));
              }
            }
          >
            Remove
          </button>
          <button
            type="button"
            className={button}
            disabled={selected <= 0}
            onClick={/** Moves the active entry up. @returns Nothing. */ () => move(-1)}
          >
            Move Up
          </button>
          <button
            type="button"
            className={button}
            disabled={selected < 0 || selected >= items.length - 1}
            onClick={/** Moves the active entry down. @returns Nothing. */ () => move(1)}
          >
            Move Down
          </button>
        </div>
      </div>
      <label className="grid gap-1">
        Name
        <input
          className={framed}
          value={name}
          onChange={
            /** Updates the list name while retaining its entries. @param event - Input change. @returns Nothing. */ (
              event,
            ) => onChange({ items, name: event.currentTarget.value })
          }
        />
      </label>
    </div>
  );
}

/** Resolves the locale's represented date and time formats. @param owner - Live Fields child. @param date - Whether to list date formats. @returns Native format keys and captions. */
function clockFormats(owner: SwFieldDlgWrapper, date: boolean): Choice[] {
  const cursor = owner.shell.GetCursor();
  const point = cursor.GetPoint();
  const offset = point.GetContentIndex();
  const language = point
    .GetNode()
    .GetTextNode()
    ?.GetLang(offset > 0 && !cursor.HasMark() ? offset - 1 : offset);
  const formatter = owner.shell.GetDoc().GetNumberFormatter();
  const offsets = date
    ? [
        NumberFormat.NF_DATE_SYSTEM_SHORT,
        NumberFormat.NF_DATE_SYSTEM_LONG,
        NumberFormat.NF_DATE_ISO_YYYYMMDD,
      ]
    : [
        NumberFormat.NF_TIME_HHMM,
        NumberFormat.NF_TIME_HHMMSS,
        NumberFormat.NF_TIME_HHMMAMPM,
        NumberFormat.NF_TIME_HHMMSSAMPM,
      ];
  return offsets.flatMap(
    /** Looks up the format's localized representation. @param index - Built-in format identity. @returns A matching choice, if available. */ (
      index,
    ) => {
      const key = formatter.GetFormatIndex(index, language);
      const entry = formatter.GetEntry(key);
      return entry ? [[key, text(entry.GetFormatstring())]] : [];
    },
  );
}

/** Presents a notebook page with its field type selection. @param props - Page, child owner and tab identity. @returns Native notebook page. */
function FieldPage({
  page,
  owner,
  panelId,
  tabId,
  onClose,
}: Readonly<{
  page: SwFieldDialogPage;
  owner: SwFieldDlgWrapper;
  panelId: string;
  tabId: string;
  onClose: () => void;
}>): React.JSX.Element {
  const types =
    page === "document"
      ? documentTypes
      : page === "functions"
        ? functions
        : owner.HasFunctionsPage()
          ? infoTypes
          : infoTypes.filter(
              /** Keeps the native DocInformation choices available in HTML mode. @param choice - Field type and caption. @returns Whether displayed. */ ([
                value,
              ]) => value !== Info.Subject && value !== Info.Edit && value !== Info.Print,
            );
  const localization = useBrowserLocalization();
  const [type, setType] = useState(
    /** Selects the first available field type for the page. @returns Initial field type. */ () =>
      types[0]?.[0] ?? Type.Date,
  );
  return (
    <div role="tabpanel" id={panelId} aria-labelledby={tabId}>
      <FieldOptions
        key={type}
        page={page}
        type={type}
        types={types}
        onType={setType}
        owner={owner}
        insertActions={{
          insertLabel: localization.GetText("writer.fields.insert", "Insert"),
          closeLabel: localization.GetText("writer.fields.close", "Close"),
          onClose,
        }}
      />
    </div>
  );
}

/** Binds the current type to its editable field parameters. @param props - Type choices, page context, and actions. @returns Editable field form. */
function FieldOptions({
  page,
  type,
  types,
  owner,
  onType,
  insertActions,
  edit,
}: Readonly<{
  page: SwFieldDialogPage;
  type: number;
  types: readonly Choice[];
  owner: SwFieldDlgWrapper;
  onType?: (value: number) => void;
  insertActions?: Readonly<{ insertLabel: string; closeLabel: string; onClose: () => void }>;
  edit?: Readonly<{
    initial: SwDocumentFieldEditData;
    onSubmit: (value: WriterFieldEditPage) => void;
    renderActions: (value: WriterFieldEditPage) => React.JSX.Element;
  }>;
}>): React.JSX.Element {
  const [draft, setDraft] = useState<FieldDraft>({
    name: "",
    content: edit?.initial.content ?? "",
    otherwise: "",
    level: edit && type === Type.Chapter ? Number(edit.initial.content) : 1,
    offset:
      edit && (type === Type.Date || type === Type.Time)
        ? Number(edit.initial.content) / (type === Type.Date ? 1440 : 1)
        : 0,
    ...(edit && { subtype: edit.initial.subtype, format: edit.initial.format }),
    fixed: false,
    list: { name: "", items: [] },
  });

  /** Updates only the field draft parameters in the patch. @param patch - Changed parameters. @returns Nothing. */
  function change(patch: Partial<FieldDraft>): void {
    setDraft(
      /** Merges the controls' latest values. @param current - Existing draft. @returns Updated draft. */ (
        current,
      ) => ({ ...current, ...patch }),
    );
  }

  const document = page === "document";
  const docInfo = page === "docinfo";
  const clock = document && (type === Type.Date || type === Type.Time);
  const date = type === Type.Date;
  const heading = document && type === Type.Chapter;
  const continuationType = type === Type.PreviousPage || type === Type.NextPage;
  const pages = document && (type === Type.PageNumber || continuationType);
  const stats = document && type === Type.DocumentStatistics;
  const stamped = docInfo && (type === Info.Create || type === Info.Change || type === Info.Print);
  const placeholder = page === "functions" && type === Type.JumpEdit;
  const list = page === "functions" && type === Type.Dropdown;
  const conditional = page === "functions" && type === Type.ConditionalText;
  const hiddenText = page === "functions" && type === Type.HiddenText;
  const hiddenParagraph = page === "functions" && type === Type.HiddenParagraph;
  const clockName = date ? "Date" : "Time";
  const selections: readonly Choice[] = clock
    ? [
        [0, `${clockName} (fixed)`],
        [1, clockName],
      ]
    : pages && !edit
      ? pageNumbers
      : stats
        ? statistics
        : stamped
          ? stampFormats
          : [];
  const subtype = draft.subtype ?? selections[0]?.[0] ?? 0;
  const continuation = pages && (edit ? continuationType : subtype !== Type.PageNumber);
  const choices: readonly Choice[] = clock
    ? clockFormats(owner, date)
    : continuation
      ? [...pageFormats, [Numbering.SVX_NUM_CHAR_SPECIAL, "Text"]]
      : pages || stats
        ? pageFormats
        : heading
          ? chapterFormats
          : placeholder
            ? placeholderFormats
            : stamped && subtype !== Info.SubAuthor
              ? clockFormats(owner, subtype === Info.SubDate)
              : docInfo && type === Info.Edit
                ? clockFormats(owner, false)
                : [];
  const format = draft.format ?? choices[0]?.[0] ?? 0;
  const formats = [...(edit && heading ? chapterFormats.slice(0, 4) : choices)];
  if (
    edit &&
    !formats.some(
      /** Checks whether the format is a regular page choice. @param choice - Native format option. @returns Whether available. */ ([
        id,
      ]) => id === format,
    )
  ) {
    const entry = clock ? owner.shell.GetDoc().GetNumberFormatter().GetEntry(format) : undefined;
    formats.push([
      format,
      entry
        ? text(entry.GetFormatstring())
        : heading && format === SwChapterFormat.NumberNoPrePostAndTitle
          ? "Heading number without separator and contents"
          : format === Numbering.SVX_NUM_NUMBER_NONE
            ? "None"
            : String(format),
    ]);
  }
  const pageText = continuation && format === Numbering.SVX_NUM_CHAR_SPECIAL;

  const documentEditPage =
    edit &&
    ({
      page: "document",
      value: {
        type: edit.initial.type,
        subtype,
        format,
        content: clock
          ? String(draft.offset * (date ? 1440 : 1))
          : heading
            ? String(draft.level)
            : pages
              ? draft.content
              : "",
      },
    } as const);

  /** Encodes the controls with SwFieldPage's original parameter split. @returns Parameters for SwFieldMgr. */
  function parameters(): SwInsertFieldData {
    if (docInfo)
      return {
        type: Type.DocumentInfo,
        subtype: type | (stamped ? subtype : 0) | (draft.fixed ? Info.SubFixed : 0),
        format,
      };
    if (clock) return { type, subtype, format, content: String(draft.offset * (date ? 1440 : 1)) };
    if (heading) return { type, format, content: String(draft.level) };
    if (pages)
      return {
        type: subtype as Type,
        format,
        content: pageText ? draft.content : String(draft.offset),
      };
    if (list) return { type, name: draft.list.name, content: draft.list.items.join(DB_DELIM) };
    if (conditional)
      return {
        type,
        name: draft.name,
        content: [draft.content, draft.otherwise].join(CONDITIONAL_FIELD_SEPARATOR),
      };
    return { type: type as Type, subtype, format, name: draft.name, content: draft.content };
  }

  return (
    <form
      className={edit ? "writer-dialog-form" : "grid gap-3"}
      onSubmit={
        /** Sends the page values to the attached-field editor or the live cursor. @param event - Form submission. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (edit && documentEditPage) edit.onSubmit(documentEditPage);
          else owner.Insert(parameters());
        }
      }
    >
      <div className={edit ? "writer-dialog-content" : "grid gap-3"}>
        <div className="grid grid-cols-3 gap-2">
          <FieldChoices
            label="Type"
            value={type}
            choices={types}
            {...(onType && { onChange: onType })}
          />
          <FieldChoices
            label="Select"
            value={subtype}
            choices={selections}
            onChange={
              /** Resets dependent controls when the selected subtype changes. @param value - New subtype. @returns Nothing. */ (
                value,
              ) =>
                change(
                  edit
                    ? { subtype: value }
                    : { subtype: value, format: undefined, offset: 0, content: "" },
                )
            }
          />
          <FieldChoices
            label="Format"
            value={format}
            choices={formats}
            onChange={
              /** Chooses the native formatting key. @param value - Selected format. @returns Nothing. */ (
                value,
              ) => change({ format: value })
            }
          />
        </div>
        {docInfo && (
          <label className="flex gap-2">
            <input
              type="checkbox"
              checked={draft.fixed}
              onChange={
                /** Toggles fixed document information. @param event - Checkbox change. @returns Nothing. */ (
                  event,
                ) => change({ fixed: event.currentTarget.checked })
              }
            />
            Fixed content
          </label>
        )}
        {heading && (
          <label className="flex items-center gap-2">
            Up to level:
            <select
              className={framed}
              value={draft.level}
              onChange={
                /** Updates the heading depth limit. @param event - Level selection. @returns Nothing. */ (
                  event,
                ) => change({ level: Number(event.currentTarget.value) })
              }
            >
              {Array.from(
                { length: 10 },
                /** Displays an original outline level. @param entry - Array slot. @param index - Zero-based level. @returns Level option. */ (
                  _,
                  index,
                ) => (
                  <option key={index} value={index + 1}>
                    {index + 1}
                  </option>
                ),
              )}
            </select>
          </label>
        )}
        {(clock || (pages && !edit && !pageText)) && (
          <label className="flex items-center gap-2">
            {clock ? (date ? "Offset in days" : "Offset in minutes") : "Value"}
            <input
              className={framed}
              type="number"
              min={clock ? (date ? -2147483648 : -1440) : -32768}
              max={clock ? (date ? 2147483647 : 1440) : 32767}
              value={draft.offset}
              onChange={
                /** Updates the date, time or page number offset. @param event - Number input change. @returns Nothing. */ (
                  event,
                ) => change({ offset: Number(event.currentTarget.value) })
              }
            />
          </label>
        )}
        {list && (
          <InputList
            value={draft.list}
            onChange={
              /** Updates the authored input list. @param value - Current list draft. @returns Nothing. */ (
                value,
              ) => change({ list: value })
            }
          />
        )}
        {(placeholder || conditional || hiddenParagraph || hiddenText) && (
          <label className="grid gap-1">
            {placeholder ? "Placeholder" : "Condition"}
            <input
              className={framed}
              value={draft.name}
              onChange={
                /** Updates the condition or placeholder text. @param event - Input change. @returns Nothing. */ (
                  event,
                ) => change({ name: event.currentTarget.value })
              }
            />
          </label>
        )}
        {(placeholder || conditional || hiddenText || pageText || (pages && edit)) && (
          <label className="grid gap-1">
            {conditional
              ? "Then"
              : placeholder
                ? "Reference"
                : hiddenText
                  ? "Hidden text"
                  : edit && type === Type.PageNumber
                    ? "Offset"
                    : "Value"}
            <input
              className={framed}
              value={draft.content}
              onChange={
                /** Updates the current field's value. @param event - Input change. @returns Nothing. */ (
                  event,
                ) => change({ content: event.currentTarget.value })
              }
            />
          </label>
        )}
        {conditional && (
          <label className="grid gap-1">
            Else
            <input
              className={framed}
              value={draft.otherwise}
              onChange={
                /** Updates the false branch of a conditional field. @param event - Input change. @returns Nothing. */ (
                  event,
                ) => change({ otherwise: event.currentTarget.value })
              }
            />
          </label>
        )}
      </div>
      {edit && documentEditPage
        ? edit.renderActions(documentEditPage)
        : insertActions && (
            <div className="writer-dialog-actions">
              <button
                className="writer-dialog-primary disabled:opacity-50"
                disabled={!owner.CanInsert()}
              >
                {insertActions.insertLabel}
              </button>
              <button type="button" className={button} onClick={insertActions.onClose}>
                {insertActions.closeLabel}
              </button>
            </div>
          )}
    </form>
  );
}

/** Shows the modeless Fields child while the document remains interactive. @param props - Child owner and close handler. @returns Modeless notebook. */
export function WriterFieldsDialog({
  owner,
  onClose,
}: Readonly<{
  owner: SwFieldDlgWrapper;
  onClose: () => void;
}>): React.JSX.Element {
  const page = owner.GetPage();
  const id = useId();
  const localization = useBrowserLocalization();
  const title = localization.GetText("writer.fields.title", "Fields");
  const pages: readonly (readonly [SwFieldDialogPage, string])[] = owner.HasFunctionsPage()
    ? [
        ["document", "Document"],
        ["ref", "Cross-references"],
        ["functions", "Functions"],
        ["docinfo", "DocInformation"],
      ]
    : [
        ["document", "Document"],
        ["docinfo", "DocInformation"],
      ];
  const active = pages.some(
    /** Checks whether the stored tab is available. @param tab - Native page and caption. @returns Whether the tab matches. */ ([
      key,
    ]) => key === page,
  )
    ? page
    : "document";
  const initialTabId = useRef(`${id}-${active}`);
  useEffect(
    /** Focuses the current tab when the child opens. @returns Nothing. */ () => {
      window.document.getElementById(initialTabId.current)?.focus();
    },
    [],
  );

  return (
    <section
      role="dialog"
      aria-label={title}
      className={`fixed right-4 top-28 z-40 w-[min(34rem,calc(100vw-2rem))] max-h-[calc(100vh-8rem)] overflow-auto ${panel}`}
      onKeyDown={
        /** Closes the child on Escape from within it. @param event - Key event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onClose();
          }
        }
      }
    >
      <WriterDialogHeader title={title} onClose={onClose} />
      <div className="writer-dialog-content">
        <div role="tablist" aria-label={title} className="flex flex-wrap gap-1">
          {pages.map(
            /** Renders a notebook tab with keyboard travel. @param tab - Page and caption. @param index - Tab position. @returns Tab button. */ (
              [pageId, caption],
              index,
            ) => (
              <button
                role="tab"
                key={pageId}
                id={`${id}-${pageId}`}
                aria-selected={pageId === active}
                aria-controls={`${id}-panel-${pageId}`}
                tabIndex={pageId === active ? 0 : -1}
                className={button}
                onClick={
                  /** Activates and retains this page. @returns Nothing. */ () => {
                    owner.SetPage(pageId);
                  }
                }
                onKeyDown={
                  /** Moves focus and activation to a neighboring tab. @param event - Tab key event. @returns Nothing. */ (
                    event,
                  ) => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    const step = event.key === "ArrowLeft" ? -1 : 1;
                    const next = pages[(index + pages.length + step) % pages.length]?.[0];
                    if (next === undefined) return;
                    event.preventDefault();
                    owner.SetPage(next);
                    window.document.getElementById(`${id}-${next}`)?.focus();
                  }
                }
              >
                {caption}
              </button>
            ),
          )}
        </div>
        {pages.map(
          /** Keeps a notebook page's controls mounted while it is inactive. @param tab - Page and caption. @returns Page wrapper. */ ([
            pageId,
          ]) => (
            <div key={pageId} hidden={pageId !== active}>
              {pageId === "ref" ? (
                <div role="tabpanel" id={`${id}-panel-ref`} aria-labelledby={`${id}-ref`}>
                  <WriterCrossReferencesPage
                    owner={owner}
                    active={pageId === active}
                    onClose={onClose}
                  />
                </div>
              ) : (
                <FieldPage
                  page={pageId}
                  owner={owner}
                  panelId={`${id}-panel-${pageId}`}
                  tabId={`${id}-${pageId}`}
                  onClose={onClose}
                />
              )}
            </div>
          ),
        )}
      </div>
    </section>
  );
}

/** Presents the attached Document field in the same page as insertion, limited to its current type. @param props - Current field and edit actions. @returns Edit Fields page. */
export function WriterDocumentFieldEditPage({
  owner,
  initial,
  onSubmit,
  renderActions,
}: Readonly<{
  owner: SwFieldDlgWrapper;
  initial: SwDocumentFieldEditData;
  onSubmit: (value: WriterFieldEditPage) => void;
  renderActions: (value: WriterFieldEditPage) => React.JSX.Element;
}>): React.JSX.Element {
  const name =
    initial.type === Type.PageNumber
      ? "Page number"
      : initial.type === Type.PreviousPage
        ? "Previous page"
        : initial.type === Type.NextPage
          ? "Next page"
          : (documentTypes.find(
              /** Finds the displayed name of the attached field type. @param choice - Document field entry. @returns Whether it matches. */ ([
                id,
              ]) => id === initial.type,
            )?.[1] ?? "");
  return (
    <FieldOptions
      page="document"
      type={initial.type}
      types={[[initial.type, name]]}
      owner={owner}
      edit={{ initial, onSubmit, renderActions }}
    />
  );
}

/** Displays the input list page inside the native field editor. @param props - Current list and edit actions. @returns Edit Fields page. */
export function WriterInputListEditPage({
  initial,
  onSubmit,
  renderActions,
}: Readonly<{
  initial: WriterFieldEditResult;
  onSubmit: (value: WriterFieldEditPage) => void;
  renderActions: (value: WriterFieldEditPage) => React.JSX.Element;
}>): React.JSX.Element {
  const [value, setValue] = useState(initial);
  const page = { page: "dropdown", value } as const;
  return (
    <form
      className="writer-dialog-form"
      onSubmit={
        /** Returns the current list to the editing shell. @param event - Form submission. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onSubmit(page);
        }
      }
    >
      <div className="writer-dialog-content">
        <div className="grid grid-cols-3 gap-2">
          <FieldChoices
            label="Type"
            choices={[[Type.Dropdown, "Input list"]]}
            value={Type.Dropdown}
          />
          <FieldChoices label="Select" choices={[]} />
          <FieldChoices label="Format" choices={[]} />
        </div>
        <InputList value={value} onChange={setValue} />
      </div>
      {renderActions(page)}
    </form>
  );
}
