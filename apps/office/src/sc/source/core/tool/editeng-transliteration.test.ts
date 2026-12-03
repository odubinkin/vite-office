/** @fileoverview Pinned EditEngine transliteration cases through Calc's actual field editor. */
import { expect, it } from "vitest";
import { EditUndoTransliteration } from "../../../../editeng/source/editeng/editundo.transliteration";
import { ESelection } from "../../../../editeng/inc/ESelection";
import { TransliterateText } from "../../../../editeng/source/editeng/impedit4.transliteration";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { TransliterationFlags as Mode } from "../../../../i18nutil/inc/transliteration";
import { ScDocument } from "../../../inc/document";
import { ScFieldEditEngine } from "./editutil";

/** Uses the native document edit engine and its real process BreakIterator. @param value - Initial text. @param first - First UTF-16 endpoint. @param last - Last UTF-16 endpoint. @param mode - Original source mode. @param finalParagraph - Last selected paragraph. @returns Converted paragraph content. */
function convert(
  value: string,
  first: number,
  last: number,
  mode: Mode,
  finalParagraph = 0,
): string {
  const doc = new ScDocument();
  const engine = new ScFieldEditEngine(doc, doc.GetEditEnginePool());
  engine.EnableUndo(false);
  engine.SetUpdateLayout(false);
  const input = unicode(value);
  try {
    engine.SetTextCurrentDefaults(input);
    const impl = engine.getImpl();
    TransliterateText(
      impl,
      impl.CreateNormalizedSel(new ESelection(0, first, finalParagraph, last)),
      mode,
    );
    const output = engine.GetText();
    try {
      return text(output);
    } finally {
      output.dispose();
    }
  } finally {
    input.dispose();
    engine.Dispose();
    doc.Dispose();
  }
}

const names = ["Mary Jones met joe Smith. Time Passed.", "CURRENT IS EQUAL TO 10 A"] as const;

it.each([
  [names[0], 0, 25, Mode.SENTENCE_CASE, "Mary jones met joe smith. Time Passed."],
  [names[0], 12, 12, Mode.TITLE_CASE, "Mary Jones Met joe Smith. Time Passed."],
  [names[0], 12, 12, Mode.LOWERCASE_UPPERCASE, "Mary Jones MET joe Smith. Time Passed."],
  [names[0], 12, 12, Mode.UPPERCASE_LOWERCASE, names[0]],
  [names[0], 14, 14, Mode.TITLE_CASE, "Mary Jones Met joe Smith. Time Passed."],
  [names[0], 14, 14, Mode.LOWERCASE_UPPERCASE, "Mary Jones MET joe Smith. Time Passed."],
  [names[0], 14, 14, Mode.UPPERCASE_LOWERCASE, names[0]],
  [names[0], 24, 24, Mode.TITLE_CASE, names[0]],
  [names[0], 24, 24, Mode.LOWERCASE_UPPERCASE, "Mary Jones met joe SMITH. Time Passed."],
  [names[0], 24, 24, Mode.UPPERCASE_LOWERCASE, "Mary Jones met joe smith. Time Passed."],
  [names[0], 12, 12, Mode.TITLE_CASE, "Mary Jones Met joe Smith. Time Passed."],
  [names[0], 12, 12, Mode.LOWERCASE_UPPERCASE, "Mary Jones MET joe Smith. Time Passed."],
  [names[0], 12, 12, Mode.UPPERCASE_LOWERCASE, names[0]],
  [names[0], 11, 14, Mode.TITLE_CASE, "Mary Jones Met joe Smith. Time Passed."],
  [names[0], 11, 14, Mode.LOWERCASE_UPPERCASE, "Mary Jones MET joe Smith. Time Passed."],
  [names[0], 11, 14, Mode.UPPERCASE_LOWERCASE, names[0]],
  [names[0], 12, 14, Mode.TITLE_CASE, "Mary Jones mEt joe Smith. Time Passed."],
  [names[0], 12, 14, Mode.LOWERCASE_UPPERCASE, "Mary Jones mET joe Smith. Time Passed."],
  [names[0], 12, 14, Mode.UPPERCASE_LOWERCASE, names[0]],
  [names[0], 11, 13, Mode.TITLE_CASE, "Mary Jones Met joe Smith. Time Passed."],
  [names[0], 11, 13, Mode.LOWERCASE_UPPERCASE, "Mary Jones MEt joe Smith. Time Passed."],
  [names[0], 11, 13, Mode.UPPERCASE_LOWERCASE, names[0]],
  [names[0], 7, 21, Mode.SENTENCE_CASE, "Mary JoNes met joe smith. Time Passed."],
  [names[0], 7, 21, Mode.TITLE_CASE, "Mary JoNes Met Joe Smith. Time Passed."],
  [names[0], 7, 21, Mode.LOWERCASE_UPPERCASE, "Mary JoNES MET JOE SMith. Time Passed."],
  [names[0], 7, 21, Mode.UPPERCASE_LOWERCASE, "Mary Jones met joe smith. Time Passed."],
  [names[0], 15, 38, Mode.SENTENCE_CASE, "Mary Jones met Joe smith. Time passed."],
  [names[0], 15, 38, Mode.TITLE_CASE, "Mary Jones met Joe Smith. Time Passed."],
  [names[0], 15, 38, Mode.LOWERCASE_UPPERCASE, "Mary Jones met JOE SMITH. TIME PASSED."],
  [names[0], 15, 38, Mode.UPPERCASE_LOWERCASE, "Mary Jones met joe smith. time passed."],
  [names[1], 0, 19, Mode.SENTENCE_CASE, "Current is equal to 10 A"],
  [names[1], 0, 19, Mode.TITLE_CASE, "Current Is Equal To 10 A"],
  [names[1], 0, 19, Mode.LOWERCASE_UPPERCASE, names[1]],
  [names[1], 0, 19, Mode.UPPERCASE_LOWERCASE, "current is equal to 10 A"],
] as const)(
  "testTransliterate %j at %i–%i (mode %i)",
  /** Replays the pinned expected paragraph. @param value - Input. @param first - Start. @param last - End. @param mode - Source mode. @param expected - Expected output. @returns Nothing. */ (
    value,
    first,
    last,
    mode,
    expected,
  ) => {
    expect(convert(value, first, last, mode)).toBe(expected);
  },
);

