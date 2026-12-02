/** @fileoverview Outputs native text-node ASCII numbering and selected text from sw/source/filter/ascii/ascatr.cxx. */
import {
  CH_TXT_ATR_FIELDEND,
  CH_TXT_ATR_FIELDSEP,
  CH_TXT_ATR_FIELDSTART,
  CH_TXT_ATR_FORMELEMENT,
  CH_TXT_ATR_INPUTFIELDEND,
  CH_TXT_ATR_INPUTFIELDSTART,
  CH_TXTATR_BREAKWORD,
  RES_TXTATR_FIELD,
} from "../../../inc/hintids";
import { GetBulletChar, SwNumRule } from "../../core/doc/number";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwASCWriter } from "./wrtasc";

/** Strips the Writer control markers from an ordinary ASCII text run. @param text - Literal model text. @returns Output text. */
function OutASCLiteral(text: string): string {
  return text
    .replaceAll(CH_TXT_ATR_INPUTFIELDSTART, "")
    .replaceAll(CH_TXT_ATR_INPUTFIELDEND, "")
    .replaceAll(CH_TXT_ATR_FORMELEMENT, "")
    .replaceAll(CH_TXT_ATR_FIELDSTART, "")
    .replaceAll(CH_TXT_ATR_FIELDSEP, "")
    .replaceAll(CH_TXT_ATR_FIELDEND, "")
    .replaceAll(CH_TXTATR_BREAKWORD, "");
}

/** Writes one native text-node range and its source numbering prefix. @param writer - Native ASCII owner. @param node - Source text node. @param start - Selected UTF16 start. @param end - Selected UTF16 end. @param lastNode - Whether the original native endpoint is this node. @param singleParagraph - Whether the original selection is confined to one node. @returns Native paragraph output. */
export function OutASC_SwTextNode(
  writer: SwASCWriter,
  node: SwTextNode,
  start: number,
  end: number,
  lastNode: boolean,
  singleParagraph: boolean,
): string {
  let result = "";
  const rule = node.GetNumRule();
  if (rule !== undefined && start === 0 && writer.m_bExportParagraphNumbering && !singleParagraph) {
    const outline = rule === node.GetDoc().FindNumRulePtr(SwNumRule.GetOutlineRuleName());
    let indentation = "";
    if (!outline) {
      const skipHeadingIndentation =
        node.GetLeftMarginWithNum() === 0 &&
        node.GetAttrOutlineLevel() > 0 &&
        node.GetLeftMarginForTabCalculation() === 0;
      if (!skipHeadingIndentation)
        for (let level = 0; level <= node.GetActualListLevel(); level++) indentation += "    ";
    }
    let number = node.GetNumString();
    if (number.length === 0 && !outline) {
      if (node.HasBullet() && !node.HasVisibleNumberingOrBullet()) number = " ";
      else if (node.HasBullet())
        number = String.fromCharCode(GetBulletChar(node.GetActualListLevel()));
      else if (!node.HasVisibleNumberingOrBullet()) number = "  ";
    }
    if (indentation.length !== 0 || number.length !== 0) result += indentation + number + " ";
  }
  const text = node.GetText();
  const hints = node.GetpSwpHints();
  let textStart = start;
  for (let index = 0; hints !== undefined && index < hints.Count(); ++index) {
    const hint = hints.Get(index);
    const offset = hint.GetStart();
    if (offset >= end) break;
    if (offset < textStart || !hint.HasDummyChar()) continue;
    result += OutASCLiteral(text.slice(textStart, offset));
    if (hint.Which() === RES_TXTATR_FIELD) {
      const field = hints.GetTextAttrForCharAt(offset, RES_TXTATR_FIELD);
      result += field?.GetAttr().GetField().Expand() ?? "";
    }
    textStart = offset + 1;
  }
  result += OutASCLiteral(text.slice(textStart, end));
  if (
    !lastNode ||
    (!writer.m_bWriteClipboardDoc &&
      !writer.m_bASCII_NoLastLineEnd &&
      start === 0 &&
      end === node.Len())
  )
    result += writer.GetLineEnd();
  return result;
}

// Iteration187 removes serializeWriterClipboardPlainText and its synthetic
// complete-list count/fallback marker contract; historical provenance anchors
// identify that removed responsibility, not a retained compatibility adapter.
