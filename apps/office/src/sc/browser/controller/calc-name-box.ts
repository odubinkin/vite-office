/** @fileoverview Browser position-box dispatch of native Calc range names and addresses. */
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScRange, ScRefFlags } from "../../inc/address";
import { ScRangeUtil } from "../../inc/rangeutl";
import { GetNameInputType } from "../../source/ui/app/inputwin.poswnd";
import { RangeDataType } from "../../source/core/tool/rangenam";
import { FormatNameReference, ScNameDefDlg } from "../../source/ui/namedlg/namedefdlg";
import type { CalcViewController } from "./calc-view-controller";

/** Displays the source name of an exactly selected block, or its address in document syntax. @param this - Calc view controller. @returns Position box text. */
export function PositionText(this: CalcViewController): string {
  const document = this.shell.GetDocument();
  const range = new ScRange();
  this.viewData.GetSimpleArea(range);
  const match = document.GetRangeAtBlock(range);
  if (match) {
    const sheetName = match.sheetLocal && document.FetchTable(range.aStart.Tab())?.GetName();
    return sheetName ? match.data.name + " (" + text(sheetName) + ")" : match.data.name;
  }
  const flags =
    document.GetAddressConvention() === FormulaGrammar.AddressConvention.CONV_XL_R1C1
      ? ScRefFlags.RANGE_ABS & ~ScRefFlags.TAB_ABS & ~ScRefFlags.TAB2_ABS
      : ScRefFlags.ZERO;
  return FormatNameReference(document, range, (ScRefFlags.VALID | flags) as ScRefFlags);
}

/** Resolves the typed address or name and runs the original position-box definition fallback. @param this - Calc view controller. @param report - Displays position box validation in its owning window. @param target - Direct Navigator or hyperlink request without position-box conversion. @returns Whether accepted. */
export function GoToAddress(
  this: CalcViewController,
  report?: (message: string) => void,
  target?: { source: "navigator" | "hyperlink"; label: string },
): boolean {
  const direct = target !== undefined;
  if (!direct && !this.Commit()) return false;
  const label = target?.label ?? this.addressText;
  const doc = this.shell.GetDocument();
  const origin = this.Position();
  const action = GetNameInputType(this.viewData, label, direct);
  if (direct) {
    // Unresolved destinations must not commit input or trigger a name definition.
    if (
      action.kind === "empty" ||
      action.kind === "manage" ||
      action.kind === "bad-name" ||
      action.kind === "bad-selection" ||
      action.kind === "define"
    )
      return false;
    if (!this.Commit()) return false;
  }
  switch (action.kind) {
    case "empty":
      this.ChangeAddress(PositionText.call(this));
      return false;
    case "manage":
      return false;
    case "bad-name":
      return fail(
        this,
        "You must enter a valid reference or type a valid name for the selected range.",
        report,
      );
    case "bad-selection":
      return fail(this, "The selection needs to be rectangular in order to name it.", report);
    case "sheet":
      // SID_CURRENTCELL rejects hidden sheet names before SetTabNo can
      // redirect the request to the next visible sheet and clear the mark.
      if (!doc.IsVisible(action.tab)) return fail(this, "Target sheet is hidden", report);
      this.error = "";
      this.SelectTab(action.tab);
      return this.Position().Tab() === action.tab;
    case "define":
      return DefineRangeName.call(this, label);
  }

  const range = action.kind === "name" ? new ScRange(origin) : action.range;
  if (
    action.kind === "name" &&
    !ScRangeUtil.MakeRangeFromName(label, doc, origin, range, action.scope, true)
  )
    return false;
  // ScPosWnd converts typed addresses to absolute Calc A1 before SID_CURRENTCELL.
  // Formatting collapses equal endpoints and parsing orders each axis independently.
  if (!direct && action.kind === "range") range.PutInOrder();
  const start = range.aStart;
  if (start.Tab() !== origin.Tab()) {
    this.SelectTab(start.Tab());
    if (this.Position().Tab() !== start.Tab()) return false;
  }
  // SID_CURRENTCELL resolves the cursor to the merge origin independently
  // of the requested rectangle. Arrow travel starts at that origin.
  const [column, row] = doc.SkipOverlapped(start.Col(), start.Row(), start.Tab());
  const mark =
    action.kind === "name" ||
    action.kind === "database" ||
    (action.kind === "range" && (direct || !start.equals(range.aEnd)));
  const marks = this.viewData.GetMarkData();
  // SID_CURRENTCELL compares ordered ranges before replacing the block.
  // A repeated jump reveals its start but keeps the active cell and Shift anchor.
  let repeated = false;
  if (mark && marks.IsMarked()) {
    const previous = new ScRange(marks.GetMarkArea());
    const requested = new ScRange(range);
    previous.PutInOrder();
    requested.PutInOrder();
    repeated = previous.equals(requested);
  }
  if (target?.source === "hyperlink" && !mark) {
    // SID_JUMPTOMARK defaults to bUnmark=false. A cell jump moves the
    // cursor directly and leaves any existing block and anchor intact.
    const view = this.GetViewShell();
    if (!view.CanSelectCell(column, row)) return false;
    this.viewData.ResetOldCursor();
    view.SetCursor(column, row);
    this.error = "";
    if (marks.IsMarked() || marks.IsMultiMarked()) this.SelectionChanged();
    else this.SyncSheetView();
  } else if (!repeated) {
    // MoveCursorAbs clears marks and the incoming merge axis. SetCursor
    // only resets the starting Tab column when the cell actually changes.
    if (!this.Select(column, row, false, "address")) return false;
    if (mark) this.GetViewShell().MarkRange(range, false);
    else this.viewData.SetRefStart(start.Col(), start.Row(), start.Tab());
    this.SyncSheetView();
  } else {
    this.error = "";
    this.SelectionChanged();
  }
  if (this["gridViewport"].FollowAddress(this.viewData, origin, [column, row]))
    this["PublishView"](true);
  return true;
}

/** Defines a new document-scoped name for the simple selection. @param this - Active view. @param label - Proposed name. @returns Whether accepted. */
function DefineRangeName(this: CalcViewController, label: string): boolean {
  const doc = this.shell.GetDocument();
  if (doc.GetRangeName()?.findByUpperName(label.toUpperCase())) return true;
  const range = new ScRange();
  this.viewData.GetSimpleArea(range);
  const model = new ScNameDefDlg(this.viewData);
  const message = model.Add(
    this.shell,
    {
      name: label,
      expression: FormatNameReference(doc, range),
      scope: -1,
      type: RangeDataType.Name,
    },
    true,
  );
  if (message) return fail(this, message);
  this.error = "";
  this.ChangeAddress(label);
  return true;
}

/** Shows the existing position-box error status. @param controller - Active view. @param message - Validation error. @param report - Optional interactive message owner. @returns Failed selection. */
function fail(
  controller: CalcViewController,
  message: string,
  report?: (message: string) => void,
): false {
  if (report) {
    controller.error = "";
    report(message);
    return false;
  }
  controller.error = message;
  controller.ChangeAddress(controller.addressText);
  return false;
}
