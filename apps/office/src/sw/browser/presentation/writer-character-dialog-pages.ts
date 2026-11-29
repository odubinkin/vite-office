/** @fileoverview Native Character tab IDs, item assignments and Position values shared by direct and style editors. */
import type { SfxItemSet } from "../../../svl/source/items/itemset";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import * as EE from "../../../editeng/inc/eeitem";
import * as SW from "../../inc/hintids";
import {
  DFLT_ESC_AUTO_SUB,
  DFLT_ESC_AUTO_SUPER,
  DFLT_ESC_PROP,
  DFLT_ESC_SUB,
  DFLT_ESC_SUPER,
  type SvxEscapementItem,
} from "../../../editeng/inc/escapementitem";
import { SvxEscapement } from "../../../editeng/inc/svxenum";
import type { FontLineStyle } from "../../../tools/inc/fontenum";

export const annotationCharTabs = [
  ["font", "Font"],
  ["fonteffects", "Font Effects"],
  ["position", "Position"],
  ["background", "Background"],
] as const;

export const characterItems = {
  annotation: {
    family: EE.EE_CHAR_FONTINFO,
    size: EE.EE_CHAR_FONTHEIGHT,
    weight: EE.EE_CHAR_WEIGHT,
    posture: EE.EE_CHAR_ITALIC,
    underline: EE.EE_CHAR_UNDERLINE,
    overline: EE.EE_CHAR_OVERLINE,
    strike: EE.EE_CHAR_STRIKEOUT,
    wordMode: EE.EE_CHAR_WLM,
    emphasis: EE.EE_CHAR_EMPHASISMARK,
    caseMap: EE.EE_CHAR_CASEMAP,
    outline: EE.EE_CHAR_OUTLINE,
    shadow: EE.EE_CHAR_SHADOW,
    relief: EE.EE_CHAR_RELIEF,
    position: EE.EE_CHAR_ESCAPEMENT,
    spacing: EE.EE_CHAR_KERNING,
    scaleWidth: EE.EE_CHAR_FONTWIDTH,
    opticalSizing: EE.EE_CHAR_OPTICALSIZING,
    pairKerning: EE.EE_CHAR_PAIRKERNING,
    color: EE.EE_CHAR_COLOR,
    background: EE.EE_CHAR_BKGCOLOR,
  },
  standard: {
    family: SW.RES_CHRATR_FONT,
    size: SW.RES_CHRATR_FONTSIZE,
    weight: SW.RES_CHRATR_WEIGHT,
    posture: SW.RES_CHRATR_POSTURE,
    underline: SW.RES_CHRATR_UNDERLINE,
    overline: SW.RES_CHRATR_OVERLINE,
    strike: SW.RES_CHRATR_CROSSEDOUT,
    wordMode: SW.RES_CHRATR_WORDLINEMODE,
    emphasis: SW.RES_CHRATR_EMPHASIS_MARK,
    caseMap: SW.RES_CHRATR_CASEMAP,
    outline: SW.RES_CHRATR_CONTOUR,
    shadow: SW.RES_CHRATR_SHADOWED,
    relief: SW.RES_CHRATR_RELIEF,
    position: SW.RES_CHRATR_ESCAPEMENT,
    spacing: SW.RES_CHRATR_KERNING,
    scaleWidth: SW.RES_CHRATR_SCALEW,
    opticalSizing: SW.RES_CHRATR_OPTICAL_SIZING,
    pairKerning: SW.RES_CHRATR_AUTOKERN,
    color: SW.RES_CHRATR_COLOR,
    background: SW.RES_CHRATR_BACKGROUND,
  },
} as const;

/** Restores or changes the scale displayed by the native percentage spin control. @param scale - Item value in percent. @returns Percentage within the original spin control limits. */
export function displayCharacterScale(scale: number): number {
  return Math.min(999, Math.max(1, scale));
}

export const scriptDirections = [
  [SvxEscapement.Superscript, "superscript", "Superscript"],
  [SvxEscapement.Off, "normal", "Normal"],
  [SvxEscapement.Subscript, "subscript", "Subscript"],
] as const;

/** The manual value and proportional size for one native script direction. */
export interface ScriptSize {
  readonly offset: number;
  readonly height: number;
}

