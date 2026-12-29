/** @fileoverview Native Numbers page controls and formatter-backed preview. */
import { useRef, useState } from "react";
import { glyph } from "../../../framework/browser/presentation/colibre-icon";
import addImage from "../../../icon-themes/colibre_svg/cmd/sc_ok.svg";
import commentImage from "../../../icon-themes/colibre_svg/cmd/sc_shownote.svg";
import removeImage from "../../../icon-themes/colibre_svg/cmd/sc_cancel.svg";
import type { Color } from "../../../tools/inc/color";
import { NUMBERFORMAT_ENTRY_NOT_FOUND, SvNumFormatType as T } from "../../../svl/inc/zforlist";
import {
  GetNumberFormatLanguages,
  numberFormatCategories,
  type SvxNumberFormatShell,
} from "../../../svx/source/items/numfmtsh";
import { GetCurrencySymbols } from "../../../svx/source/tbxctrls/tbcontrl.currency";

const AddIcon = glyph(addImage);
const CommentIcon = glyph(commentImage);
const RemoveIcon = glyph(removeImage);
const actionClass =
  "inline-flex size-8 shrink-0 items-center justify-center rounded border border-slate-300 bg-white enabled:hover:bg-slate-100 disabled:opacity-50";
const fieldClass = "min-w-0 rounded border border-slate-300 bg-white px-2 py-1 text-sm";
const listClass = "h-44 w-full scroll-my-2 " + fieldClass;

/** Converts the formatter's optional source foreground to an HTML color. @param color - Formatter output. @returns CSS RGB or no override. */
function previewColor(color: Color | null | undefined): string | undefined {
  return color ? "#" + color.GetRGBColor().toUInt32().toString(16).padStart(6, "0") : undefined;
}

/** Provides the dialog's preview model and editable number-format draft. */
export interface NumberFormatDraft {
  readonly code: string;
  readonly language: number;
  readonly comment?: string;
}

/** Native page state and optional single-category and automatic-language modes. */
interface Props {
  readonly numbers: SvxNumberFormatShell;
  readonly initial: {
    readonly code: string;
    readonly language: number;
    readonly useAllCategories: boolean;
    readonly unset?: boolean;
  };
  readonly fixedCategory?: number;
  readonly automatic?: {
    readonly language: number;
    readonly selected: boolean;
    readonly onChange: (value: boolean) => void;
  };
  readonly edit: NumberFormatDraft | undefined;
  readonly setEdit: (value: NumberFormatDraft) => void;
}

