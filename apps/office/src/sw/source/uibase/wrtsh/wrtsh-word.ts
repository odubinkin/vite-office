/** @fileoverview Word and sentence boundaries shared by Writer text and table cursors. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { getConfiguredSystemLanguage } from "../../../../i18nlangtag/source/isolang/mslangid";
import { ANYWORD_IGNOREWHITESPACES } from "../../../../offapi/com/sun/star/i18n/WordType";
import { CH_TXTATR_INWORD } from "../../../inc/hintids";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { GetDeletedTextRanges } from "../../core/txtnode/txtedt";
import { g_pBreakIt } from "../../core/bastyp/breakit";
import { GoNextPos, GoPreviousPos, SwPosition } from "../../core/crsr/pam";
import { GetRedlineMerge } from "../../core/text/redlnitr";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwWrtShell } from "./wrtsh1";

export const wordSpace = /[\p{White_Space}\u200b]/u;

/** Maps a view offset back to its character language. @param node - Visible text owner. @param index - View offset. @param length - Language query length. @returns Native locale. */
function editLocale(node: SwTextNode | undefined, index: number, length: number) {
  const mapped = node && GetRedlineMerge(node)?.MapViewToModel(index);
  const language =
    (mapped?.[0] ?? node)?.GetLang(mapped?.[1] ?? index, length) ?? getConfiguredSystemLanguage();
  return g_pBreakIt.GetLocale(language);
}

/** Masks deleted punctuation for GoSentence without changing any visible UTF-16 offsets. @param text - Paragraph text. @param node - Paragraph owner. @returns Text passed to ICU. */
function sentenceText(text: string, node?: SwTextNode): string {
  if (!node) return text;
  const changes = node.GetDoc().GetIDocumentRedlineAccess();
  if (
    changes.IsHideRedlines() ||
    (changes.GetRedlineFlags() & RedlineFlags.ShowMask) !== RedlineFlags.ShowMask
  )
    return text;
  const ranges = GetDeletedTextRanges(node);
  if (!ranges.length) return text;
  let start = 0;
  let result = "";
  for (const [from, to] of ranges) {
    result += text.slice(start, from) + CH_TXTATR_INWORD.repeat(to - from);
    start = to;
  }
  return result + text.slice(start);
}

/** Follows SelSentence from the hit to the sentence start and then to its end.
 * @param text - Visible paragraph.
 * @param offset - Hit in UTF-16 view coordinates.
 * @param node - Paragraph supplying character languages and tracked deletions.
 * @returns Mark and point in the original paragraph.
 */
export function writerSentenceRange(
  text: string,
  offset: number,
  node?: SwTextNode,
): readonly [number, number] {
  const breaks = g_pBreakIt.GetWordBreakIter();
  const value = unicode(sentenceText(text, node));
  try {
    const start = breaks.beginOfSentence(value, offset, editLocale(node, offset, 0));
    const end = breaks.endOfSentence(value, start, editLocale(node, start, 0));
    return [start, end];
  } finally {
    value.dispose();
  }
}

/** Queries the same edit_word rules as SwCursor, using the language beside the caret.
 * @param text - Visible paragraph.
 * @param offset - UTF16 caret.
 * @param direction - Requested boundary.
 * @param node - Paragraph owning the visible text.
 * @returns Native word offsets.
 */
function editWord(
  text: string,
  offset: number,
  direction: "next" | "previous" | "current" | "select",
  node?: SwTextNode,
) {
  const index = direction === "previous" ? offset - 1 : offset;
  const words = g_pBreakIt.GetWordBreakIter();
  const locale = editLocale(node, index, direction === "select" ? 0 : 1);
  const value = unicode(text);
  try {
    if (direction === "current" || direction === "select")
      return words.getWordBoundary(
        value,
        offset,
        locale,
        ANYWORD_IGNOREWHITESPACES,
        offset !== text.length,
      );
    return direction === "next"
      ? words.nextWord(value, offset, locale, ANYWORD_IGNOREWHITESPACES)
      : words.previousWord(value, offset, locale, ANYWORD_IGNOREWHITESPACES);
  } finally {
    value.dispose();
  }
}

/** SelectWordWT queries the word behind a paragraph-end hit and the word ahead otherwise.
 * @param text - Visible paragraph.
 * @param offset - Hit in UTF-16 view coordinates.
 * @param node - Paragraph supplying the hit language.
 * @returns Visible selection bounds.
 */
export function writerWordRange(
  text: string,
  offset: number,
  node?: SwTextNode,
): readonly [number, number] {
  const { startPos, endPos } = editWord(text, offset, "select", node);
  return [startPos, endPos];
}

/** Uses Writer's ANYWORD_IGNOREWHITESPACES stops, including punctuation. @param text - Visible paragraph. @param offset - UTF16 caret. @param forward - Logical direction. @param node - Paragraph providing language runs. @returns Word boundary, or undefined when moving out of this paragraph. */
export function writerWordStop(
  text: string,
  offset: number,
  forward: boolean,
  node?: SwTextNode,
): number | undefined {
  if (forward ? offset >= text.length : offset <= 0) return;
  const stop = editWord(text, offset, forward ? "next" : "previous", node).startPos;
  return stop < 0 ? undefined : stop;
}

