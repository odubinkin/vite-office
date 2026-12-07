/** @fileoverview Pinned testToggleRefFlag through Calc's original reference owner. */
import { afterEach, expect, it } from "vitest";
import { FormulaGrammar, type AddressConvention } from "../../../../formula/inc/grammar";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScRefFinder } from "./reffind";

const conv = FormulaGrammar.AddressConvention;
let doc: ScDocument | undefined;

afterEach(
  /** Disposes the sheet and reference context. @returns Nothing. */ () => {
    doc?.Dispose();
    doc = undefined;
  },
);

/** Creates the original finder with one named sheet. @param input - Formula. @param column - Reference column. @param row - Reference row. @param convention - Formula grammar. @returns Native finder. */
function finder(
  input: string,
  column: number,
  row: number,
  convention: AddressConvention = conv.CONV_OOO,
): ScRefFinder {
  doc = new ScDocument();
  const sheet = unicode("Test");
  try {
    expect(doc.InsertTab(0, sheet)).toBe(true);
    return new ScRefFinder(input, new ScAddress(column, row, 0), doc, convention);
  } finally {
    sheet.dispose();
  }
}

it("ports testToggleRefFlag for the complete Calc A1 flag cycle", /** Toggles both axes over the original four steps. @returns Nothing. */ () => {
  const reference = finder("=B100", 1, 5);
  expect(reference.GetText()).toBe("=B100");
  for (const expected of ["=$B$100", "=B$100", "=$B100", "=B100"]) {
    reference.ToggleRel(0, reference.GetText().length);
    expect(reference.GetText()).toBe(expected);
  }
});

it("ports testToggleRefFlag for the complete Excel R1C1 flag cycle", /** Checks the original offset values at D6. @returns Nothing. */ () => {
  const reference = finder("=R2C1", 3, 5, conv.CONV_XL_R1C1);
  expect(reference.GetText()).toBe("=R2C1");
  for (const expected of ["=R2C[-3]", "=R[-4]C1", "=R[-4]C[-3]", "=R2C1"]) {
    reference.ToggleRel(0, reference.GetText().length);
    expect(reference.GetText()).toBe(expected);
  }
});

it("ports testToggleRefFlag at the end of an R1C1 formula", /** Retains the reference selected by a caret past the last character. @returns Nothing. */ () => {
  const reference = finder("=R1C1", 1, 1, conv.CONV_XL_R1C1);
  expect(reference.GetText()).toBe("=R1C1");
  for (const expected of ["=R1C[-1]", "=R[-1]C1", "=R[-1]C[-1]", "=R1C1"]) {
    const end = reference.GetText().length;
    reference.ToggleRel(end, end);
    expect(reference.GetText()).toBe(expected);
  }
});

it("ports testToggleRefFlag for a cursor inside an expression", /** Switches only the address around the caret. @returns Nothing. */ () => {
  const reference = finder("=A1+4", 1, 1);
  expect(reference.GetText()).toBe("=A1+4");
  for (const expected of ["=$A$1+4", "=A$1+4", "=$A1+4", "=A1+4"]) {
    reference.ToggleRel(2, 2);
    expect(reference.GetText()).toBe(expected);
  }
});

it("ports testToggleRefFlag for newline boundaries and converted selections", /** Preserves original UTF-16 selection endpoints. @returns Nothing. */ () => {
  const reference = finder("=SUM(\nA1:A10\n)", 1, 1);
  expect(reference.GetText()).toBe("=SUM(\nA1:A10\n)");
  const steps = [
    [6, 6, "=SUM(\n$A$1:A10\n)", 6, 10],
    [14, 14, "=SUM(\n$A$1:$A$10\n)", 11, 16],
    [2, 6, "=SUM(\nA$1:$A$10\n)", 6, 9],
    [0, 16, "=SUM(\n$A1:A$10\n)", 6, 14],
  ] as const;
  for (const [start, end, expected, first, last] of steps) {
    reference.ToggleRel(start, end);
    expect(reference.GetText()).toBe(expected);
    expect([reference.GetSelStart(), reference.GetSelEnd()]).toEqual([first, last]);
  }
});

it("preserves qualified references and the original external workbook prefix", /** Uses the native sheet bit and each endpoint's local flag cycle. @returns Nothing. */ () => {
  const reference = finder("=Test.A1+'file:///book.ods'#$Data.B2", 1, 1);
  reference.ToggleRel(0, reference.GetText().length);
  expect(reference.GetFound()).toBe(2);
  expect(reference.GetText()).toBe("=$Test.$A$1+'file:///book.ods'#$Data.$B$2");
  reference.ToggleRel(0, reference.GetText().length);
  expect(reference.GetText()).toBe("=$Test.A$1+'file:///book.ods'#$Data.B$2");
});

it("preserves the original recognition of a reference inside a spaced string literal", /** Exercises the finder delimiters independent of formula tokenization. @returns Nothing. */ () => {
  const reference = finder('="value A1 here"', 1, 1);
  reference.ToggleRel(0, reference.GetText().length);
  expect(reference.GetText()).toBe('="value $A$1 here"');
  expect(reference.GetFound()).toBe(1);
});
