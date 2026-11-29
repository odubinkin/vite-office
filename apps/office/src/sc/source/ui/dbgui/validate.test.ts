/** @fileoverview Native Criteria list conversion and validation time interval behavior. */
import { expect, it } from "vitest";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { ScConditionMode } from "../../core/data/conditio.entry";
import { ScValidationMode } from "../../core/data/validat";
import { createCalcSession } from "../../../browser/composition/calc-module";
import { GetFormulaFromStringList, GetStringListFromFormula, ScValidationDlg } from "./validate";

it("keeps quoted empty items and skips missing separators in the Criteria editor", /** Verifies original literal list conversions. @returns Nothing. */ () => {
  expect(GetStringListFromFormula('"abc";;;"def";"";"the ""quoted"" item"')).toBe(
    'abc\ndef\n\nthe "quoted" item',
  );
  expect(GetFormulaFromStringList('a;b\n\n"quotes"')).toBe('"a;b";"";"""quotes"""');
  expect(GetFormulaFromStringList("")).toBe('""');
  expect(GetStringListFromFormula("$A$1:$A$5")).toBeUndefined();
});

it("rewrites a late-to-early time interval as the opposite comparison with ordered operands", /** Exercises the native time conversion and comparison. @returns Nothing. */ () => {
  const session = createCalcSession();
  try {
    const model = new ScValidationDlg(session.controller.viewData);
    const rule = model.CreateValidation({
      ...model.initial,
      allow: ScValidationMode.Time,
      operation: ScConditionMode.Between,
      first: "18:00:00",
      second: "06:00:00",
    });
    try {
      expect(rule.GetOperation()).toBe(ScConditionMode.NotBetween);
      expect(rule.GetExpression(model.position, 0, FormulaGrammar.Grammar.GRAM_NATIVE)).toBe(
        "0.25",
      );
      expect(rule.GetExpression(model.position, 1, FormulaGrammar.Grammar.GRAM_NATIVE)).toBe(
        "0.75",
      );
    } finally {
      rule.Dispose();
    }
  } finally {
    session.Close();
  }
});
