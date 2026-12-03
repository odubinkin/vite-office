/** @fileoverview Original four-step case rotation used by the native worksheet shell. */
import { TransliterationFlags as Mode } from "../../../i18nutil/inc/transliteration";

const modes = [
  Mode.TITLE_CASE,
  Mode.SENTENCE_CASE,
  Mode.LOWERCASE_UPPERCASE,
  Mode.UPPERCASE_LOWERCASE,
] as const;

/** Original per-shell Shift+F3 state. */
export class RotateTransliteration {
  private counter = 0;

  /** Advances the original sequence independently of the selected text. @returns Next source mode. */
  getNextMode(): Mode {
    const mode = modes[this.counter] ?? Mode.UPPERCASE_LOWERCASE;
    this.counter = (this.counter + 1) % modes.length;
    return mode;
  }
}
