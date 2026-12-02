/** @fileoverview Native change eligibility and overlay ranges from viewutil.cxx and output.cxx. */
import {
  COL_LIGHTRED,
  COL_LIGHTBLUE,
  COL_LIGHTMAGENTA,
  COL_GREEN,
  COL_RED,
  COL_BLUE,
  COL_BROWN,
  COL_MAGENTA,
  COL_CYAN,
  type Color,
} from "../../../../tools/inc/color";
import type { ScDocument } from "../../../inc/document";
import type { ScRange } from "../../../inc/address";
import {
  ScChangeActionContent,
  ScChangeActionMove,
  ScChangeActionState as State,
  ScChangeActionType as Type,
  type ScChangeAction,
  type ScChangeTrack,
} from "../../core/tool/chgtrack";
import {
  ChangeCommentFilter,
  FormatChangeRange,
  IsChangeDateShown,
  type ScChangeViewSettings,
} from "../../core/tool/chgviset";

/** Source default color assigned from the lexically ordered tracked authors. */
const authorColors = [
  COL_LIGHTRED,
  COL_LIGHTBLUE,
  COL_LIGHTMAGENTA,
  COL_GREEN,
  COL_RED,
  COL_BLUE,
  COL_BROWN,
  COL_MAGENTA,
  COL_CYAN,
];

/** One applicable native range mark. */
export interface ScChangeMark {
  readonly id: number;
  readonly range: ScRange;
  readonly color: Color;
  readonly type: Type;
  readonly from: boolean;
}

/** Lists track users in native ordered collection order. @param track - Actual workbook change history. @returns Sorted authors. */
export function GetChangeAuthors(track: ScChangeTrack): string[] {
  return [
    ...new Set(
      Array.from(
        track.entries(),
        /** Reads one loaded author. @param action - Tracked action. @returns Author. */ (action) =>
          action.GetUser(),
      ),
    ),
  ].sort();
}

/** Constructs the represented source change description for comment matching. @param doc - Workbook. @param action - Tracked action. @returns Original action description. */
export function DescribeChange(doc: ScDocument, action: ScChangeAction): string {
  const ref = FormatChangeRange(doc, action.GetBigRange().MakeRange(doc));
  if (action instanceof ScChangeActionContent)
    return `Cell ${ref} changed from '${action.GetOldValue() || "<empty>"}' to '${action.GetNewValue() || "<empty>"}'`;
  if (action instanceof ScChangeActionMove)
    return `Range moved from ${FormatChangeRange(doc, action.GetFromRange().MakeRange(doc))} to ${ref}`;
  switch (action.GetType()) {
    case Type.SC_CAT_INSERT_COLS:
    case Type.SC_CAT_INSERT_ROWS:
    case Type.SC_CAT_INSERT_TABS:
      return ref + " inserted";
    case Type.SC_CAT_DELETE_COLS:
    case Type.SC_CAT_DELETE_ROWS:
    case Type.SC_CAT_DELETE_TABS:
      return ref + " deleted";
    default:
      return "";
  }
}

/** Checks the original eligibility before projecting any structural range. @param action - Tracked action. @param doc - Workbook. @param settings - Source filters. @param lastSaved - Last saved action. @param matchComment - Compiled search. @returns Whether the change is shown. */
function IsActionShown(
  action: ScChangeAction,
  doc: ScDocument,
  settings: ScChangeViewSettings,
  lastSaved: number,
  matchComment: (value: string) => boolean,
): boolean {
  const state = action.GetState();
  const id = action.GetActionNumber();
  if (
    state === State.SC_CAS_REJECTED ||
    action.GetType() === Type.SC_CAT_DELETE_TABS ||
    action.IsDeletedIn()
  )
    return false;
  if (action instanceof ScChangeActionContent && !action.IsTopContent()) return false;
  const rejecting = action.GetRejectingNumber() !== 0;
  if (
    rejecting ? !settings.showRejected : state === State.SC_CAS_ACCEPTED && !settings.showAccepted
  )
    return false;
  if (settings.hasAuthor && action.GetUser() !== settings.author) return false;
  if (
    settings.hasComment &&
    !matchComment(`${action.GetComment()} (${DescribeChange(doc, action)})`)
  )
    return false;
  if (settings.hasRange && !settings.ranges.Intersects(action.GetBigRange().MakeRange(doc)))
    return false;
  if (settings.firstAction !== undefined && id < settings.firstAction) return false;
  if (settings.lastAction !== undefined && id > settings.lastAction) return false;
  return IsChangeDateShown(action, settings, lastSaved);
}

/** Projects native action and move-origin ranges for the displayed sheet. @param doc - Workbook. @param tab - Active sheet. @returns Source change marks. */
export function GetChangeMarks(doc: ScDocument, tab: number): ScChangeMark[] {
  const track = doc.GetChangeTrack();
  const settings = doc.GetChangeViewSettings();
  if (!track || !settings?.showChanges) return [];
  const matchComment = ChangeCommentFilter(doc, settings.hasComment ? settings.comment : "");
  const authors = GetChangeAuthors(track);
  const result: ScChangeMark[] = [];
  const sheet = BigInt(tab);
  for (const action of track.entries()) {
    const big = action.GetBigRange();
    const moved = action instanceof ScChangeActionMove ? action.GetFromRange() : undefined;
    if (big.aStart.Tab() !== sheet && moved?.aStart.Tab() !== sheet) continue;
    if (!IsActionShown(action, doc, settings, track.GetLastSavedActionNumber(), matchComment))
      continue;
    const type = action.GetType();
    const id = action.GetActionNumber();
    const color = authorColors[
      Math.max(0, authors.indexOf(action.GetUser())) % authorColors.length
    ] as Color;
    if (big.aStart.Tab() === sheet) {
      const range = big.MakeRange(doc);
      if (type === Type.SC_CAT_DELETE_ROWS) range.aEnd.SetRow(range.aStart.Row());
      if (type === Type.SC_CAT_DELETE_COLS) range.aEnd.SetCol(range.aStart.Col());
      result.push({ id, range, color, type, from: false });
    }
    if (moved?.aStart.Tab() === sheet)
      result.push({ id, range: moved.MakeRange(doc), color, type, from: true });
  }
  return result;
}
