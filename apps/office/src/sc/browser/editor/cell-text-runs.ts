/** @fileoverview Browser text runs from actual Calc EditEngine portions. */
import * as EE from "../../../editeng/inc/eeitem";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { SvxFontHeightItem } from "../../../editeng/inc/fhgtitem";
import { SvxFontItem } from "../../../editeng/inc/fontitem";
import { COL_AUTO, type Color } from "../../../tools/inc/color";
import { SvxContourItem } from "../../../editeng/inc/contouritem";
import { SvxAutoKernItem } from "../../../editeng/inc/autokernitem";
import { SvxKerningItem } from "../../../editeng/inc/kernitem";
import { SvxCharScaleWidthItem } from "../../../editeng/inc/charscaleitem";
import { SvxEmphasisMarkItem } from "../../../editeng/inc/emphasismarkitem";
import { SvxOpticalSizingItem } from "../../../editeng/inc/opticalsizingitem";
import type { FontRelief } from "../../../vcl/inc/fntstyle";
import { MapUnit } from "../../../tools/inc/mapunit";
import { LogicToLogic } from "../../../vcl/source/outdev/map";
import { browserFontFamily } from "../../../vcl/browser/font-family";
import { getFontFamilyGeneric } from "../../../xmloff/source/style/fonthdl";
import type { EditTextObject } from "../../../editeng/inc/editobj";
import { SvxURLField, type SvxFieldItem } from "../../../editeng/inc/flditem";
import { SvxEscapementItem } from "../../../editeng/inc/escapementitem";
import { SvxCrossedOutItem } from "../../../editeng/inc/crossedoutitem";
import {
  SvxOverlineItem,
  SvxPostureItem,
  SvxShadowedItem,
  SvxCharReliefItem,
  SvxUnderlineItem,
  SvxWeightItem,
  SvxWordLineModeItem,
} from "../../../editeng/source/items/textitem";
import type { Section } from "../../../editeng/inc/section";
import type { SfxPoolItem } from "../../../svl/source/items/poolitem";
import {
  type FontItalic,
  FontEmphasisMark,
  type FontLineStyle,
  type FontStrikeout,
  type FontWeight,
} from "../../../tools/inc/fontenum";
import { browserColor } from "../../../vcl/browser/color";
import type { ScInputEditEngine } from "../../source/ui/app/inputhdl.edit";
import type { ScPatternAttr } from "../../inc/patattr";
import type { ScDocument } from "../../inc/document";
import {
  ATTR_FONT,
  ATTR_CJK_FONT,
  ATTR_CTL_FONT,
  ATTR_FONT_HEIGHT,
  ATTR_CJK_FONT_HEIGHT,
  ATTR_CTL_FONT_HEIGHT,
  ATTR_FONT_UNDERLINE,
  ATTR_FONT_OVERLINE,
  ATTR_FONT_CROSSEDOUT,
  ATTR_FONT_WEIGHT,
  ATTR_CJK_FONT_WEIGHT,
  ATTR_CTL_FONT_WEIGHT,
  ATTR_FONT_POSTURE,
  ATTR_CJK_FONT_POSTURE,
  ATTR_CTL_FONT_POSTURE,
  ATTR_FONT_CONTOUR,
  ATTR_FONT_SHADOWED,
  ATTR_FONT_RELIEF,
  ATTR_FONT_EMPHASISMARK,
  ATTR_FONT_WORDLINE,
} from "../../inc/scitems";
import { ReadCalcHyperlink, type CalcHyperlink } from "../controller/calc-hyperlink";
import { GetCellFieldValue } from "../../source/core/tool/editutil";
import { cellEscapement, type ScCellEscapement } from "./cell-escapement";

/** Original stored line style and its display color. */
export interface ScCellTextLine {
  readonly line: FontLineStyle;
  readonly color: string;
}

/** Browser values borrowed from an original native section. */
export interface ScCellRunAttributes {
  hyperlink?: CalcHyperlink;
  escapement?: ScCellEscapement;
  family?: Partial<Record<number, string | undefined>>;
  points?: Partial<Record<number, number>>;
  color?: Readonly<Color> | null;
  contour?: boolean;
  shadow?: boolean;
  relief?: FontRelief;
  emphasis?: FontEmphasisMark;
  wordMode?: boolean;
  spacing?: number;
  pairKerning?: boolean;
  width?: number;
  opticalSizing?: boolean;
  weight?: Partial<Record<number, FontWeight>>;
  italic?: Partial<Record<number, FontItalic>>;
  underline?: ScCellTextLine;
  overline?: ScCellTextLine;
  strikeout?: FontStrikeout;
}

/** Expanded character run offsets and direct character properties. */
export interface ScCellTextRun extends Readonly<ScCellRunAttributes> {
  readonly start: number;
  readonly end: number;
}

