/** @fileoverview Modeless Word Count child state and native selection/document statistics. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { WORD_COUNT } from "../../../../offapi/com/sun/star/i18n/WordType";
import { g_pBreakIt } from "../../core/bastyp/breakit";
import { SwNodeIndex, SwPosition } from "../../core/crsr/pam";
import type { SwDoc } from "../../core/doc/doc";
import { CountWordsInRange } from "../../core/doc/docedt";
import { SwDocStat } from "../../core/doc/docstat";
import { SwNodes } from "../../core/docnode/nodes";
import { SwPostItFieldType } from "../../core/fields/docufld";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Reads the start of the native scanner word only while the caret is inside it. @param position - Original caret. @returns Start offset of the current word, when inside. */
function InsideWord(position: SwPosition): number | undefined {
  const node = position.GetNode().GetTextNode();
  const offset = position.GetContentIndex();
  if (!node || offset === 0 || offset === node.Len()) return undefined;
  const value = unicode(node.GetText());
  try {
    const locale = g_pBreakIt.GetLocale(node.GetLang(offset));
    const word = g_pBreakIt
      .GetWordBreakIter()
      .getWordBoundary(value, offset, locale, WORD_COUNT, true);
    return word.startPos < offset && offset < word.endPos ? word.startPos : undefined;
  } finally {
    value.dispose();
  }
}

/** Counts the native body ranges on both sides of the cursor, keeping a partial word in the trailing range. @param shell - Original Writer cursor owner. @returns Counts before and after. */
export function CountWordsBeforeAfterCursor(shell: SwWrtShell): readonly [number, number] {
  const nodes = shell.GetDoc().GetNodes();
  const leading = new SwNodeIndex(nodes.GetEndOfAutotext());
  const trailing = new SwNodeIndex(nodes.GetEndOfContent());
  try {
    const first = SwNodes.GoNext(leading);
    const last = SwNodes.GoPrevious(trailing);
    if (!first || !last) return [0, 0];
    const point = shell.GetCursor().GetPoint();
    const start = new SwPosition(first);
    const end = new SwPosition(last, last.Len());
    const split = new SwPosition(point.GetNode(), InsideWord(point) ?? point.GetContentIndex());
    const before = new SwDocStat(),
      after = new SwDocStat();
    try {
      CountWordsInRange(start, split, before);
      CountWordsInRange(split, end, after);
      return [before.nWord, after.nWord];
    } finally {
      split.Dispose();
      start.Dispose();
      end.Dispose();
    }
  } finally {
    leading.Dispose();
    trailing.Dispose();
  }
}

/** The two live count columns and cursor-relative indicators. */
export interface SwWordCountValues {
  readonly selection: Readonly<SwDocStat>;
  readonly document: Readonly<SwDocStat>;
  readonly cursor: readonly [before: number, after: number];
  readonly comments: number;
}

/** Owns the per-view modeless word-count window and its frozen cursor counts. */
export class SwWordCountWrapper {
  private open = false;
  private document: SwDoc | undefined;
  private cachedCursor: readonly [number, number] | undefined;

  /** Binds the original active editing shell used by both count surfaces. @param shell - Active Writer shell. @param changed - Child window state notification. @returns Word-count child owner. */
  public constructor(
    private readonly shell: SwWrtShell,
    private readonly changed: () => void,
  ) {}

  /** Toggles the native view child window. @returns Nothing. */
  public Toggle(): void {
    this.open = !this.open;
    this.cachedCursor = undefined;
    this.changed();
  }

  /** Reports whether the original child window is open. @returns Visibility. */
  public IsOpen(): boolean {
    return this.open;
  }

  /** Counts the original marked cursor ring. @returns Live selected statistics. */
  private CountSelection(): SwDocStat {
    const stat = new SwDocStat();
    for (const range of this.shell.GetCursor().GetRingContainer())
      if (range.HasMark()) CountWordsInRange(range.Start(), range.End(), stat);
    return stat;
  }

  /** Projects the original status label, using the total when selected text has no countable characters. @returns Status string. */
  public GetStatus(): string {
    const selected = this.CountSelection();
    const stats = selected.nChar
      ? selected
      : this.shell.GetDoc().getIDocumentStatistics().GetUpdatedDocStat();
    const number = new Intl.NumberFormat();
    return `${selected.nChar ? "Selected: " : ""}${number.format(stats.nWord)} ${stats.nWord === 1 ? "word" : "words"}, ${number.format(stats.nChar)} ${stats.nChar === 1 ? "character" : "characters"}`;
  }

  /** Refreshes selection and document counts, keeping cursor indicators stable inside a word. @returns Native statistics and relative counts. */
  public GetValues(): SwWordCountValues {
    const document = this.shell.GetDoc();
    const point = this.shell.GetCursor().GetPoint();
    if (document !== this.document || !this.cachedCursor || InsideWord(point) === undefined)
      this.cachedCursor = CountWordsBeforeAfterCursor(this.shell);
    this.document = document;
    return {
      selection: this.CountSelection(),
      document: document.getIDocumentStatistics().GetUpdatedDocStat(),
      cursor: this.cachedCursor,
      comments: [...SwPostItFieldType.Get(document).GatherFields()].length,
    };
  }
}
