/** @fileoverview Browser pointer admission over actual native cell/header function sets and reference input;only transient gesture identity lives here. */
import { KEY_MOD1, KEY_SHIFT } from "../../../vcl/keycodes";
import type { CalcViewController } from "./calc-view-controller";
import { ScRefType } from "../../source/ui/inc/viewdata";
import { ScAddress, ScRange } from "../../inc/address";
/** Actual browser pointer surface identity. */
export type CalcPointerKind = "cell" | "column" | "row";
/** Anchors a header to the first visible cell on the active orthogonal pane, as in ScHeaderFunctionSet::SetCursorAtPoint.
 * @param controller - Current grid.
 * @param kind - Selected axis.
 * @param position - Pointer cell.
 * @returns Active cell for the header.
 */
function headerCursor(
  controller: CalcViewController,
  kind: "row" | "column",
  position: ScAddress,
): [number, number] {
  const data = controller.viewData;
  const part = data.GetActivePart();
  return kind === "row"
    ? [data.GetPosX(part & 1), position.Row()]
    : [position.Col(), data.GetPosY((part & 2) >> 1)];
}

/** Starts source-native selection/reference input from already hit-tested browser coordinates. @param this - Actual controller. @param position - Native cell. @param extend - Actual Shift modifier. @param append - Actual Ctrl/Cmd modifier. @param kind - Pointer surface. @returns Admitted. */
export function StartPointer(
  this: CalcViewController,
  position: ScAddress,
  extend: boolean,
  append: boolean,
  kind: CalcPointerKind,
): boolean {
  const view = this["viewShell"],
    data = this.viewData,
    marks = data.GetMarkData();
  const formula = this.inputHandler.IsFormulaMode();
  // ScHeaderControl handles formula references before SelMouseButtonDown
  // applies locked selection modifiers. Only the physical keys participate.
  if (formula && kind !== "cell") {
    data.ResetOldCursor();
    if (!extend) view.DoneRefMode(append);
    view.InitRefMode(
      kind === "row" ? 0 : position.Col(),
      kind === "column" ? 0 : position.Row(),
      position.Tab(),
      ScRefType.SC_REFTYPE_REF,
    );
    this["pointerKind"] = kind;
    this.MovePointer(position);
    return true;
  }
  const physicalShift = extend;
  const effective = view.GetSelectionMouseModifiers(
    (extend ? KEY_SHIFT : 0) | (append ? KEY_MOD1 : 0),
    kind !== "cell",
  );
  extend = Boolean(effective & KEY_SHIFT);
  append = Boolean(effective & KEY_MOD1);
  if (formula) {
    if (!view.CanSelectCell(position.Col(), position.Row(), position.Tab())) return false;
    data.ResetOldCursor();
    this.PointReference(position, extend, append);
  } else {
    if (!this.Commit()) return false;
    if (kind === "cell" && !view.CanSelectCell(position.Col(), position.Row(), position.Tab()))
      return false;
    data.ResetOldCursor();
    // Existing keyboard/command marks are adopted by the original Own block state.
    if (!view.IsBlockMode() && (marks.IsMarked() || marks.IsMultiMarked())) {
      const range = new ScRange();
      marks.GetSelectionCover(range);
      view.InitOwnBlockMode(range);
    }
    if (kind !== "cell") marks.SetMarking(true);
    view.WithSelectionMouseModifiers(
      kind === "cell" && physicalShift,
      kind === "cell" && append,
      /** Dispatches actual mouse modifiers through original native anchor/block owners. @returns Nothing. */ () => {
        if (kind === "cell") {
          const functions = view.GetFunctionSet();
          if (append && !extend) functions.DestroyAnchor();
          else if (!extend) functions.DeselectAll();
          if (extend) functions.CreateAnchor();
          functions.SetCursorAtCell(position.Col(), position.Row(), false);
          if (!extend) this["anchor"] = new ScAddress(this.Position());
        } else {
          const functions = view.GetHeaderFunctionSet();
          functions.SetColumn(kind === "column");
          if (append && !extend) functions.DestroyAnchor();
          else if (!extend) functions.DeselectAll();
          if (extend) functions.CreateAnchor();
          functions.SetCursorAtCell(...headerCursor(this, kind, position));
        }
      },
    );
    if (kind === "cell") marks.SetMarking(true);
    this.error = "";
    this.SelectionChanged();
  }
  this["pointerKind"] = kind;
  return true;
}
/** Updates the actual native endpoint with no cell writes or per-browser selection model. @param this - Actual controller. @param position - Native endpoint. @returns Nothing. */
export function MovePointer(this: CalcViewController, position: ScAddress): void {
  const kind = this["pointerKind"];
  if (!kind) return;
  const view = this["viewShell"];
  if (kind === "cell" && !view.CanSelectCell(position.Col(), position.Row(), position.Tab()))
    return;
  if (kind === "cell") this.viewData.ResetOldCursor();
  if (this.inputHandler.IsFormulaMode())
    this.DragReference(
      new ScAddress(
        kind === "row" ? this.shell.GetDocument().MaxCol() : position.Col(),
        kind === "column" ? this.shell.GetDocument().MaxRow() : position.Row(),
        position.Tab(),
      ),
    );
  else {
    if (kind === "cell") {
      view.GetFunctionSet().CreateAnchor();
      view.GetFunctionSet().SetCursorAtCell(position.Col(), position.Row(), false);
    } else view.GetHeaderFunctionSet().SetCursorAtCell(...headerCursor(this, kind, position));
    this.SelectionChanged();
  }
}
/** Ends browser tracking while preserving source anchors for subsequent Shift selection;negative rectangles are committed through native multi-mark conversion. @param this - Actual controller. @returns Completed pointer surface. */
export function EndPointer(this: CalcViewController): CalcPointerKind | null {
  const kind = this["pointerKind"];
  const mark = this.viewData.GetMarkData();
  mark.SetMarking(false);
  if (kind && !this.inputHandler.IsFormulaMode()) this.GetViewShell().PublishBlock();
  this["pointerKind"] = null;
  this.viewData.SetSelCtrlMouseClick(false);
  if (kind && !this.inputHandler.IsFormulaMode()) this.SelectionChanged();
  else this.Changed();
  return kind;
}
