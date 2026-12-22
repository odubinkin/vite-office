/** @fileoverview Shared Calc EditEngine text painting and measurement for the worksheet and edit view. */
import { getCalcEditPaintScript } from "../controller/calc-selection-script";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import {
  cellEmphasisStyle,
  cellTextRuns,
  cellEditTextDefaults,
  type ScCellRunAttributes,
  type ScCellTextRun,
} from "../editor/cell-text-runs";
import { COL_BLACK, type Color } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";
import { specialTextInlineStyle } from "../../../vcl/browser/special-text-paint";
import { bindCharacterWidth } from "../../../vcl/browser/character-width";
import type { ScSizeDevice } from "../../source/ui/docshell/docsh";
import { cellTypography } from "./calc-cell-text-layout";

import { FontLineStyle, FontStrikeout } from "../../../tools/inc/fontenum";
/** Source cell typography and resolved automatic foreground for the edit surface. */
export interface ScCellInputDefaults extends ScCellRunAttributes {
  readonly automaticColor?: Readonly<Color>;
}

/** Paints formatted cell text on an editor or measurement surface. @param editor - Editable surface. @param value - Actual draft. @param portions - Character portions. @param defaults - Inherited cell formatting. @param zoom - Current sheet scale. @returns Retained measurements. */
export function paintText(
  editor: HTMLElement,
  value: string,
  portions: readonly ScCellTextRun[],
  defaults: ScCellInputDefaults,
  zoom: number,
): (() => void)[] {
  const doc = editor.ownerDocument;
  const content = doc.createDocumentFragment();
  const points = Number.parseFloat(editor.style.fontSize) / zoom || 10;
  const native = unicode(value);
  try {
    const units = native.getStr().subarray(0, native.getLength());
    let index = 0;
    for (let pos = 0; pos < units.length;) {
      let next = portions[index];
      while (next && next.end <= pos) next = portions[++index];
      const portion = next && next.start <= pos ? next : undefined;
      const [script, scriptEnd] = getCalcEditPaintScript(units, pos);
      const end = Math.min(scriptEnd, portion?.end ?? next?.start ?? scriptEnd);
      const text = value.slice(pos, end);
      const words = portion?.wordMode ?? defaults.wordMode;
      const segments =
        words || portion?.width ? (text.match(/\r\n|\r|\n|[^\S\r\n]+|\S+/gu) ?? []) : [text];
      for (const segment of segments)
        content.append(paintRun(doc, segment, points, script, defaults, zoom, portion));
      pos = end;
    }
    // A terminal LF alone has no following line box in contenteditable.
    // Give the empty paragraph a caret without adding a model character.
    if (value.endsWith("\n")) {
      const br = doc.createElement("br");
      br.dataset.editPlaceholder = "";
      content.append(br);
    }
    editor.replaceChildren(content);
    const subscriptions: (() => void)[] = [];
    for (const run of editor.querySelectorAll<HTMLElement>("[data-font-width]")) {
      const unbind = bindCharacterWidth(run, Number(run.dataset.fontWidth));
      if (unbind) subscriptions.push(unbind);
    }
    return subscriptions;
  } finally {
    native.dispose();
  }
}

