/** @fileoverview Actual native mark/function-set integration for mouse cell and axis selection. */
import { expect, it } from "vitest";
import { CalcViewController } from "./calc-view-controller";
import { ScAddress, ScRange } from "../../inc/address";
/** Executes a completed physical pointer gesture over actual native selection state. @param c - Actual controller. @param start - Start cell. @param end - End cell. @param shift - Extend modifier. @param ctrl - Add/subtract modifier. @param kind - Pointer surface. @returns Nothing. */
function gesture(
  c: CalcViewController,
  start: ScAddress,
  end = start,
  shift = false,
  ctrl = false,
  kind: "cell" | "column" | "row" = "cell",
): void {
  expect(c.StartPointer(start, shift, ctrl, kind)).toBe(true);
  c.MovePointer(end);
  c.EndPointer();
}
it("retains the cell anchor through backward/forward dragging and Shift extension", /** Native block endpoints are independent of the active cell. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    mark = c.viewData.GetMarkData();
  gesture(c, new ScAddress(3, 4, 0), new ScAddress(1, 1, 0));
  expect(c.Position().GetVars()).toEqual([3, 4, 0]);
  expect(mark.GetMarkArea().aStart.GetVars()).toEqual([1, 1, 0]);
  expect(mark.GetMarkArea().aEnd.GetVars()).toEqual([3, 4, 0]);
  gesture(c, new ScAddress(5, 6, 0), undefined, true);
  expect(mark.GetMarkArea().aStart.GetVars()).toEqual([3, 4, 0]);
  expect(mark.GetMarkArea().aEnd.GetVars()).toEqual([5, 6, 0]);
  gesture(c, new ScAddress(0, 0, 0));
  expect(c.Position().GetVars()).toEqual([0, 0, 0]);
  expect(mark.IsMarked()).toBe(false);
  expect(mark.IsMultiMarked()).toBe(false);
  c.Close();
});
it("adds disjoint Ctrl blocks and subtracts previously selected cells", /** Negative blocks commit to the real ScMultiSel owner at pointer release. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    mark = c.viewData.GetMarkData();
  gesture(c, new ScAddress(), new ScAddress(2, 2, 0));
  gesture(c, new ScAddress(4, 4, 0), new ScAddress(5, 5, 0), false, true);
  expect(mark.IsCellMarked(0, 0)).toBe(true);
  expect(mark.IsCellMarked(5, 5)).toBe(true);
  expect(mark.IsCellMarked(3, 3)).toBe(false);
  gesture(c, new ScAddress(1, 1, 0), undefined, false, true);
  expect(mark.IsCellMarked(1, 1)).toBe(false);
  expect(mark.IsCellMarked(0, 0)).toBe(true);
  expect(mark.IsCellMarked(5, 5)).toBe(true);
  c.Close();
});
it("selects full column/row bands and preserves additive and negative axis gestures", /** Native header function set owns the full-axis anchor and cursor endpoint. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    mark = c.viewData.GetMarkData();
  gesture(c, new ScAddress(1, 0, 0), new ScAddress(3, 0, 0), false, false, "column");
  expect(mark.IsColumnMarked(1)).toBe(true);
  expect(mark.IsColumnMarked(3)).toBe(true);
  expect(mark.IsColumnMarked(0)).toBe(false);
  expect(c.Position().Col()).toBe(3);
  gesture(c, new ScAddress(5, 0, 0), undefined, true, false, "column");
  expect(mark.IsColumnMarked(1)).toBe(true);
  expect(mark.IsColumnMarked(5)).toBe(true);
  gesture(c, new ScAddress(2, 0, 0), undefined, false, true, "column");
  expect(mark.IsColumnMarked(2)).toBe(false);
  expect(mark.IsColumnMarked(1)).toBe(true);
  expect(mark.IsColumnMarked(5)).toBe(true);
  gesture(c, new ScAddress(0, 3, 0), new ScAddress(0, 1, 0), false, false, "row");
  expect(mark.IsRowMarked(1)).toBe(true);
  expect(mark.IsRowMarked(3)).toBe(true);
  expect(mark.IsColumnMarked(1)).toBe(false);
  c.Close();
});
it("extends additive blocks with Ctrl+Shift without destroying their anchors", /** Native multiple selection retains the previous island while extending the current one. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    mark = c.viewData.GetMarkData();
  gesture(c, new ScAddress(), new ScAddress(1, 1, 0));
  gesture(c, new ScAddress(3, 3, 0), new ScAddress(4, 4, 0), false, true);
  gesture(c, new ScAddress(6, 6, 0), undefined, true, true);
  expect(mark.IsCellMarked(0, 0)).toBe(true);
  expect(mark.IsCellMarked(3, 3)).toBe(true);
  expect(mark.IsCellMarked(6, 6)).toBe(true);
  expect(mark.IsCellMarked(2, 2)).toBe(false);
  gesture(c, new ScAddress(1, 0, 0), undefined, false, false, "column");
  gesture(c, new ScAddress(4, 0, 0), undefined, false, true, "column");
  gesture(c, new ScAddress(6, 0, 0), undefined, true, true, "column");
  expect(mark.IsColumnMarked(1)).toBe(true);
  expect(mark.IsColumnMarked(4)).toBe(true);
  expect(mark.IsColumnMarked(6)).toBe(true);
  expect(mark.IsColumnMarked(2)).toBe(false);
  c.Close();
});

for (const subtract of [false, true])
  it(`shrinks an ${subtract ? "excluded" : "added"} rectangle by keyboard after pointer release`, /** Keeps disjoint ranges and the original endpoint when alternating input devices. @returns Nothing. */ () => {
    const c = new CalcViewController(),
      mark = c.viewData.GetMarkData();
    try {
      gesture(c, new ScAddress(), new ScAddress(subtract ? 7 : 1, subtract ? 7 : 1, 0));
      gesture(c, new ScAddress(3, 3, 0), new ScAddress(6, 6, 0), false, true);
      expect(c.Navigate(-1, 0, true)).toBe(true);
      expect(mark.IsCellMarked(6, 6)).toBe(subtract);
      expect(mark.IsCellMarked(5, 6)).toBe(!subtract);
      expect(c.Navigate(0, -1, true)).toBe(true);
      expect(mark.IsCellMarked(5, 6)).toBe(subtract);
      expect(mark.IsCellMarked(5, 5)).toBe(!subtract);
      gesture(c, new ScAddress(2, 2, 0), undefined, true, true);
      expect(mark.IsCellMarked(5, 5)).toBe(subtract);
      expect(mark.IsCellMarked(2, 2)).toBe(!subtract);
      expect(mark.IsCellMarked(0, 0)).toBe(true);
      gesture(c, new ScAddress(8, 8, 0));
      gesture(c, new ScAddress(9, 9, 0), undefined, true);
      expect(mark.IsCellMarked(0, 0)).toBe(false);
      expect(mark.IsCellMarked(9, 9)).toBe(true);
    } finally {
      c.Close();
    }
  });

