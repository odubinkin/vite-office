/** @fileoverview Tracked row and cell classification from the native SwTableLine and SwTableBox redline methods in swtable.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import type { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { RES_PRINT } from "../../../inc/hintids";
import type { SwNode } from "../docnode/node";
import type { SwRangeRedline } from "../doc/docredln";
import type { SwFrameFormat } from "../layout/atrfrm";
import type { SwTable, SwTableBox, SwTableLine } from "./swtable";

/** Reads original HasTextChangesOnly, which shares the row/cell RES_PRINT item. @param format - Original row or box format. @param inherit - Whether to consult the parent format. @returns Explicit value or absence. */
export function GetTextChangesOnly(format: SwFrameFormat, inherit = true): boolean | undefined {
  return (
    format.GetAttrSet().GetItemIfSet(RES_PRINT, inherit) as SvxPrintItem | undefined
  )?.GetValue();
}

/** Compares native redline timestamps without losing fractional seconds. @param left - Candidate tracked change. @param right - Existing tracked change. @returns Negative, zero or positive order. */
function compareRedlineTimes(left: SwRangeRedline, right: SwRangeRedline): number {
  const first = left.GetRedlineData().GetTimeStamp();
  const second = right.GetRedlineData().GetTimeStamp();
  return (
    first.GetDate() - second.GetDate() ||
    (first.GetTime() < second.GetTime() ? -1 : first.GetTime() > second.GetTime() ? 1 : 0)
  );
}

/** Finds the first redline rooted inside a structurally tracked cell. @param box - Actual table box. @returns The native cell redline. */
export function GetTableBoxRedline(box: SwTableBox): SwRangeRedline | undefined {
  const start = box.GetSttNd();
  if (!start || GetTextChangesOnly(box.GetFrameFormat()) !== false) return undefined;
  const redlines = start.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
  const first = start.GetIndex(),
    last = start.EndOfSectionIndex() - 1;
  for (const change of redlines) {
    const index = change.Start().GetNodeIndex();
    if (index > last) break;
    if (index >= first) return change;
  }
  return undefined;
}

/** Reads the structural cell redline type. @param box - Actual table box. @returns Native type or None. */
export function GetTableBoxRedlineType(box: SwTableBox): RedlineType {
  const type = GetTableBoxRedline(box)?.GetRedlineData().GetType();
  return type === RedlineType.Delete || type === RedlineType.Insert ? type : RedlineType.None;
}

/** Resolves UpdateTextChangesOnly's structural row change against the sorted redline table. @param row - Original table line. @param redlinePos - Borrowed forward position, when traversing original rows. @returns Oldest insertion or newest full deletion. */
export function GetStructuralRowRedline(
  row: SwTableLine,
  redlinePos = { value: 0 },
): SwRangeRedline | undefined {
  const format = row.GetFrameFormat();
  if (GetTextChangesOnly(format) !== false) return undefined;
  const redlines = format.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
  let insertion = false;
  let plainText = false;
  let oldest: SwRangeRedline | undefined;
  let newest: SwRangeRedline | undefined;
  for (const box of row.GetTabBoxes()) {
    if (redlinePos.value >= redlines.length) break;
    const start = box.GetSttNd();
    if (!start || box.IsEmpty()) continue;
    const first = start.GetIndex();
    const last = start.EndOfSectionIndex() - 1;
    const tail = start.GetNodes().at(last).GetTextNode();
    let previous: SwRangeRedline | undefined;
    let found = false;
    for (; redlinePos.value < redlines.length; redlinePos.value++) {
      const change = redlines[redlinePos.value] as SwRangeRedline;
      const point = change.Start();
      if (point.GetNodeIndex() > last) break;
      if (point.GetNodeIndex() < first) continue;
      if (!found && point.GetContentIndex() > 0) plainText = true;
      found = true;
      if (!insertion) {
        if (change.GetRedlineData().GetType() === RedlineType.Insert) insertion = true;
        else {
          const end = previous?.End();
          if (
            end &&
            end.compare(point) < 0 &&
            end.GetNode().StartOfSectionNode() === point.GetNode().StartOfSectionNode()
          )
            plainText = true;
          previous = change;
        }
      }
      if (!oldest || compareRedlineTimes(change, oldest) < 0) oldest = change;
      if (!newest || compareRedlineTimes(change, newest) > 0) newest = change;
    }
    const end = previous?.End();
    if (
      !insertion &&
      (!found ||
        (end &&
          tail &&
          end.GetNode().StartOfSectionNode() === tail.StartOfSectionNode() &&
          (end.GetNodeIndex() < last || end.GetContentIndex() < tail.Len())))
    ) {
      plainText = true;
      insertion = true;
    }
  }
  if (insertion && oldest?.GetRedlineData().GetType() === RedlineType.Insert) return oldest;
  if (!insertion && !plainText && newest?.GetRedlineData().GetType() === RedlineType.Delete)
    return newest;
  return undefined;
}

