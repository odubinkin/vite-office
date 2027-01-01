/** @fileoverview Native Calc cell popup over the active grid position and shared command presenter. */
import { useEffect, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import { cancelWindowTrackingWithin } from "../../../vcl/browser/use-window-tracking";
import type { BrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import type { SfxViewFrame } from "../../../sfx2/source/view/viewfrm";
import { CommandPopupMenu } from "../../../framework/browser/presentation/CommandPopupMenu";
import { selectAvailableMenuItems } from "../../../framework/browser/presentation/available-menu-items";
import {
  calcAuditingPopupItems,
  calcCellEditPopupItems,
  calcFormulaBarPopupItems,
  calcCellPopupItems,
  calcPageBreakPopupItems,
  calcColumnHeaderPopupItems,
  calcRowHeaderPopupItems,
  getCalcPopupCommandResource,
} from "../../uiconfig/scalc/menubar/menubar";
import { WholeCellRange } from "../../source/ui/operation/StructuralEdit";
import { CanSelectStructuralHeader } from "../../source/ui/view/viewfunc.structural";
import type { CalcViewController } from "../controller/calc-view-controller";
import { resolveCalcCommandArguments } from "./calc-workbench-keys";
import { readSelection } from "./cell-input-selection";

/** ScGridWindow::Command anchors keyboard menus on the moving edge of the edit cursor. @param editor - Cell edit surface. @param bounds - Editor placement. @returns Popup point in viewport pixels. */
function cellCursorPosition(editor: HTMLElement, bounds: DOMRect) {
  const doc = editor.ownerDocument;
  // An input exposes offsets but no DOM Range. Measure its text with the same
  // font and bidi layout, including any horizontal scrolling in the input.
  if (editor instanceof HTMLInputElement && editor.value) {
    const style = getComputedStyle(editor);
    const mirror = doc.createElement("span");
    Object.assign(mirror.style, {
      position: "fixed",
      visibility: "hidden",
      top: "0",
      left: "0",
      whiteSpace: "pre",
      font: style.font,
      letterSpacing: style.letterSpacing,
      direction: style.direction,
      unicodeBidi: style.unicodeBidi,
    });
    const text = doc.createTextNode(editor.value);
    mirror.append(text);
    doc.body.append(mirror);
    try {
      const range = doc.createRange();
      range.setStart(text, readSelection(editor, true)?.[1] ?? text.length);
      range.collapse(true);
      const caret = range.getBoundingClientRect?.();
      if (caret?.height) {
        const x =
          bounds.left +
          editor.clientLeft +
          parseFloat(style.paddingLeft) +
          caret.right -
          editor.scrollLeft;
        return {
          x: Math.min(bounds.right, Math.max(bounds.left, x)),
          y: bounds.top + bounds.height / 2,
        };
      }
    } finally {
      mirror.remove();
    }
  }
  const selection = doc.getSelection();
  if (selection?.focusNode && editor.contains(selection.focusNode)) {
    const range = doc.createRange();
    range.setStart(selection.focusNode, selection.focusOffset);
    range.collapse(true);
    const caret = range.getBoundingClientRect?.();
    if (caret?.height) return { x: caret.right, y: caret.top + caret.height / 2 };
  }
  return { x: bounds.left, y: bounds.top + bounds.height / 2 };
}

/** Connects the cell popup only within this frame's admitted grid.
 * @param props - Active view ports.
 * @param props.headerReveal - Axis to align on the next cursor update.
 * @param props.root - Actual Calc workspace.
 * @param props.controller - Native Calc selection owner.
 * @param props.source - Active Sfx command source.
 * @param props.frame - Original popup dispatch frame.
 * @param props.inactive - Another owner currently has the grid.
 * @returns Native cell popup if open.
 */
export function CalcCellContextMenu({
  root,
  headerReveal,
  controller,
  source,
  frame,
  inactive,
}: {
  readonly headerReveal: RefObject<"column" | "row" | undefined>;
  readonly root: RefObject<HTMLElement | null>;
  readonly controller: CalcViewController;
  readonly source: BrowserCommandSource;
  readonly frame: SfxViewFrame<CalcViewController>;
  readonly inactive: boolean;
}): React.JSX.Element | null {
  const [popup, setPopup] = useState<{
    position: { x: number; y: number };
    view: CalcViewController["viewData"];
    auditing: boolean;
    pageBreak?: boolean;
    editing?: "cell" | "formula";
    header?: "row" | "column";
  }>();
  useEffect(
    /** Binds the native context request to this workspace and its actual grid. @returns Listener cleanup. */
    () => {
      if (!root.current || inactive) return;
      const workspace = root.current;
      /** Resolves the popup from the active native shell stack. @param x - Browser horizontal anchor. @param y - Browser vertical anchor. @returns Nothing. */
      function show(x: number, y: number): void {
        frame.GetDispatcher().ExecutePopup(
          /** Projects the original registered popup. @param name - Native popup resource. @returns Nothing. */
          (name) =>
            setPopup({
              position: { x, y },
              view: controller.viewData,
              auditing: name === "audit",
              pageBreak: name === "cell" && controller.viewData.IsPagebreakMode(),
            }),
        );
      }
      /** Displays the native EditShell popup with the captured browser selection. @param event - Context request. @param editor - Actual editor. @returns Nothing. */
      function showEdit(event: KeyboardEvent | MouseEvent, editor: HTMLElement): void {
        if (!controller.inputHandler.IsInputMode()) return;
        const formula = editor instanceof HTMLTextAreaElement;
        const selection = readSelection(editor, true);
        const bounds = editor.getBoundingClientRect();
        const position =
          event instanceof MouseEvent
            ? { x: event.clientX, y: event.clientY }
            : formula
              ? { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 }
              : cellCursorPosition(editor, bounds);
        if (selection)
          flushSync(
            /** Lets the editor restore its selection before the popup takes focus. @returns Nothing. */ () =>
              controller.SetInputSelection(...selection),
          );
        event.preventDefault();
        setPopup({
          position,
          view: controller.viewData,
          auditing: false,
          editing: formula ? "formula" : "cell",
        });
      }
      /** Opens the matching native header popup and preserves selections touching that header. @param event - Context request. @param element - Native header element. @returns Nothing. */
      function showHeader(event: MouseEvent | KeyboardEvent, element: HTMLElement): void {
        event.preventDefault();
        const prior = controller.Position();
        const editing = controller.inputHandler.IsInputMode();
        if (!controller.Commit()) return;
        const columns = element.getAttribute("role") === "columnheader";
        const index =
          Number(
            columns
              ? element.getAttribute("aria-colindex")
              : element.closest('[role="row"]')?.getAttribute("aria-rowindex"),
          ) - 2;
        const data = controller.viewData,
          doc = data.GetDocument();
        if (
          !(columns ? doc.ValidCol(index) : doc.ValidRow(index)) ||
          !CanSelectStructuralHeader(data, index, columns)
        )
          return;
        const header = columns ? "column" : "row";
        if (event instanceof MouseEvent) {
          const tab = data.GetTabNumber();
          const range = WholeCellRange(doc, tab, columns, index);
          // ScHeaderControl::Command marks from the sheet edge even when it is offscreen.
          if (!data.GetMarkData().GetMarkedRangesForTab(tab).Intersects(range)) {
            controller.GetViewShell().MarkRange(range, true);
            if (editing || !prior.equals(controller.Position())) headerReveal.current = header;
            controller.SyncSheetView();
          }
          element.closest<HTMLElement>('[role="grid"]')?.focus({ preventScroll: true });
        }
        const bounds = element.getBoundingClientRect();
        setPopup({
          position: {
            x: (event instanceof MouseEvent && event.clientX) || bounds.left,
            y: (event instanceof MouseEvent && event.clientY) || bounds.bottom,
          },
          view: controller.viewData,
          auditing: false,
          header,
        });
      }
      /** Preserves an existing mark that contains the clicked cell. @param event - Native context request. @returns Nothing. */
      function open(event: MouseEvent): void {
        if (event.target instanceof HTMLElement) {
          const editor = event.target.closest<HTMLElement>(
            '[aria-label^="Edit cell "], [aria-label="Input line"]',
          );
          if (editor && controller.inputHandler.IsInputMode()) return showEdit(event, editor);
        }
        if (
          !(event.target instanceof HTMLElement) ||
          event.target.closest('input,textarea,[contenteditable="plaintext-only"]')
        )
          return;
        const grid = event.target.closest<HTMLElement>('[role="grid"]');
        if (!grid) return;
        // Both ScGridWindow and ScHeaderControl stop marking before selecting
        // the menu target. The fill handle lives beside the grid in this workspace.
        cancelWindowTrackingWithin(workspace);
        const header = event.target.closest<HTMLElement>(
          '[role="rowheader"],[role="columnheader"][aria-colindex]',
        );
        if (header) return showHeader(event, header);
        const cell = event.target.closest<HTMLElement>("[data-calc-column][data-calc-row]");
        if (cell) {
          // ScGridWindow ends an outside edit before testing whether the mark should survive.
          if (controller.inputHandler.IsInputMode() && !controller.Commit()) {
            event.preventDefault();
            return;
          }
          const col = Number(cell.dataset.calcColumn),
            row = Number(cell.dataset.calcRow);
          if (
            !controller.viewData.GetMarkData().IsCellMarked(col, row) &&
            !controller.Select(col, row)
          )
            return;
        }
        event.preventDefault();
        const corner = cell?.getBoundingClientRect() ?? grid.getBoundingClientRect();
        show(event.clientX || corner.left, event.clientY || corner.bottom);
      }
      /** Opens the active sheet context popup at the keyboard cursor. @param event - Keyboard context request. @returns Nothing. */
      function openFromKeyboard(event: KeyboardEvent): void {
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.altKey ||
          event.isComposing ||
          event.defaultPrevented
        )
          return;
        if (!(
          (event.key === "ContextMenu" && !event.shiftKey) ||
          (event.key === "F10" && event.shiftKey)
        ))
          return;
        if (event.target instanceof HTMLElement) {
          const editor = event.target.closest<HTMLElement>(
            '[aria-label^="Edit cell "], [aria-label="Input line"]',
          );
          if (editor && controller.inputHandler.IsInputMode()) return showEdit(event, editor);
        }
        if (
          !(event.target instanceof HTMLElement) ||
          event.target.closest('input,textarea,[contenteditable="plaintext-only"]')
        )
          return;
        const grid = event.target.closest<HTMLElement>('[role="grid"]');
        if (!grid) return;
        const header = event.target.closest<HTMLElement>(
          '[role="rowheader"],[role="columnheader"][aria-colindex]',
        );
        if (header) return showHeader(event, header);
        const active = grid.getAttribute("aria-activedescendant");
        const cell = active ? grid.ownerDocument.getElementById(active) : null;
        const corner = (cell ?? grid).getBoundingClientRect();
        event.preventDefault();
        show(grid.dir === "rtl" ? corner.left : corner.right, corner.bottom);
      }
      workspace.addEventListener("contextmenu", open);
      workspace.addEventListener("keydown", openFromKeyboard);
      return /** Removes the grid context listeners on unmount. @returns Nothing. */ () => {
        workspace.removeEventListener("contextmenu", open);
        workspace.removeEventListener("keydown", openFromKeyboard);
      };
    },
    [controller, frame, headerReveal, inactive, root],
  );
  if (
    inactive ||
    !popup ||
    popup.view !== controller.viewData ||
    (!popup.editing &&
      !popup.header &&
      !popup.auditing &&
      Boolean(popup.pageBreak) !== controller.viewData.IsPagebreakMode()) ||
    (popup.editing
      ? !controller.inputHandler.IsInputMode()
      : !popup.header && popup.auditing !== controller.GetViewShell().IsAuditShell())
  )
    return null;
  return (
    <CommandPopupMenu
      ariaLabel={
        popup.editing === "formula"
          ? "Calc formula bar context menu"
          : popup.editing
            ? "Calc cell edit context menu"
            : popup.header
              ? `Calc ${popup.header} header context menu`
              : popup.auditing
                ? "Calc Detective context menu"
                : popup.pageBreak
                  ? "Calc page break context menu"
                  : "Calc cell context menu"
      }
      commandSource={source}
      position={popup.position}
      resolveArguments={resolveCalcCommandArguments}
      getCommandResource={getCalcPopupCommandResource}
      items={
        popup.editing
          ? selectAvailableMenuItems(
              popup.editing === "formula" ? calcFormulaBarPopupItems : calcCellEditPopupItems,
              source,
            )
          : popup.header
            ? selectAvailableMenuItems(
                popup.header === "column" ? calcColumnHeaderPopupItems : calcRowHeaderPopupItems,
                source,
              )
            : popup.auditing
              ? calcAuditingPopupItems
              : selectAvailableMenuItems(
                  popup.pageBreak ? calcPageBreakPopupItems : calcCellPopupItems,
                  source,
                )
      }
      onClose={/** Closes the active cell popup. @returns Nothing. */ () => setPopup(undefined)}
    />
  );
}
