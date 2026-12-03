/** @fileoverview Original EditEngine transliteration boundary scans and offset-based text replacement. */
import { Sequence } from "../../../cppu/inc/com/sun/star/uno/Sequence";
import { LANGUAGE_SYSTEM } from "../../../i18nlangtag/inc/lang";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { TransliterationFlags as Mode } from "../../../i18nutil/inc/transliteration";
import type { Boundary } from "../../../offapi/com/sun/star/i18n/Boundary";
import {
  ANYWORD_IGNOREWHITESPACES,
  DICTIONARY_WORD,
  WORD_COUNT,
} from "../../../offapi/com/sun/star/i18n/WordType";
import type { OUStringConstReference } from "../../../sal/inc/rtl/ustring";
import { TransliterationWrapper } from "../../../unotools/source/i18n/transliterationwrapper";
import type { ContentNode } from "../../inc/ContentNode";
import { EditPaM } from "../../inc/EditPaM";
import { EditSelection } from "../../inc/EditSelection";
import { EditUndoTransliteration } from "./editundo.transliteration";
import { CreateTextObject } from "./impedit4.textobject";
import type { EditDoc } from "./editdoc";
import type { ImpEditEngine } from "./impedit.lifecycle";

const Integers = Sequence.specialize<[number]>("sal_Int32", 4);

/** Applies source offsets to one node while retaining its native attribute and feature ranges. @param doc - Owner of the text spans. @param node - Changed paragraph. @param start - Input start. @param replacement - Output UTF-16 units. @param offsets - Absolute input offsets. @returns Native signed delta. */
function ReplaceTextOnly(
  doc: EditDoc,
  node: ContentNode,
  start: number,
  replacement: string,
  offsets: readonly number[],
): number {
  let delta = 0;
  for (const [i, offset] of offsets.entries()) {
    const position = start + i;
    const diff = position - delta - offset;
    if (diff <= 0) {
      node.SetChar(position, replacement.charCodeAt(i));
      if (diff < 0) doc.RemoveChars(new EditPaM(node, position + 1), -diff);
    } else {
      const unit = unicode(replacement.charAt(i));
      try {
        doc.InsertText(new EditPaM(node, position), unit);
      } finally {
        unit.dispose();
      }
    }
    delta = ((delta + diff) << 16) >> 16;
  }
  return delta;
}

/** Supplies the original per-paragraph locale-sensitive word and sentence service. */
class ParagraphBoundaries {
  private readonly breaks: ReturnType<ImpEditEngine["ImplGetBreakIterator"]>;
  /** Borrows the unmodified paragraph and its editing language. @param engine - Source engine. @param node - Current paragraph. @param input - Its original UTF-16 string. @returns Boundary reader. */
  constructor(
    private readonly engine: ImpEditEngine,
    private readonly node: ContentNode,
    private readonly input: OUStringConstReference,
  ) {
    this.breaks = engine.ImplGetBreakIterator();
  }

  /** Queries a boundary or neighboring word at one original cursor. @param pos - Input offset. @param movement - Source boundary query. @param kind - Source word type. @returns Word span. */
  word(
    pos: number,
    movement: "forward" | "backward" | "next" | "previous",
    kind = ANYWORD_IGNOREWHITESPACES,
  ): Boundary {
    const locale = this.engine.GetLocale(new EditPaM(this.node, pos + 1));
    try {
      if (movement === "next") return this.breaks.nextWord(this.input, pos, locale, kind);
      if (movement === "previous") return this.breaks.previousWord(this.input, pos, locale, kind);
      return this.breaks.getWordBoundary(this.input, pos, locale, kind, movement === "forward");
    } finally {
      locale.dispose();
    }
  }

  /** Queries one endpoint of an original sentence. @param pos - Input offset. @param start - Whether to query its beginning. @returns Sentence endpoint. */
  sentence(pos: number, start: boolean): number {
    const locale = this.engine.GetLocale(new EditPaM(this.node, pos + 1));
    try {
      return start
        ? this.breaks.beginOfSentence(this.input, pos, locale)
        : this.breaks.endOfSentence(this.input, pos, locale);
    } finally {
      locale.dispose();
    }
  }
}

