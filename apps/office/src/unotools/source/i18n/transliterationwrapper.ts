/** @fileoverview Source TransliterationWrapper for native comparison and text transformation. */
import type { Sequence } from "../../../cppu/inc/com/sun/star/uno/Sequence";
import { Exception } from "../../../cppu/inc/com/sun/star/uno/Exception";
import { LANGUAGE_NONE, LANGUAGE_SYSTEM } from "../../../i18nlangtag/inc/lang";
import { convertLanguageToLocale } from "../../../i18nlangtag/source/isolang/mslangid";
import { Transliteration_caseignore } from "../../../i18npool/source/transliteration/transliteration_caseignore";
import {
  Transliteration_l2u,
  Transliteration_sentencecase,
  Transliteration_titlecase,
  Transliteration_togglecase,
  Transliteration_u2l,
} from "../../../i18npool/source/transliteration/transliteration_body";
import { halfwidthToFullwidth } from "../../../i18npool/source/transliteration/halfwidthToFullwidth";
import { fullwidthToHalfwidth } from "../../../i18npool/source/transliteration/fullwidthToHalfwidth";
import { hiraganaToKatakana } from "../../../i18npool/source/transliteration/hiraganaToKatakana";
import { katakanaToHiragana } from "../../../i18npool/source/transliteration/katakanaToHiragana";
import type { transliteration_commonclass } from "../../../i18npool/source/transliteration/transliteration_commonclass";
import { TransliterationFlags } from "../../../i18nutil/inc/transliteration";
import { TransliterationModules } from "../../../offapi/com/sun/star/i18n/TransliterationModules";
import { OUString, type OUStringConstReference } from "../../../sal/inc/rtl/ustring";

/** Original single-module dispatch from the transliteration service's module and implementation names. */
const modules = new Map<number, new () => transliteration_commonclass>([
  [TransliterationFlags.IGNORE_CASE, Transliteration_caseignore],
  // TransliterationImpl routes combined case/width comparisons through caseignore.
  [
    TransliterationFlags.IGNORE_CASE | TransliterationFlags.IGNORE_WIDTH,
    Transliteration_caseignore,
  ],
  [TransliterationFlags.LOWERCASE_UPPERCASE, Transliteration_l2u],
  [TransliterationFlags.UPPERCASE_LOWERCASE, Transliteration_u2l],
  [TransliterationFlags.SENTENCE_CASE, Transliteration_sentencecase],
  [TransliterationFlags.TITLE_CASE, Transliteration_titlecase],
  [TransliterationFlags.TOGGLE_CASE, Transliteration_togglecase],
  [TransliterationFlags.HALFWIDTH_FULLWIDTH, halfwidthToFullwidth],
  [TransliterationFlags.FULLWIDTH_HALFWIDTH, fullwidthToHalfwidth],
  [TransliterationFlags.HIRAGANA_KATAKANA, hiraganaToKatakana],
  [TransliterationFlags.KATAKANA_HIRAGANA, katakanaToHiragana],
]);

/** Source wrapper for case comparison and single-mode text transformations. */
export class TransliterationWrapper {
  private readonly trans: transliteration_commonclass;
  private language = LANGUAGE_SYSTEM;
  private firstCall = true;

  /** Creates the source wrapper for a represented single mode. @param type - Source mode. @returns Constructed instance. */
  constructor(private readonly type: TransliterationFlags) {
    const Module = modules.get(type);
    if (!Module)
      throw new Error("TransliterationWrapper mode is outside the represented module set");
    this.trans = new Module();
  }

  /** Returns the source module mode. @returns Mode. */
  getType(): TransliterationFlags {
    return this.type;
  }

  /** Source language-sensitive mode query. @returns Whether mode depends on language. */
  needLanguageForTheMode(): boolean {
    return (
      this.type === TransliterationFlags.IGNORE_CASE ||
      this.type === TransliterationFlags.LOWERCASE_UPPERCASE ||
      this.type === TransliterationFlags.UPPERCASE_LOWERCASE ||
      this.loadsByImplName()
    );
  }

