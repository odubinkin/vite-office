/** @fileoverview Native SwFEShell::SplitTab and current-cell geometry from fetab.cxx. */
import type { SwFEShell } from "./fetab";
import { MINLAY } from "../../../inc/swtypes";
import { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import { SvxFrameDirectionItem } from "../../../../editeng/source/items/frmitems.direction";
import { RES_FRAMEDIR } from "../../../inc/hintids";
import { CheckSplitCells } from "./tblsel";
import { SwTable, type SwTableLine } from "../table/swtable";
import { SwTabFrame, type SwRowFrame } from "../layout/tabfrm";

/** Resolves the current split-dialog geometry against actual Writer table frames. @param shell - Actual shell. @returns Native vertical-axis limit and physical orientation. */
export function GetSplitCellGeometry(shell: SwFEShell): {
  maxVertical: number;
  tableVertical: boolean;
} {
  const box = shell.getShellCursor().GetPoint().GetNode().GetTableBox(),
    table = shell.IsCursorInTable()?.GetTable();
  if (!box || !table) return { maxVertical: 0, tableVertical: false };
  const page = shell.GetDoc().GetPageDesc().GetValue(),
    upperWidth = page.width - page.leftMargin - page.rightMargin,
    frame = new SwTabFrame(table),
    direction = table.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_FRAMEDIR);
  try {
    const value = direction instanceof SvxFrameDirectionItem ? direction.GetValue() : undefined;
    return {
      maxVertical: Math.trunc(frame.GetBoxPrintWidth(box, upperWidth) / MINLAY),
      tableVertical:
        value === SvxFrameDirection.Vertical_RL_TB ||
        value === SvxFrameDirection.Vertical_LR_TB ||
        value === SvxFrameDirection.Vertical_LR_BT ||
        value === SvxFrameDirection.Vertical_RL_TB90,
    };
  } finally {
    frame.DestroyImpl();
  }
}

/** Sends an admitted split to the document with the current native range and measured physical row heights. @param shell - Actual shell. @param vertical - Native column axis. @param count - Additional boxes per original. @param sameHeight - Equal row proportions. @param onWidthError - Optional native information-message callback. @returns Whether admitted. */
export function SplitTab(
  shell: SwFEShell,
  vertical: boolean,
  count: number,
  sameHeight: boolean,
  onWidthError?: () => void,
): boolean {
  const doc = shell.GetDoc(),
    table = shell.IsCursorInTable()?.GetTable();
  if (!table || shell.GetViewOptions().IsReadonly() || shell.HasReadonlySel()) return false;
  if (vertical && !CheckSplitCells(shell, (count + 1) & 0xffff, SwTable.SEARCH_NONE)) {
    onWidthError?.();
    return false;
  }
  const boxes = shell.GetTableSel();
  if (!boxes.length) return false;
  const before = shell.CaptureCursorState();
  let heights: number[] | undefined;
  if (!vertical && sameHeight) {
    const groups = new Map<SwTableLine, number>(),
      seen = new Set<SwTabFrame>();
    for (const page of doc.getIDocumentLayoutAccess().GetCurrentLayout()?.GetFormattedPages() ?? [])
      for (const fragment of page.tableFrames) {
        const frame = fragment.nativeFrame;
        if (fragment.table !== table || !frame || seen.has(frame)) continue;
        seen.add(frame);
        for (let child = frame.Lower(); child; child = child.GetNext()) {
          const row = child as SwRowFrame;
          const line = row.GetTabLine(),
            index = table.GetTabLines().indexOf(line);
          if (index < fragment.firstRow || index > fragment.lastRow) continue;
          groups.set(line, (groups.get(line) ?? 0) + row.getFrameArea().Height());
        }
      }
    if (groups.size)
      heights = table
        .GetTabLines()
        .map(
          /** Captures original physical heights in twips. @param line - Actual source row. @returns Laid out height. */ (
            line,
          ) => groups.get(line) ?? 0,
        );
  }
  try {
    return shell.RunNotificationTransaction(
      /** Groups selection and model publications. @returns Whether the split was admitted. */ () =>
        doc.SplitTable(boxes, vertical, count, sameHeight, before, heights),
    );
  } finally {
    before.pendingCharacterItems.Dispose();
  }
}
