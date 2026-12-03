/** @fileoverview Table box numeric text and format transitions from swtable.cxx. */
import { SvxAdjustItem } from "../../../../editeng/source/items/paraitem.adjust";
import { SvxAdjust } from "../../../../editeng/inc/svxenum";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { SwFormatVertOrient } from "../../../inc/fmtornt";
import { SvxColorItem } from "../../../../editeng/source/items/textitem.color";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import type { SvNumberFormatter } from "../../../../svl/source/numbers/zforlist.formatter";
import type { Color } from "../../../../tools/inc/color";
import {
  CH_TXTATR_BREAKWORD,
  CH_TXTATR_INWORD,
  RES_BOXATR_FORMAT,
  RES_BOXATR_VALUE,
  RES_CHRATR_COLOR,
  RES_PARATR_ADJUST,
  RES_VERT_ORIENT,
  RES_TXTATR_ANNOTATION,
  RES_TXTATR_FIELD,
  RES_TXTATR_WITHEND_END,
} from "../../../inc/hintids";
import { getSwDefaultTextFormat, SwTableBoxValue } from "../attr/cellatr";
import { SwContentIndex } from "../bastyp/index";
import { SwSetExpField } from "../fields/expfld";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwTableBox } from "./swtable";

/** Finds the original cell's single numeric paragraph. @param box - Actual table box. @param checkAttributes - Whether point hints can prevent conversion. @returns Admitted paragraph. */
export function FindNumTextNode(box: SwTableBox, checkAttributes = true): SwTextNode | undefined {
  const nodes = box.GetContentNodes();
  const paragraph = nodes.length === 1 ? nodes[0]?.GetTextNode() : undefined;
  if (!paragraph || !checkAttributes) return paragraph ?? undefined;
  const hints = paragraph.GetpSwpHints();
  let nextSetField = 0;
  for (let index = 0; hints && index < hints.Count(); index++) {
    const hint = hints.Get(index);
    const which = hint.Which();
    if (which < RES_TXTATR_WITHEND_END || which === RES_TXTATR_ANNOTATION) continue;
    if (which === RES_TXTATR_FIELD && hint.GetStart() === nextSetField) {
      const field = paragraph
        .GetpSwpHints()
        ?.GetTextAttrForCharAt(nextSetField, RES_TXTATR_FIELD)
        ?.GetAttr()
        .GetField();
      if (field instanceof SwSetExpField && !field.IsVisible()) {
        nextSetField++;
        continue;
      }
    }
    return undefined;
  }
  return paragraph;
}

/** Preserves original tabs, hidden field markers and comment anchors during number text replacement. @param node - Cell paragraph. @param replacement - Display text. @returns Nothing. */
function ReplaceNumericText(node: SwTextNode, replacement: string): void {
  const original = node.GetText();
  if (original === replacement) return;
  let start = 0;
  let end = original.length;
  while (original[start] === "\t" || original[start] === CH_TXTATR_INWORD) start++;
  while (original[start] === CH_TXTATR_BREAKWORD) start++;
  while (end > start && (original[end - 1] === "\t" || original[end - 1] === CH_TXTATR_INWORD))
    end--;
  node.DontExpandFormat(end, false, false);
  let runEnd = end;
  for (let index = end - 1; index >= start; index--) {
    if (original[index] !== CH_TXTATR_INWORD) continue;
    node.EraseText(index + 1, runEnd - index - 1);
    runEnd = index;
  }
  node.EraseText(start, runEnd - start);
  if (replacement) node.InsertText(replacement, start);
}

/** Changes the text color while keeping the original user color available for a later format. @param box - Cell retaining its number and user colors. @param node - Admitted paragraph. @param color - Formatter color. @returns Nothing. */
function ChangeNumberColor(box: SwTableBox, node: SwTextNode, color: Color | null): void {
  const current = node.GetpSwAttrSet()?.GetItemIfSet(RES_CHRATR_COLOR, false);
  const userColor = current instanceof SvxColorItem ? current.GetValue() : undefined;
  const oldNumberColor = box.GetSaveNumFormatColor();
  if (
    userColor && oldNumberColor ? userColor.equals(oldNumberColor) : userColor === oldNumberColor
  ) {
    const restored = color ?? box.GetSaveUserColor();
    if (restored) node.SetAttr(new SvxColorItem(restored, RES_CHRATR_COLOR));
    else if (userColor) node.ResetAttr(RES_CHRATR_COLOR);
  } else {
    box.SetSaveUserColor(userColor);
    if (color) node.SetAttr(new SvxColorItem(color, RES_CHRATR_COLOR));
  }
  box.SetSaveNumFormatColor(color ?? undefined);
}

