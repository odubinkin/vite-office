/** @fileoverview Native worksheet cell colors consumed by filter query predicates. */
import { SvxBrushItem } from "../../../../editeng/inc/brushitem";
import { SvxColorItem } from "../../../../editeng/source/items/textitem.color";
import { SfxUInt32Item } from "../../../../svl/source/items/intitem";
import { COL_AUTO, type Color } from "../../../../tools/inc/color";
import { ScAddress } from "../../../inc/address";
import type { ScCondFormatItem } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import {
  ATTR_BACKGROUND,
  ATTR_CONDITIONAL,
  ATTR_FONT_COLOR,
  ATTR_VALUE_FORMAT,
} from "../../../inc/scitems";
import { ScCellFormat } from "../tool/cellform";
import type { ScDBQueryColorItem } from "../tool/queryparam";
import { ScFormatEntryType } from "./conditio";

/** Source font and fill colors without replacing automatic colors with theme defaults. */
export interface ScFilterCellColors {
  readonly "text-color": Readonly<Color>;
  readonly "background-color": Readonly<Color>;
}

/** Resolves original direct, conditional and number-format filter colors. @param doc - Workbook. @param position - Queried cell. @returns Original font and fill. */
export function GetCellFilterColors(doc: ScDocument, position: ScAddress): ScFilterCellColors {
  const pattern = doc.GetPattern(position);
  if (!pattern) return { "text-color": COL_AUTO, "background-color": COL_AUTO };
  const indices = (pattern.GetItem(ATTR_CONDITIONAL) as ScCondFormatItem).GetCondFormatData();
  const conditional = !indices.empty();
  const style = conditional ? doc.GetCondResult(position) : undefined;
  let font = (pattern.GetItem(ATTR_FONT_COLOR, style) as SvxColorItem).GetValue();
  let fill = (pattern.GetItem(ATTR_BACKGROUND, style) as SvxBrushItem).GetColor();
  if (conditional) {
    const [key] = indices;
    const format = key ? doc.FetchTable(position.Tab())?.GetCondFormList()?.GetFormat(key) : null;
    if (format) {
      for (let index = 0; index < format.size(); index++) {
        const entry = format.GetEntry(index);
        if (entry?.GetType() === ScFormatEntryType.Colorscale)
          fill = entry.GetColor(position) ?? fill;
      }
    }
  } else {
    const format = (pattern.GetItem(ATTR_VALUE_FORMAT) as SfxUInt32Item).GetValue();
    if (format) {
      const color: [Color | null] = [null];
      ScCellFormat.GetString(
        doc.GetRefCellValue(position),
        format,
        color,
        doc.GetNonThreadedContext(),
        doc,
      ).dispose();
      font = color[0] ?? font;
    }
  }
  return { "text-color": font, "background-color": fill };
}

/** Collects native distinct colors, including empty cells and automatic/no-fill choices. @param doc - Workbook. @param position - First cell in the field. @param lastRow - Final row. @returns Ordered font and background values. */
export function GetFilterColors(
  doc: ScDocument,
  position: ScAddress,
  lastRow: number,
): ScDBQueryColorItem[] {
  const font = new Map<number, Readonly<Color>>();
  const fill = new Map<number, Readonly<Color>>();
  const cell = new ScAddress(position);
  for (let row = position.Row(); row <= lastRow; row++) {
    cell.SetRow(row);
    const colors = GetCellFilterColors(doc, cell);
    font.set(colors["text-color"].toUInt32(), colors["text-color"]);
    fill.set(colors["background-color"].toUInt32(), colors["background-color"]);
  }
  return [...ordered(fill, "background-color"), ...ordered(font, "text-color")];
}

/** Reproduces the source ascending color ordering for one submenu section. @param colors - Distinct colors. @param type - Criterion family. @returns Color items. */
function ordered(
  colors: Map<number, Readonly<Color>>,
  type: ScDBQueryColorItem["type"],
): ScDBQueryColorItem[] {
  return [...colors]
    .sort(
      /** Orders packed color data. @param a - Left color. @param b - Right color. @returns Native order. */ (
        a,
        b,
      ) => a[0] - b[0],
    )
    .map(
      /** Returns the typed original query operand. @param entry - Color record. @returns Filter item. */ (
        entry,
      ) => ({ type, value: entry[1] }),
    );
}
