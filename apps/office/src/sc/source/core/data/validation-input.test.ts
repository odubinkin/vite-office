/** @fileoverview Native Calc input validation against typed candidate values. */
import { expect, it } from "vitest";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScConditionMode } from "./conditio.entry";
import { ScDocument } from "./document";
import { CalculateValidationFormula } from "./simpleformulacalc";
import { ScValidationData, ScValidationMode, TableValidationVisibility } from "./validat";

/** Invokes native input validation on owned UTF-16 text. @param rule - Active rule. @param pos - Input cell. @param text - Source input. @returns Admission. */
function accepts(rule: ScValidationData, pos: ScAddress, text: string): boolean {
  const input = unicode(text);
  try {
    return rule.IsDataValid(input, pos);
  } finally {
    input.dispose();
  }
}

it("accepts a numeric formula result and keeps custom validation candidate storage temporary", /** Ports tdf150098 and verifies the input cell is restored after the custom rule check. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  const pos = new ScAddress(0, 3, 0);
  const grammar = FormulaGrammar.Grammar.GRAM_NATIVE;
  try {
    doc.InsertTab(0, name);
    doc.SetValue(new ScAddress(0, 0, 0), 5);
    doc.SetValue(new ScAddress(0, 1, 0), 7);
    doc.SetValue(new ScAddress(0, 2, 0), 12);
    const integer = new ScValidationData(
      ScValidationMode.Whole,
      ScConditionMode.Equal,
      ["A3"],
      doc,
      pos,
      grammar,
    );
    const custom = new ScValidationData(
      ScValidationMode.Custom,
      ScConditionMode.Direct,
      ["A4<10"],
      doc,
      pos,
      grammar,
    );
    try {
      expect(accepts(integer, pos, "=SUM(A1:A2)")).toBe(true);
      expect(accepts(integer, pos, "=1/0")).toBe(false);
      expect(accepts(integer, pos, "12.1")).toBe(false);
      doc.SetValue(pos, 18);
      expect(accepts(custom, pos, "8")).toBe(true);
      expect(accepts(custom, pos, "12")).toBe(false);
      expect(doc.GetValue(pos)).toBe(18);
    } finally {
      integer.Dispose();
      custom.Dispose();
    }
  } finally {
    name.dispose();
    doc.Dispose();
  }
});

it("compares hidden validation lists by typed value and checks the formatted text length", /** Exercises the source mode checks independently of the popup. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  const pos = new ScAddress(0, 0, 0);
  const grammar = FormulaGrammar.Grammar.GRAM_NATIVE;
  try {
    doc.InsertTab(0, name);
    const list = new ScValidationData(
      ScValidationMode.List,
      ScConditionMode.Equal,
      ['"Alpha";"12"'],
      doc,
      pos,
      grammar,
    );
    const length = new ScValidationData(
      ScValidationMode.TextLength,
      ScConditionMode.Equal,
      ["4"],
      doc,
      pos,
      grammar,
    );
    try {
      list.SetListType(TableValidationVisibility.Invisible);
      list.SetIgnoreBlank(false);
      expect(accepts(list, pos, "alpha")).toBe(true);
      list.SetCaseSensitive(true);
      expect(accepts(list, pos, "alpha")).toBe(false);
      expect(accepts(list, pos, "012")).toBe(true);
      expect(accepts(list, pos, "")).toBe(false);
      expect(accepts(length, pos, "1234.00")).toBe(true);
      expect(accepts(length, pos, "12.3")).toBe(true);
      expect(accepts(length, pos, "123.4")).toBe(false);
    } finally {
      list.Dispose();
      length.Dispose();
    }
  } finally {
    name.dispose();
    doc.Dispose();
  }
});

it("preserves matrix previews and quoted formula strings for input validity", /** Checks temporary interpreter results used by the native validity rule. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  const pos = new ScAddress(0, 0, 0);
  const formula = unicode("=B1:C1");
  try {
    doc.InsertTab(0, name);
    doc.SetValue(new ScAddress(1, 0, 0), 5);
    doc.SetValue(new ScAddress(2, 0, 0), 7);
    const result = CalculateValidationFormula(doc, pos, formula);
    expect(result.kind).toBe("matrix");
    if (result.kind === "matrix") {
      expect(result.value).toContain("5");
      expect(result.value).toContain("7");
    }
    const rule = new ScValidationData(
      ScValidationMode.TextLength,
      ScConditionMode.Equal,
      ["3"],
      doc,
      pos,
      FormulaGrammar.Grammar.GRAM_NATIVE,
    );
    try {
      expect(accepts(rule, pos, '="x"')).toBe(true);
      expect(accepts(rule, pos, "x")).toBe(false);
    } finally {
      rule.Dispose();
    }
  } finally {
    formula.dispose();
    name.dispose();
    doc.Dispose();
  }
});
