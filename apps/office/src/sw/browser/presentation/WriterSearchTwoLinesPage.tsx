/** @fileoverview Browser binding of the native SvxCharTwoLinesPage in Writer Search Format. */
import { useImperativeHandle, useRef, useState, type Ref } from "react";
import { SvxTwoLinesItem } from "../../../editeng/inc/twolinesitem";
import { RES_CHRATR_TWO_LINES } from "../../inc/hintids";
import {
  SpecialCharacterDialog,
  type CharacterDialogLabel,
} from "../../../svx/browser/dialog/SpecialCharacterDialog";

/** Leading or trailing enclosure list. */
type Side = "start" | "end";

const brackets = {
  start: [0, 40, 91, 60, 123],
  end: [0, 41, 93, 62, 125],
} as const;

/** Reports the double-line page's native item at the dialog boundary. */
export interface WriterSearchTwoLinesPageHandle {
  GetItem(): SvxTwoLinesItem | undefined;
  Reset(): void;
}

/** Shows the native double-lined and enclosing-character groups. @param props - Initial item, font, formatting output and localized labels. @returns Asian Layout controls. */
export function WriterSearchTwoLinesPage({
  ref,
  initial,
  family,
  label,
}: Readonly<{
  ref: Ref<WriterSearchTwoLinesPageHandle>;
  initial: SvxTwoLinesItem;
  family: string;
  label: CharacterDialogLabel;
}>): React.JSX.Element {
  const [enabled, setEnabled] = useState(initial.GetValue());
  const [start, setStart] = useState(initial.GetValue() ? initial.GetStartBracket() : 0);
  const [end, setEnd] = useState(initial.GetValue() ? initial.GetEndBracket() : 0);
  const [custom, setCustom] = useState<Side>();
  const [choices, setChoices] = useState<Readonly<Record<Side, readonly number[]>>>({
    start: initial.GetValue() && initial.GetStartBracket() ? [initial.GetStartBracket()] : [],
    end: initial.GetValue() && initial.GetEndBracket() ? [initial.GetEndBracket()] : [],
  });
  const initialSelect = useRef<HTMLSelectElement>(null);
  const finalSelect = useRef<HTMLSelectElement>(null);

  useImperativeHandle(
    ref,
    /** Provides the same item delta and reset entry points as the source page. @returns Page handle. */
    () => ({
      /** Normalizes disabled bracket values and compares against the original criterion. @returns Updated native item. */
      GetItem() {
        if (
          enabled === initial.GetValue() &&
          (!enabled || (start === initial.GetStartBracket() && end === initial.GetEndBracket()))
        )
          return undefined;
        return new SvxTwoLinesItem(
          enabled,
          enabled ? start : 0,
          enabled ? end : 0,
          RES_CHRATR_TWO_LINES,
        );
      },
      /** Restores the original value, retaining inactive bracket rows like the source. @returns Nothing. */
      Reset() {
        setEnabled(initial.GetValue());
        if (initial.GetValue()) {
          setStart(initial.GetStartBracket());
          setEnd(initial.GetEndBracket());
        }
      },
    }),
    [enabled, start, end, initial],
  );

  /** Displays one of the two source enclosure lists. @param side - Bracket position. @returns Labeled whitelist plus the character picker entry. */
  function bracket(side: Side): React.JSX.Element {
    const first = side === "start";
    return (
      <label className="grid gap-1 text-sm">
        {first
          ? label("initial-character", "Initial character")
          : label("final-character", "Final character")}
        <select
          ref={first ? initialSelect : finalSelect}
          className="rounded border border-slate-400 p-1"
          value={first ? start : end}
          onChange={
            /** Stages an enclosure or opens the special-character dialog. @param event - Source selector change. @returns Nothing. */
            (event) => {
              const code = Number(event.currentTarget.value);
              if (code === -1) setCustom(side);
              else (first ? setStart : setEnd)(code);
            }
          }
        >
          {[...brackets[side]].map(
            /** Renders the pinned predefined row. @param code - Bracket value. @returns Row. */
            (code) => (
              <option key={code} value={code}>
                {code === 0 ? label("no-bracket", "(None)") : String.fromCharCode(code)}
              </option>
            ),
          )}
          <option value="-1">{label("other-characters", "Other Characters...")}</option>
          {choices[side]
            .filter(
              /** Leaves predefined characters at their original positions. @param code - Appended character. @returns Whether it is a custom row. */
              (code) =>
                !brackets[side].some(
                  /** Tests membership in the original bracket list. @param preset - Native row. @returns Whether the code matches. */
                  (preset) => preset === code,
                ),
            )
            .map(
              /** Renders the appended native custom row. @param code - UTF-16 unit. @returns Row. */
              (code) => (
                <option key={code} value={code}>
                  {String.fromCharCode(code)}
                </option>
              ),
            )}
        </select>
      </label>
    );
  }

  const sample = label("double-lined-preview", "Double-lined");
  const split = Math.ceil(sample.length / 2);
  return (
    <>
      <div inert={custom !== undefined} className="grid gap-2">
        <fieldset className="rounded border border-slate-200 p-2">
          <legend className="text-sm">{label("double-lined", "Double-lined")}</legend>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={enabled}
              onChange={
                /** Toggles double lines. @param event - Checkbox change. @returns Nothing. */ (
                  event,
                ) => setEnabled(event.currentTarget.checked)
              }
            />
            {label("write-double-lines", "Write in double lines")}
          </label>
        </fieldset>
        <fieldset
          disabled={!enabled}
          className="grid grid-cols-2 gap-2 rounded border border-slate-200 p-2"
        >
          <legend className="text-sm">
            {label("enclosing-characters", "Enclosing Characters")}
          </legend>
          {bracket("start")}
          {bracket("end")}
        </fieldset>
        <output className="flex min-h-12 items-center justify-center gap-1 rounded border border-slate-200">
          {enabled ? (
            <>
              <span>{start ? String.fromCharCode(start) : ""}</span>
              <span className="grid text-xs leading-none">
                <span>{sample.slice(0, split)}</span>
                <span>{sample.slice(split)}</span>
              </span>
              <span>{end ? String.fromCharCode(end) : ""}</span>
            </>
          ) : (
            sample
          )}
        </output>
      </div>
      {custom === undefined ? null : (
        <SpecialCharacterDialog
          family={family}
          label={label}
          close={
            /** Appends the UTF-16 bracket and restores focus to its source list. @param choice - Selected character and font. @returns Nothing. */
            (choice) => {
              const code = choice?.character.codePointAt(0);
              if (code !== undefined) {
                const unit = code & 0xffff;
                if (unit !== 0)
                  setChoices(
                    /** Retains each appended character once. @param previous - Existing list rows. @returns Updated rows. */
                    (previous) => ({
                      ...previous,
                      [custom]: [...new Set([...previous[custom], unit])],
                    }),
                  );
                (custom === "start" ? setStart : setEnd)(unit);
              }
              setCustom(undefined);
              queueMicrotask(
                /** Focuses the invoking bracket list. @returns Nothing. */
                () => (custom === "start" ? initialSelect : finalSelect).current?.focus(),
              );
            }
          }
        />
      )}
    </>
  );
}
