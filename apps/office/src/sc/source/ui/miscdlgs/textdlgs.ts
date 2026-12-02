/** @fileoverview Calc character dialog input and native EditEngine item exchange. */
import * as EE from "../../../../editeng/inc/eeitem";
import { SfxItemState, type SfxItemSet } from "../../../../svl/source/items/itemset";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { ASIAN, COMPLEX, LATIN } from "../../../../offapi/com/sun/star/i18n/ScriptType";

/** Native non-drawing Calc Character pages. */
export const characterPages = [
  ["font", "Font"],
  ["fonteffects", "Font Effects"],
  ["position", "Position"],
] as const;

/** The native script item groups for SvxCharNamePage in EditEngine. */
export const editFontGroups = [
  {
    name: "Western",
    script: LATIN,
    font: EE.EE_CHAR_FONTINFO,
    height: EE.EE_CHAR_FONTHEIGHT,
    weight: EE.EE_CHAR_WEIGHT,
    posture: EE.EE_CHAR_ITALIC,
    language: EE.EE_CHAR_LANGUAGE,
  },
  {
    name: "Asian",
    script: ASIAN,
    font: EE.EE_CHAR_FONTINFO_CJK,
    height: EE.EE_CHAR_FONTHEIGHT_CJK,
    weight: EE.EE_CHAR_WEIGHT_CJK,
    posture: EE.EE_CHAR_ITALIC_CJK,
    language: EE.EE_CHAR_LANGUAGE_CJK,
  },
  {
    name: "Complex",
    script: COMPLEX,
    font: EE.EE_CHAR_FONTINFO_CTL,
    height: EE.EE_CHAR_FONTHEIGHT_CTL,
    weight: EE.EE_CHAR_WEIGHT_CTL,
    posture: EE.EE_CHAR_ITALIC_CTL,
    language: EE.EE_CHAR_LANGUAGE_CTL,
  },
] as const;

/** Original cell edit Font Effects controls, where Case Map is disabled. */
export const editFontEffects = {
  underline: EE.EE_CHAR_UNDERLINE,
  overline: EE.EE_CHAR_OVERLINE,
  strikeout: EE.EE_CHAR_STRIKEOUT,
  relief: EE.EE_CHAR_RELIEF,
  emphasis: EE.EE_CHAR_EMPHASISMARK,
  color: EE.EE_CHAR_COLOR,
  outline: EE.EE_CHAR_OUTLINE,
  shadow: EE.EE_CHAR_SHADOW,
  words: EE.EE_CHAR_WLM,
} as const;

const positionItems = [
  EE.EE_CHAR_ESCAPEMENT,
  EE.EE_CHAR_FONTWIDTH,
  EE.EE_CHAR_KERNING,
  EE.EE_CHAR_PAIRKERNING,
  EE.EE_CHAR_OPTICALSIZING,
];
const nameItems = editFontGroups.flatMap(
  /** Lists the page's original Which IDs. @param group - Native script group. @returns Item IDs. */
  ({ font, height, weight, posture, language }) => [font, height, weight, posture, language],
);
const pageItems = [nameItems, Object.values(editFontEffects), positionItems];

/** Owns the original ScCharDlg selection input and sparse native tab output. */
export class ScCharDlg {
  readonly output: SfxItemSet;

  /** Creates the non-drawing Character dialog and its initial native page. @param items - Transferred edit selection attributes. @param sample - Selected display text. @param effects - Open Font Effects first. @returns Dialog model. */
  constructor(
    readonly items: SfxItemSet,
    readonly sample: string,
    readonly effects: boolean,
  ) {
    this.output = items.Clone(false);
  }

  /** Queries staged or original items while retaining a mixed selection. @param which - EditEngine Which ID. @returns Uniform value or undefined. */
  GetItem<T extends SfxPoolItem>(which: number): T | undefined {
    return (this.output.GetItemIfSet(which, false) ??
      (this.items.GetItemState(which) >= SfxItemState.DEFAULT
        ? this.items.Get(which)
        : undefined)) as T | undefined;
  }

  /** Reads a concrete EditEngine pool default. @param which - EditEngine Which ID. @returns Borrowed default. */
  GetDefaultItem<T extends SfxPoolItem>(which: number): T {
    return this.items.GetPool().GetUserOrPoolDefaultItem(which) as T;
  }

  /** Stores only actual changes, including explicit values over a mixed selection. @param items - Transferred page items. @returns Nothing. */
  Stage(items: readonly SfxPoolItem[]): void {
    for (const item of items) {
      const which = item.Which();
      if (
        this.items.GetItemState(which) >= SfxItemState.DEFAULT &&
        item.equals(this.items.Get(which))
      ) {
        this.output.ClearItem(which);
        item.Dispose();
      } else this.output.Put(item, true);
    }
  }

  /** Restores one page to the values from dialog entry. @param page - Source page index. @returns Nothing. */
  Reset(page: number): void {
    for (const which of pageItems[page] ?? []) this.output.ClearItem(which);
  }

  /** Releases the staged and original attribute owners. @returns Nothing. */
  Dispose(): void {
    this.output.Dispose();
    this.items.Dispose();
  }
}
