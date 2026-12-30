/** @fileoverview Source protected cursor and range admission through the normal Calc views. */
import { expect, it, vi } from "vitest";
import { CalcViewController } from "../../../browser/controller/calc-view-controller";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScProtectionAttr } from "../../../inc/attrib";
import { ScInputMode } from "../../../inc/global";
import { ScTableProtectionOption as Option } from "../../../inc/tabprotection";
import { ScTableProtection } from "../../core/data/tabprotection";
import { ScTabView } from "../inc/tabview";

/** Creates a protected sheet with a small number of real unlocked cell patterns. @param selectLocked - Native option. @param selectUnlocked - Native option. @returns Active controller. */
function fixture(selectLocked: boolean, selectUnlocked: boolean): CalcViewController {
  const controller = new CalcViewController();
  const doc = controller.shell.GetDocument();
  const protection = new ScTableProtection();
  protection.setProtected(true);
  protection.setOption(Option.SELECT_LOCKED_CELLS, selectLocked);
  protection.setOption(Option.SELECT_UNLOCKED_CELLS, selectUnlocked);
  doc.SetTabProtection(0, protection);
  const unlocked = new ScProtectionAttr(false);
  const hidden = new ScProtectionAttr(false, false, true);
  try {
    for (const [col, row] of [
      [2, 1],
      [2, 2],
      [2, 4],
      [4, 1],
    ] as const)
      doc.ApplyAttr(col, row, 0, unlocked);
    doc.ApplyAttr(3, 1, 0, hidden);
  } finally {
    unlocked.Dispose();
    hidden.Dispose();
  }
  return controller;
}

it("skips disallowed and hidden spans during movement but stops an extending selection at a disallowed cell", /** Exercises native relative movement and the retained Shift anchor. @returns Nothing. */ () => {
  const controller = fixture(false, true);
  const doc = controller.shell.GetDocument();
  try {
    expect(controller.Select(2, 0)).toBe(false);
    expect(controller.Select(2, 1)).toBe(true);
    expect(controller.Navigate(0, 1, true)).toBe(true);
    expect(controller.Navigate(0, 1, true)).toBe(false);
    expect(controller.Address()).toBe("C2");
    expect(controller.viewData.GetMarkData().GetMarkArea().aEnd.GetVars()).toEqual([2, 2, 0]);
    expect(controller.Navigate(0, 2)).toBe(true);
    expect(controller.Address()).toBe("C5");
    expect(controller.Navigate(0, -1)).toBe(true);
    expect(controller.Address()).toBe("C3");
    doc.SetRowHidden(2, 2, 0, true);
    expect(controller.Navigate(0, -1)).toBe(true);
    expect(controller.Address()).toBe("C2");
    expect(controller.Navigate(1, 0, true)).toBe(false);
    expect(controller.Navigate(1, 0)).toBe(true);
    expect(controller.Address()).toBe("E2");
    doc.SetColHidden(3, 3, 0, true);
    expect(controller.Navigate(-1, 0, true)).toBe(true);
    expect(controller.Address()).toBe("E2");
    expect(controller.viewData.GetMarkData().GetMarkArea().aStart.GetVars()).toEqual([2, 1, 0]);
  } finally {
    controller.Close();
  }
});

it("checks pointer targets before changing marks or formula references", /** Uses actual pointer, cursor and formula input owners. @returns Nothing. */ () => {
  const controller = fixture(false, true);
  try {
    expect(controller.Select(2, 1)).toBe(true);
    const functionSet = new ScTabView(controller.viewData).GetFunctionSet();
    expect(functionSet.SetCursorAtCell(2, 3, false)).toBe(false);
    expect(controller.Address()).toBe("C2");
    expect(controller.StartPointer(new ScAddress(2, 2, 0), true)).toBe(true);
    controller.MovePointer(new ScAddress(2, 3, 0));
    controller.EndPointer();
    expect(controller.viewData.GetMarkData().GetMarkedRanges().Combine().aEnd.Row()).toBe(2);
    expect(controller.StartPointer(new ScAddress(2, 3, 0), false, true)).toBe(false);
    expect(controller.viewData.GetMarkData().GetMarkedRanges().Combine().aEnd.Row()).toBe(2);

    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")).toBe(true);
    expect(controller.StartPointer(new ScAddress(2, 3, 0), false, false)).toBe(false);
    expect(controller.inputText).toBe("=");
    expect(controller.StartPointer(new ScAddress(4, 1, 0), false, false)).toBe(true);
    expect(controller.inputText).toBe("=E2");
    controller.MovePointer(new ScAddress(3, 1, 0));
    expect(controller.inputText).toBe("=E2");
    controller.EndPointer();
  } finally {
    controller.Close();
  }
});

