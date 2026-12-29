/** @fileoverview Word motion and deletion endpoints from ImpEditEngine::MoveCursor and DeleteLeftOrRight. */
import { ANYWORD_IGNOREWHITESPACES } from "../../../offapi/com/sun/star/i18n/WordType";
import { EditPaM } from "../../inc/EditPaM";
import type { ImpEditEngine } from "./impedit.lifecycle";

/** Finds the moving endpoint in EditDoc coordinates, including paragraph separators.
 * @param engine - Active draft engine.
 * @param caret - Moving endpoint.
 * @param forward - Travel or deletion direction.
 * @param action - EditEngine movement or delete mode.
 * @returns New endpoint without changing the document.
 */
export function wordTarget(
  engine: ImpEditEngine,
  caret: EditPaM,
  forward: boolean,
  action: "move" | "delete" | "paragraph",
): EditPaM {
  const node = caret.GetNode();
  if (!node) return caret;
  const index = caret.GetIndex();
  const edge = forward ? node.Len() : 0;
  const doc = engine.GetEditDoc();
  const adjacent = doc.GetObject(doc.GetPos(node) + (forward ? 1 : -1));
  if (action === "paragraph") {
    if (index !== edge || !adjacent) return new EditPaM(node, edge);
    return new EditPaM(adjacent, forward ? adjacent.Len() : 0);
  }
  if (index === edge) return adjacent ? new EditPaM(adjacent, forward ? 0 : adjacent.Len()) : caret;
  const value = node.GetString();
  const locale = engine.GetLocale(new EditPaM(node, Math.min(index + 1, node.Len())));
  try {
    const breaks = engine.ImplGetBreakIterator();
    if (!forward) {
      const start = breaks.getWordBoundary(
        value,
        index,
        locale,
        ANYWORD_IGNOREWHITESPACES,
        action === "move",
      ).startPos;
      if (action === "move" ? start < index : start !== index)
        return new EditPaM(node, Math.max(0, start));
      const previous = breaks.previousWord(value, index, locale, ANYWORD_IGNOREWHITESPACES);
      return new EditPaM(node, Math.max(0, previous.startPos));
    }
    if (action === "delete") {
      const end = breaks.getWordBoundary(
        value,
        index,
        locale,
        ANYWORD_IGNOREWHITESPACES,
        true,
      ).endPos;
      if (end !== index) return new EditPaM(node, end);
    }
    // WordRight advances to the next paragraph even when this step just reached the end.
    const next = breaks.nextWord(value, index, locale, ANYWORD_IGNOREWHITESPACES).startPos;
    if (next >= node.Len() && adjacent) return new EditPaM(adjacent, 0);
    if (action === "move" || next === node.Len()) return new EditPaM(node, next);
    const nextLocale = engine.GetLocale(new EditPaM(node, next + 1));
    try {
      const end = breaks.getWordBoundary(
        value,
        next,
        nextLocale,
        ANYWORD_IGNOREWHITESPACES,
        true,
      ).endPos;
      return new EditPaM(node, end);
    } finally {
      nextLocale.dispose();
    }
  } finally {
    locale.dispose();
  }
}
