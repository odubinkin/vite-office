/** @fileoverview Native SwDoc::IsUsed format and numbering-rule overloads from poolfmt.cxx over represented owner graphs. */
import type { SwDoc } from "./doc";
import { SwTextFormatColl } from "./fmtcol";
import { SwCharFormat } from "../../../inc/charfmt";
import { SwFrameFormat } from "../layout/atrfrm";
import { SwTextCharFormat, SwTextINetFormat, SwTextRuby } from "../txtnode/txtatr2";
import type { SwFormat } from "../attr/format";
import { SwTextNode } from "../txtnode/ndtxt";
import { SwNumRule } from "./number";

/** Original numbering predicate includes direct text/style clients, redlines and nodes in the matching default list; format use follows original transitive live clients. @param document - Owning Writer document. @param format - Native style identity. @returns Original used-state predicate. */
export function IsUsed(
  document: SwDoc,
  format: SwTextFormatColl | SwCharFormat | SwFrameFormat | SwNumRule,
): boolean {
  if (format instanceof SwNumRule) {
    const list = document.GetDocumentListsManager().GetListByName(format.GetDefaultListId());
    return (
      format.GetTextNodeListSize() > 0 ||
      format.GetParagraphStyleListSize() > 0 ||
      format.IsUsedByRedline() ||
      (list !== undefined && list.GetDefaultListStyleName() === format.GetName() && list.HasNodes())
    );
  }
  if (format instanceof SwFrameFormat) {
    for (const fly of document.GetSpzFrameFormats()) {
      if (isDerivedFrom(fly, format)) return true;
    }
    return false;
  }
  for (const node of document.GetNodes().entries()) {
    if (!(node instanceof SwTextNode)) continue;
    if (format instanceof SwTextFormatColl && isDerivedFrom(node.GetTextFormatColl(), format))
      return true;
    if (format instanceof SwCharFormat) {
      for (const hint of node.GetpSwpHints()?.entries() ?? []) {
        const owner =
          hint instanceof SwTextCharFormat
            ? hint.GetAttr().GetCharFormat()
            : hint instanceof SwTextINetFormat || hint instanceof SwTextRuby
              ? hint.GetRegisteredIn()
              : undefined;
        if (owner instanceof SwCharFormat && isDerivedFrom(owner, format)) return true;
      }
    }
  }
  return false;
}

/** Checks the registered format derivation chain. @param owner - Actual client format. @param style - Queried style. @returns Whether the chain uses this style. */
function isDerivedFrom(owner: SwFormat | undefined, style: SwFormat): boolean {
  while (owner) {
    if (owner === style) return true;
    owner = owner.DerivedFrom();
  }
  return false;
}