it("admits only locked and hidden-cell targets when the sheet disallows selecting unlocked cells", /** Checks both native option combinations and an entirely blocked worksheet. @returns Nothing. */ () => {
  const controller = fixture(true, false);
  const unavailable = fixture(false, false);
  try {
    expect(controller.Select(2, 1)).toBe(false);
    expect(controller.Select(3, 1)).toBe(true);
    expect(controller.Navigate(-1, 0)).toBe(true);
    expect(controller.Address()).toBe("B2");
    expect(unavailable.StartPointer(new ScAddress(), false, false)).toBe(false);
    expect(unavailable.Navigate(0, 1)).toBe(false);
    expect(unavailable.Navigate(0, 1, true)).toBe(false);
    expect(unavailable.Address()).toBe("A1");
  } finally {
    controller.Close();
    unavailable.Close();
  }
});

it("uses the native merge anchor while preserving the perpendicular position for the next move", /** Verifies original covered-cell and old-cursor handling against a real merge. @returns Nothing. */ () => {
  const controller = fixture(true, true);
  const doc = controller.shell.GetDocument();
  try {
    doc.FetchTable(0)?.SetMergedCells(2, 1, 3, 2);
    expect(controller.Select(1, 2)).toBe(true);
    expect(controller.Navigate(1, 0)).toBe(true);
    expect(controller.Address()).toBe("C2");
    expect(controller.viewData.GetOldCurY()).toBe(2);
    expect(controller.Navigate(1, 0)).toBe(true);
    expect(controller.Address()).toBe("E3");
    expect(controller.Select(3, 0)).toBe(true);
    expect(controller.Navigate(0, 1)).toBe(true);
    expect(controller.Address()).toBe("C2");
    expect(controller.viewData.GetOldCurX()).toBe(3);
    expect(controller.Navigate(0, 1)).toBe(true);
    expect(controller.Address()).toBe("D4");
  } finally {
    controller.Close();
  }
});

it("returns the original position when the hidden extent consumes the remaining movement", /** Checks both sheet edges and protected horizontal extension. @returns Nothing. */ () => {
  const controller = fixture(false, true);
  const doc = controller.shell.GetDocument();
  const view = new ScTabView(controller.viewData);
  try {
    expect(controller.Select(4, 1)).toBe(true);
    doc.SetColHidden(5, doc.MaxCol(), 0, true);
    expect(view.SkipCursorHorizontal(5, 4, 1, 1)).toBe(4);
    expect(view.MoveCursorByProtection(4, 1, 1, 0)).toEqual([4, 1]);
    expect(view.MoveCursorByProtection(0, 1, -1, 0)).toEqual([0, 1]);
    doc.SetColHidden(0, 4, 0, true);
    expect(view.SkipCursorHorizontal(5, 4, 1, 1)).toBe(4);
    expect(view.CanSelectCell(-1, 1)).toBe(false);
  } finally {
    controller.Close();
  }
});