/** Applies direct run properties over the editor's current cell typography. @param doc - Browser document. @param value - Display segment. @param points - Inherited font height. @param script - Original script value. @param defaults - Fallback cell attributes. @param zoom - Current sheet scale. @param portion - Optional native run. @returns Rendered text. */
function paintRun(
  doc: Document,
  value: string,
  points: number,
  script: number,
  defaults: ScCellInputDefaults,
  zoom: number,
  portion?: ScCellTextRun,
): Node {
  const span = doc.createElement("span");
  span.textContent = value;
  const position = portion?.escapement;
  const size = (portion?.points?.[script] ?? defaults.points?.[script] ?? points) * zoom;
  const glyphSize = (size * (position?.size ?? 100)) / 100;
  span.style.fontSize = `${glyphSize}pt`;
  if (position) span.style.verticalAlign = `${(size * position.offset) / 100}pt`;
  const family = portion?.family?.[script] ?? defaults.family?.[script];
  if (family) span.style.fontFamily = family;
  const color = portion?.color === null ? defaults.automaticColor : portion?.color;
  if (color) span.style.color = browserColor(color);
  const effects = specialTextInlineStyle(
    color ?? defaults.color ?? COL_BLACK,
    (glyphSize * 4) / 3,
    portion?.contour ?? defaults.contour ?? false,
    portion?.shadow ?? defaults.shadow ?? false,
    portion?.relief ?? defaults.relief,
  );
  if (effects.textShadow) span.style.textShadow = effects.textShadow;
  if (effects.WebkitTextFillColor)
    span.style.setProperty("-webkit-text-fill-color", effects.WebkitTextFillColor);
  if (portion?.spacing !== undefined) span.style.letterSpacing = `${portion.spacing * zoom}pt`;
  if (portion?.pairKerning !== undefined)
    span.style.fontKerning = portion.pairKerning ? "normal" : "none";
  if (portion?.opticalSizing !== undefined)
    span.style.fontOpticalSizing = portion.opticalSizing ? "auto" : "none";
  if (portion?.width && portion.width !== 100 && !/[\r\n]/u.test(value))
    span.dataset.fontWidth = String(portion.width);
  Object.assign(span.style, cellEmphasisStyle(portion?.emphasis ?? defaults.emphasis));
  const weight = portion?.weight?.[script] ?? defaults.weight?.[script];
  if (weight !== undefined)
    span.style.fontWeight = String([400, 100, 200, 300, 350, 400, 500, 600, 700, 800, 900][weight]);
  const italic = portion?.italic?.[script] ?? defaults.italic?.[script];
  if (italic !== undefined)
    span.style.fontStyle = ["normal", "oblique", "italic"][italic] ?? "normal";
  const underline = portion?.underline ?? defaults.underline;
  const overline = portion?.overline ?? defaults.overline;
  const strikeout = portion?.strikeout ?? defaults.strikeout;
  if ((portion?.wordMode ?? defaults.wordMode) && !/\S/u.test(value)) return span;
  let result = span;
  if (underline?.line) result = paintLine(result, "underline", underline.line, underline.color);
  if (overline?.line) result = paintLine(result, "overline", overline.line, overline.color);
  if (strikeout)
    result = paintLine(
      result,
      "line-through",
      strikeout === FontStrikeout.STRIKEOUT_DOUBLE
        ? FontLineStyle.LINESTYLE_DOUBLE
        : FontLineStyle.LINESTYLE_SINGLE,
    );
  return result;
}

/** Places each decoration on its own inline box so line styles and colors compose. @param child - Existing glyph or decoration. @param type - CSS line position. @param line - Native line style. @param color - Resolved line color. @returns Decorated inline box. */
function paintLine(
  child: HTMLSpanElement,
  type: "underline" | "overline" | "line-through",
  line: FontLineStyle,
  color?: string,
): HTMLSpanElement {
  const span = child.ownerDocument.createElement("span");
  span.style.textDecorationLine = type;
  span.style.textDecorationStyle =
    line === FontLineStyle.LINESTYLE_DOUBLE
      ? "double"
      : line === FontLineStyle.LINESTYLE_DOTTED
        ? "dotted"
        : "solid";
  if (color) span.style.textDecorationColor = color;
  span.append(child);
  return span;
}

/** Measures rich paragraphs with the same script, font, spacing and escapement runs as the edit view. @param doc - Worksheet document. @param pattern - Inherited formatting. @param edit - Formatted content. @param value - Expanded text. @param width - Optional wrap width in twips. @returns Text block height in twips. */
export const measureCellEditHeight: NonNullable<ScSizeDevice["measureEditHeight"]> = (
  doc,
  pattern,
  edit,
  value,
  width,
) => {
  const runs = cellTextRuns(edit, doc);
  if (!runs.length) return undefined;
  const probe = document.createElement("div");
  Object.assign(probe.style, cellTypography(pattern).style, {
    position: "fixed",
    visibility: "hidden",
    pointerEvents: "none",
    top: "0",
    left: "0",
    width: width === undefined ? "max-content" : `${width / 15}px`,
    whiteSpace: width === undefined ? "pre" : "pre-wrap",
    overflowWrap: "anywhere",
  });
  document.body.append(probe);
  try {
    const bindings = paintText(probe, value, runs, cellEditTextDefaults(pattern), 1);
    try {
      const height = probe.getBoundingClientRect().height;
      return height > 0 ? Math.ceil(height * 15) : undefined;
    } finally {
      for (const unbind of bindings) unbind();
    }
  } finally {
    probe.remove();
  }
};
