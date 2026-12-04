/** @fileoverview Imports named HTML divisions as native Writer text sections. */
import { SvxAdjust } from "../../../../editeng/inc/svxenum";
import { HtmlTokenId as T, HtmlOptionId as O } from "../../../../svtools/inc/htmltokn";
import { SectionType, SwSectionData } from "../../core/docnode/section";
import { HTMLAttrContext, SwHTMLAppendMode as A } from "./htmlctxt";
import type { SwHTMLParser } from "./swhtml";

/** Starts a division and creates the original named text section when it has an ID. @param parser - Actual HTML importer. @param token - Division or center opening token. @returns Nothing. */
export function NewDivision(parser: SwHTMLParser, token: T): void {
  const point = parser.m_pPam.GetPoint();
  const id = parser
    .GetOptions()
    .find(
      /** Finds the first source ID option. @param option - Parsed attribute. @returns Whether the option is an ID. */
      (option) => option.GetToken() === O.ID,
    )
    ?.GetString();
  if (point.GetContentIndex()) parser.AppendTextNode(id ? A.AM_NORMAL : A.AM_NOSPACE);
  const context = new HTMLAttrContext(token);
  if (id) {
    parser.SetAttr();
    const doc = parser.m_xDoc;
    const nodes = doc.GetNodes();
    const section = nodes.InsertTextSection(
      point.GetNode(),
      new SwSectionData(SectionType.Content, doc.GetUniqueSectionName(id)),
    );
    point.Assign(nodes.at(section.GetIndex() + 1));
    context.SetSpansSection(true);
  } else context.SetAppendMode(A.AM_NOSPACE);
  parser.InsertAlignment(context, token === T.CENTER_ON ? SvxAdjust.Center : SvxAdjust.End);
  parser.PushContext(context);
}

/** Closes the section at the original end-node sentinel and resumes outside it. @param parser - Actual HTML importer. @returns Nothing. */
export function EndSection(parser: SwHTMLParser): void {
  const point = parser.m_pPam.GetPoint();
  const node = point.GetNode();
  const section = node.StartOfSectionNode().GetSectionNode();
  if (!section || section.EndOfSectionIndex() !== node.GetIndex() + 1) return;
  parser.StripTrailingPara(null);
  point.Assign(parser.m_xDoc.GetNodes().at(section.EndOfSectionIndex() + 1));
}