const families = [EE.EE_CHAR_FONTINFO, EE.EE_CHAR_FONTINFO_CJK, EE.EE_CHAR_FONTINFO_CTL];
const heights = [EE.EE_CHAR_FONTHEIGHT, EE.EE_CHAR_FONTHEIGHT_CJK, EE.EE_CHAR_FONTHEIGHT_CTL];
const weights = [EE.EE_CHAR_WEIGHT, EE.EE_CHAR_WEIGHT_CJK, EE.EE_CHAR_WEIGHT_CTL];
const postures = [EE.EE_CHAR_ITALIC, EE.EE_CHAR_ITALIC_CJK, EE.EE_CHAR_ITALIC_CTL];

/** Maps a pooled emphasis mark to browser glyph and position values. @param mark - Original style and position bits. @returns Inline CSS emphasis values. */
export function cellEmphasisStyle(mark: FontEmphasisMark | undefined) {
  const style = ["none", "filled dot", "open circle", "filled circle", "filled sesame"][
    (mark ?? FontEmphasisMark.NONE) & FontEmphasisMark.Style
  ];
  return {
    textEmphasisStyle: style,
    textEmphasisPosition: mark && mark & FontEmphasisMark.PosBelow ? "under right" : "over right",
  };
}

/** Tests whether a direct rich-text run needs separate special text paint. @param run - Original character run. @returns Whether it overrides a cell glyph effect. */
export function hasCellRunEffects(run: ScCellTextRun): boolean {
  return run.contour !== undefined || run.shadow !== undefined || run.relief !== undefined;
}

/** Projects explicit values while allowing absent properties to inherit from the cell. @param items - Source EditTextObject character items. @param spacingMetric - Edit pool spacing unit. @returns Browser values. */
function runAttributes(items: readonly SfxPoolItem[], spacingMetric: MapUnit): ScCellRunAttributes {
  const formats: ScCellRunAttributes = {};
  for (const item of items) {
    if (item instanceof SvxEscapementItem) {
      const value = cellEscapement(item);
      if (value.offset !== 0 || value.size !== 100) formats.escapement = value;
    } else if (item instanceof SvxFontItem) {
      const script = families.indexOf(item.Which()) + 1;
      const family = fontFamily(item);
      if (script && family !== undefined) (formats.family ??= {})[script] = family;
    } else if (item instanceof SvxFontHeightItem) {
      const script = heights.indexOf(item.Which()) + 1;
      if (script) (formats.points ??= {})[script] = (item.GetHeight() * 72) / 2540;
    } else if (item instanceof SvxColorItem && item.Which() === EE.EE_CHAR_COLOR) {
      formats.color = item.GetValue().equals(COL_AUTO) ? null : item.GetValue();
    } else if (item instanceof SvxWeightItem) {
      const script = weights.indexOf(item.Which()) + 1;
      if (script) (formats.weight ??= {})[script] = item.GetWeight();
    } else if (item instanceof SvxPostureItem) {
      const script = postures.indexOf(item.Which()) + 1;
      if (script) (formats.italic ??= {})[script] = item.GetPosture();
    } else if (item instanceof SvxUnderlineItem || item instanceof SvxOverlineItem) {
      const color = item.GetColor();
      const line = {
        line: item.GetLineStyle(),
        color: color.GetAlpha() === 255 ? browserColor(color) : "currentColor",
      };
      if (item instanceof SvxUnderlineItem) formats.underline = line;
      else formats.overline = line;
    } else if (item instanceof SvxCrossedOutItem) formats.strikeout = item.GetStrikeout();
    else if (item instanceof SvxShadowedItem) formats.shadow = item.GetValue();
    else if (item instanceof SvxContourItem) formats.contour = item.GetValue();
    else if (item instanceof SvxCharReliefItem) formats.relief = item.GetValue();
    else if (item instanceof SvxEmphasisMarkItem) formats.emphasis = item.GetEmphasisMark();
    else if (item instanceof SvxWordLineModeItem) formats.wordMode = item.GetValue();
    else if (item instanceof SvxAutoKernItem) formats.pairKerning = item.GetValue();
    else if (item instanceof SvxKerningItem)
      formats.spacing =
        Number(LogicToLogic(BigInt(item.GetValue()), spacingMetric, MapUnit.MapTwip)) / 20;
    else if (item instanceof SvxCharScaleWidthItem) formats.width = item.GetValue();
    else if (item instanceof SvxOpticalSizingItem) formats.opticalSizing = item.GetValue();
  }
  return formats;
}

