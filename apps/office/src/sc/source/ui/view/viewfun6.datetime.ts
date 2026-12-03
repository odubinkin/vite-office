/** @fileoverview Calc's viewfun6.cxx InsertCurrentTime numeric and edit-text formatting branches. */
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import { SvNumFormatType as T } from "../../../../svl/inc/zforlist";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScGlobal, HasAttrFlags } from "../../../inc/global";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDocShell } from "../docshell/docsh";
import { ScPasteFlags, type ScViewData } from "../inc/viewdata";
import type { ScViewFunc } from "./viewfunc";

/** Original current-clock slot categories exposed by the cell shell. */
export type ScCurrentTimeFormat = typeof T.DATE | typeof T.TIME;

/** Original cursor format and its masked category. @param doc - Workbook. @param position - Cursor cell. @returns Native formatter context. */
function GetCurrentTimeFormat(doc: ScDocument, position: ScAddress) {
  const formatter = doc.GetFormatTable();
  const key = doc.GetNumberFormat(position.Col(), position.Row(), position.Tab());
  const entry = formatter.GetEntry(key);
  return { formatter, key, entry, type: entry?.GetMaskedType() ?? T.UNDEFINED };
}

/** Native protection check for the CellShell date and time slots. @param view - Current view. @returns Whether the cursor cell admits insertion. */
export function CanInsertCurrentTime(view: ScViewData): boolean {
  const doc = view.GetDocument();
  const position = new ScAddress(view.GetCurX(), view.GetCurY(), view.CurrentTabForData());
  return (
    !doc.IsTabProtected(position.Tab()) ||
    !doc.HasAttrib(new ScRange(position), HasAttrFlags.Protected)
  );
}

/** Formats an insertion into the active text edit using the source locale and applicable edit-cell format. @param doc - Workbook. @param position - Input cell. @param requested - Current date or time. @param now - Local platform clock sample. @returns Localized text for the EditView selection. */
export function FormatCurrentTime(
  doc: ScDocument,
  position: ScAddress,
  requested: ScCurrentTimeFormat,
  now = new DateTime(DateTime.SYSTEM),
): string {
  const { formatter, key, entry, type } = GetCurrentTimeFormat(doc, position);
  const value =
    requested === T.DATE
      ? now.GetAsNormalizedDays() - formatter.GetNullDate().GetAsNormalizedDays()
      : now.GetTimeInDays();
  const format =
    type === requested && key
      ? key
      : formatter.GetStandardFormat(requested, entry?.GetLanguage() ?? ScGlobal.eLnge);
  const output = new OUString();
  try {
    formatter.GetOutputString(value, format, output, [null]);
    return text(output);
  } finally {
    output.dispose();
  }
}

/** Inserts a source clock value in the cursor cell and applies its format in one history group. @param this - Native sheet view. @param shell - Document shell. @param requested - Source date or time command. @param undoLabel - Source action caption. @param now - Local platform clock sample. @returns Whether a value was written. */
export function InsertCurrentTime(
  this: ScViewFunc,
  shell: ScDocShell,
  requested: ScCurrentTimeFormat,
  undoLabel: string,
  now = new DateTime(DateTime.SYSTEM),
): boolean {
  const view = this.GetViewData();
  if (!CanInsertCurrentTime(view)) return false;
  view.SetPasteMode(ScPasteFlags.NONE);
  const position = new ScAddress(view.GetCurX(), view.GetCurY(), view.CurrentTabForData());
  const doc = view.GetDocument();
  const { formatter, type } = GetCurrentTimeFormat(doc, position);
  const nullDate = formatter.GetNullDate();
  const today = now.GetAsNormalizedDays() - nullDate.GetAsNormalizedDays();
  const cell = doc.GetValue(position);
  const day = approxFloor(cell);
  let resultType: number = requested;
  let forceFormat = false;
  if (requested === T.DATE) {
    if (type === T.TIME && cell !== 0) resultType = T.DATETIME;
    else if (type === T.DATETIME && day === today) forceFormat = true;
  } else if (type === T.DATE && cell !== 0) resultType = T.DATETIME;
  else if (type === T.DATETIME) {
    if (cell === 0 || (cell === day && day === today)) resultType = T.DATETIME;
    else forceFormat = true;
  }

  const time = now.GetTimeInDays();
  const value =
    resultType === T.DATE
      ? today
      : resultType === T.TIME
        ? time
        : type === T.DATE
          ? day + time
          : type === T.TIME
            ? today + (cell - day)
            : DateTime.Sub(now, new DateTime(nullDate));
  const history = shell.GetUndoManager();
  return shell.RunDocumentEditGroup(
    /** Records the value and any selection formatting as one native action. @returns Whether the cursor cell was updated. */ () => {
      history.EnterListAction(undoLabel);
      try {
        if (!shell.GetDocFunc().SetValueCell(position, value, true)) return false;
        if (forceFormat || (resultType !== type && type !== T.DATETIME))
          this.SetNumberFormat(resultType);
        return true;
      } finally {
        history.LeaveListAction();
      }
    },
  );
}
