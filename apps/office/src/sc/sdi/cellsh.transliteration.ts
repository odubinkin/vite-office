/** @fileoverview Original Calc CellShell and EditShell transliteration SDI slots. */
import { TransliterationFlags as Mode } from "../../i18nutil/inc/transliteration";
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import { IsChangeCaseMapEnabled } from "../../svl/source/config/cjkoptions";

const slots = [
  [10912, "ChangeCaseToUpper", "UPPERCASE", Mode.LOWERCASE_UPPERCASE],
  [10913, "ChangeCaseToLower", "lowercase", Mode.UPPERCASE_LOWERCASE],
  [11102, "ChangeCaseToSentenceCase", "Sentence case", Mode.SENTENCE_CASE],
  [11103, "ChangeCaseToTitleCase", "Capitalize Every Word", Mode.TITLE_CASE],
  [11104, "ChangeCaseToToggleCase", "tOGGLE cASE", Mode.TOGGLE_CASE],
  [10914, "ChangeCaseToHalfWidth", "Half-width", Mode.FULLWIDTH_HALFWIDTH],
  [10915, "ChangeCaseToFullWidth", "Full-width", Mode.HALFWIDTH_FULLWIDTH],
  [10916, "ChangeCaseToHiragana", "Hiragana", Mode.KATAKANA_HIRAGANA],
  [10917, "ChangeCaseToKatakana", "Katakana", Mode.HIRAGANA_KATAKANA],
] as const;

/** Target shared by the stacked native cell and text editing shells. */
export interface CalcTransliterationCommandTarget {
  CanTransliterateText(inEdit: boolean): boolean;
  TransliterateText(mode: Mode): boolean;
  RotateCase(): boolean;
}

/** Creates the original commands with edit-shell precedence and worksheet-only cycle mode. @returns Slot bindings. */
export function createCalcTransliterationSlots(): SfxSlotDefinition<CalcTransliterationCommandTarget>[] {
  const direct = slots.map(
    /** Binds a source transliteration mode and its CJK feature state. @param slot - Original source slot. @returns Dispatcher definition. */
    ([
      slotId,
      command,
      label,
      mode,
    ]: (typeof slots)[number]): SfxSlotDefinition<CalcTransliterationCommandTarget> => ({
      commandUrl: ".uno:" + command,
      slotId,
      label,
      capabilityId: "CAP-5bd37d15-af7f-47db-b7bb-6da778f50bee",
      getState:
        /** Checks editability and the source CJK feature state. @param target - Active Calc target. @returns Slot state. */
        (target) => ({
          enabled:
            (!(slotId >= 10914 && slotId <= 10917) || IsChangeCaseMapEnabled()) &&
            target.CanTransliterateText(true),
        }),
      execute:
        /** Dispatches to the source edit or worksheet shell. @param target - Calc target. @returns Whether applied. */
        (target) => target.TransliterateText(mode),
    }),
  );
  return [
    ...direct,
    {
      commandUrl: ".uno:ChangeCaseRotateCase",
      slotId: 11105,
      label: "Cycle Case",
      capabilityId: "CAP-5bd37d15-af7f-47db-b7bb-6da778f50bee",
      shortcuts: ["Shift+F3"],
      getState:
        /** Cycle is inherited from the underlying CellShell even while editing. @param target - Active Calc target. @returns Slot state. */
        (target) => ({ enabled: target.CanTransliterateText(false) }),
      execute:
        /** Runs the original worksheet case cycle. @param target - Calc target. @returns Whether applied. */
        (target) => target.RotateCase(),
    },
  ];
}