/** Projects character positions into expanded cell display coordinates, including native fields. @param source - Borrowed rich text. @param doc - Field evaluation context. @param prefix - Optional literal-entry prefix in the input. @returns Formatted character portions. */
export function cellTextRuns(source: EditTextObject, doc: ScDocument, prefix = 0): ScCellTextRun[] {
  const sections: Section[] = [];
  source.GetAllSections(sections);
  const spacingMetric = source.GetPool().GetMetric(EE.EE_CHAR_KERNING);
  const portions: ScCellTextRun[] = [];
  let paragraph = 0;
  let base = prefix;
  for (const section of sections) {
    while (paragraph < section.mnParagraph) base += source.GetTextLen(paragraph++) + 1;
    const field = section.maAttributes.find(
      /** Finds a one-character EditEngine field. @param item - Section attribute. @returns Match. */
      (item) => item.Which() === EE.EE_FEATURE_FIELD,
    ) as SvxFieldItem | undefined;
    const data = field?.GetField();
    let fieldExpansion = 0;
    if (data) {
      const value = GetCellFieldValue(data, doc, [null]);
      try {
        fieldExpansion = value.getLength() - 1;
      } finally {
        value.dispose();
      }
    }
    const formats = runAttributes(section.maAttributes, spacingMetric);
    if (data instanceof SvxURLField) formats.hyperlink = ReadCalcHyperlink(data);
    if (Object.keys(formats).length && section.mnStart < section.mnEnd)
      portions.push({
        start: base + section.mnStart,
        end: base + section.mnEnd + fieldExpansion,
        ...formats,
      });
    base += fieldExpansion;
  }
  return portions;
}

/** Reads a disposable edit snapshot for the worksheet browser control. @param engine - Active rich edit binding. @param doc - Workbook field context. @returns Character portions or undefined for the scalar input view. */
export function inputTextRuns(
  engine: ScInputEditEngine | null,
  doc: ScDocument,
): ScCellTextRun[] | undefined {
  if (!engine) return undefined;
  const object = engine.CreateTextObject();
  try {
    return object ? cellTextRuns(object, doc, engine.GetInputPrefix()) : [];
  } finally {
    object?.dispose();
  }
}

/** Resolves a native font item against the browser font catalog. @param item - Actual EditEngine or cell font. @returns CSS font-family value. */
function fontFamily(item: SvxFontItem): string | undefined {
  return browserFontFamily(item.GetFamilyName(), getFontFamilyGeneric(item.GetFamily()));
}

/** Reads the active cell's inherited properties for native edit preview. @param pattern - Cell format at the edit origin. @returns Inherited run properties. */
export function cellEditTextDefaults(pattern: ScPatternAttr): ScCellRunAttributes {
  const underline = pattern.GetItem(ATTR_FONT_UNDERLINE) as SvxUnderlineItem;
  const overline = pattern.GetItem(ATTR_FONT_OVERLINE) as SvxOverlineItem;
  const strikeout = pattern.GetItem(ATTR_FONT_CROSSEDOUT) as SvxCrossedOutItem;
  return {
    contour: (pattern.GetItem(ATTR_FONT_CONTOUR) as SvxContourItem).GetValue(),
    shadow: (pattern.GetItem(ATTR_FONT_SHADOWED) as SvxShadowedItem).GetValue(),
    relief: (pattern.GetItem(ATTR_FONT_RELIEF) as SvxCharReliefItem).GetValue(),
    emphasis: (pattern.GetItem(ATTR_FONT_EMPHASISMARK) as SvxEmphasisMarkItem).GetEmphasisMark(),
    wordMode: (pattern.GetItem(ATTR_FONT_WORDLINE) as SvxWordLineModeItem).GetValue(),
    family: {
      1: fontFamily(pattern.GetItem(ATTR_FONT) as SvxFontItem),
      2: fontFamily(pattern.GetItem(ATTR_CJK_FONT) as SvxFontItem),
      3: fontFamily(pattern.GetItem(ATTR_CTL_FONT) as SvxFontItem),
    },
    points: {
      1: (pattern.GetItem(ATTR_FONT_HEIGHT) as SvxFontHeightItem).GetHeight() / 20,
      2: (pattern.GetItem(ATTR_CJK_FONT_HEIGHT) as SvxFontHeightItem).GetHeight() / 20,
      3: (pattern.GetItem(ATTR_CTL_FONT_HEIGHT) as SvxFontHeightItem).GetHeight() / 20,
    },
    underline: {
      line: underline.GetLineStyle(),
      color:
        underline.GetColor().GetAlpha() === 255
          ? browserColor(underline.GetColor())
          : "currentColor",
    },
    overline: {
      line: overline.GetLineStyle(),
      color:
        overline.GetColor().GetAlpha() === 255 ? browserColor(overline.GetColor()) : "currentColor",
    },
    strikeout: strikeout.GetStrikeout(),
    weight: {
      1: (pattern.GetItem(ATTR_FONT_WEIGHT) as SvxWeightItem).GetWeight(),
      2: (pattern.GetItem(ATTR_CJK_FONT_WEIGHT) as SvxWeightItem).GetWeight(),
      3: (pattern.GetItem(ATTR_CTL_FONT_WEIGHT) as SvxWeightItem).GetWeight(),
    },
    italic: {
      1: (pattern.GetItem(ATTR_FONT_POSTURE) as SvxPostureItem).GetPosture(),
      2: (pattern.GetItem(ATTR_CJK_FONT_POSTURE) as SvxPostureItem).GetPosture(),
      3: (pattern.GetItem(ATTR_CTL_FONT_POSTURE) as SvxPostureItem).GetPosture(),
    },
  };
}
