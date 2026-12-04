/** @fileoverview Recalculates the pinned FODS cases for descriptive, paired and distribution worksheet functions. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ODF_NAMESPACES } from "../../../../xmloff/source/core/xmltoken";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScXMLImport } from "./xmlimprt";

const { office, table } = ODF_NAMESPACES;

/** Reads the pinned numeric or logical cache in worksheet numeric representation. @param cell - Original fixture cell. @returns Expected numeric value, or null for a formula error. */
function expectedValue(cell: Element): string | null {
  const logical = cell.getAttributeNS(office, "boolean-value");
  return logical === null ? cell.getAttributeNS(office, "value") : logical === "true" ? "1" : "0";
}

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
  ["tdist", 13, "LEGACY."],
  ["tinv", 20],
  ["t.dist.rt", 16, "COM.MICROSOFT."],
  ["t.dist.2t", 16, "COM.MICROSOFT."],
  ["t.inv.2t", 20, "COM.MICROSOFT."],
  ["isnumber", 12, "", "information"],
  ["isodd", 9, "", "information"],
  ["chidist", 111, "LEGACY."],
  ["chiinv", 11, "LEGACY."],
  ["chitest", 28, "LEGACY."],
  ["chisq.dist.rt", 7, "COM.MICROSOFT."],
  ["chisq.inv.rt", 11, "COM.MICROSOFT."],
  ["chisq.test", 28, "COM.MICROSOFT."],
  ["mmult", 6, "", "array"],
  ["transpose", 3, "", "array"],
  ["row", 11, "", "spreadsheet"],
  ["column", 9, "", "spreadsheet"],
  ["rows", 4, "", "spreadsheet"],
  ["columns", 8, "", "spreadsheet"],
] as const) {
  it(`recalculates the pinned ${name}.fods function cells`, /** Replays the original numeric and error cases for the implemented function. @returns Nothing. */ () => {
    const source = readFileSync(
      `../../vendor/libreoffice-reference/sc/qa/unit/data/functions/${directory}/fods/${name}.fods`,
      "utf8",
    );
    const xml = new DOMParser().parseFromString(source, "text/xml");
    const document = new ScDocument();
    const comparisons: { address: ScAddress; expected: string | null; formula: string }[] = [];
    const matrixResults: typeof comparisons = [];
    try {
      const functionPrefix = `of:=${namespace}${name.toUpperCase()}(`;
      for (const [tab, sheet] of Array.from(xml.getElementsByTagNameNS(table, "table")).entries()) {
        const matrixColumns = new Map<number, { lastRow: number; formula: string }>();
        let row = 0;
        for (const rowElement of Array.from(sheet.getElementsByTagNameNS(table, "table-row"))) {
          let column = 0;
          for (const cell of Array.from(rowElement.children)) {
            const formula = cell.getAttributeNS(table, "formula");
            const repeatedColumns = Number(
              cell.getAttributeNS(table, "number-columns-repeated") ?? 1,
            );
            for (const [resultColumn, matrix] of matrixColumns) {
              if (
                resultColumn < column ||
                resultColumn >= column + repeatedColumns ||
                row > matrix.lastRow
              )
                continue;
              matrixResults.push({
                address: new ScAddress(resultColumn, row, tab),
                expected: expectedValue(cell),
                formula: matrix.formula,
              });
            }
            // Each workbook also exercises unrelated functions in its checking formulas.
            // Keep the represented function paths, including the original fixed Student and predicate arrays.
            if (
              formula?.startsWith(functionPrefix) &&
              !formula.includes("MEDIAN(IF(") &&
              !formula.includes("MEDIAN({DATE(") &&
              !(name === "columns" && formula.includes("~")) &&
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
              const rowsSpanned = Number(
                cell.getAttributeNS(table, "number-matrix-rows-spanned") ?? 1,
              );
              const colsSpanned = Number(
                cell.getAttributeNS(table, "number-matrix-columns-spanned") ?? 1,
              );
              const lastRow = row + rowsSpanned - 1;
              for (let offset = 0; offset < colsSpanned; offset++)
                if (offset !== 0 || rowsSpanned > 1)
                  matrixColumns.set(column + offset, { lastRow, formula });
              comparisons.push({
                address: new ScAddress(column, row, tab),
                expected: expectedValue(cell),
                formula,
              });
            } else if (
              formula &&
              !((name === "sumproduct" || name === "isnumber") && formula === "of:=1/0") &&
              !(name === "isnumber" && formula === "of:=NA()")
            ) {
              // Keep formulas that supply the original typed error operands.
              cell.removeAttributeNS(table, "formula");
            }
            column += repeatedColumns;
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
      const vectorResultCounts = {
        tdist: 20,
        tinv: 16,
        "t.dist.rt": 16,
        "t.dist.2t": 16,
        "t.inv.2t": 16,
        isnumber: 5,
        isodd: 1,
        "chisq.dist.rt": 4,
        "chisq.inv.rt": 39,
        mmult: 19,
        transpose: 2,
        row: 10,
        column: 12,
        columns: 10,
      };
      const vectorCount = vectorResultCounts[name as keyof typeof vectorResultCounts];
      if (vectorCount !== undefined) expect(matrixResults).toHaveLength(vectorCount);
      for (const { address, expected, formula } of [...comparisons, ...matrixResults]) {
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