/** Restores the native Position controls from an optional uniform item. @param item - Native escapement. @returns Initial direction, automatic mode and spin values. */
export function initialPosition(item: SvxEscapementItem | undefined) {
  const offset = item?.GetEsc() ?? 0;
  const height = item?.GetProportionalHeight() ?? 100;
  const direction = item?.GetEscapement();
  const automatic = offset === 0 || offset === DFLT_ESC_AUTO_SUPER || offset === DFLT_ESC_AUTO_SUB;
  const absoluteOffset =
    offset === DFLT_ESC_AUTO_SUPER || offset === DFLT_ESC_AUTO_SUB
      ? Math.max(1, Math.trunc((offset > 0 ? 0.8 : 0.2) * (100 - height)))
      : Math.abs(offset);
  const upper: ScriptSize =
    direction === SvxEscapement.Superscript
      ? { offset: absoluteOffset, height }
      : { offset: DFLT_ESC_SUPER, height: DFLT_ESC_PROP };
  const lower: ScriptSize =
    direction === SvxEscapement.Subscript
      ? { offset: absoluteOffset, height }
      : { offset: -DFLT_ESC_SUB, height: DFLT_ESC_PROP };
  return { direction, automatic, upper, lower };
}

export const fontPaintChecks = ["outline", "shadow"] as const;
export const characterLines = ["overline", "underline"] as const;
/** Decoration item identities on the Font Effects tab. */
export type CharacterLine = (typeof characterLines)[number];
/** Pending changes from one line selector and its color palette. */
export interface CharacterLineChange {
  readonly style?: FontLineStyle;
  readonly color?: string;
}

/** Common style organizer page followed by the represented Writer Character template pages. */
export type WriterCharacterStylePage =
  "organizer" | (typeof annotationCharTabs)[number][0] | "borders";

/** Native item scopes used by Reset and Reset to Parent on the represented Character template tabs. */
export const writerCharacterStylePageItems: Readonly<
  Record<WriterCharacterStylePage, readonly number[]>
> = {
  organizer: [],
  font: [SW.RES_CHRATR_FONT, SW.RES_CHRATR_FONTSIZE, SW.RES_CHRATR_WEIGHT, SW.RES_CHRATR_POSTURE],
  fonteffects: [
    SW.RES_CHRATR_COLOR,
    SW.RES_CHRATR_UNDERLINE,
    SW.RES_CHRATR_OVERLINE,
    SW.RES_CHRATR_CROSSEDOUT,
    SW.RES_CHRATR_WORDLINEMODE,
    SW.RES_CHRATR_EMPHASIS_MARK,
    SW.RES_CHRATR_CASEMAP,
    SW.RES_CHRATR_CONTOUR,
    SW.RES_CHRATR_SHADOWED,
    SW.RES_CHRATR_RELIEF,
    SW.RES_CHRATR_NOHYPHEN,
  ],
  position: [
    SW.RES_CHRATR_ESCAPEMENT,
    SW.RES_CHRATR_KERNING,
    SW.RES_CHRATR_SCALEW,
    SW.RES_CHRATR_ROTATE,
    SW.RES_CHRATR_AUTOKERN,
    SW.RES_CHRATR_OPTICAL_SIZING,
  ],
  background: [SW.RES_CHRATR_BACKGROUND, SW.RES_CHRATR_HIGHLIGHT],
  borders: [SW.RES_CHRATR_BOX, SW.RES_CHRATR_SHADOW],
};

/** Browser bindings for the Native character style organizer and page exchange. */
export interface WriterCharacterStyleBinding {
  readonly title: string;
  readonly organizer: React.ReactNode;
  readonly exchange: (
    action: "apply" | "accept" | "reset" | "inherit" | "parent",
    page: WriterCharacterStylePage,
    output: SfxItemSet,
    parent?: string,
  ) => boolean;
  readonly finish: () => void;
}

/** Common inputs and completion for the browser Character dialog. */
export type WriterCharacterDialogProps = Readonly<{
  input: SfxItemSet;
  embedded?: {
    readonly page: WriterCharacterStylePage;
    readonly collect: React.Ref<(form: HTMLFormElement) => SfxItemSet>;
  };
  mode: "annotation" | "standard";
  unit: FieldUnit;
  initialPage?: string | undefined;
  onCancel: () => void;
  onSubmit: (output: SfxItemSet) => void;
  style?: WriterCharacterStyleBinding;
}>;
