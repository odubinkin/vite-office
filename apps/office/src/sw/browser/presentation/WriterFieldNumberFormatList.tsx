/** @fileoverview Native field-format list with its final Define Number Format row. */
import { useRef, useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { WriterFormatNumberDialog } from "./WriterFormatNumberDialog";
import { type SwFieldNumberFormats } from "../../source/uibase/utlui/numfmtlb";

const define = "define";

/** Displays a field format list and opens its native subordinate number-format dialog. @param props - List choices, current format and edit action. @returns Number format selector. */
export function WriterFieldNumberFormatList({
  formats,
  automatic,
  onChange,
}: Readonly<{
  formats: SwFieldNumberFormats;
  automatic: boolean;
  onChange: (format: number | null, automatic: boolean) => void;
}>): React.JSX.Element {
  const local = useBrowserLocalization();
  const [showDefinition, setShowDefinition] = useState(false);
  const list = useRef<HTMLSelectElement>(null);
  return (
    <>
      <label className="grid min-w-0 gap-1">
        Format
        <select
          ref={list}
          className="min-w-0 rounded border border-slate-300 bg-white px-2 py-1"
          size={6}
          value={showDefinition || formats.selected === null ? "" : formats.selected}
          onChange={
            /** Opens the native definition row or selects an existing format. @param event - Selection change. @returns Nothing. */ (
              event,
            ) => {
              const value = event.currentTarget.value;
              if (value === define) setShowDefinition(true);
              else if (value) onChange(Number(value), automatic);
            }
          }
        >
          <option value="" hidden />
          {formats.choices.map(
            /** Maps a preview to its document format key. @param entry - Key and display text. @returns Format option. */ ([
              key,
              label,
            ]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ),
          )}
          <option value={define}>
            {local.GetText("writer.number-format.define", "Additional formats…")}
          </option>
        </select>
      </label>
      {showDefinition && (
        <WriterFormatNumberDialog
          input={formats.input}
          invoker={list}
          automaticLanguage={automatic}
          onClose={
            /** Applies the native modal result and returns focus to the field list. @param format - Changed key or no output. @param language - Automatic-language flag. @returns Nothing. */ (
              format,
              language,
            ) => {
              setShowDefinition(false);
              onChange(format ?? null, language);
            }
          }
        />
      )}
    </>
  );
}