it.each([
  ["   text", 0, 3, Mode.SENTENCE_CASE, "   text"],
  ["   text", 0, 3, Mode.TITLE_CASE, "   text"],
  ["   text", 0, 3, Mode.LOWERCASE_UPPERCASE, "   text"],
  ["   text", 0, 3, Mode.UPPERCASE_LOWERCASE, "   text"],
  ["text    ", 4, 8, Mode.SENTENCE_CASE, "text    "],
  ["text    ", 4, 8, Mode.TITLE_CASE, "text    "],
  ["text    ", 4, 8, Mode.LOWERCASE_UPPERCASE, "text    "],
  ["text    ", 4, 8, Mode.UPPERCASE_LOWERCASE, "text    "],
  ["   -1", 0, 3, Mode.SENTENCE_CASE, "   -1"],
  ["   -1", 0, 3, Mode.TITLE_CASE, "   -1"],
  ["   -1", 0, 3, Mode.LOWERCASE_UPPERCASE, "   -1"],
  ["   -1", 0, 3, Mode.UPPERCASE_LOWERCASE, "   -1"],
  ["-1    ", 2, 6, Mode.SENTENCE_CASE, "-1    "],
  ["-1    ", 2, 6, Mode.TITLE_CASE, "-1    "],
  ["-1    ", 2, 6, Mode.LOWERCASE_UPPERCASE, "-1    "],
  ["-1    ", 2, 6, Mode.UPPERCASE_LOWERCASE, "-1    "],
  ["   -1", 0, 5, Mode.SENTENCE_CASE, "   -1"],
  ["   -1", 0, 5, Mode.TITLE_CASE, "   -1"],
  ["   -1", 0, 5, Mode.LOWERCASE_UPPERCASE, "   -1"],
  ["   -1", 0, 5, Mode.UPPERCASE_LOWERCASE, "   -1"],
  ["-1   ", 0, 5, Mode.SENTENCE_CASE, "-1   "],
  ["-1   ", 0, 5, Mode.TITLE_CASE, "-1   "],
  ["-1   ", 0, 5, Mode.LOWERCASE_UPPERCASE, "-1   "],
  ["-1   ", 0, 5, Mode.UPPERCASE_LOWERCASE, "-1   "],
] as const)(
  "testTdf148148CaseWhitespaceOnlyTransliteration %j at %i–%i (mode %i)",
  /** Replays the pinned expected paragraph. @param value - Input. @param first - Start. @param last - End. @param mode - Source mode. @param expected - Expected output. @returns Nothing. */ (
    value,
    first,
    last,
    mode,
    expected,
  ) => {
    expect(convert(value, first, last, mode)).toBe(expected);
  },
);