/** Resolves row coloration including rows covered by a surrounding text change. @param row - Actual table line. @returns Native row redline type or None. */
export function GetTableLineRedlineType(row: SwTableLine): RedlineType {
  const tracked = GetStructuralRowRedline(row);
  if (tracked) return tracked.GetRedlineData().GetType();
  const boxes = row.GetTabBoxes();
  const first = boxes[0]?.GetSttNd();
  const last = boxes.at(-1)?.GetSttNd();
  if (!first || !last) return RedlineType.None;
  for (const change of first.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries()) {
    if (change.Start().GetNodeIndex() >= first.GetIndex()) break;
    if (last.GetIndex() < change.End().GetNodeIndex()) return change.GetRedlineData().GetType();
  }
  return RedlineType.None;
}

/** Identifies a line removed by row deletion or by deletion of all its boxes. @param row - Original table line. @param redlinePos - Optional ordered native table scan. @returns Whether hidden layout omits the line. */
export function IsDeletedTableLine(row: SwTableLine, redlinePos?: { value: number }): boolean {
  return (
    GetStructuralRowRedline(row, redlinePos)?.GetRedlineData().GetType() === RedlineType.Delete ||
    row.GetTabBoxes().every(
      /** Checks the original column deletion path. @param box - Actual table cell. @returns Whether the cell is deleted. */
      (box) => GetTableBoxRedlineType(box) === RedlineType.Delete,
    )
  );
}

/** Checks whether a table is structurally deleted independently of the current view. @param table - Original table. @returns Whether the table is deleted. */
export function IsTableDeleted(table: SwTable): boolean {
  const node = table.GetTableNode();
  const access = node.GetDoc().GetIDocumentRedlineAccess();
  const redlines = access.GetRedlineTable().entries();
  if (!redlines.length) return false;
  const first = node.GetIndex(),
    last = node.EndOfSectionIndex();
  for (const change of redlines) {
    const start = change.Start().GetNodeIndex();
    if (start > first) break;
    if (
      change.GetRedlineData().GetType() === RedlineType.Delete &&
      (start === first || change.End().GetNodeIndex() > last)
    )
      return true;
  }
  const position = { value: 0 };
  return table.GetTabLines().every(
    /** Tests original line or column deletion in model order. @param line - Model row. @returns Whether omitted. */
    (line) => IsDeletedTableLine(line, position),
  );
}

/** Checks whether any row or cell has a structural deletion. @param table - Original table. @returns Whether some table frames can be hidden by review. */
export function HasDeletedRowOrCell(table: SwTable): boolean {
  const position = { value: 0 };
  return table.GetTabLines().some(
    /** Tests both native row and column deletion representations. @param line - Original row. @returns Whether the row or one of its cells is deleted. */
    (line) =>
      line.IsDeleted(position) ||
      line.GetTabBoxes().some(
        /** Tests the structural marker on the original box. @param box - Physical cell. @returns Whether structurally deleted. */
        (box) => GetTableBoxRedlineType(box) === RedlineType.Delete,
      ),
  );
}

/** Tests table frame admission in the hidden-redline view. @param table - Original table. @returns Whether its frames are omitted. */
export function IsTableHiddenByRedlines(table: SwTable): boolean {
  return (
    table.GetTableNode().GetDoc().GetIDocumentRedlineAccess().IsHideRedlines() &&
    IsTableDeleted(table)
  );
}

/** Resolves whether a text owner lies in a table cell omitted from the current layout. @param node - Original node. @returns Whether hidden structural changes omit this owner. */
export function IsTableTextHiddenByRedlines(node: SwNode): boolean {
  if (!node.GetDoc().GetIDocumentRedlineAccess().IsHideRedlines()) return false;
  for (let owner = node; ;) {
    const table = owner.FindTableNode();
    if (!table) return false;
    const box = owner.GetTableBox();
    if (
      IsTableHiddenByRedlines(table.GetTable()) ||
      box?.GetRedlineType() === RedlineType.Delete ||
      box?.GetUpper()?.IsDeleted()
    )
      return true;
    owner = table.StartOfSectionNode();
  }
}
