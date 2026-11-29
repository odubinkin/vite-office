/** @fileoverview Native ScCellShell parameterized conditional-format rule construction. */
import {
  COL_BROWN,
  COL_GREEN,
  COL_RED,
  COL_WHITE,
  COL_YELLOW,
  Color,
} from "../../../../tools/inc/color";
import {
  ScColorScaleEntry,
  ScColorScaleEntryType,
  ScColorScaleFormat,
  ScDataBarFormat,
  ScDataBarFormatData,
  ScIconSetFormat,
  ScIconSetType,
} from "../../../inc/colorscale";
import { ScConditionalFormat } from "../../../inc/conditio";
import type { ScDocument } from "../../../inc/document";
import type { ScRangeList } from "../../../inc/rangelst";

/** Native slots with the optional signed IconSet argument. */
export type ConditionalPresetKind = "scale3" | "databar" | "iconset";

/** Identifies the three native slots that admit a quick-format theme. @param kind - Command variant. @returns Whether it owns presets. */
export function HasConditionalPreset(kind: string): kind is ConditionalPresetKind {
  return kind === "scale3" || kind === "databar" || kind === "iconset";
}

const scaleThemes: readonly (readonly [number, number] | readonly [number, number, number])[] = [
  [0xf8696b, 0x63be7b, 0xffeb84],
  [0x63be7b, 0xf8696b, 0xffeb84],
  [0xf8696b, 0x63be7b, 0xfcfcff],
  [0x63be7b, 0xf8696b, 0xfcfcff],
  [0xf8696b, 0x5a8ac6, 0xfcfcff],
  [0x5a8ac6, 0xf8696b, 0xfcfcff],
  [0xf8696b, 0xfcfcff],
  [0xfcfcff, 0xf8696b],
  [0x63be7b, 0xfcfcff],
  [0xfcfcff, 0x63be7b],
  [0x63be7b, 0xffef9c],
  [0xffef9c, 0x63be7b],
];

const dataBarColors = [0x638ec6, 0x63c384, 0xff555a, 0xffb628, 0x008aef, 0xd6007b];
const iconColors = [COL_RED, COL_BROWN, COL_YELLOW, COL_WHITE, COL_GREEN];

/** Builds the native conditional format for the original signed theme index. @param document - Workbook. @param ranges - Current selection. @param kind - Conditional slot mode. @param index - Signed IconSet property. @returns Native format, empty for an unknown scale or bar index. */
export function CreateConditionalPreset(
  document: ScDocument,
  ranges: ScRangeList,
  kind: ConditionalPresetKind,
  index: number,
): ScConditionalFormat {
  const format = new ScConditionalFormat(0, document);
  format.SetRange(ranges);
  const type = ScColorScaleEntryType;
  if (kind === "iconset") {
    const iconSet = new ScIconSetFormat(document);
    const data = iconSet.GetIconSetData();
    data.eIconSetType = Math.min(
      ScIconSetType.IconSet_5Boxes,
      Math.max(ScIconSetType.IconSet_3Arrows, index),
    );
    const count = ScIconSetFormat.getIconSetElements(data.eIconSetType);
    for (const [step, color] of iconColors.slice(0, count).entries())
      data.m_Entries.push(
        new ScColorScaleEntry(Math.round((100 * step) / count), new Color(color), type.PERCENT),
      );
    format.AddEntry(iconSet);
  } else if (kind === "scale3") {
    const theme = scaleThemes[index];
    if (theme) {
      const [min, max, mid] = theme;
      const scale = new ScColorScaleFormat(document);
      scale.AddEntry(new ScColorScaleEntry(0, new Color(min), type.MIN));
      if (mid !== undefined)
        scale.AddEntry(new ScColorScaleEntry(50, new Color(mid), type.PERCENTILE));
      scale.AddEntry(new ScColorScaleEntry(0, new Color(max), type.MAX));
      format.AddEntry(scale);
    }
  } else {
    const solid = index >= dataBarColors.length;
    const color = dataBarColors[solid ? index - dataBarColors.length : index];
    if (color === undefined) return format;
    const bar = new ScDataBarFormat(document);
    const data = new ScDataBarFormatData();
    data.maPositiveColor = new Color(color);
    data.mbGradient = !solid;
    data.mxNegativeColor = new Color(0xff0000);
    data.mpLowerLimit = new ScColorScaleEntry(0, new Color(), type.AUTO);
    data.mpUpperLimit = new ScColorScaleEntry(0, new Color(), type.AUTO);
    bar.SetDataBarData(data);
    format.AddEntry(bar);
  }
  return format;
}