it("ports title case punctuation and tdf147196 across paragraphs", /** Replays the original multiline assertion and punctuation fixture. @returns Nothing. */ () => {
  expect(convert("one (two) three", 0, 15, Mode.TITLE_CASE)).toBe("One (Two) Three");
  expect(
    convert(
      '2.2 Publication of information - CAA\nSection 4.2 of a CA\'s Certificate Policy and/or Certification Practice Statement SHALL state the CA\'s policy or practice on processing CAA Records for Fully Qualified Domain Names; that policy shall be consistent with these Requirements. \n\nIt shall clearly specify the set of Issuer Domain Names that the CA recognises in CAA "issue" or "issuewild" records as permitting it to issue. The CA SHALL log all actions taken, if any, consistent with its processing practice.',
      0,
      232,
      Mode.TITLE_CASE,
      3,
    ),
  ).toBe(
    '2.2 Publication Of Information - Caa\nSection 4.2 Of A Ca\'s Certificate Policy And/Or Certification Practice Statement Shall State The Ca\'s Policy Or Practice On Processing Caa Records For Fully Qualified Domain Names; That Policy Shall Be Consistent With These Requirements. \n\nIt Shall Clearly Specify The Set Of Issuer Domain Names That The Ca Recognises In Caa "Issue" Or "Issuewild" Records As Permitting It To Issue. The Ca Shall Log All Actions Taken, If Any, Consistent With Its Processing Practice.',
  );
});

it("retains the source first-paragraph clipping and supplementary title offsets", /** Covers the observed edge cases from EditEngine and the title body. @returns Nothing. */ () => {
  expect(convert("aBC def\nz", 0, 1, Mode.TITLE_CASE, 1)).toBe("ABC Def\nZ");
  expect(convert("😀a", 0, 3, Mode.TITLE_CASE)).toBe("\ud83d\ude00\ude00A");
});

it("restores the original edit selection after a length-changing undo and redo", /** Exercises the native edit undo action over the original EditDoc rather than a browser string snapshot. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const engine = new ScFieldEditEngine(doc, doc.GetEditEnginePool());
  engine.SetUpdateLayout(false);
  const input = unicode("x oﬃce y");
  const impl = engine.getImpl();
  try {
    engine.SetTextCurrentDefaults(input);
    const old = new ESelection(0, 2, 0, 6);
    const payload = input.copy(2, 4);
    const undo = new EditUndoTransliteration(engine, old, Mode.LOWERCASE_UPPERCASE, payload);
    try {
      impl.SetUndoMode(true);
      const selected = impl.CreateNormalizedSel(old);
      const { selection } = TransliterateText(impl, selected, Mode.LOWERCASE_UPPERCASE);
      undo.SetNewSelection(impl.CreateESel(selection));
      expect(text(impl.GetEditDoc().GetObject(0)?.GetString() ?? input)).toBe("x OFFICE y");
      undo.Undo();
      expect(text(impl.GetEditDoc().GetObject(0)?.GetString() ?? input)).toBe("x oﬃce y");
      undo.Redo();
      expect(text(impl.GetEditDoc().GetObject(0)?.GetString() ?? input)).toBe("x OFFICE y");
    } finally {
      undo.Dispose();
      impl.SetUndoMode(false);
    }
  } finally {
    input.dispose();
    engine.Dispose();
    doc.Dispose();
  }
});