/** Renders the shared CUI Numbers page. @param props - Format shell, category and locale state. @returns Numbers tab. */
export function NumberFormatTabPage({
  numbers,
  initial,
  fixedCategory,
  automatic,
  edit,
  setEdit,
}: Props): React.JSX.Element {
  const language = edit?.language ?? initial.language;
  const code = edit?.code ?? initial.code;
  const [categoryOverride, setCategory] = useState<number>();
  const [currency, setCurrency] = useState("");
  const [commentEditor, setCommentEditor] = useState<{ key: number; value: string }>();
  const formatCode = useRef<HTMLInputElement>(null);
  const description = numbers.Describe(code, language);
  const type = description?.type ?? T.ALL;
  const initialCategory =
    !description || (initial.useAllCategories && !edit)
      ? T.ALL
      : type === T.DATETIME
        ? T.DATE
        : type;
  const unset = Boolean(initial.unset && !edit);
  const category = fixedCategory ?? categoryOverride ?? initialCategory;
  const categories =
    fixedCategory === undefined
      ? numberFormatCategories
      : numberFormatCategories.filter(
          /** Matches the original restricted category. @param entry - Category label and value. @returns Whether shown. */ ([
            ,
            id,
          ]) => id === fixedCategory,
        );
  const [locales] = useState(
    /** Loads the formatter locales for the current notebook. @returns Locale rows. */ () =>
      GetNumberFormatLanguages(!automatic),
  );
  const [currencyList] = useState(
    /** Loads the available source currencies. @returns Currency rows. */ () =>
      GetCurrencySymbols(new Set()),
  );
  const currencyRows = category === T.CURRENCY ? currencyList : [];
  const formats = numbers.GetFormats(category, language);
  const currentCode = description?.code ?? code;
  const entry = numbers.FindEntry(currentCode, language);
  const addSensitive =
    code !== "" &&
    entry === NUMBERFORMAT_ENTRY_NOT_FOUND &&
    (type !== T.CURRENCY || !numbers.IsInCurrencyTable(currentCode, language));
  const userDefined = numbers.IsUserDefined(entry);
  const comment =
    entry !== NUMBERFORMAT_ENTRY_NOT_FOUND
      ? numbers.GetComment4Entry(entry) || (userDefined ? "User-defined" : "")
      : addSensitive
        ? (edit?.comment ?? "User-defined")
        : "";
  const selectedCode = formats.some(
    /** Resolves the selected original gallery row. @param row - Format gallery row. @returns Whether its code is active. */
    (row) => row.code === currentCode,
  )
    ? currentCode
    : "";
  const usable =
    [T.NUMBER, T.CURRENCY, T.PERCENT, T.SCIENTIFIC, T.TIME, T.FRACTION].some(
      /** Checks option availability for the effective source type. @param candidate - Type. @returns Match. */
      (candidate) => type === candidate,
    ) ||
    (!description && !code && category === T.ALL);

  /** Rebuilds the original compatible picture from its option controls.
   * @param patch - Newly edited field.
   * @returns Nothing.
   */
  function change(
    patch: Partial<{ grouped: boolean; red: boolean; precision: number; leadingZeros: number }>,
  ): void {
    const picture = code || numbers.GetStandardCode(T.NUMBER, language);
    const previous = description ?? { grouped: false, red: false, precision: 0, leadingZeros: 1 };
    setEdit({
      ...edit,
      language,
      code: numbers.Generate(picture, language, { ...previous, ...patch }),
    });
  }

  /** Applies the original Add action and selects its normalized result in the gallery. @returns Nothing. */
  function addFormat(): void {
    const errorPosition: [number] = [0];
    const added = numbers.AddFormat(code, language, errorPosition);
    if (!added) {
      const field = formatCode.current;
      if (field) {
        field.focus();
        const end = field.value.length;
        field.setSelectionRange(errorPosition[0] < 0 ? end : errorPosition[0], end);
      }
      return;
    }
    const addedType = numbers.Describe(added.code, added.language)?.type ?? T.ALL;
    const addedCategory = addedType === T.DATETIME ? T.DATE : addedType;
    if (fixedCategory !== undefined && fixedCategory !== addedCategory) {
      numbers.RemoveFormat(added.key);
      formatCode.current?.focus();
      formatCode.current?.select();
      return;
    }
    if (edit?.comment && edit.comment !== "User-defined")
      numbers.SetComment4Entry(added.key, edit.comment);
    setCategory(addedCategory);
    setEdit({ code: added.code, language: added.language });
  }

  /** Selects the native standard replacement and defers removal until OK. @returns Nothing. */
  function removeFormat(): void {
    const replacement = numbers.RemoveFormat(entry);
    if (!replacement) return;
    setCategory(replacement.category);
    setEdit({ code: replacement.code, language: replacement.language });
  }

  /** Saves an existing comment on leaving its editor and retains new comments until Add. @returns Nothing. */
  function finishComment(): void {
    if (!commentEditor) return;
    if (commentEditor.key === NUMBERFORMAT_ENTRY_NOT_FOUND)
      setEdit(
        commentEditor.value === "User-defined"
          ? { code, language }
          : { code, language, comment: commentEditor.value },
      );
    else {
      numbers.SetComment4Entry(commentEditor.key, commentEditor.value);
      if (edit?.comment !== undefined) setEdit({ code, language });
    }
    setCommentEditor(undefined);
  }

  return (
    <div className="@container min-w-0 space-y-4">
      <div className="grid grid-cols-1 gap-3 @min-[20rem]:grid-cols-[minmax(7rem,1fr)_minmax(10rem,2fr)] @min-[30rem]:grid-cols-[minmax(7rem,1fr)_minmax(10rem,2fr)_minmax(9rem,1fr)]">
        <label className="space-y-1 text-sm">
          Category
          <select
            size={11}
            className={listClass}
            value={category}
            onChange={
              /** Switches to the selected source category. @param event - Browser control event. @returns Nothing. */ (
                event,
              ) => {
                const next = Number(event.currentTarget.value);
                setCategory(next);
                setCurrency("");
                const first = numbers.GetFormats(next, language)[0];
                setEdit({
                  language,
                  code: first?.code ?? numbers.GetStandardCode(next, language),
                });
              }
            }
          >
            {categories.map(
              /** Projects one source number-format category. @param entry - Original row data. @returns Category option. */ ([
                name,
                value,
              ]) => (
                <option key={value} value={value}>
                  {name}
                </option>
              ),
            )}
          </select>
        </label>
        <div className="min-w-0 space-y-1">
          {category === T.CURRENCY && (
            <label className="block text-sm">
              Currency
              <select
                className={fieldClass + " w-full"}
                value={currency}
                onChange={
                  /** Selects the native currency picture. @param event - Browser control event. @returns Nothing. */ (
                    event,
                  ) => {
                    const id = event.currentTarget.value;
                    setCurrency(id);
                    const choice = id ? currencyRows[Number(id)] : undefined;
                    setEdit({
                      language,
                      code: choice
                        ? numbers.GetCurrencyCode(choice, language)
                        : numbers.GetStandardCode(T.CURRENCY, language),
                    });
                  }
                }
              >
                <option value="">Automatic</option>
                {currencyRows.map(
                  /** Projects one currency identity. @param entry - Currency choice. @param index - Source position. @returns Currency option. */ (
                    entry,
                    index,
                  ) => (
                    <option key={index} value={index}>
                      {entry.label}
                    </option>
                  ),
                )}
              </select>
            </label>
          )}
          <label className="block space-y-1 text-sm">
            Format
            <select
              size={11}
              className={listClass}
              value={selectedCode}
              onDoubleClick={
                /** Activates the selected format through the host dialog OK path. @param event - Gallery activation. @returns Nothing. */
                (event) => {
                  if (event.currentTarget.value) event.currentTarget.form?.requestSubmit();
                }
              }
              onKeyDown={
                /** Matches the native tree activation without handling category or locale keys. @param event - Gallery key. @returns Nothing. */
                (event) => {
                  if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                  event.preventDefault();
                  if (event.currentTarget.value) event.currentTarget.form?.requestSubmit();
                }
              }
              onChange={
                /** Selects the original format picture. @param event - Browser control event. @returns Nothing. */ (
                  event,
                ) => setEdit({ language, code: event.currentTarget.value })
              }
            >
              {!selectedCode && <option value="" hidden />}
              {formats.map(
                /** Projects the source preview and underlying format picture. @param row - Format gallery row. @returns Format option. */
                (row) => (
                  <option
                    key={row.code}
                    value={row.code}
                    style={{ color: previewColor(row.color) }}
                  >
                    {row.label}
                  </option>
                ),
              )}
            </select>
          </label>
        </div>
        <div className="min-w-0 space-y-3 @min-[20rem]:col-span-2 @min-[30rem]:col-span-1">
          <label className="space-y-1 text-sm">
            Locale
            <select
              className={fieldClass + " w-full"}
              disabled={unset}
              value={unset ? "" : automatic?.selected ? "automatic" : language}
              onChange={
                /** Remaps the format picture to the selected locale. @param event - Browser control event. @returns Nothing. */ (
                  event,
                ) => {
                  const selected = event.currentTarget.value;
                  const isAutomatic = selected === "automatic";
                  const target = isAutomatic ? (automatic?.language ?? language) : Number(selected);
                  automatic?.onChange(isAutomatic);
                  setEdit({
                    language: target,
                    code: numbers.Translate(code, language, target, category),
                  });
                }
              }
            >
              {unset && <option value="" hidden />}
              {automatic && <option value="automatic">Automatic</option>}
              {!locales.some(
                /** Keeps the active locale available in the list. @param entry - Original row data. @returns Whether a locale matches. */ ({
                  id,
                }) => id === language,
              ) && <option value={language}>{language}</option>}
              {locales.map(
                /** Projects each supported locale name. @param entry - Original row data. @returns Locale option. */ ({
                  id,
                  name,
                }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ),
              )}
            </select>
          </label>
          <output
            aria-label="Preview"
            className="block min-h-9 overflow-auto rounded border border-slate-200 bg-white px-2 py-2 text-right text-sm"
            style={{
              color: previewColor(description?.color),
            }}
          >
            {description?.preview}
          </output>
        </div>
      </div>
      <fieldset
        disabled={unset}
        className="grid min-w-0 grid-cols-1 gap-2 rounded border border-slate-200 p-3 text-sm @min-[30rem]:grid-cols-2"
      >
        <legend className="px-1 font-medium">Options</legend>
        <DigitField
          label={type === T.FRACTION ? "Denominator places" : "Decimal places"}
          value={description?.precision ?? 0}
          max={type === T.FRACTION ? 8 : 20}
          disabled={!usable}
          change={
            /** Rebuilds the draft with the selected precision. @param precision - Source value. @returns Nothing. */ (
              precision,
            ) => change({ precision })
          }
        />
        <DigitField
          label="Leading zeroes"
          value={description?.leadingZeros ?? 1}
          max={20}
          disabled={!usable || type === T.TIME}
          change={
            /** Rebuilds the draft with the selected leading zero count. @param leadingZeros - Source value. @returns Nothing. */ (
              leadingZeros,
            ) => change({ leadingZeros })
          }
        />
        <label>
          <input
            type="checkbox"
            checked={description?.red ?? false}
            disabled={!usable}
            onChange={
              /** Regenerates the draft with its grouping flag. @param event - Browser control event. @returns Nothing. */ (
                event,
              ) => change({ red: event.currentTarget.checked })
            }
          />{" "}
          Negative numbers red
        </label>
        <label>
          <input
            type="checkbox"
            checked={description?.grouped ?? false}
            disabled={!usable || type === T.TIME || description?.spellOut}
            onChange={
              /** Regenerates the draft with its negative color flag. @param event - Browser control event. @returns Nothing. */ (
                event,
              ) => change({ grouped: event.currentTarget.checked })
            }
          />{" "}
          {type === T.SCIENTIFIC ? "Engineering notation" : "Thousands separator"}
        </label>
      </fieldset>
      <fieldset className="min-w-0 rounded border border-slate-200 p-3 text-sm">
        <legend className="px-1 font-medium">Format Code</legend>
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={formatCode}
            data-format-code=""
            className={fieldClass + " w-full font-mono @min-[20rem]:w-auto @min-[20rem]:flex-1"}
            aria-label="Format Code"
            value={code}
            aria-invalid={!!edit && !description}
            onChange={
              /** Stages the user's draft picture. @param event - Browser control event. @returns Nothing. */ (
                event,
              ) => setEdit({ ...edit, language, code: event.currentTarget.value })
            }
          />
          <button
            type="button"
            className={actionClass}
            title="Add"
            aria-label="Add"
            disabled={!addSensitive}
            onClick={addFormat}
          >
            <AddIcon />
          </button>
          <button
            type="button"
            className={actionClass}
            title="Edit Comment"
            aria-label="Edit Comment"
            disabled={!addSensitive && !userDefined}
            onClick={
              /** Toggles the comment editor, committing on blur. @returns Nothing. */
              () => {
                if (commentEditor) formatCode.current?.focus();
                else setCommentEditor({ key: entry, value: comment });
              }
            }
            onMouseDown={
              /** Lets the comment toggle receive clicks before the input loses focus. @param event - Button event. @returns Nothing. */
              (event) => {
                if (commentEditor) event.preventDefault();
              }
            }
          >
            <CommentIcon />
          </button>
          <button
            type="button"
            className={actionClass}
            title="Remove"
            aria-label="Remove"
            disabled={!userDefined}
            onClick={removeFormat}
          >
            <RemoveIcon />
          </button>
        </div>
        {commentEditor ? (
          <input
            type="text"
            className={fieldClass + " mt-2 w-full"}
            aria-label="Comment"
            autoFocus
            value={commentEditor.value}
            onChange={
              /** Retains the typed annotation until the source editor loses focus. @param event - Browser control event. @returns Nothing. */
              (event) => setCommentEditor({ ...commentEditor, value: event.currentTarget.value })
            }
            onBlur={finishComment}
            onKeyDown={
              /** Accepts a comment without submitting the containing dialog. @param event - Browser control event. @returns Nothing. */
              (event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  event.currentTarget.blur();
                  formatCode.current?.focus();
                }
              }
            }
          />
        ) : (
          comment && <p className="mt-2 wrap-anywhere text-slate-600">{comment}</p>
        )}
      </fieldset>
    </div>
  );
}

/** Shows one native bounded number format option. @param props - Field and option binding. @param props.label - Visible name. @param props.value - Current value. @param props.max - Maximum digit count. @param props.disabled - Source admission. @param props.change - Writes a digit count. @returns Labeled spin control. */
function DigitField({
  label,
  value,
  max,
  disabled,
  change,
}: {
  readonly label: string;
  readonly value: number;
  readonly max: number;
  readonly disabled: boolean;
  readonly change: (value: number) => void;
}): React.JSX.Element {
  return (
    <label className="flex flex-wrap items-center justify-between gap-1">
      {label}
      <input
        type="number"
        className={fieldClass + " w-20"}
        min={0}
        max={max}
        value={value}
        disabled={disabled}
        onChange={
          /** Applies a supported digit count. @param event - Browser control event. @returns Nothing. */ (
            event,
          ) => {
            const next = event.currentTarget.valueAsNumber;
            if (Number.isInteger(next) && next >= 0 && next <= max) change(next);
          }
        }
      />
    </label>
  );
}
