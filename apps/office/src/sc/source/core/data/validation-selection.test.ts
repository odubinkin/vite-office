/** @fileoverview Calc validation-list input literals and reference formulas. */
import { expect, it } from "vitest";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScConditionMode } from "./conditio.entry";
import { ScDocument } from "./document";
import {
  ScValidationData,
  ScValidationMode,
  TableValidationVisibility,
  type ScValidationListEntry,
} from "./validat";

it("retains native list order, numeric identity, and formula-reference blanks", /** Evaluates both native list sources and visibility. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  const label = unicode("Alpha");
  const pos = new ScAddress(0, 0, 0);
  try {
    doc.InsertTab(0, name);
    doc.SetString(new ScAddress(1, 0, 0), label);
    doc.SetValue(new ScAddress(2, 0, 0), 12);
    const grammar = FormulaGrammar.Grammar.GRAM_NATIVE;
    const literal = new ScValidationData(
      ScValidationMode.List,
      ScConditionMode.Equal,
      ['"Beta";"";"2";"Beta"'],
      doc,
      pos,
      grammar,
    );
    const reference = new ScValidationData(
      ScValidationMode.List,
      ScConditionMode.Equal,
      ["$B$1:$C$2"],
      doc,
      pos,
      grammar,
    );
    try {
      const listed: ScValidationListEntry[] = [];
      expect(literal.FillSelectionList(listed, pos)).toBe(true);
      expect(listed).toEqual([{ input: "Beta" }, { input: "2", value: 2 }, { input: "Beta" }]);
      const cells: ScValidationListEntry[] = [];
      doc.SetAutoCalc(false);
      expect(reference.FillSelectionList(cells, pos)).toBe(true);
      expect(cells).toEqual([{ input: "Alpha" }, { input: "12", value: 12 }, { input: "" }]);
      reference.SetListType(TableValidationVisibility.Invisible);
      expect(reference.FillSelectionList([], pos)).toBe(false);
    } finally {
      literal.Dispose();
      reference.Dispose();
    }
  } finally {
    label.dispose();
    name.dispose();
    doc.Dispose();
  }
});