it("keeps the original cell while expanding and contracting across adjacent merges", /** Exercises native Shift block geometry over real merge flags. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const table = controller.shell.GetDocument().FetchTable(0);
  if (!table) throw new Error("The active sheet is missing");
  try {
    table.SetMergedCells(1, 1, 2, 2);
    table.SetMergedCells(3, 1, 5, 2);
    table.SetMergedCells(1, 3, 2, 5);
    expect(controller.Select(1, 1)).toBe(true);
    expect(controller.Navigate(1, 0, true)).toBe(true);
    const marks = controller.viewData.GetMarkData();
    expect(marks.GetMarkArea().aEnd.GetVars()).toEqual([5, 2, 0]);
    expect(controller.Address()).toBe("B2");
    expect(controller.Navigate(-1, 0, true)).toBe(true);
    expect(marks.GetMarkArea().aEnd.GetVars()).toEqual([2, 2, 0]);
    expect(controller.Navigate(0, 1, true)).toBe(true);
    expect(marks.GetMarkArea().aEnd.GetVars()).toEqual([2, 5, 0]);
    expect(controller.Navigate(0, -1, true)).toBe(true);
    expect(marks.GetMarkArea().aEnd.GetVars()).toEqual([2, 2, 0]);
  } finally {
    controller.Close();
  }
});

it("reaches the same merged formula ranges as upstream keyboard and mouse gestures", /** Ports the keyboard and pointer assertions from ScUiCalcTest. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const table = controller.shell.GetDocument().FetchTable(0);
  if (!table) throw new Error("The active sheet is missing");
  try {
    table.SetMergedCells(0, 0, 0, 4);
    table.SetMergedCells(0, 5, 0, 9);
    expect(controller.Select(1, 0)).toBe(true);
    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")).toBe(true);
    expect(controller.PointReference(new ScAddress(0, 0, 0))).toBe(true);
    expect(controller.Input()).toBe("=A1");
    controller.NavigateReference(0, 1, true);
    expect(controller.Input()).toBe("=A1:A10");
    controller.NavigateReference(0, -1, true);
    expect(controller.Input()).toBe("=A1:A5");
    expect(controller.Address()).toBe("B1");

    controller.Cancel();
    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")).toBe(true);
    expect(controller.StartPointer(new ScAddress(0, 0, 0))).toBe(true);
    controller.MovePointer(new ScAddress(0, 5, 0));
    controller.EndPointer();
    expect(controller.Input()).toBe("=A1:A10");
  } finally {
    controller.Close();
  }
});

it("uses the original row span for a leftward reference through a horizontal merge", /** Records the non-square source span comparison in CALC-739. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  try {
    const table = controller.shell.GetDocument().FetchTable(0);
    if (!table) throw new Error("The active sheet is missing");
    table.SetMergedCells(1, 1, 3, 1);
    expect(controller.Select(4, 1)).toBe(true);
    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")).toBe(true);
    expect(controller.PointReference(new ScAddress(1, 1, 0))).toBe(true);
    controller.DragReference(new ScAddress(3, 1, 0));
    controller.NavigateReference(-1, 0, true);
    expect(controller.Input()).toBe("=B2:D2");
    expect(controller.viewData.GetRefEndX()).toBe(3);
  } finally {
    controller.Close();
  }
});

it("checks the whole merged block edge against the protected sheet options", /** Retains the mark when the edge of a merging contraction contains a prohibited cell. @returns Nothing. */ () => {
  const controller = fixture(false, true),
    doc = controller.shell.GetDocument(),
    table = doc.FetchTable(0);
  if (!table) throw new Error("The active sheet is missing");
  const unlocked = new ScProtectionAttr(false),
    locked = new ScProtectionAttr(true);
  try {
    for (let col = 1; col <= 5; ++col)
      for (let row = 1; row <= 2; ++row) doc.ApplyAttr(col, row, 0, unlocked);
    table.SetMergedCells(1, 1, 2, 2);
    table.SetMergedCells(3, 1, 5, 2);
    expect(controller.Select(1, 1)).toBe(true);
    expect(controller.Navigate(1, 0, true)).toBe(true);
    doc.ApplyAttr(3, 2, 0, locked);
    expect(controller.Navigate(-1, 0, true)).toBe(false);
    doc.ApplyAttr(3, 2, 0, unlocked);
    expect(controller.Navigate(-1, 0, true)).toBe(true);
    expect(controller.viewData.GetMarkData().GetMarkArea().aEnd.GetVars()).toEqual([2, 2, 0]);
  } finally {
    locked.Dispose();
    unlocked.Dispose();
    controller.Close();
  }
});

