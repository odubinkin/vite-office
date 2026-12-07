/** @fileoverview Worksheet text painting from cell patterns, native three-script items and EditEngine portions. */
import { COL_BLACK, type Color } from "../../../tools/inc/color";
import { specialTextInlineStyle } from "../../../vcl/browser/special-text-paint";
import { bindCharacterWidth } from "../../../vcl/browser/character-width";
import type { FontRelief } from "../../../vcl/inc/fntstyle";
import { SvxCharReliefItem } from "../../../editeng/source/items/textitem";

import { SvxCrossedOutItem } from "../../../editeng/inc/crossedoutitem";
import type { SfxItemSet } from "../../../svl/source/items/itemset";
import { cellFontColor } from "./calc-cell-text-layout";
import { ScAutoFontColorMode } from "../../source/core/data/patattr";
import type { ScPatternAttr } from "../../inc/patattr";
import { SvxOverlineItem } from "../../../editeng/source/items/textitem";
import { FontLineStyle, FontStrikeout } from "../../../tools/inc/fontenum";
import {
  SvxWeightItem,
  SvxPostureItem,
  SvxUnderlineItem,
  SvxWordLineModeItem,
} from "../../../editeng/source/items/textitem";
import { SvxEmphasisMarkItem } from "../../../editeng/source/items/textitem.effects";
import { ATTR_FONT_EMPHASISMARK, ATTR_FONT_WORDLINE, ATTR_FONT_UNDERLINE } from "../../inc/scitems";
import type { SvxFontItem } from "../../../editeng/inc/fontitem";
import { BreakIteratorImpl } from "../../../i18npool/source/breakiterator/breakiteratorImpl";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { getConfiguredSystemUILanguage } from "../../../i18nlangtag/source/isolang/mslangid";
import { getScriptType, ScriptType } from "../../../i18nlangtag/source/isolang/mslangid.script";
import { browserFontFamily } from "../../../vcl/browser/font-family";
import { getFontFamilyGeneric } from "../../../xmloff/source/style/fonthdl";
import type { SvxFontHeightItem } from "../../../editeng/inc/fhgtitem";
import type { ScCellTextLayout } from "../../source/ui/view/output2";
import { cellEmphasisStyle, type ScCellTextRun } from "../editor/cell-text-runs";
import { browserColor } from "../../../vcl/browser/color";
import { ScCellTextFit } from "./ScCellTextFit";
const breakIterator = new BreakIteratorImpl();
/** Paints original script font values without storing text or attributes in React state. @param props - Display text, borrowed pattern and active conditional style. @returns Script-specific text spans. */
export function ScCellText({
  text,
  pattern,
  conditional,
  layout,
  textRuns,
  paintUnderline,
  paintEffects,
  zoom = 1,
}: {
  readonly text: string;
  readonly zoom?: number;
  readonly pattern: ScPatternAttr;
  readonly conditional?: SfxItemSet | undefined;
  readonly layout?: ScCellTextLayout;
  readonly textRuns?: readonly ScCellTextRun[] | undefined;
  readonly paintUnderline?: boolean | undefined;
  readonly paintEffects?:
    | {
        color: Readonly<Color>;
        contour: boolean;
        shadow: boolean;
        relief: FontRelief;
      }
    | undefined;
}): React.JSX.Element {
  const strikeout = pattern.GetItem(106, conditional) as SvxCrossedOutItem,
    overline = pattern.GetItem(105, conditional) as SvxOverlineItem,
    lineColor = overline.GetColor(),
    wordMode = (pattern.GetItem(ATTR_FONT_WORDLINE, conditional) as SvxWordLineModeItem).GetValue(),
    underline = pattern.GetItem(ATTR_FONT_UNDERLINE, conditional) as SvxUnderlineItem,
    mark = (
      pattern.GetItem(ATTR_FONT_EMPHASISMARK, conditional) as SvxEmphasisMarkItem
    ).GetEmphasisMark(),
    string = unicode(text),
    runs: React.JSX.Element[] = [];
  try {
    const units = string.getStr().subarray(0, string.getLength());
    let runIndex = 0;
    for (let pos = 0; pos < units.length;) {
      const script = breakIterator.getScriptType(units, pos);
      let nextRun = textRuns?.[runIndex];
      while (nextRun && nextRun.end <= pos) nextRun = textRuns?.[++runIndex];
      const rich = nextRun && nextRun.start <= pos ? nextRun : undefined;
      const escape = rich?.escapement;
      const scriptEnd = breakIterator.endOfScript(units, pos, script);
      const end = Math.min(scriptEnd, rich?.end ?? nextRun?.start ?? scriptEnd);
      const effective =
        script === ScriptType.WEAK ? getScriptType(getConfiguredSystemUILanguage()) : script;
      const which =
        effective === ScriptType.ASIAN ? 111 : effective === ScriptType.COMPLEX ? 116 : 100;
      const font = pattern.GetItem(which, conditional) as SvxFontItem;
      const weight =
        rich?.weight?.[effective] ??
        (pattern.GetItem(which + 2, conditional) as SvxWeightItem).GetWeight();
      const posture =
        rich?.italic?.[effective] ??
        (pattern.GetItem(which + 3, conditional) as SvxPostureItem).GetPosture();
      const strikeStyle = rich?.strikeout ?? strikeout.GetStrikeout();
      const lineStyle = rich?.overline?.line ?? overline.GetLineStyle();
      const underlineStyle = rich?.underline?.line ?? underline.GetLineStyle();
      const wordLines = rich?.wordMode ?? wordMode;
      const fontHeight = pattern.GetItem(
        effective === ScriptType.ASIAN ? 112 : effective === ScriptType.COMPLEX ? 117 : 101,
        conditional,
      ) as SvxFontHeightItem;
      const points = (rich?.points?.[effective] ?? fontHeight.GetHeight() / 20) * zoom;
      const glyphSize = (points * (escape?.size ?? 100)) / 100;
      const fontSize = `${glyphSize}pt`;
      const color =
        rich?.color === null
          ? cellFontColor(pattern, conditional, ScAutoFontColorMode.IgnoreFont).getFinalColor()
          : rich?.color;
      const effects = paintEffects
        ? specialTextInlineStyle(
            color ?? paintEffects.color,
            (glyphSize * 4) / 3,
            rich?.contour ?? paintEffects.contour,
            rich?.shadow ?? paintEffects.shadow,
            rich?.relief ?? paintEffects.relief,
          )
        : undefined;
      const source = text.slice(pos, end);
      const width = rich?.width ?? 100;
      const segments =
        wordLines || width !== 100 ? (source.match(/\r\n|\r|\n|[^\S\r\n]+|\S+/gu) ?? []) : [source];
      let start = pos;
      for (const segment of segments) {
        const decorated = !wordLines || /\S/u.test(segment);
        runs.push(
          <span
            key={start}
            className={rich?.hyperlink ? "cursor-pointer" : undefined}
            data-calc-hyperlink={rich?.hyperlink?.url}
            data-calc-hyperlink-target={rich?.hyperlink?.target}
            style={{
              color: rich?.hyperlink ? "var(--calc-link-color, #0563c1)" : undefined,
              textDecorationLine:
                [
                  rich?.hyperlink ? "underline" : "",
                  decorated && strikeStyle !== FontStrikeout.STRIKEOUT_NONE ? "line-through" : "",
                ]
                  .join(" ")
                  .trim() || "none",
              textDecorationStyle:
                strikeStyle === FontStrikeout.STRIKEOUT_DOUBLE ? "double" : "solid",
            }}
          >
            <span
              ref={
                width === 100 || /[\r\n]/u.test(segment)
                  ? undefined
                  : /** Rebalances the inline advance after scaling actual browser glyphs. @param run - Text layer. @returns Measurement cleanup. */ (
                      run,
                    ) => {
                      if (run) return bindCharacterWidth(run, width);
                    }
              }
              style={{
                textDecorationLine:
                  !decorated || lineStyle === FontLineStyle.LINESTYLE_NONE ? "none" : "overline",
                textDecorationStyle:
                  lineStyle === FontLineStyle.LINESTYLE_DOUBLE ? "double" : "solid",
                textDecorationColor:
                  rich?.overline?.color ??
                  ((pattern.GetItem(124, conditional) as SvxCharReliefItem).GetValue() !== 0 &&
                  lineColor.equals(COL_BLACK)
                    ? "white"
                    : lineColor.GetAlpha() === 255
                      ? `rgb(${lineColor.GetRed()}, ${lineColor.GetGreen()}, ${lineColor.GetBlue()})`
                      : "currentColor"),
                fontWeight: [400, 100, 200, 300, 350, 400, 500, 600, 700, 800, 900][weight],
                fontStyle: ["normal", "oblique", "italic"][posture],
                ...cellEmphasisStyle(rich?.emphasis ?? mark),
                letterSpacing: rich?.spacing === undefined ? undefined : `${rich.spacing * zoom}pt`,
                fontKerning:
                  rich?.pairKerning === undefined
                    ? undefined
                    : rich.pairKerning
                      ? "normal"
                      : "none",
                fontOpticalSizing:
                  rich?.opticalSizing === undefined
                    ? undefined
                    : rich.opticalSizing
                      ? "auto"
                      : "none",
                color: color ? browserColor(color) : undefined,
                ...effects,
                fontFamily:
                  rich?.family?.[effective] ??
                  browserFontFamily(font.GetFamilyName(), getFontFamilyGeneric(font.GetFamily())),
                verticalAlign: escape
                  ? layout?.shrink
                    ? `calc(${(points * escape.offset) / 100}pt * var(--calc-cell-text-scale, 1))`
                    : `${(points * escape.offset) / 100}pt`
                  : undefined,
                fontSize: layout?.shrink
                  ? `calc(${fontSize} * var(--calc-cell-text-scale, 1))`
                  : fontSize,
              }}
            >
              {(wordLines || paintUnderline) &&
              decorated &&
              underlineStyle !== FontLineStyle.LINESTYLE_NONE ? (
                <span
                  style={{
                    textDecorationLine: "underline",
                    textDecorationStyle:
                      underlineStyle === FontLineStyle.LINESTYLE_DOUBLE
                        ? "double"
                        : underlineStyle === FontLineStyle.LINESTYLE_DOTTED
                          ? "dotted"
                          : "solid",
                    textDecorationColor:
                      rich?.underline?.color ??
                      (underline.GetColor().GetAlpha() === 255
                        ? browserColor(underline.GetColor())
                        : "currentColor"),
                  }}
                >
                  {segment}
                </span>
              ) : (
                segment
              )}
            </span>
          </span>,
        );
        start += segment.length;
      }
      pos = end;
    }
  } finally {
    string.dispose();
  }
  if (runs.length && (layout?.shrink || (layout?.repeat && !/[\r\n]/u.test(text))))
    return <ScCellTextFit layout={layout}>{runs}</ScCellTextFit>;
  return <>{runs}</>;
}