  /** Identifies the original named modes, which only load their locale on the first call. @returns Whether loaded by name. */
  private loadsByImplName(): boolean {
    return (
      this.type === TransliterationFlags.SENTENCE_CASE ||
      this.type === TransliterationFlags.TITLE_CASE ||
      this.type === TransliterationFlags.TOGGLE_CASE
    );
  }

  /** Loads the native module with the current source language. @returns Nothing. */
  private loadModuleImpl(): void {
    const locale = convertLanguageToLocale(this.language, false);
    try {
      this.trans.loadModule(this.type as TransliterationModules, locale);
    } catch (error) {
      if (!(error instanceof Exception)) throw error;
    } finally {
      locale.dispose();
      this.firstCall = false;
    }
  }

  /** Source first-call and language-change reload rules.  @param language - Language. @returns Nothing. */
  loadModuleIfNeeded(language: number): void {
    let load = this.firstCall;
    this.firstCall = false;
    if (this.loadsByImplName() && !load) return;
    if (this.language !== language) {
      this.language = language === LANGUAGE_NONE ? LANGUAGE_SYSTEM : language;
      if (!load) load = this.needLanguageForTheMode();
    }
    if (load) this.loadModuleImpl();
  }

  /** Forwards through the source single-module slice and translates returned offsets to absolute input indices. @param input - Original native text. @param language - Source language. @param start - First unit. @param count - Number of input units. @param offsets - Optional source offset sequence. @returns Owned converted text. */
  transliterate(
    input: OUStringConstReference,
    language: number,
    start: number,
    count: number,
    offsets: Sequence<[number]> | null = null,
  ): OUString {
    const slice = start === 0 && count === input.getLength() ? null : input.copy(start, count);
    try {
      this.loadModuleIfNeeded(language);
      const source = slice ?? input;
      if (!offsets) return this.trans.transliterateString2String(source, 0, count);
      const result = this.trans.transliterate(source, 0, count, offsets);
      if (start) for (let i = 0; i < offsets.getLength(); i++) offsets.operatorIndex(i)[0] += start;
      return result;
    } catch (error) {
      if (!(error instanceof Exception)) throw error;
      return new OUString();
    } finally {
      slice?.dispose();
    }
  }

  /** Source comparison forwards to the actual case-ignore module and catches only UNO exceptions.  @param first - First. @param pos1 - Pos1. @param count1 - Count1. @param match1 - Match1. @param second - Second. @param pos2 - Pos2. @param count2 - Count2. @param match2 - Match2. @returns The boolean result. */
  equals(
    first: OUStringConstReference,
    pos1: number,
    count1: number,
    match1: [number],
    second: OUStringConstReference,
    pos2: number,
    count2: number,
    match2: [number],
  ): boolean {
    try {
      if (this.firstCall) this.loadModuleImpl();
      return this.trans.equals(first, pos1, count1, match1, second, pos2, count2, match2);
    } catch (error) {
      if (!(error instanceof Exception)) throw error;
      return false;
    }
  }

  /** Source full-string isEqual calls equals with both complete lengths.  @param first - First. @param second - Second. @returns The boolean result. */
  isEqual(first: OUStringConstReference, second: OUStringConstReference): boolean {
    return this.equals(first, 0, first.getLength(), [0], second, 0, second.getLength(), [0]);
  }

  /** Checks a prefix using the source module's matched UTF-16 lengths. @param first - Prefix. @param second - Text. @returns Match. */
  isMatch(first: OUStringConstReference, second: OUStringConstReference): boolean {
    const match1: [number] = [0],
      match2: [number] = [0];
    this.equals(first, 0, first.getLength(), match1, second, 0, second.getLength(), match2);
    return match1[0] <= match2[0] && match1[0] === first.getLength();
  }

  /** Releases the owned native module. @returns Nothing. */
  dispose(): void {
    this.trans.dispose();
  }
}