it("expands the reversed formula anchor and initializes an inactive Shift reference", /** Exercises both the reference anchor and endpoint branches over a real merge. @returns Nothing. */ () => {
  const controller = new CalcViewController(),
    table = controller.shell.GetDocument().FetchTable(0);
  if (!table) throw new Error("The active sheet is missing");
  try {
    table.SetMergedCells(3, 3, 4, 4);
    expect(controller.Select(2, 3)).toBe(true);
    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")).toBe(true);
    controller.NavigateReference(0, 0, true);
    expect(controller.Input()).toBe("=");
    controller.NavigateReference(1, 0, true);
    expect(controller.Input()).toBe("=C4:E5");

    controller.Cancel();
    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")).toBe(true);
    expect(controller.PointReference(new ScAddress(3, 3, 0))).toBe(true);
    controller.DragReference(new ScAddress(2, 2, 0));
    expect(controller.Input()).toBe("=C3:E5");

    controller.Cancel();
    expect(controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")).toBe(true);
    expect(controller.PointReference(new ScAddress(2, 2, 0))).toBe(true);
    controller.DragReference(new ScAddress(2, 1, 0));
    controller.NavigateReference(0, 1, true);
    expect(controller.Input()).toBe("=C3");
  } finally {
    controller.Close();
  }
});

it("moves Enter across long protected form gaps in both directions by attribute runs", /** Checks position and the number of cell probes independently of elapsed time. @returns Nothing. */ () => {
  const controller = fixture(false, true);
  const doc = controller.shell.GetDocument();
  const table = doc.FetchTable(0);
  if (!table) throw Error("Missing form sheet");
  const unlocked = new ScProtectionAttr(false);
  const hidden = new ScProtectionAttr(false, false, true);
  const probes = vi.spyOn(table, "HasAttrib");
  try {
    doc.SetValue(new ScAddress(2, 4096, 0), 7);
    doc.ApplyAttr(2, 4096, 0, unlocked);
    doc.ApplyAttr(2, 3200, 0, hidden);
    doc.ApplyAttr(2, 2048, 0, unlocked);
    doc.SetRowHidden(1024, 3071, 0, true);
    for (const reverse of [false, true]) {
      const col: [number] = [2],
        row: [number] = [reverse ? 4096 : 4];
      probes.mockClear();
      doc.GetNextPos(
        col,
        row,
        0,
        0,
        reverse ? -1 : 1,
        false,
        true,
        controller.viewData.GetMarkData(),
      );
      expect([col[0], row[0]]).toEqual([2, reverse ? 4 : 4096]);
      expect(probes.mock.calls.length).toBeLessThan(20);
    }
  } finally {
    probes.mockRestore();
    hidden.Dispose();
    unlocked.Dispose();
    controller.Close();
  }
});

for (const horizontal of [true, false]) {
  it(`skips a wide hidden column run during marked ${horizontal ? "Tab" : "Enter"} in either direction`, /** Counts visibility lookups independently of hardware. @returns Nothing. */ () => {
    const controller = new CalcViewController();
    const doc = controller.shell.GetDocument();
    const table = doc.FetchTable(0);
    if (!table) throw Error("Missing sheet");
    const marks = controller.viewData.GetMarkData();
    const probes = vi.spyOn(table, "ColHidden");
    try {
      doc.SetColHidden(2, 4095, 0, true);
      marks.SetMarkArea(new ScRange(1, 2, 0, 4096, 2, 0));
      for (const step of [1, -1]) {
        const x: [number] = [step > 0 ? 1 : 4096],
          y: [number] = [2];
        probes.mockClear();
        doc.GetNextPos(
          x,
          y,
          0,
          horizontal ? step : 0,
          horizontal ? 0 : step,
          true,
          horizontal,
          marks,
        );
        expect([x[0], y[0]]).toEqual([step > 0 ? 4096 : 1, 2]);
        expect(probes.mock.calls.length).toBeLessThan(12);
      }
    } finally {
      probes.mockRestore();
      controller.Close();
    }
  });
}

it("uses directional tie order across disjoint marks, hidden rows and merged cells", /** Traverses both ways from every reachable address. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const doc = controller.shell.GetDocument();
  const marks = controller.viewData.GetMarkData();
  try {
    marks.SetMultiMarkArea(new ScRange(1, 1, 0, 3, 2, 0));
    marks.SetMultiMarkArea(new ScRange(6, 1, 0, 7, 1, 0));
    marks.SetMultiMarkArea(new ScRange(2, 4, 0, 3, 6, 0));
    doc.SetRowHidden(4, 5, 0, true);
    doc.SetColHidden(6, 6, 0, true);
    doc.FetchTable(0)?.SetMergedCells(2, 1, 3, 2);
    const order = [
      [1, 1],
      [2, 1],
      [7, 1],
      [1, 2],
      [2, 6],
      [3, 6],
    ] as const;
    for (const [index, [col, row]] of order.entries()) {
      for (const step of [1, -1]) {
        const x: [number] = [col],
          y: [number] = [row];
        doc.GetNextPos(x, y, 0, step, 0, true, true, marks);
        expect([x[0], y[0]]).toEqual(order[(index + step + order.length) % order.length]);
      }
    }
  } finally {
    controller.Close();
  }
});

it("extends long blocks by visibility runs and stops before the first disallowed visible row", /** Checks both directions and a hidden exception on a protected sheet. @returns Nothing. */ () => {
  const controller = fixture(true, false);
  const doc = controller.shell.GetDocument();
  const view = new ScTabView(controller.viewData);
  const unlocked = new ScProtectionAttr(false);
  try {
    for (const row of [3000, 4500, 6000]) doc.ApplyAttr(0, row, 0, unlocked);
    doc.SetRowHidden(2990, 3010, 0, true);
    doc.SetRowHidden(5990, 6010, 0, true);
    const visibility = vi.spyOn(doc, "RowHidden");
    expect(view.MoveCursorByProtection(0, 0, 0, 9000)).toEqual([0, 4499]);
    expect(view.MoveCursorByProtection(0, 9000, 0, -9000)).toEqual([0, 4501]);
    expect(view.MoveCursorByProtection(0, 0, 0, 3000)).toEqual([0, 3011]);
    expect(view.MoveCursorByProtection(0, 9000, 0, -3000)).toEqual([0, 5989]);
    expect(visibility.mock.calls.length).toBeLessThan(24);
  } finally {
    unlocked.Dispose();
    controller.Close();
  }
});

it("moves the unprotected selection edge across full axes and partial hidden spans", /** Checks hidden target and sheet limits without per-cell iteration. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const doc = controller.shell.GetDocument();
  const view = new ScTabView(controller.viewData);
  try {
    doc.SetColHidden(10, 50, 0, true);
    doc.SetRowHidden(100, 500, 0, true);
    const rows = vi.spyOn(doc, "RowHidden");
    const columns = vi.spyOn(doc, "ColHidden");
    expect(view.MoveCursorByProtection(0, 0, 15, 150)).toEqual([51, 501]);
    expect(view.MoveCursorByProtection(100, 1000, -60, -600)).toEqual([9, 99]);
    expect(view.MoveCursorByProtection(0, 0, doc.MaxCol(), doc.MaxRow())).toEqual([
      doc.MaxCol(),
      doc.MaxRow(),
    ]);
    expect(
      view.MoveCursorByProtection(doc.MaxCol(), doc.MaxRow(), -doc.MaxCol(), -doc.MaxRow()),
    ).toEqual([0, 0]);
    expect(rows.mock.calls.length).toBeLessThan(20);
    expect(columns.mock.calls.length).toBeLessThan(20);
  } finally {
    controller.Close();
  }
});

for (const horizontal of [true, false]) {
  it(`moves marked ${horizontal ? "Tab" : "Enter"} past a tall merge by attribute runs`, /** Checks both wrap directions without measuring wall time. @returns Nothing. */ () => {
    const controller = new CalcViewController();
    const doc = controller.shell.GetDocument();
    const table = doc.FetchTable(0);
    if (!table) throw Error("Missing sheet");
    const marks = controller.viewData.GetMarkData();
    const probes = vi.spyOn(table, "HasAttrib");
    try {
      table.SetMergedCells(1, 1, 1, 8191);
      marks.SetMarkArea(new ScRange(1, 1, 0, 1, 8192, 0));
      for (const step of [1, -1]) {
        const x: [number] = [1],
          y: [number] = [step > 0 ? 1 : 8192];
        probes.mockClear();
        doc.GetNextPos(
          x,
          y,
          0,
          horizontal ? step : 0,
          horizontal ? 0 : step,
          true,
          horizontal,
          marks,
        );
        expect([x[0], y[0]]).toEqual([1, step > 0 ? 8192 : 1]);
        expect(probes.mock.calls.length).toBeLessThan(16);
      }
    } finally {
      probes.mockRestore();
      controller.Close();
    }
  });
}

