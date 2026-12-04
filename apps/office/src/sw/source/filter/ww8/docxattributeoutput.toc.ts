/** @fileoverview Word TOC field command and paragraph boundaries from AttributeOutputBase::StartTOX. */
import { MsLangId } from "../../../../i18nlangtag/inc/mslangid";
import {
  LANGUAGE_GERMAN,
  LANGUAGE_GERMAN_AUSTRIAN,
  LANGUAGE_GERMAN_LIECHTENSTEIN,
  LANGUAGE_GERMAN_LUXEMBOURG,
  LANGUAGE_GERMAN_SWISS,
} from "../../../../i18nlangtag/inc/lang";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import type { SwDoc } from "../../core/doc/doc";
import { GetCurTOX } from "../../core/doc/doctxm";
import type { SwNode } from "../../core/docnode/node";
import { SectionType } from "../../core/docnode/section";
import {
  FormTokenType,
  MAXLEVEL,
  SwTOXElement,
  type SwTOXBase,
  TOX_STYLE_DELIMITER,
  TOXTypes,
} from "../../core/tox/tox";

const german = new Set([
  LANGUAGE_GERMAN,
  LANGUAGE_GERMAN_AUSTRIAN,
  LANGUAGE_GERMAN_LIECHTENSTEIN,
  LANGUAGE_GERMAN_LUXEMBOURG,
  LANGUAGE_GERMAN_SWISS,
]);

/** Identifies the native table of contents enclosing a body or title paragraph. @param node - Current block or its neighbor. @returns Original contents descriptor. */
export function ContentsIndex(node?: SwNode): SwTOXBase | undefined {
  const toc = node && GetCurTOX(node);
  return toc?.type.type === TOXTypes.Content ? toc : undefined;
}

/** Distinguishes the original index title section from the field result. @param node - Current block or its neighbor. @returns Whether it is title content. */
export function IsTOXHeader(node?: SwNode): boolean {
  return node?.FindSectionNode()?.GetSection().GetSectionData().type === SectionType.ToxHeader;
}

/** Converts native source and form properties to the Word contents instruction. @param toc - Connected index descriptor. @param document - Original source document. @returns Word instruction. */
export function TOCFieldCommand(toc: SwTOXBase, document: SwDoc): string {
  const flags = toc.createType;
  const parts: string[] = [];
  if (flags & SwTOXElement.TableLeader) parts.push("\\z");
  if (flags & SwTOXElement.TableInToc) parts.push("\\w");
  if (flags & SwTOXElement.Newline) parts.push("\\x");
  if (flags & SwTOXElement.Mark) parts.push("\\f");
  if (flags & SwTOXElement.Bookmark) parts.push(`\\b "${toc.bookmarkName}"`);
  const levelCount = Math.max(toc.level, 1);
  const styles = document.GetTextFormatColls();
  const templates: string[] = [];
  if (flags & SwTOXElement.OutlineLevel) {
    let automatic = levelCount;
    for (const style of styles) {
      const id = style.GetPoolFormatId();
      const level = style.GetAssignedOutlineStyleLevel();
      if (
        style.IsAssignedToListLevelOfOutlineStyle() &&
        level >= 0 &&
        (id < SwPoolFormatId.COLL_HEADLINE1 || id > SwPoolFormatId.COLL_HEADLINE9)
      )
        automatic = Math.min(automatic, level);
    }
    if (automatic) parts.push(`\\o "1-${Math.min(automatic, 9)}"`);
    for (const style of [...styles].reverse()) {
      const level = style.GetAssignedOutlineStyleLevel();
      if (style.IsAssignedToListLevelOfOutlineStyle() && level >= automatic && level < levelCount)
        templates.push(style.GetName(), String(level + 1));
    }
  }
  if (flags & SwTOXElement.ParagraphOutlineLevel) parts.push("\\u");
  if (flags & SwTOXElement.Template) {
    for (let level = 0; level < MAXLEVEL; level++) {
      for (const name of toc.GetStyleNames(level).split(TOX_STYLE_DELIMITER)) {
        const style = name && document.FindTextFormatCollByName(name);
        if (
          style &&
          (!style.IsAssignedToListLevelOfOutlineStyle() ||
            style.GetAssignedOutlineStyleLevel() < levelCount)
        )
          templates.push(style.GetName(), String(level + 1));
      }
    }
  }
  let noPageStart = 0;
  let noPageEnd = 0;
  for (let level = 1; level <= levelCount; level++) {
    const page = toc.form
      .GetPattern(level)
      .some(
        /** Tests the native page-number token. @param token - Original level form token. @returns Whether it emits a page. */ (
          token,
        ) => token.eTokenType === FormTokenType.PageNums,
      );
    if (!page && !noPageStart) noPageStart = level;
    if (page && noPageStart && !noPageEnd) noPageEnd = level - 1;
  }
  if (noPageStart) parts.push(`\\n ${noPageStart}-${Math.min(noPageEnd || levelCount, 9)}`);
  if (templates.length)
    parts.push(`\\t "${templates.join(german.has(MsLangId.getSystemLanguage()) ? ";" : ",")}"`);
  const links = toc.form
    .GetPattern(levelCount)
    .some(
      /** Tests the native hyperlink token. @param token - Original level form token. @returns Whether it opens a link. */ (
        token,
      ) => token.eTokenType === FormTokenType.LinkStart,
    );
  return (
    " TOC " +
    parts
      .map(
        /** Adds the original delimiter between switches. @param command - Native switch. @returns Word instruction fragment. */ (
          command,
        ) => command + " ",
      )
      .join("") +
    (links ? "\\h" : "")
  );
}
