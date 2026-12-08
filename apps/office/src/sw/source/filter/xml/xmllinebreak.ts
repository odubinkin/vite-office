/** @fileoverview Attaches a Writer line break imported by the xmloff text context. */
import type { XMLTextCursor } from "../../../../xmloff/inc/txtimp";
import {
  XML_LINE_BREAK_CLEARS,
  type XMLLineBreakClear,
} from "../../../../xmloff/source/text/txtparae";
import { SwFormatLineBreak, type SwLineBreakClear } from "../../../inc/formatlinebreak";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwTextLineBreak } from "../../core/txtnode/attrlinebreak";
import type { SwXTextCursor } from "../../core/unocore/unoobj";

/** Restores the line-break point on the LF inserted by the XML character context. @param cursor - Import cursor after the LF. @param clear - Parsed restart location. @returns Nothing. */
export function attachLineBreak(cursor: XMLTextCursor, clear: XMLLineBreakClear): void {
  const point = (cursor as SwXTextCursor).GetPaM().GetPoint();
  const node = point.GetNode().GetTextNode();
  if (!node) throw new Error("Writer line break requires a text node.");
  const value = XML_LINE_BREAK_CLEARS.indexOf(clear) as SwLineBreakClear;
  const hint = new SwTextLineBreak(new SwFormatLineBreak(value), point.GetContentIndex() - 1);
  if (!node.InsertHint(hint, SetAttrMode.NOTXTATRCHR))
    throw new Error("Writer could not import the line break.");
}