it("moves arrows across a hidden column span in either direction without probing each column", /** Checks the ordinary relative cursor path including reversal. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const doc = controller.shell.GetDocument();
  const view = controller.GetViewShell();
  const probes = vi.spyOn(doc, "ColHidden");
  try {
    doc.SetColHidden(2, 4095, 0, true);
    for (const step of [1, -1]) {
      probes.mockClear();
      expect(view.GetRelativeCursor(step > 0 ? 1 : 4096, 0, step, 0)).toEqual([
        step > 0 ? 4096 : 1,
        0,
      ]);
      expect(probes.mock.calls.length).toBeLessThan(10);
    }
  } finally {
    probes.mockRestore();
    controller.Close();
  }
});

it.each([false, true])(
  "checks a protected whole column contraction through its last pattern blocked=%s",
  /** Covers a remote selectable boundary next to a merge. @param blocked - Insert a disallowed cell near the bottom. @returns Nothing. */ (
    blocked,
  ) => {
    const controller = fixture(true, false);
    const doc = controller.shell.GetDocument();
    try {
      const table = doc.FetchTable(0);
      if (!table) throw Error("Missing sheet");
      table.SetMergedCells(8, 1, 9, 1);
      if (blocked) {
        const unlocked = new ScProtectionAttr(false);
        try {
          doc.ApplyAttr(7, doc.MaxRow() - 1, 0, unlocked);
        } finally {
          unlocked.Dispose();
        }
      }
      controller.Select(6, 7);
      controller.MarkColumns();
      controller.Navigate(2, 0, true);
      const mark = controller.viewData.GetMarkData();
      expect(mark.GetMarkArea().aEnd.GetVars()).toEqual([9, doc.MaxRow(), 0]);
      controller.Navigate(-1, 0, true);
      expect(mark.GetMarkArea().aEnd.GetVars()).toEqual([blocked ? 9 : 7, doc.MaxRow(), 0]);
      expect(controller.Address()).toBe("G8");
    } finally {
      controller.Close();
    }
  },
);

