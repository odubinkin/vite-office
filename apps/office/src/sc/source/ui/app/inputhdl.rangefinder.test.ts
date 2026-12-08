/** @fileoverview Original formula RangeFinder scanner, palette and referenced-cell geometry. */
import { assert, expect, it } from "vitest";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import {
  COL_GREEN,
  COL_LIGHTBLUE,
  COL_LIGHTMAGENTA,
  COL_LIGHTRED,
} from "../../../../tools/inc/color";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocShell } from "../docshell/docsh";
import { HitRangeFinder, RFMouseMove, RfCorner } from "../view/gridwin.rangefinder";
import { InitRangeFinder, RangeFinderOffset } from "./inputhdl.rangefinder";

it("colors original distinct and repeated references while skipping string literals and preserving quoted sheets", /** Exercises source reference parsing and index-based palette allocation. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  const name = unicode("Other sheet");
  try {
    expect(doc.InsertTab(1, name)).toBe(true);
    const source = "=SUM($A1:B$3;$A1:B$3;\"C7\";\n'Other sheet'.D4)";
    const list = InitRangeFinder(source, doc, new ScAddress(4, 4, 0), shell.GetTitle());
    const [first, duplicate, remote] = list?.GetEntries() ?? [];
    assert(list && first && duplicate && remote);
    expect(list.GetEntries()).toHaveLength(3);
    expect(first.nColor).toBe(COL_LIGHTBLUE);
    expect(duplicate.nColor).toBe(first.nColor);
    expect(remote.nColor).toBe(COL_LIGHTMAGENTA);
    expect(remote.aRef.GetVars()).toEqual([3, 3, 1, 3, 3, 1]);
    expect(remote.maSel.start.nPara).toBe(1);
    const [from, to] = [
      RangeFinderOffset(source, remote.maSel.start),
      RangeFinderOffset(source, remote.maSel.end),
    ];
    expect(source.slice(from, to)).toBe("'Other sheet'.D4");
    expect(list.FindColor(new ScRange(2, 2, 0), 0)).toBe(COL_GREEN);
    expect(list.FindColor(new ScRange(2, 2, 0), 1)).toBe(COL_LIGHTRED);
    expect(list.FindColor(remote.aRef, 1)).toBe(remote.nColor);
  } finally {
    name.dispose();
    shell.Close();
  }
});

it("retains native negative R1C1 positions and the original limit of 128 references", /** Applies the source scanner with relative address origins. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetGrammar(FormulaGrammar.Grammar.GRAM_ENGLISH_XL_R1C1);
    const cursor = new ScAddress(3, 4, 0);
    const reference = "R[-1]C[-2]";
    const list = InitRangeFinder(
      "=" + Array<string>(130).fill(reference).join("+"),
      doc,
      cursor,
      shell.GetTitle(),
    );
    expect(list?.GetEntries()).toHaveLength(128);
    expect(list?.GetEntries()[0]?.aRef.GetVars()).toEqual([1, 3, 0, 1, 3, 0]);
  } finally {
    shell.Close();
  }
});

it("uses reverse paint order and retains native row-based horizontal overflow correction", /** Exercises the original resize and move hit priority, release order and source overflow arithmetic. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const list = InitRangeFinder("=D4:F6+D4:F6", doc, new ScAddress(), shell.GetTitle());
    assert(list);
    const entries = list.GetEntries();
    const point = { column: 5, row: 5, x: 28, y: 18, width: 30, height: 20 };
    const corner = HitRangeFinder(entries, 0, point);
    assert(corner && entries[1]);
    expect(corner).toMatchObject({ index: 1, corner: RfCorner.RIGHT_DOWN });
    const source = entries[1].aRef;
    expect(RFMouseMove(source, corner, 2, 2, doc.MaxCol(), doc.MaxRow(), true).GetVars()).toEqual([
      2, 2, 0, 3, 3, 0,
    ]);
    const body = HitRangeFinder(entries, 0, { ...point, column: 3, row: 3, x: 15, y: 10 });
    assert(body);
    expect(body.corner).toBe(RfCorner.NONE);
    const beyond = RFMouseMove(source, body, doc.MaxCol(), 8, doc.MaxCol(), doc.MaxRow(), false);
    expect(beyond.aStart.Col()).toBe(new ScAddress(doc.MaxRow() - 2, 8, 0).Col());
    expect(beyond.aEnd.Col()).toBe(doc.MaxCol());
  } finally {
    shell.Close();
  }
});

it("ignores numeric tokens and overflowing columns in the original OOO notation", /** Ports the native address validity cases through RangeFinder. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetGrammar(FormulaGrammar.Grammar.GRAM_ENGLISH);
    const list = InitRangeFinder("=1+Sheet1+A2", doc, new ScAddress(), shell.GetTitle());
    expect(list?.GetEntries()).toHaveLength(1);
    expect(list?.GetEntries()[0]?.aRef.GetVars()).toEqual([0, 1, 0, 0, 1, 0]);
  } finally {
    shell.Close();
  }
});
