/** @fileoverview Word travel and delete stops shared by Writer text and table cursors. */
import { SwPosition } from "../../core/crsr/pam";
import { GetRedlineMerge } from "../../core/text/redlnitr";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwWrtShell } from "./wrtsh1";

export const wordSegments = new Intl.Segmenter(undefined, { granularity: "word" });
export const wordSpace = /[\p{White_Space}\u200b]/u;

/** Uses Writer's ANYWORD_IGNOREWHITESPACES stops, including punctuation. @param text - Visible paragraph. @param offset - UTF16 caret. @param forward - Logical direction. @returns Word boundary, or undefined when moving out of this paragraph. */
export function writerWordStop(text: string, offset: number, forward: boolean): number | undefined {
  const segments = wordSegments.segment(text);
  if (forward) {
    const part = segments.containing(offset);
    if (!part) return;
    let next = part.index + part.segment.length;
    while (next < text.length && wordSpace.test(text.charAt(next))) next++;
    return next;
  }
  if (!offset) return;
  while (offset > 0 && wordSpace.test(text.charAt(offset - 1))) offset--;
  return segments.containing(offset - 1)?.index ?? 0;
}

/** DelNxtWord advances once from a word end, then checks the next word start. @param text - Visible paragraph. @param offset - Initial caret. @param forward - Delete direction. @returns Local stop or undefined for a paragraph break. */
export function deleteWordStop(text: string, offset: number, forward: boolean): number | undefined {
  if (!forward) return writerWordStop(text, offset, false);
  if (offset === text.length) return;
  const segments = wordSegments.segment(text);
  const part = segments.containing(offset);
  if (!part) return;
  if (!wordSpace.test(text.charAt(offset))) {
    return part.index === offset
      ? writerWordStop(text, offset, true)
      : part.index + part.segment.length;
  }
  let next = offset;
  while (next < text.length && wordSpace.test(text.charAt(next))) next++;
  if (offset > 0 && !wordSpace.test(text.charAt(offset - 1)))
    return writerWordStop(text, next, true);
  const following = segments.containing(next);
  return following ? following.index + following.segment.length : text.length;
}

/** Finds the endpoint without letting a temporary word selection become a table selection. @param node - Cursor node. @param index - Model offset. @param forward - Delete direction. @returns Owned endpoint. */
function wordEndpoint(node: SwTextNode, index: number, forward: boolean): SwPosition | undefined {
  const merge = GetRedlineMerge(node);
  const text = merge?.text ?? node.GetText();
  const offset = merge?.MapModelToView(node, index) ?? index;
  const stop = deleteWordStop(text, offset, forward);
  if (stop !== undefined)
    return merge ? new SwPosition(...merge.MapViewToModel(stop)) : new SwPosition(node, stop);
  const edge = forward ? (merge?.last ?? node) : (merge?.first ?? node);
  const adjacent = node
    .GetNodes()
    .at(edge.GetIndex() + (forward ? 1 : -1))
    ?.GetTextNode();
  if (!adjacent || adjacent.StartOfSectionNode() !== node.StartOfSectionNode()) return;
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
    } else end = deleteWordStop(value, 0, true) ?? 0;
  }
  return other ? new SwPosition(...other.MapViewToModel(end)) : new SwPosition(adjacent, end);
}

/** Runs the temporary mark through the regular undo and change-tracking path. @param shell - Writer owner. @param forward - Delete direction. @returns Whether the document changed. */
export function deleteWriterWord(shell: SwWrtShell, forward: boolean): boolean {
  if (shell.HasReadonlySel() || shell.GetSelectedFlyFrame()) return false;
  const cursor = shell.getShellCursor();
  const point = cursor.GetPoint(),
    node = point.GetNode().GetTextNode();
  if (!node) return false;
  const target = wordEndpoint(node, point.GetContentIndex(), forward);
  if (!target) return false;
  const anchor = new SwPosition(node, point.GetContentIndex());
  try {
    // SwWrtShell::EnterStdMode clears the old mark before creating a motion range.
    if (cursor.HasMark() || cursor.IsMultiSelection() || shell.IsTableMode()) shell.EnterStdMode();
    if (!shell.SetPaM(target, anchor)) return false;
    if (forward ? shell.DelRight() : shell.DelLeft()) return true;
    shell.SetPaM(anchor);
    return false;
  } finally {
    anchor.Dispose();
    target.Dispose();
  }
}