it("crosses tall merged rows by attribute runs and keeps the incoming row across hidden columns", /** Exercises horizontal cursor travel and vertical Shift reversal across a split pattern. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const doc = controller.shell.GetDocument();
  const table = doc.FetchTable(0);
  if (!table) throw new Error("Missing sheet");
  const probes = vi.spyOn(table, "GetPattern");
  const unlocked = new ScProtectionAttr(false);
  try {
    table.SetMergedCells(2, 1, 2, 8192);
    doc.ApplyAttr(2, 4096, 0, unlocked);
    doc.SetColHidden(1, 1, 0, true);
    doc.SetRowHidden(5, 4095, 0, true);
    controller.Select(0, 8192);
    const runs = vi.spyOn(table.GetColumnData(2), "GetPatternRange");
    probes.mockClear();
    controller.Navigate(1, 0);
    expect(controller.Address()).toBe("C2");
    expect(controller.viewData.GetOldCurY()).toBe(8192);
    controller.Navigate(-1, 0);
    expect(controller.Address()).toBe("A8193");
    const horizontal = probes.mock.calls.length;
    controller.Select(2, 8193);
    probes.mockClear();
    controller.Navigate(0, -1, true);
    const marks = controller.viewData.GetMarkData();
    expect(marks.GetMarkArea().aStart.GetVars()).toEqual([2, 1, 0]);
    controller.Navigate(0, 1, true);
    expect(marks.GetMarkArea().aStart.GetVars()).toEqual([2, 8193, 0]);
    expect(controller.Address()).toBe("C8194");
    expect(Math.max(horizontal, probes.mock.calls.length)).toBeLessThan(64);
    expect(runs.mock.calls.length).toBeLessThan(64);
    runs.mockRestore();
  } finally {
    probes.mockRestore();
    unlocked.Dispose();
    controller.Close();
  }
});

it("resolves different merge widths along a tall selection without walking every covered row", /** Checks the common vertical extent of horizontally overlapping patterns. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const doc = controller.shell.GetDocument();
  const table = doc.FetchTable(0);
  if (!table) throw new Error("Missing sheet");
  const probes = vi.spyOn(table, "GetPattern");
  try {
    table.SetMergedCells(3, 1, 4, 4096);
    table.SetMergedCells(1, 4097, 4, 8192);
    const selection = new ScRange(4, 17, 0, 5, 8192, 0);
    probes.mockClear();
    doc.ExtendOverlapped(selection);
    expect(selection.aStart.GetVars()).toEqual([1, 1, 0]);
    expect(probes.mock.calls.length).toBeLessThan(32);
  } finally {
    probes.mockRestore();
    controller.Close();
  }
});

it("skips the shared default column pattern when reversing at a protected sheet edge", /** Checks keyboard navigation across hidden gaps in an otherwise locked sheet. @returns Nothing. */ () => {
  const controller = fixture(false, true);
  const doc = controller.shell.GetDocument();
  const table = doc.FetchTable(0);
  if (!table) throw new Error("Missing sheet");
  const probes = vi.spyOn(doc, "HasAttrib");
  try {
    doc.SetColHidden(10, 20, 0, true);
    doc.SetColHidden(512, 2048, 0, true);
    expect(controller.Select(4, 1)).toBe(true);
    const allocated = table.GetAllocatedColumnsCount();
    probes.mockClear();
    expect(controller.Navigate(1, 0)).toBe(true);
    expect(controller.Address()).toBe("E2");
    expect(probes.mock.calls.length).toBeLessThan(2 * allocated + 10);
    probes.mockClear();
    expect(controller.GetViewShell().GetRelativeCursor(doc.MaxCol(), 1, -1, 0)).toEqual([4, 1]);
    expect(probes.mock.calls.length).toBeLessThan(allocated + 10);
    expect(table.GetAllocatedColumnsCount()).toBe(allocated);
    expect(controller.Navigate(-1, 0)).toBe(true);
    expect(controller.Address()).toBe("C2");
  } finally {
    probes.mockRestore();
    controller.Close();
  }
});