/** Recognizes the numeric contents, preserving the native percent-input conversion. @param node - Eligible paragraph. @param formatter - Document formatter. @param format - Requested or current format. @returns Recognized number and type key. */
export function HasNumContent(
  node: SwTextNode,
  formatter: SvNumberFormatter,
  format: number,
): { key: number; value: number } | undefined {
  const raw = node
    .GetText()
    .replaceAll(CH_TXTATR_INWORD, "")
    .replaceAll(CH_TXTATR_BREAKWORD, "")
    .trim();
  if (node.Len() > 308 || !raw) return undefined;
  const source = unicode(raw);
  const detected: [number] = [format];
  const parsed: [number] = [0];
  try {
    if (formatter.GetType(format) === SvNumFormatType.PERCENT) {
      const general: [number] = [0];
      if (
        formatter.IsNumberFormat(source, general, parsed) &&
        formatter.GetType(general[0]) === SvNumFormatType.NUMBER
      ) {
        const percent = unicode(raw + "%");
        try {
          return formatter.IsNumberFormat(percent, detected, parsed)
            ? { key: detected[0], value: parsed[0] }
            : undefined;
        } finally {
          percent.dispose();
        }
      }
    }
    return formatter.IsNumberFormat(source, detected, parsed)
      ? { key: detected[0], value: parsed[0] }
      : undefined;
  } finally {
    source.dispose();
  }
}

/** Applies native numeric or text alignment when enabled in Table/Input. @param box - Current box. @param node - Numeric paragraph. @param toText - Whether this is a number-to-text conversion. @returns Nothing. */
function ChangeNumberAlignment(box: SwTableBox, node: SwTextNode, toText: boolean): void {
  const frame = box.GetFrameFormat();
  if (!frame.GetDoc().GetTableConfig().IsInsTableAlignNum()) return;
  const adjust = toText
    ? node.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_ADJUST, false)
    : node.GetAttr(RES_PARATR_ADJUST);
  if (adjust instanceof SvxAdjustItem) {
    const old = adjust.GetAdjust();
    if (toText ? old === SvxAdjust.Right : old === SvxAdjust.Left || old === SvxAdjust.Block) {
      const next = adjust.Clone();
      next.SetAdjust(toText ? SvxAdjust.Left : SvxAdjust.Right);
      node.SetAttr(next);
    }
  }
  const orient = frame.GetAttrSet().GetItemIfSet(RES_VERT_ORIENT);
  const previous = orient instanceof SwFormatVertOrient ? orient.GetVertOrient() : undefined;
  if (
    toText
      ? previous === VertOrientation.BOTTOM
      : previous === undefined || previous === VertOrientation.TOP
  )
    frame.SetFormatAttr(
      new SwFormatVertOrient(0, toText ? VertOrientation.TOP : VertOrientation.BOTTOM),
    );
}

/** Applies the native table box format transition to its cached number and visible text. @param box - Actual cell. @param previous - Previous format key. @param format - Accepted native key. @param newFormula - Whether a new formula triggered the change. @returns Nothing. */
export function BoxAttributeChanged(
  box: SwTableBox,
  previous: number,
  format: number,
  newFormula = false,
): void {
  if (previous === format && !newFormula) return;
  const owner = box.GetFrameFormat();
  const formatter = owner.GetDoc().GetNumberFormatter();
  const isText = format === getSwDefaultTextFormat() || formatter.IsTextFormat(format);
  if (!isText && !formatter.GetEntry(format)) return;
  const node = FindNumTextNode(box, !isText);
  if (!node) return;
  const color: [Color | null] = [null];
  const output = new OUString();
  try {
    if (isText) {
      if (format !== getSwDefaultTextFormat()) {
        const original = unicode(node.GetText());
        try {
          formatter.GetOutputString(original, format, output, color);
          if (text(output) !== node.GetText()) {
            const start = new SwContentIndex(node);
            try {
              node.DontExpandFormat(node.Len(), false, false);
              node.ReplaceText(start, node.Len(), text(output));
            } finally {
              start.Dispose();
            }
          }
        } finally {
          original.dispose();
        }
      }
      ChangeNumberColor(box, node, color[0]);
      ChangeNumberAlignment(box, node, true);
      return;
    }
    const cached = owner.GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false);
    const value =
      cached instanceof SwTableBoxValue
        ? cached.GetValue()
        : HasNumContent(node, formatter, format)?.value;
    if (value !== undefined && !(cached instanceof SwTableBoxValue)) {
      owner.LockModify();
      try {
        owner.SetFormatAttr(new SwTableBoxValue(value));
      } finally {
        owner.UnlockModify();
      }
    }
    if (value === undefined) {
      const wasText = previous === getSwDefaultTextFormat() || formatter.IsTextFormat(previous);
      if (node.Len() && wasText && !formatter.IsUserDefined(format))
        owner.ResetFormatAttr(RES_BOXATR_FORMAT);
      else {
        ChangeNumberColor(box, node, null);
        ChangeNumberAlignment(box, node, false);
      }
      return;
    }
    if (value !== Number.MAX_VALUE) formatter.GetOutputString(value, format, output, color);
    ChangeNumberColor(box, node, color[0]);
    ReplaceNumericText(
      node,
      value === Number.MAX_VALUE ? "** Expression is faulty **" : text(output),
    );
    ChangeNumberAlignment(box, node, false);
  } finally {
    output.dispose();
  }
}
