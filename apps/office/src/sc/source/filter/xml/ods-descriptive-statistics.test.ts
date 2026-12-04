/** @fileoverview Recalculates the pinned FODS cases for descriptive, paired and ANOVA worksheet functions. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ODF_NAMESPACES } from "../../../../xmloff/source/core/xmltoken";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScXMLImport } from "./xmlimprt";

const { office, table } = ODF_NAMESPACES;

for (const [name, targetCount, namespace = "", directory = "statistical"] of [
  ["mode", 10],
  ["median", 10],
  ["quartile", 25],
  ["kurt", 14],
  ["skew", 31],
  ["correl", 4],
  ["pearson", 6],
  ["covar", 7],
  ["covariance.p", 7, "COM.MICROSOFT."],
  ["covariance.s", 7, "COM.MICROSOFT."],
  ["fdist", 13, "LEGACY."],
  ["finv", 21, "LEGACY."],
  ["f.dist.rt", 13, "COM.MICROSOFT."],
  ["f.inv.rt", 16, "COM.MICROSOFT."],
  ["devsq", 8],
  ["sumproduct", 7, "", "array"],
  ["normsdist", 3, "LEGACY."],
  ["normsinv", 4, "LEGACY."],
  ["norm.s.dist", 14, "COM.MICROSOFT."],
  ["norm.s.inv", 12, "COM.MICROSOFT."],
] as const) {
  it(`recalculates the pinned ${name}.fods function cells`, /** Replays the original numeric and error cases for the implemented function. @returns Nothing. */ () => {
    const source = readFileSync(
      `../../vendor/libreoffice-reference/sc/qa/unit/data/functions/${directory}/fods/${name}.fods`,
      "utf8",
    );
    const xml = new DOMParser().parseFromString(source, "text/xml");
    const document = new ScDocument();
    const comparisons: { address: ScAddress; expected: string | null; formula: string }[] = [];
    try {
      const functionPrefix = `of:=${namespace}${name.toUpperCase()}(`;
      for (const [tab, sheet] of Array.from(xml.getElementsByTagNameNS(table, "table")).entries()) {
        let row = 0;
        for (const rowElement of Array.from(sheet.getElementsByTagNameNS(table, "table-row"))) {
          let column = 0;
          for (const cell of Array.from(rowElement.children)) {
            const formula = cell.getAttributeNS(table, "formula");
            // Each workbook also exercises unrelated functions in its checking formulas.
            // Select direct supported operands and omit source array evaluation, reference unions,
            // and nested expressions in array literals from this scalar function run.
            if (
              formula?.startsWith(functionPrefix) &&
              !formula.includes("MEDIAN(IF(") &&
              !formula.includes("MEDIAN({DATE(") &&
              !formula.includes("DEVSQ([.I2:.I4]~") &&
              !formula.includes("DEVSQ({1;-2;3;1/0;5})") &&
              !formula.endsWith(";a)") &&
              !(
                (name === "fdist" || name === "finv" || name.startsWith("norm")) &&
                cell.hasAttributeNS(table, "number-matrix-rows-spanned")
              ) &&
              (name !== "sumproduct" ||
                /^of:=SUMPRODUCT\(\[\.[A-Z]+\d+:\.[A-Z]+\d+\](?:;\s*\[\.[A-Z]+\d+:\.[A-Z]+\d+\])*\)$/u.test(
                  formula,
                ))
            ) {
              comparisons.push({
                address: new ScAddress(column, row, tab),
                expected: cell.getAttributeNS(office, "value"),
                formula,
              });
            } else if (formula && !(name === "sumproduct" && formula === "of:=1/0")) {
              // Keep the division formula that supplies the original SUMPRODUCT error operand.
              cell.removeAttributeNS(table, "formula");
            }
            column += Number(cell.getAttributeNS(table, "number-columns-repeated") ?? 1);
          }
          row += Number(rowElement.getAttributeNS(table, "number-rows-repeated") ?? 1);
        }
      }
      // The content importer receives the workbook body and styles from the flat fixture.
      for (const child of Array.from(xml.documentElement.children))
        if (
          child.namespaceURI === office &&
          (child.localName === "meta" || child.localName === "settings")
        )
          child.remove();
      new ScXMLImport(document).importContent(
        new XMLSerializer()
          .serializeToString(xml)
          .replace(/(<\/?office:document)(?=[\s>])/gu, "$1-content"),
      );
      expect(comparisons).toHaveLength(targetCount);
      document.CalcAll();
      for (const { address, expected, formula } of comparisons) {
        const description = `sheet ${address.Tab() + 1}, row ${address.Row() + 1}, column ${address.Col() + 1}: ${formula}`;
        const cell = document.GetFormulaCell(address);
        assert(cell, description);
        if (expected === null) expect(cell.GetErrCode(), description).not.toBe(FormulaError.NONE);
        else {
          expect(cell.GetErrCode(), description).toBe(FormulaError.NONE);
          const value = Number(expected);
          const scale = Math.max(1, Math.abs(value));
          expect(cell.GetValue() / scale, description).toBeCloseTo(value / scale, 10);
        }
      }
    } finally {
      document.Dispose();
    }
  });
}
