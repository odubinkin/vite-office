/** @fileoverview Pinned Calc AutoFill source fixtures and model contracts. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { ScAddress, ScRange } from "../../../inc/address";
import { CellType, FillDir, SetFillModeCopy } from "../../../inc/global";
import { ScUserList } from "../../../inc/userlist";
import { ScTableProtection } from "./tabprotection";
import { readOdsDocument } from "../../filter/xml/xmlwrap";
import { ScDocShell } from "../../ui/docshell/docsh";
import { ScCellMergeOption } from "../../ui/view/cellmergeoption";
import { GetAutoFillPreview } from "./table4.fill-auto";
import { GetFillText } from "./table4.fill-series";

const down = FillDir.FILL_TO_BOTTOM;
const up = FillDir.FILL_TO_TOP;
const right = FillDir.FILL_TO_RIGHT;
const left = FillDir.FILL_TO_LEFT;
const months =
  "January,February,March,April,May,June,July,August,September,October,November,December";

/** Original source direction, area coordinates and fill count. */
type Fill = readonly [FillDir, number, number, number, number, number];
/** Native fixture area and expected comparison offset. */
type Comparison = readonly [number, number, number, number, number, number, number?];
const smallFills: readonly Fill[] = [
  [right, 4, 5, 6, 7, 3],
  [left, 4, 5, 6, 7, 3],
  [down, 1, 18, 3, 19, 2],
  [up, 1, 18, 3, 19, 2],
];
const mergedFills: readonly Fill[] = [
  [right, 7, 5, 12, 7, 6],
  [left, 7, 5, 12, 7, 6],
  [down, 1, 20, 3, 23, 4],
  [up, 1, 20, 3, 23, 4],
];
const mergedExpected: readonly Comparison[] = [
  [1, 5, 18, 7, 0, 4],
  [1, 16, 3, 27, 4, 0],
];
const fixtures = [
  {
    name: "tdf88782_AutofillLinearNumbersInMergedCells",
    fills: [
      [down, 1, 8, 3, 14, 7],
      [down, 5, 8, 7, 17, 10],
      [down, 9, 8, 10, 13, 6],
      [right, 9, 30, 16, 35, 8],
      [left, 9, 30, 16, 35, 8],
    ],
    compare: [
      [1, 8, 10, 27, 22, 0],
      [1, 30, 24, 35, 0, 16],
    ],
    merge: true,
  },
  {
    name: "tdf137621_autofillMergedBool",
    fills: [[right, 0, 4, 3, 5, 8]],
    compare: [[4, 4, 11, 5, 0, 3]],
  },
  {
    name: "tdf137205_AutofillDatesInMergedCells",
    fills: [[right, 1, 5, 4, 7, 8]],
    compare: [[5, 5, 12, 7, 0, 5]],
  },
  {
    name: "tdf137653_137654_autofillUserlist",
    fills: smallFills,
    compare: [
      [1, 5, 9, 7, 0, 4],
      [1, 16, 3, 21, 4, 0],
    ],
    list: months,
    matchList: true,
  },
  {
    name: "tdf113500_autofillMixed",
    fills: smallFills,
    compare: [
      [1, 5, 9, 6, 0, 4],
      [1, 16, 3, 21, 4, 0, 2],
    ],
  },
  {
    name: "tdf137625_autofillMergedUserlist",
    fills: mergedFills,
    compare: mergedExpected,
    list: months,
    matchList: true,
  },
  {
    name: "tdf137624_autofillMergedMixed",
    fills: mergedFills,
    compare: mergedExpected,
    list: "1aa,2bb,3cc,4dd,5ee,6ff",
  },
] satisfies readonly {
  readonly name: string;
  readonly fills: readonly Fill[];
  readonly compare: readonly Comparison[];
  readonly merge?: boolean;
  readonly list?: string;
  readonly matchList?: boolean;
}[];