/** Enumerates original word spans, retaining the source endpoint comparisons across paragraphs. @param bounds - Paragraph queries. @param start - Paragraph selection start. @param end - Paragraph selection end. @param selection - Native complete selection. @param first - Whether this is the first selected paragraph. @returns Original ranges to convert. */
function* titleSpans(
  bounds: ParagraphBoundaries,
  start: number,
  end: number,
  selection: EditSelection,
  first: boolean,
): Generator<readonly [number, number]> {
  let left = bounds.word(start, "forward");
  let right = bounds.word(end, "backward");
  if (left.endPos <= start) left = bounds.word(left.endPos, "next");
  if (right.startPos >= end) right = bounds.word(right.startPos, "previous");
  const min = selection.Min().GetIndex(),
    max = selection.Max().GetIndex();
  if (left.startPos >= max || right.endPos <= min) return;
  if (first) {
    left.startPos = Math.max(left.startPos, min);
    left.endPos = Math.min(left.endPos, max);
    right.startPos = Math.max(right.startPos, left.startPos);
  }
  while (left.startPos < left.endPos && left.startPos <= right.startPos) {
    yield [left.startPos, left.endPos];
    const next = bounds.word(left.startPos, "next");
    if (next.startPos <= left.startPos) break;
    left = next;
  }
}

/** Enumerates original sentence boundaries within the native endpoints. @param bounds - Paragraph queries. @param selection - Native complete selection. @param start - Start in this paragraph. @param end - End in this paragraph. @returns Original ranges to convert. */
function* sentenceSpans(
  bounds: ParagraphBoundaries,
  selection: EditSelection,
  start: number,
  end: number,
): Generator<readonly [number, number]> {
  const lastStart = bounds.sentence(end, true);
  let lastEnd = bounds.sentence(lastStart, false);
  let left = bounds.sentence(start, true);
  let right = bounds.sentence(left, false);
  if (right <= start) {
    left = bounds.sentence(bounds.word(right, "next", DICTIONARY_WORD).startPos, true);
    right = bounds.sentence(left, false);
  }
  if (lastStart >= end) {
    lastEnd = bounds.sentence(bounds.word(lastStart, "previous", DICTIONARY_WORD).startPos, false);
    right = Math.min(right, lastEnd);
  }
  left = Math.max(selection.Min().GetIndex(), left);
  right = Math.min(selection.Max().GetIndex(), right);
  lastEnd = Math.min(selection.Max().GetIndex(), lastEnd);
  while (left < lastEnd) {
    if (left < right) yield [left, right];
    const next = bounds.word(right, "next").startPos;
    if (next <= left) break;
    left = next;
    right = bounds.sentence(left, false);
  }
}

/** Selects the source word at a caret or the sentence after terminal punctuation. @param engine - Active native engine. @param selection - Actual ordered selection. @returns Conversion scope. */
function expandCaret(engine: ImpEditEngine, selection: EditSelection): EditSelection {
  const word = engine.SelectWord(selection, WORD_COUNT, true, true);
  const cursor = word.Min();
  const pos = cursor.GetIndex();
  const node = cursor.GetNode();
  if (word.HasRange() || !node || !pos || ![46, 33, 63].includes(node.GetChar(pos - 1)))
    return word;
  const value = node.GetString();
  const paragraph = unicode(text(value).replaceAll("\x01", "\n"));
  const locale = engine.GetLocale(cursor);
  try {
    const breaks = engine.ImplGetBreakIterator();
    word.Min().SetIndex(breaks.beginOfSentence(paragraph, pos, locale));
    word.Max().SetIndex(breaks.endOfSentence(value, pos, locale));
    return word;
  } finally {
    locale.dispose();
    paragraph.dispose();
  }
}

