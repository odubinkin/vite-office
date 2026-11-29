/** @fileoverview Original database range view selection. */
import type { ScViewFunc } from "./viewfunc";

/** Selects the named area's sheet, cursor and native marked range. @param view - Active view. @param name - Database range name. @returns Whether a named range was selected. */
export function GotoDBArea(view: ScViewFunc, name: string): boolean {
  const collection = view.GetViewData().GetDocument().GetDBCollection();
  const database = collection.getNamedDBs().findByUpperName(name.toUpperCase());
  if (!database) return false;
  const range = database.GetArea();
  const { aStart } = range;
  view.SetTabNo(aStart.Tab());
  if (view.GetViewData().GetTabNumber() !== aStart.Tab()) return false;
  if (view.CanSelectCell(aStart.Col(), aStart.Row())) view.SetCursor(aStart.Col(), aStart.Row());
  view.MarkRange(range, false);
  return true;
}