for (const kind of ["column", "row"] as const)
  it(`reverses ${kind} extensions across a temporarily rectangular union`, /** Checks that simplifying adjacent axis bands does not replace the original anchor. @returns Nothing. */ () => {
    const c = new CalcViewController(),
      mark = c.viewData.GetMarkData();
    const at = /** Locates a header. @param i - Zero based axis coordinate. @returns Address. */ (
      i: number,
    ) => (kind === "column" ? new ScAddress(i, 0, 0) : new ScAddress(0, i, 0));
    const selected =
      /** Reads projected axis membership. @param i - Zero based axis coordinate. @returns Mark. */ (
        i: number,
      ) => (kind === "column" ? mark.IsColumnMarked(i) : mark.IsRowMarked(i));
    try {
      gesture(c, at(1), at(2), false, false, kind);
      gesture(c, at(5), at(3), false, true, kind);
      expect(mark.IsMultiMarked()).toBe(false);
      expect(selected(3)).toBe(true);
      gesture(c, at(6), undefined, true, true, kind);
      expect(selected(1)).toBe(true);
      expect(selected(2)).toBe(true);
      expect(selected(3)).toBe(false);
      expect(selected(4)).toBe(false);
      expect(selected(5)).toBe(true);
      expect(selected(6)).toBe(true);
    } finally {
      c.Close();
    }
  });

it("does not restore a former Ctrl block over a command replacement", /** Commands can replace marks without a pointer event. @returns Nothing. */ () => {
  const c = new CalcViewController(),
    mark = c.viewData.GetMarkData();
  try {
    gesture(c, new ScAddress(), new ScAddress(1, 1, 0));
    gesture(c, new ScAddress(3, 3, 0), new ScAddress(5, 5, 0), false, true);
    mark.ResetMark();
    mark.SetMarkArea(new ScRange(7, 7, 0, 8, 8, 0));
    gesture(c, new ScAddress(9, 9, 0), undefined, true, true);
    expect(mark.IsCellMarked(7, 7)).toBe(true);
    expect(mark.IsCellMarked(0, 0)).toBe(false);
    expect(mark.IsCellMarked(3, 3)).toBe(false);
  } finally {
    c.Close();
  }
});

it("updates the reference start for ordinary cursor travel but not block expansion or retained marks", /** Checks the anchor used for Ctrl+End following. @returns Nothing. */ () => {
  const c = new CalcViewController();
  const data = c.viewData;
  const anchor = () => [data.GetRefStartX(), data.GetRefStartY(), data.GetRefStartZ()];
  try {
    gesture(c, new ScAddress(1, 3, 0));
    expect(c.Navigate(1, 0)).toBe(true);
    expect(anchor()).toEqual([2, 3, 0]);
    expect(c.Navigate(0, 1, true)).toBe(true);
    expect(anchor()).toEqual([2, 3, 0]);
    expect(c.Navigate(0, 1, false, false, "line", true)).toBe(true);
    expect(anchor()).toEqual([2, 3, 0]);
    expect(c.Navigate(2, 0, "endpoint")).toBe(true);
    expect(anchor()).toEqual([4, 4, 0]);
    expect(c.NavigateScreen(4, 9)).toBe(true);
    expect(anchor()).toEqual([4, 9, 0]);
  } finally {
    c.Close();
  }
});