/** Applies the original paragraph scan and runs changes backwards so unprocessed offsets stay valid. @param engine - Native implementation. @param requested - Original edit selection. @param mode - Native transliteration mode. @returns Result selection and whether a change invalidated the edit document. */
export function TransliterateText(
  engine: ImpEditEngine,
  requested: EditSelection,
  mode: Mode,
): { selection: EditSelection; modified: boolean } {
  const doc = engine.GetEditDoc();
  let selection = new EditSelection(requested);
  selection.Adjust(doc);
  if (!selection.HasRange()) selection = expandCaret(engine, selection);
  if (!selection.HasRange()) return { selection, modified: false };
  let adjusted = new EditSelection(selection);
  const first = doc.GetPos(selection.Min().GetNode());
  const last = doc.GetPos(selection.Max().GetNode());
  const wrapper = new TransliterationWrapper(mode);
  let modified = false;
  let lengthChanged = false;
  let undo: EditUndoTransliteration | undefined;
  try {
    for (let para = first; para <= last; para++) {
      const node = doc.GetObject(para);
      if (!node) continue;
      const input = node.GetString();
      const from = para === first ? selection.Min().GetIndex() : 0;
      const to = para === last ? selection.Max().GetIndex() : input.getLength();
      const changes: { start: number; end: number; replacement: string; offsets: number[] }[] = [];
      /** Collects a converted segment with original offset evidence. @param start - First unit. @param end - Exclusive last unit. @param language - Source language. @returns Nothing. */
      function convert(start: number, end: number, language: number): void {
        if (start < 0 || end <= start || end > input.getLength()) return;
        const offsets = new Integers();
        const result = wrapper.transliterate(input, language, start, end - start, offsets);
        try {
          if (!input.equals(result)) {
            const positions: number[] = [];
            for (let i = 0; i < offsets.getLength(); i++)
              positions.push(offsets.operatorIndex(i)[0]);
            changes.push({ start, end, replacement: text(result), offsets: positions });
          }
        } finally {
          offsets.dispose();
          result.dispose();
        }
      }
      if (mode === Mode.TITLE_CASE || mode === Mode.SENTENCE_CASE) {
        const bounds = new ParagraphBoundaries(engine, node, input);
        const spans =
          mode === Mode.TITLE_CASE
            ? titleSpans(bounds, from, to, selection, para === first)
            : sentenceSpans(bounds, selection, from, to);
        for (const [start, end] of spans)
          convert(start, end, engine.GetLanguage(new EditPaM(node, start + 1)));
      } else {
        for (let start = from; start < to;) {
          const limit: [number] = [to];
          const language = wrapper.needLanguageForTheMode()
            ? engine.GetLanguage(new EditPaM(node, start + 1), limit)
            : LANGUAGE_SYSTEM;
          const end = Math.min(to, limit[0]);
          if (end <= start) break;
          convert(start, end, language);
          start = end;
        }
      }
      if (changes.length && !undo && engine.IsUndoEnabled() && !engine.IsInUndo()) {
        for (const { start, end } of changes) {
          if (para === first) selection.Min().SetIndex(Math.min(selection.Min().GetIndex(), start));
          if (para === last) selection.Max().SetIndex(Math.max(selection.Max().GetIndex(), end));
        }
        adjusted = new EditSelection(selection);
        const start = selection.Min().GetIndex(),
          end = selection.Max().GetIndex();
        const original =
          first === last && !node.GetCharAttribs().HasAttrib(start, end)
            ? input.copy(start, end - start)
            : CreateTextObject(engine, selection, null);
        undo = new EditUndoTransliteration(
          engine.GetEditEnginePtr(),
          engine.CreateESel(selection),
          mode,
          original,
        );
      }
      for (const { start, end, replacement, offsets } of changes.reverse()) {
        lengthChanged ||= end - start !== replacement.length;
        const delta = ReplaceTextOnly(doc, node, start, replacement, offsets);
        if (para === last) adjusted.Max().SetIndex(adjusted.Max().GetIndex() + delta);
        engine.GetParaPortions().getRef(para).MarkSelectionInvalid(start);
        modified = true;
      }
    }
    if (undo) {
      undo.SetNewSelection(engine.CreateESel(adjusted));
      engine.InsertUndo(undo);
      undo = undefined;
    }
    if (modified) {
      engine.TextModified();
      doc.SetModified(true);
      if (lengthChanged) {
        for (const view of engine.GetEditViews()) {
          const impl = view.getImpl();
          const current = new EditSelection(impl.GetEditSelection());
          for (const cursor of [current.Min(), current.Max()])
            cursor.SetIndex(Math.min(cursor.GetIndex(), cursor.GetNode()?.Len() ?? 0));
          impl.SetEditSelection(current);
        }
      }
      if (engine.IsUpdateLayout()) engine.FormatAndLayout();
    }
    return { selection: adjusted, modified };
  } finally {
    undo?.Dispose();
    wrapper.dispose();
  }
}
