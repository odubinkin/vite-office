/** @fileoverview Outputs native text-node ASCII numbering and selected text from sw/source/filter/ascii/ascatr.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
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

/** Iterates the deleted spans over the original text-node coordinates. */
class SwASCRedlineIter {
  private readonly table;
  private next: number | undefined;
  private readonly index: number;

  /** Starts at the first deletion on the native node if deletion hiding is enabled. @param writer - ASCII writer. @param node - Original model node. @returns Iterator. */
  constructor(writer: SwASCWriter, node: SwTextNode) {
    const access = node.GetDoc().GetIDocumentRedlineAccess();
    this.table = access.GetRedlineTable().entries();
    this.index = node.GetIndex();
    this.next = writer.m_bHideDeleteRedlines
      ? access.GetRedlinePos(node, RedlineType.Delete)
      : undefined;
  }

  /** Detects an interior paragraph completely covered by a multi-node deletion. @returns Whether the whole paragraph is suppressed. */
  CheckNodeDeleted(): boolean {
    const range = this.next === undefined ? undefined : this.table[this.next];
    return (
      range !== undefined &&
      range.Start().GetNodeIndex() < this.index &&
      this.index < range.End().GetNodeIndex()
    );
  }

  /** Yields the selected portions that survive the ordered deletions. @param start - First selected offset. @param end - Last selected offset. @returns Undeleted model ranges. */
  *VisibleRanges(start: number, end: number): IterableIterator<readonly [number, number]> {
    for (let next = this.next; next !== undefined && next < this.table.length; next++) {
      const range = this.table[next];
      if (!range) break;
      const first = range.Start();
      const last = range.End();
      if (first.GetNodeIndex() > this.index) break;
      if (
        range.GetRedlineData().GetType() !== RedlineType.Delete ||
        !range.HasMark() ||
        last.GetNodeIndex() < this.index
      )
        continue;
      const deletionStart = first.GetNodeIndex() < this.index ? 0 : first.GetContentIndex();
      const deletionEnd = last.GetNodeIndex() > this.index ? end : last.GetContentIndex();
      if (deletionStart >= end) break;
      if (deletionEnd <= start) continue;
      if (start < deletionStart) yield [start, deletionStart];
      start = deletionEnd;
      if (start >= end) return;
    }
    if (start < end) yield [start, end];
  }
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
  const redlines = new SwASCRedlineIter(writer, node);
  if (redlines.CheckNodeDeleted()) return "";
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
  let index = 0;
  for (const [visibleStart, visibleEnd] of redlines.VisibleRanges(start, end)) {
    let textStart = visibleStart;
    for (; hints !== undefined && index < hints.Count(); ++index) {
      const hint = hints.Get(index);
      const offset = hint.GetStart();
      if (offset >= visibleEnd) break;
      if (offset < textStart || !hint.HasDummyChar()) continue;
      result += OutASCLiteral(text.slice(textStart, offset));
      if (hint.Which() === RES_TXTATR_FIELD) {
        const field = hints.GetTextAttrForCharAt(offset, RES_TXTATR_FIELD);
        result += field?.GetAttr().GetField().Expand() ?? "";
      }
      textStart = offset + 1;
    }
    result += OutASCLiteral(text.slice(textStart, visibleEnd));
  }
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