it("extends a protected selection through visible default columns and stops at the first forbidden cell", /** Exercises Ctrl+Shift travel in both directions over a hidden interval. @returns Nothing. */ () => {
  const controller = fixture(true, false);
  const doc = controller.shell.GetDocument();
  const view = controller.GetViewShell();
  const probes = vi.spyOn(doc, "HasAttrib");
  try {
    doc.SetColHidden(10, 2000, 0, true);
    expect(view.MoveCursorByProtection(5, 1, doc.MaxCol() - 5, 0)).toEqual([doc.MaxCol(), 1]);
    expect(view.MoveCursorByProtection(doc.MaxCol(), 1, -doc.MaxCol(), 0)).toEqual([5, 1]);
    expect(view.MoveCursorByProtection(5, 1, 10, 0)).toEqual([2001, 1]);
    expect(view.MoveCursorByProtection(2001, 1, -10, 0)).toEqual([9, 1]);
    expect(probes.mock.calls.length).toBeLessThan(20);
    expect(controller.Select(5, 1)).toBe(true);
    expect(controller.Navigate(doc.MaxCol() - 5, 0, true)).toBe(true);
    const mark = controller.viewData.GetMarkData();
    expect(mark.GetMarkArea().aEnd.GetVars()).toEqual([doc.MaxCol(), 1, 0]);
    expect(controller.Navigate(-doc.MaxCol(), 0, true)).toBe(true);
    expect(mark.GetMarkArea().aStart.GetVars()).toEqual([5, 1, 0]);
    expect(mark.GetMarkArea().aEnd.GetVars()).toEqual([5, 1, 0]);
    expect(controller.Address()).toBe("F2");
  } finally {
    probes.mockRestore();
    controller.Close();
  }
});

it("retains visible progress before a hidden sheet edge on either axis", /** Checks four directions, immediate stops and interrupted diagonal movement. @returns Nothing. */ () => {
  const controller = new CalcViewController();
  const doc = controller.shell.GetDocument();
  const view = new ScTabView(controller.viewData);
  try {
    doc.SetColHidden(0, 1, 0, true);
    doc.SetRowHidden(0, 2, 0, true);
    doc.SetColHidden(8, doc.MaxCol(), 0, true);
    doc.SetRowHidden(10, doc.MaxRow(), 0, true);
    expect(view.MoveCursorByProtection(5, 5, -5, 0)).toEqual([2, 5]);
    expect(view.MoveCursorByProtection(5, 5, 0, -5)).toEqual([5, 3]);
    expect(view.MoveCursorByProtection(5, 5, 9, 0)).toEqual([7, 5]);
    expect(view.MoveCursorByProtection(5, 5, 0, 12)).toEqual([5, 9]);
    expect(view.MoveCursorByProtection(5, 5, -5, 2)).toEqual([2, 5]);
    expect(view.MoveCursorByProtection(5, 5, 1, 12)).toEqual([6, 9]);
    expect(view.MoveCursorByProtection(2, 3, -1, 0)).toEqual([2, 3]);
    expect(view.MoveCursorByProtection(7, 9, 0, 1)).toEqual([7, 9]);
  } finally {
    controller.Close();
  }
});