/** DelNxtWord advances once from a word end, then checks the next word start. @param text - Visible paragraph. @param offset - Initial caret. @param forward - Delete direction. @param node - Paragraph providing language runs. @returns Local stop or undefined for a paragraph break. */
export function deleteWordStop(
  text: string,
  offset: number,
  forward: boolean,
  node?: SwTextNode,
): number | undefined {
  // PrvWrdForDelete stops at paragraph start when GoPrevWord fails.
  if (!forward) return offset === 0 ? undefined : (writerWordStop(text, offset, false, node) ?? 0);
  if (offset === text.length) return;
  if (!wordSpace.test(text.charAt(offset))) {
    const part = editWord(text, offset, "current", node);
    return part.startPos === offset ? writerWordStop(text, offset, true, node) : part.endPos;
  }
  let next = offset;
  while (next < text.length && wordSpace.test(text.charAt(next))) next++;
  if (offset > 0 && !wordSpace.test(text.charAt(offset - 1)))
    return writerWordStop(text, next, true, node);
  return next === text.length ? next : editWord(text, next, "current", node).endPos;
}

/** Finds the endpoint without letting a temporary word selection become a table selection. @param node - Cursor node. @param index - Model offset. @param forward - Delete direction. @returns Owned endpoint. */
function wordEndpoint(node: SwTextNode, index: number, forward: boolean): SwPosition | undefined {
  const merge = GetRedlineMerge(node);
  const text = merge?.text ?? node.GetText();
  const offset = merge?.MapModelToView(node, index) ?? index;
  const stop = deleteWordStop(text, offset, forward, node);
  if (stop !== undefined)
    return merge ? new SwPosition(...merge.MapViewToModel(stop)) : new SwPosition(node, stop);
  const edge = forward ? (merge?.last ?? node) : (merge?.first ?? node);
  const adjacent = node
    .GetNodes()
    .at(edge.GetIndex() + (forward ? 1 : -1))
    ?.GetTextNode();
  if (!adjacent || adjacent.StartOfSectionNode() !== node.StartOfSectionNode()) {
    // A second NxtWrdForDelete may stop at a box or story boundary.
    // Keep the trailing whitespace already traversed by the first step.
    if (forward && offset < text.length)
      return merge
        ? new SwPosition(...merge.MapViewToModel(text.length))
        : new SwPosition(node, text.length);
    return;
  }
  const other = GetRedlineMerge(adjacent);
  const value = other?.text ?? adjacent.GetText();
  let end = forward ? 0 : value.length;
  // The first NxtWrdForDelete at a nonempty paragraph end has crossed the break.
  if (forward && text.length > 0 && offset === text.length) {
    if (value.length === 0) {
      const after = node
        .GetNodes()
        .at((other?.last ?? adjacent).GetIndex() + 1)
        ?.GetTextNode();
      if (after && after.StartOfSectionNode() === node.StartOfSectionNode())
        return new SwPosition(after, 0);
    } else end = deleteWordStop(value, 0, true, adjacent) ?? 0;
  }
  return other ? new SwPosition(...other.MapViewToModel(end)) : new SwPosition(adjacent, end);
}

/** Runs the temporary mark through the regular undo and change-tracking path. @param shell - Writer owner. @param forward - Delete direction. @returns Whether the document or selection changed. */
export function deleteWriterWord(shell: SwWrtShell, forward: boolean): boolean {
  if (shell.HasReadonlySel() || shell.GetSelectedFlyFrame()) return false;
  const cursor = shell.getShellCursor();
  const point = cursor.GetPoint(),
    node = point.GetNode().GetTextNode();
  if (!node) return false;
  const target = wordEndpoint(node, point.GetContentIndex(), forward);
  const selected = cursor.HasMark() || cursor.IsMultiSelection() || shell.IsTableMode();
  if (!target) {
    // DelNxtWord and DelPrvWord return before EnterStdMode only at the
    // document boundary. A blocked step between cells still drops the mark.
    const end = node.GetNodes().GetEndOfContent();
    const probe = new SwPosition(forward ? end : end.StartOfSectionNode(), 0);
    try {
      const edge = forward ? GoPreviousPos(probe) : GoNextPos(probe);
      if (edge === node && point.GetContentIndex() === (forward ? node.Len() : 0)) return false;
    } finally {
      probe.Dispose();
    }
    if (selected) shell.EnterStdMode();
    // Non-idle SwActContext ends with SCROLLWIN even when a cell boundary
    // prevents deletion. A reveal alone does not count as an edit.
    shell.NotifySelectionChanged(true);
    return selected;
  }
  const anchor = new SwPosition(node, point.GetContentIndex());
  try {
    // SwWrtShell::EnterStdMode clears the old mark before creating a motion range.
    if (selected) shell.EnterStdMode();
    if (!shell.SetPaM(target, anchor)) return false;
    if (forward ? shell.DelRight() : shell.DelLeft()) return true;
    shell.SetPaM(anchor);
    return false;
  } finally {
    anchor.Dispose();
    target.Dispose();
  }
}