it.each(fixtures)(
  "ports the original AutoFill comparison in $name",
  /** Runs source operations on the pinned ODS document and compares the fixture's reference cells. @param fixture - Source range, directions and comparison areas. @returns Completion. */ async (
    fixture,
  ) => {
    SetFillModeCopy(false);
    const doc = await readOdsDocument(
      new Uint8Array(
        readFileSync(`../../vendor/libreoffice-reference/sc/qa/unit/data/ods/${fixture.name}.ods`),
      ),
    );
    const shell = new ScDocShell(doc);
    const table = doc.FetchTable(0);
    assert(table);
    try {
      const lists = new ScUserList(false);
      if ("list" in fixture && fixture.list) {
        lists.Append(fixture.list);
        shell.GetAppOptions().SetUserList(lists);
      }
      if ("merge" in fixture && fixture.merge)
        expect(
          shell
            .GetDocFunc()
            .MergeCells(new ScCellMergeOption(new ScRange(9, 11, 0, 10, 13, 0)), false, true, true),
        ).toBe(true);
      for (const [direction, col, row, endCol, endRow, count] of fixture.fills)
        expect(
          shell
            .GetDocFunc()
            .FillAuto(new ScRange(col, row, 0, endCol, endRow, 0), null, direction, count, true),
        ).toBe(true);

      for (const [col1, row1, col2, row2, dx, dy, step = 1] of fixture.compare) {
        const list = "matchList" in fixture && fixture.matchList ? lists.At(0) : undefined;
        for (let col = col1; col <= col2; col += step)
          for (let row = row1; row <= row2; row++) {
            const actual = table.GetRefCellValue(col, row);
            const target = table.GetRefCellValue(col + dx, row + dy);
            const coordinate = `${col},${row}`;
            expect(actual.getType(), coordinate).toBe(target.getType());
            if (actual.getType() === CellType.CELLTYPE_VALUE)
              expect(actual.getDouble(), coordinate).toBe(target.getDouble());
            else {
              const value = GetFillText(actual) ?? "";
              const expected = GetFillText(target) ?? "";
              if (list)
                expect(list.GetSubIndex(value)?.index, coordinate).toBe(
                  list.GetSubIndex(expected)?.index,
                );
              else expect(value, coordinate).toBe(expected);
            }
          }
      }
    } finally {
      shell.Close();
    }
  },
);

it("ports XCellSeries AutoFill in both directions from a single source cell", /** Verifies the source one-cell seed and three-cell sum contract. @returns Nothing. */ () => {
  SetFillModeCopy(false);
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  try {
    const seed = new ScRange(1, 1, 0);
    const initial = 7;
    doc.SetValue(seed.aStart, initial);
    for (const direction of [right, down]) {
      expect(shell.GetDocFunc().FillAuto(new ScRange(seed), null, direction, 2, true)).toBe(true);
      let sum = 0;
      for (let index = 0; index < 3; index++)
        sum += doc.GetValue(
          new ScAddress(
            1 + (direction === right ? index : 0),
            1 + (direction === down ? index : 0),
            0,
          ),
        );
      expect(sum).toBe(initial * 3 + 3);
    }
  } finally {
    shell.Close();
  }
});

it("rejects protected destinations and skips hidden rows without overwriting existing data", /** Verifies native protection and filtered filling through the operation owner. @returns Nothing. */ () => {
  SetFillModeCopy(false);
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  try {
    const protection = new ScTableProtection();
    protection.setProtected(true);
    doc.SetTabProtection(0, protection);
    const source = new ScRange(0, 0, 0);
    doc.SetValue(source.aStart, 3);
    expect(shell.GetDocFunc().FillAuto(source, null, down, 4, true)).toBe(false);
    expect(shell.GetUndoManager().GetUndoAction()).toBeUndefined();
    doc.SetTabProtection(0, undefined);
    const hidden = new ScAddress(0, 2, 0);
    doc.SetValue(hidden, 42);
    doc.FetchTable(0)?.SetRowHidden(2, 2, true);
    expect(shell.GetDocFunc().FillAuto(source, null, down, 4, true)).toBe(true);
    expect(doc.GetValue(hidden)).toBe(42);
    expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(4);
    expect(doc.GetValue(new ScAddress(0, 4, 0))).toBe(6);
  } finally {
    shell.Close();
  }
});

it("preserves the original mismatch between merged fill quick help and the committed series", /** Compares native legacy hint analysis with the newer merged fill branch. @returns Nothing. */ () => {
  SetFillModeCopy(false);
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  const table = doc.FetchTable(0);
  assert(table);
  try {
    const operations = shell.GetDocFunc();
    doc.SetValue(new ScAddress(0, 0, 0), 10);
    doc.SetValue(new ScAddress(2, 0, 0), 20);
    for (const column of [0, 2]) {
      const pair = new ScRange(column, 0, 0, column + 1, 0, 0);
      expect(operations.MergeCells(new ScCellMergeOption(pair), false, true, true)).toBe(true);
    }
    const source = new ScRange(0, 0, 0, 3, 0, 0);
    expect(GetAutoFillPreview(table, source, 4, 0)).toBe("11");
    expect(operations.FillAuto(source, null, right, 1, true)).toBe(true);
    expect(doc.GetValue(new ScAddress(4, 0, 0))).toBe(30);
  } finally {
    shell.Close();
  }
});
