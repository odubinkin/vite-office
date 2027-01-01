/** @fileoverview Implements the single browser/DOM adapter for Writer's platform-neutral SwEditWin. */

import { isInputMethodKey } from "../../../vcl/browser/input-method";
import { visibleTableEndpoint } from "./writer-table-endpoint";
import { WriterScreenTravel } from "./writer-screen-travel";
import { SwTextCursor } from "../../source/core/text/itrtxt";
import {
  getWriterCaretRect,
  queueWriterCaretReveal,
  revealWriterCaret,
} from "../presentation/writer-cursor-reveal";
import type { WriterParagraphProjection } from "../presentation/writer-view-projection";
import { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { RES_TXTATR_FIELD } from "../../inc/hintids";
import { GetRedlineMerge } from "../../source/core/text/redlnitr";
import { WriterTextSelectionDrag } from "./writer-selection-drag";
import { WriterTableSelectionDrag } from "./writer-table-selection-drag";
import { BrowserWriterFrameCreation } from "./browser-writer-frame-creation";
import type React from "react";

import type { SwEditWin, SwEditWindowSelection } from "../../source/uibase/docvw/edtwin";
import {
  createWriterTransferDocument,
  readBrowserWriterClipboardPaste,
} from "./writer-clipboard-events";
import { WriterTransferError } from "../../source/uibase/dochdl/swdtflvr";
import {
  BrowserWriterPointerSelectionController,
  getBrowserWriterCaretFromPoint,
  writerArrowTarget,
  writerTableSelectionBoundary,
  writerTextArrow,
  writerClickRange,
  extendWriterClickSelection,
  tableSelectionAxes,
} from "./writer-geometry";
import { BrowserWriterSelectionMapper, getWriterDomPosition } from "./writer-selection";
import type { WriterCursorSelection } from "./writer-selection-types";
import { SwTableNode } from "../../source/core/docnode/node";
import { browserPointerStyle } from "../../../vcl/browser/pointer";
import {
  SwTabFrame,
  isSwTableFrameModelCurrent,
  type SwTableMouseCell,
  type SwTableMouseGeometry,
} from "../../source/core/layout/tabfrm";
import { measureWriterCursorTextLines } from "./writer-line-measurement";
import { KEY_SHIFT, KEY_MOD1, KEY_MOD2, KEY_MOD3 } from "../../../vcl/keycodes";

/** Mounted paragraph lookup retained by the browser edit window. */
export type BrowserWriterParagraphResolver = (
  paragraphId: string,
  offset: number,
  preferredPage?: string,
  history?: boolean,
) => HTMLElement | undefined;

/** Browser surfaces injected for deterministic edit-window tests. */
export interface BrowserWriterEditWindowEnvironment {
  readonly document: Document;
  readonly getSelection: () => Selection | null;
}

/**
 * Owns DOM selection, Input Events, composition, pointer geometry, transfer, and focus translation.
 *
 * The class is the only browser layer allowed to translate DOM coordinates into SwNodes positions;
 * all document operations are forwarded to the DOM-neutral SwEditWin.
 */
export class BrowserWriterEditWindow {
  private cancelTravelReveal: (() => void) | undefined;
  private readonly screenTravel = new WriterScreenTravel();
  private verticalTravel: { paragraphId: string; offset: number; x: number } | undefined;
  private readonly selectionMapper: BrowserWriterSelectionMapper;
  private textDrag: WriterTextSelectionDrag | undefined;
  private clickDrag: { clicks: number; origin: Required<WriterCursorSelection> } | undefined;
  private readonly pointerSelection: BrowserWriterPointerSelectionController;
  private suppressNextCommittedInput = false;
  private rejectedSelection: WriterCursorSelection | undefined;
  private composition:
    | {
        selection: WriterCursorSelection | undefined;
        records: MutationRecord[];
        observer: MutationObserver;
        protected: boolean;
      }
    | undefined;
  private root: HTMLElement | undefined;
  private frameCreation: BrowserWriterFrameCreation | undefined;
  private tableCapture = false;
  private selectionDrag: WriterTableSelectionDrag | undefined;
  private tableFrames = new Map<HTMLTableElement, SwTabFrame>();
  private tableBorderGuide: HTMLDivElement | undefined;
  private suppressBorderClick = false;
  private restoringSelection: "selection" | "history" | undefined;
  private selectionPage: string | undefined;

  /** Creates a browser edit window. @param editWindow - Writer-owned operation boundary. @param environment - Browser selection surface. @param resolveParagraph - Mounted projection lookup. @returns Nothing. */
  public constructor(
    private readonly editWindow: SwEditWin,
    private readonly environment: BrowserWriterEditWindowEnvironment,
    private readonly resolveParagraph: BrowserWriterParagraphResolver,
  ) {
    this.selectionMapper = new BrowserWriterSelectionMapper(
      environment,
      /** Resolves a search result relative to the previously projected physical page. @param id - Model owner. @param offset - Model text offset. @returns Mounted paragraph. */ (
        id,
        offset,
      ) => resolveParagraph(id, offset, this.selectionPage, this.restoringSelection === "history"),
    );
    /* istanbul ignore start -- JSDOM lacks caretRangeFromPoint; geometry has isolated coverage. */
    const caretRangeFromPoint = environment.document.caretRangeFromPoint?.bind(
      environment.document,
    );
    this.pointerSelection = new BrowserWriterPointerSelectionController(
      {
        ...(caretRangeFromPoint === undefined ? {} : { caretRangeFromPoint }),
        ...(environment.document.elementFromPoint === undefined
          ? {}
          : {
              elementFromPoint: environment.document.elementFromPoint.bind(environment.document),
            }),
      },
      /** Chromium can focus the host synchronously while placing a pointer range. @param endpoints - Pointer anchor and focus. @returns Whether the range was placed. */
      (...endpoints) => {
        const previous = this.restoringSelection;
        this.restoringSelection = "selection";
        try {
          return this.selectionMapper.SetBaseAndExtent(...endpoints);
        } finally {
          this.restoringSelection = previous;
        }
      },
    );
    /* istanbul ignore stop */
  }

  /** Installs native event subscriptions not represented faithfully by React synthetic events. @param root - Editing host. @returns Cleanup callback. */
  public Subscribe(root: HTMLElement): () => void {
    this.screenTravel.reset();
    this.root = root;
    const frameCreation = new BrowserWriterFrameCreation(root, this.editWindow);
    this.frameCreation = frameCreation;
    const detachFrameCreation = this.editWindow.BindFrameCreationDevice(frameCreation);
    const detachDocumentPoint = this.editWindow.BindDocumentPointDevice(
      /** Maps Writer document twips to the browser's client coordinate space. @param point - Layout position. @returns Model position under the point. */ (
        point,
      ) => {
        const bounds = root.getBoundingClientRect();
        return this.GetEditPositionAtPoint(
          bounds.left + point.X() / 15,
          bounds.top + point.Y() / 15,
        );
      },
    );
    const handleBeforeInput =
      /** Routes one cancelable pre-mutation input event. @param event - Native input event. @returns Nothing. */ (
        event: Event,
      ): void => this.HandleBeforeInput(event as InputEvent);
    root.addEventListener("beforeinput", handleBeforeInput);
    const finishInput =
      /** Stops recording before unrelated layout updates. @returns Nothing. */ (): void => {
        this.FinishCompositionInput();
        // Chrome can mutate the DOM even when beforeinput is not cancelable.
        if (this.composition?.protected) {
          // Chrome can collapse a selection again after the input listener returns.
          this.rejectedSelection = this.composition.selection;
          this.RestoreCompositionDom();
          // Chrome may end a rejected composition without firing compositionend.
          this.composition = undefined;
        }
      };
    root.addEventListener("input", finishInput);
    const releaseRejectedSelection =
      /** Lets the next user gesture choose a new caret. @param event - Native gesture. @returns Nothing. */ (
        event: Event,
      ): void => {
        if (event instanceof KeyboardEvent && isInputMethodKey(event)) return;
        this.rejectedSelection = undefined;
      };
    root.addEventListener("pointerdown", releaseRejectedSelection, true);
    root.addEventListener("keydown", releaseRejectedSelection, true);
    root.addEventListener("blur", releaseRejectedSelection);
    let pointerId: number | undefined;
    const rememberPointer =
      /** Associates compatibility mouse events with their originating pointer. @param event - Device press. @returns Nothing. */
      (event: PointerEvent): void => {
        if (event.isPrimary && event.button === 0 && !this.tableCapture && !this.textDrag)
          pointerId = event.pointerId;
      };
    const move =
      /** Delivers captured table drags outside the editing host. @param event - Device event. @returns Nothing. */
      (event: MouseEvent): void => {
        if (frameCreation.MouseMove(event)) {
          event.preventDefault();
          return;
        }
        if (this.textDrag) {
          if (!(event.buttons & 1)) this.EndTextDrag();
          else {
            this.textDrag.move({ x: event.clientX, y: event.clientY });
            event.preventDefault();
          }
          return;
        }
        if (this.clickDrag) {
          if (!(event.buttons & 1)) this.clickDrag = undefined;
          else if (this.ExtendRepeatedClick(event)) event.preventDefault();
          return;
        }
        if (!this.tableCapture) return;
        // A release outside the browser may leave only a buttonless move on return.
        if (!(event.buttons & 1)) {
          this.EndTableCapture(true);
          return;
        }
        if (this.selectionDrag) {
          this.selectionDrag.move({ x: event.clientX, y: event.clientY });
          event.preventDefault();
          return;
        }
        this.MeasureTableFrames();
        this.editWindow.MouseMove(this.TableTrackingPoint(event));
        this.PaintColumnGuide();
        event.preventDefault();
      };
    const up =
      /** Accepts the final native mouse position and releases browser capture. @param event - Device release. @returns Nothing. */
      (event: MouseEvent): void => {
        if (event.button === 0) {
          pointerId = undefined;
          this.EndTextDrag();
        }
        if (frameCreation.MouseUp(event)) {
          event.preventDefault();
          return;
        }
        if (!this.tableCapture) return;
        event.preventDefault();
        this.EndTableCapture(false, this.TableTrackingPoint(event));
      };
    const cancel =
      /** Discards a preview when platform focus is lost. @returns Nothing. */
      (): void => {
        pointerId = undefined;
        this.EndTextDrag();
        this.editWindow.StopInsFrame();
        this.EndTableCapture(true);
      };
    const cancelPointer =
      /** Stops only the interrupted editing gesture. @param event - Browser cancellation. @returns Nothing. */
      (event: PointerEvent): void => {
        if (event.pointerId !== pointerId) return;
        pointerId = undefined;
        this.EndTextDrag();
        if (this.tableCapture) this.EndTableCapture(true);
      };
    const key =
      /** Gives native border tracking priority over document editing and shortcuts. @param event - Platform key. @returns Nothing. */
      (event: KeyboardEvent): void => {
        if (this.editWindow.IsInsFrame()) {
          if (["Alt", "Shift", "Control", "Meta"].includes(event.key)) return;
          this.editWindow.StopInsFrame();
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopImmediatePropagation();
          }
          return;
        }
        if (this.editWindow.GetTableBorderDragPosition() === undefined) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (event.key === "Escape" || event.key === "Enter")
          this.EndTableCapture(event.key === "Escape");
      };
    const click =
      /** Suppresses the release-generated click that would refocus text after a border gesture. @param event - Native click. @returns Nothing. */
      (event: MouseEvent): void => {
        if (!frameCreation.ConsumeClick() && !this.suppressBorderClick) return;
        this.suppressBorderClick = false;
        event.preventDefault();
        event.stopImmediatePropagation();
      };
    root.addEventListener("pointerdown", rememberPointer, true);
    this.environment.document.addEventListener("pointercancel", cancelPointer, true);
    root.addEventListener("click", click, true);
    this.environment.document.addEventListener("keydown", key, true);
    this.environment.document.addEventListener("mousemove", move);
    this.environment.document.addEventListener("mouseup", up);
    this.environment.document.defaultView?.addEventListener("blur", cancel);
    const unsubscribeSelection = this.selectionMapper.Subscribe(
      /** Publishes one native selection to SwEditWin. @param selection - DOM selection projection. @returns Nothing. */ (
        selection,
      ) => {
        if (this.composition || !root.contains(this.environment.document.activeElement)) return;
        if (this.rejectedSelection) {
          this.RestoreSelection(this.rejectedSelection);
          return;
        }
        if (!this.tableCapture && !this.editWindow.IsInsFrame())
          this.ApplySelection(selection, true);
      },
    );
    return /** Removes native edit-window subscriptions. @returns Nothing. */ () => {
      root.removeEventListener("beforeinput", handleBeforeInput);
      root.removeEventListener("input", finishInput);
      root.removeEventListener("pointerdown", releaseRejectedSelection, true);
      root.removeEventListener("keydown", releaseRejectedSelection, true);
      root.removeEventListener("blur", releaseRejectedSelection);
      this.composition?.observer.disconnect();
      this.composition = undefined;
      this.rejectedSelection = undefined;
      this.environment.document.removeEventListener("mousemove", move);
      this.environment.document.removeEventListener("mouseup", up);
      this.environment.document.defaultView?.removeEventListener("blur", cancel);
      this.environment.document.removeEventListener("keydown", key, true);
      root.removeEventListener("pointerdown", rememberPointer, true);
      this.environment.document.removeEventListener("pointercancel", cancelPointer, true);
      root.removeEventListener("click", click, true);
      cancel();
      this.suppressBorderClick = false;
      detachFrameCreation();
      detachDocumentPoint();
      this.frameCreation = undefined;
      this.cancelTravelReveal?.();
      this.cancelTravelReveal = undefined;
      this.root = undefined;
      this.editWindow.SetTableMouseFrames([]);
      for (const frame of this.tableFrames.values()) frame.DestroyImpl();
      this.tableFrames.clear();
      unsubscribeSelection();
    };
  }

  /** Refreshes the snapshot when layout expanded fields after the last projection. @param paragraphs - Current projected text nodes. @returns Nothing. */
  public RefreshFieldPortions(paragraphs: readonly WriterParagraphProjection[]): void {
    const nodes = this.editWindow.GetDoc().GetNodes();
    for (const paragraph of paragraphs) {
      for (const { field } of paragraph.runs) {
        if (!field || field.named) continue;
        const hint = nodes
          .at(field.nodeIndex)
          ?.GetTextNode()
          ?.GetpSwpHints()
          ?.GetTextAttrForCharAt(field.offset, RES_TXTATR_FIELD);
        if (hint && hint.GetAttr().GetField().Expand() !== field.expansion) {
          this.editWindow.GetView().GetViewFrame().GetDispatcher().Invalidate("view");
          return;
        }
      }
    }
  }

  /** Restores shell-owned cursor state into the DOM projection. @param selection - Current cursor projection. @param history - Reconcile the physical heading after history replay. @param targetPage - Saved page when returning from formula reference selection. @returns Whether restoration succeeded. */
  public RestoreSelection(
    selection: WriterCursorSelection,
    history = false,
    targetPage?: number,
  ): boolean {
    if (targetPage) this.selectionPage = String(targetPage);
    const previous = this.restoringSelection;
    this.restoringSelection = history ? "history" : "selection";
    try {
      if (!this.selectionMapper.Restore(selection)) return false;
      const focusNode = this.environment.getSelection()?.focusNode;
      const element = focusNode instanceof HTMLElement ? focusNode : focusNode?.parentElement;
      const paragraph = element?.closest<HTMLElement>("[data-writer-paragraph-id]");
      if (paragraph && (this.root === undefined || this.root.contains(paragraph))) {
        this.selectionPage =
          paragraph.closest<HTMLElement>("[data-writer-page]")?.dataset.writerPage;
        // Row measurement may replace this DOM frame before selectionchange.
        if (history)
          this.editWindow
            .GetView()
            .GetWrtShell()
            .UpdateHeadlineFrame(
              Number(paragraph.dataset.writerNodeIndex),
              paragraph.closest('[data-writer-repeated-headline="true"]') !== null,
            );
      }
      // SwCursorShell::Pop updates the visible cursor even on cancellation.
      if (targetPage) this.RevealTravel();
      return true;
    } finally {
      this.restoringSelection = previous;
    }
  }

  /** Projects additional Writer selections without changing the browser's active caret. @param selections - Registered model selections. @returns Cleanup for these ranges. */
  public HighlightSelections(
    selections: readonly WriterCursorSelection[],
  ): (() => void) | undefined {
    return this.selectionMapper.HighlightSelections(selections);
  }

  /** Focuses the native editing device without admitting a stale DOM selection during an explicit model-owned gesture. Native GrabFocus retains the PaM. @param host - Actual editing host. @returns Nothing. */
  private FocusHost(host: HTMLElement): void {
    const previous = this.restoringSelection;
    this.restoringSelection = "selection";
    try {
      host.focus({ preventScroll: true });
    } finally {
      this.restoringSelection = previous;
    }
  }

  public readonly HandleFocus =
    /** Preserves browser-created host selections before focus restoration; ordinary paragraph focus resolves its SwNodes coordinate. Native GetFocus does not reset the PaM. @param event - React focus event. @param retained - Current shell cursor restored on explicit return from a control or when no valid document DOM selection exists. @returns Nothing. */ (
      event: React.FocusEvent<HTMLElement>,
      retained?: WriterCursorSelection,
    ): void => {
      if (this.restoringSelection) return;
      const notes = this.editWindow.GetView().GetPostItMgr();
      if (notes.GetActiveField()) notes.ClearActiveField();
      if (event.target === event.currentTarget) {
        const previous = event.relatedTarget ?? this.environment.document.activeElement;
        const fromControl =
          previous !== null &&
          previous !== this.environment.document.body &&
          !event.currentTarget.contains(previous);
        const actual = fromControl ? undefined : this.selectionMapper.Read();
        if (actual !== undefined) this.ApplySelection(actual);
        else if (retained !== undefined) this.RestoreSelection(retained);
        return;
      }
      if (event.relatedTarget !== null && event.relatedTarget.closest('[role="menu"]') !== null)
        return;
      const target = event.target as HTMLElement;
      if (target.hasAttribute("data-writer-inline-fly-content")) return;
      const paragraph = target.closest<HTMLElement>("[data-writer-node-index]");
      if (paragraph !== null) this.editWindow.FocusNode(Number(paragraph.dataset.writerNodeIndex));
    };

  /** Follows the moving point even when navigation leaves the document revision unchanged. @param downstream - Prefer the following line at a soft wrap. @returns Nothing. */
  private RevealTravel(downstream = false): void {
    this.cancelTravelReveal?.();
    if (this.root)
      this.cancelTravelReveal = queueWriterCaretReveal(
        this.root,
        downstream || (this.verticalTravel !== undefined && !SwTextCursor.IsRightMargin()),
      );
  }

  public readonly HandleKeyDown =
    /** Translates selection, deletion and table traversal keys to the platform-neutral edit-window owner. @param event - React keyboard event. @returns Nothing. */ (
      event: React.KeyboardEvent<HTMLElement>,
    ): void => {
      if (isInputMethodKey(event.nativeEvent)) return;
      if (this.editWindow.IsKeyInputLocked()) {
        event.preventDefault();
        return;
      }
      // VCL dispatches bare modifiers as ModKeyChange, outside SwEditWin::KeyInput.
      // Keep the inline coordinate, page stack and pending list edit until a command.
      if (["Shift", "Control", "Alt", "Meta", "AltGraph"].includes(event.key)) return;
      if (event.key !== "Backspace" || event.ctrlKey || event.altKey || event.metaKey)
        this.editWindow.ResetNumDown();
      const shell = this.editWindow.GetView().GetWrtShell();
      if (shell.GetSelectedFlyFrame()) {
        if (event.key === "Escape") {
          if (!shell.EndCropImage()) shell.UnselectFrame();
          event.preventDefault();
        } else if (event.key === "Backspace" || event.key === "Delete") {
          event.preventDefault();
          if (event.key === "Backspace") this.editWindow.DeleteLeft();
          else this.editWindow.DeleteRight();
        } else if (event.key === "Enter") event.preventDefault();
        return;
      }
      // A disabled Writer command leaves the key to the browser. Native
      // contenteditable formatting can move a protected caret into a writable cell.
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        !event.shiftKey &&
        ["b", "i", "u"].includes(event.key.toLowerCase()) &&
        shell.HasReadonlySel()
      ) {
        event.preventDefault();
        return;
      }
      if (
        this.root &&
        (event.key === "PageUp" || event.key === "PageDown") &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !event.defaultPrevented
      ) {
        const selection = this.selectionMapper.Read();
        if (selection) {
          const mark = event.shiftKey ? (selection.mark ?? selection.point) : undefined;
          const result = this.screenTravel.move(
            this.root,
            selection.point,
            event.key === "PageDown",
            this.editWindow.GetView().GetDocShell().GetContentGeneration(),
            mark
              ? /** Validates the new point before it enters the reversible page stack. @param target - Raw screen hit. @returns Permitted selection endpoint. */
                (target) => this.SelectionTravelEnd(selection.point, mark, target, "page")
              : undefined,
          );
          if (result !== undefined) {
            event.preventDefault();
            this.cancelTravelReveal?.();
            this.verticalTravel = undefined;
            if (result) {
              const destination = {
                point: result,
                ...(mark && result !== mark ? { mark } : {}),
              };
              if (!this.ApplySelection(destination)) {
                this.screenTravel.reset();
                return;
              }
              if (shell.IsTableMode()) this.RevealTravel(true);
              else if (this.RestoreSelection(destination)) {
                // SwWrtShell::PopCursor checks the visible area on the next key,
                // which may arrive before the browser paints this page step.
                revealWriterCaret(this.root, true);
              }
            }
            return;
          }
        }
      }
      this.screenTravel.reset();
      const previous = this.verticalTravel;
      this.verticalTravel = undefined;
      if (
        event.key === "Escape" &&
        !event.defaultPrevented &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.altKey
      ) {
        // The DOM holds only one range and cannot describe a table or Find All cursor ring.
        if (!shell.IsTableMode() && !shell.getShellCursor().IsMultiSelection())
          this.SynchronizeSelection();
        if (this.editWindow.CancelSelection()) {
          event.preventDefault();
          this.RevealTravel();
        }
        return;
      }
      if (
        (event.key === "Delete" || event.key === "Backspace") &&
        (event.ctrlKey || event.metaKey) &&
        !event.shiftKey &&
        !event.altKey &&
        !event.defaultPrevented
      ) {
        event.preventDefault();
        if (
          shell.IsTableMode() ||
          shell.getShellCursor().IsMultiSelection() ||
          this.SynchronizeSelection()
        )
          this.editWindow.DeleteWord(event.key === "Delete");
        return;
      }
      const arrow = event.key.startsWith("Arrow") && !event.defaultPrevented;
      const arrowSelection = arrow ? this.selectionMapper.Read() : undefined;
      const arrowPoint = arrowSelection?.point;
      const arrowSource =
        arrowPoint &&
        this.resolveParagraph(arrowPoint.paragraphId, arrowPoint.offset, this.selectionPage);
      // SwEditWin::KeyInput rotates arrows before checking accelerators and table sizing.
      const shortcutKey =
        arrowSource && (event.altKey || event.metaKey)
          ? writerTextArrow(arrowSource, event.key, shell.IsTableMode())
          : event.key;
      const verticalArrow = shortcutKey === "ArrowUp" || shortcutKey === "ArrowDown";
      const macParagraph =
        verticalArrow &&
        event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        /Mac/.test(this.environment.document.defaultView?.navigator.platform ?? "");
      if (
        event.altKey &&
        !shell.IsTableMode() &&
        (!macParagraph || event.getModifierState("CapsLock")) &&
        arrowSelection &&
        arrowSource?.closest("[data-writer-table-box]") &&
        this.ApplySelection(arrowSelection)
      ) {
        let key = shortcutKey;
        if (arrowSource.dir === "rtl") {
          if (key === "ArrowLeft") key = "ArrowRight";
          else if (key === "ArrowRight") key = "ArrowLeft";
        }
        const reveal = shell.GetCursorRevealRevision();
        if (this.editWindow.ResizeTableByKey(key, event.shiftKey, event.ctrlKey || event.metaKey)) {
          event.preventDefault();
          // EndAllActionAndCall still reveals the caret at a size limit. Successful
          // changes already request a reveal after the new layout is painted.
          if (
            shell.GetCursorRevealRevision() === reveal &&
            !shell.GetViewOptions().IsReadonly() &&
            !shell.HasReadonlySel()
          )
            this.RevealTravel();
          return;
        }
      }
      const documentArrow = verticalArrow && event.metaKey && !event.ctrlKey && !event.altKey;
      if (arrow && !documentArrow && (!event.altKey || macParagraph)) {
        const selection = arrowSelection;
        const point = arrowPoint;
        const source = arrowSource;
        if (selection && point && source) {
          const cursor = shell.getShellCursor();
          const modified = event.ctrlKey || event.metaKey || macParagraph;
          const singleBox =
            shell.IsTableMode() &&
            event.shiftKey &&
            cursor.HasMark() &&
            cursor.GetPoint().GetNode().StartOfSectionNode() ===
              cursor.GetMark().GetNode().StartOfSectionNode();
          const travel = singleBox
            ? "extendSingleBox"
            : shell.IsTableMode()
              ? event.shiftKey
                ? "extendBoxes"
                : "releaseBoxes"
              : event.shiftKey
                ? "extendText"
                : selection.mark
                  ? "releaseText"
                  : false;
          // SwCursor::UpDown exchanges reversed endpoints when the table
          // cursor returns to one cell. Horizontal travel keeps its direction.
          const logical =
            singleBox && !modified ? writerTextArrow(source, event.key, true) : undefined;
          const exchange =
            (logical === "ArrowUp" || logical === "ArrowDown") &&
            cursor.GetPoint().compare(cursor.GetMark()) < 0;
          const origin = exchange ? (selection.mark ?? point) : point;
          const mark = event.shiftKey ? (exchange ? point : (selection.mark ?? point)) : undefined;
          const frame = exchange
            ? this.resolveParagraph(origin.paragraphId, origin.offset)
            : source;
          if (!frame) {
            event.preventDefault();
            return;
          }
          const target = writerArrowTarget(
            frame,
            origin,
            event.key,
            previous?.paragraphId === origin.paragraphId && previous.offset === origin.offset
              ? previous.x
              : undefined,
            travel,
            modified ? { extend: event.shiftKey, text: this.ParagraphText.bind(this) } : undefined,
            cursor,
          );
          if (!target && (travel === "releaseBoxes" || travel === "releaseText")) {
            event.preventDefault();
            // A blocked move still clears the selection at its active endpoint.
            if (travel === "releaseBoxes") this.editWindow.CancelSelection();
            else if (this.ApplySelection({ point })) this.RestoreSelection({ point });
            this.RevealTravel();
            return;
          }
          if (
            target === undefined &&
            !modified &&
            (event.key === "ArrowLeft" || event.key === "ArrowRight")
          ) {
            // Keep the browser's visual character step, but publish it before
            // pagination can restore the old shell position ahead of selectionchange.
            const native = this.environment.getSelection();
            if (native?.modify) {
              event.preventDefault();
              native.modify(
                event.shiftKey ? "extend" : "move",
                event.key === "ArrowLeft" ? "left" : "right",
                "character",
              );
              if (this.SynchronizeSelection()) this.RevealTravel();
            }
            return;
          }
          if (target !== undefined) event.preventDefault();
          if (typeof target === "string") {
            if (this.editWindow.ExtendTableSelection(target === "next")) this.RevealTravel();
            return;
          }
          if (target) {
            const end = mark
              ? this.SelectionTravelEnd(
                  origin,
                  mark,
                  target.point,
                  "lineTravel" in target ? "line" : "arrow",
                )
              : target.point;
            if (!end) return;
            const rightMargin =
              "rightMargin" in target && target.rightMargin && end === target.point;
            // At a soft wrap DOM Selection discards a coincident mark. Avoid a second
            // SetPaM on selectionchange that would clear the restored line affinity.
            const collapsed =
              end === mark ||
              (rightMargin && mark?.nodeIndex === end.nodeIndex && mark?.offset === end.offset);
            const destination = { point: end, ...(mark && !collapsed ? { mark } : {}) };
            if (!this.ApplySelection(destination)) return;
            if (rightMargin && !shell.IsTableMode()) SwTextCursor.SetRightMargin(true);
            if ("rowSpanOffset" in target && typeof target.rowSpanOffset === "number")
              shell.getShellCursor().SetRowSpanOffset(target.rowSpanOffset);
            // Native character arrows may still have a pending selectionchange.
            // Returning to the last model position need not trigger a render.
            if (!shell.IsTableMode()) this.RestoreSelection(destination);
            if (target.x !== undefined) this.verticalTravel = { ...end, x: target.x };
            this.RevealTravel();
          }
          return;
        }
      }
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        this.SynchronizeSelection();
        this.editWindow.SelectAll();
      } else if (
        (documentArrow || event.key === "Home" || event.key === "End") &&
        (event.ctrlKey || event.metaKey) &&
        !event.altKey
      ) {
        if (this.SynchronizeSelection()) {
          this.editWindow.MoveSectionBoundary(
            event.key === "Home" || shortcutKey === "ArrowUp",
            event.shiftKey,
          );
          this.RevealTravel();
          event.preventDefault();
        }
      } else if (
        (event.key === "Home" || event.key === "End") &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        const selection = this.selectionMapper.Read(),
          point = selection?.point,
          element =
            point === undefined
              ? undefined
              : this.resolveParagraph(point.paragraphId, point.offset);
        if (
          selection !== undefined &&
          point?.nodeIndex !== undefined &&
          element !== undefined &&
          // Home and End operate on the shell cursor. A collapsed DOM range may
          // still represent a selected box after reversing with Shift+Arrow.
          this.ApplySelection(selection, true)
        ) {
          const host = this.root ?? element.closest("[data-writer-editing-host]");
          const elements =
            element.dataset.writerTableCell !== undefined || host === null
              ? [element]
              : [...host.querySelectorAll<HTMLElement>("[data-writer-paragraph-id]")].filter(
                  /** Retains actual body fragments of the same original node in physical order. @param fragment - Mounted device paragraph. @returns Whether the original owner matches. */
                  (fragment) => fragment.dataset.writerParagraphId === point.paragraphId,
                );
          if (
            this.editWindow.SetCursorTextFrames(
              point.nodeIndex,
              elements.map(
                /** Measures one actual native occurrence fragment without inventing a follow. @param fragment - Mounted device fragment. @returns Original-node device geometry. */
                (fragment) => ({
                  start: Number(fragment.dataset.writerFragmentStart ?? 0),
                  end: Number(
                    fragment.dataset.writerFragmentEnd ?? fragment.textContent?.length ?? 0,
                  ),
                  lines: measureWriterCursorTextLines(fragment),
                }),
              ),
            )
          ) {
            this.editWindow.MoveLineBoundary(event.key === "Home", event.shiftKey);
            this.RevealTravel(event.key === "Home");
            event.preventDefault();
          }
        }
      } else if (
        event.key === "Enter" &&
        event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.defaultPrevented
      ) {
        if (this.SynchronizeSelection() && this.editWindow.InsertListContinuation()) {
          event.preventDefault();
          this.RevealTravel();
        }
      } else if (event.key === "Tab" && !event.metaKey) {
        if (event.ctrlKey || event.altKey) {
          if (event.shiftKey || (event.ctrlKey && event.altKey)) return;
          const selection = this.selectionMapper.Read();
          if (!selection) return;
          const { paragraphId, offset } = selection.point;
          const cell = this.resolveParagraph(paragraphId, offset)?.dataset.writerTableCell;
          if (cell !== undefined && this.ApplySelection(selection) && !shell.HasReadonlySel()) {
            event.preventDefault();
            this.editWindow.InsertText("\t");
          }
        } else if (this.SynchronizeSelection() && this.editWindow.HandleTab(event.shiftKey)) {
          this.RevealTravel();
          event.preventDefault();
        }
      } else if (event.key === "Backspace" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        if (this.SynchronizeSelection()) this.editWindow.DeleteLeft(event.shiftKey);
      }
    };

  /** Retains the Writer selection and DOM mutations for a native composition. @returns Nothing. */
  private BeginCompositionDom(): void {
    this.composition?.observer.disconnect();
    const records: MutationRecord[] = [];
    this.composition = {
      selection: this.rejectedSelection ?? this.selectionMapper.Read(),
      protected: this.editWindow.GetView().GetWrtShell().HasReadonlySel(),
      records,
      observer: new MutationObserver(
        /** Retains edits delivered before the input event. @param batch - Browser mutations. @returns Nothing. */ (
          batch,
        ) => {
          records.push(...batch);
        },
      ),
    };
  }

  /** Collects only the browser edits between composition beforeinput and input. @returns Nothing. */
  private FinishCompositionInput(): void {
    const current = this.composition;
    if (!current) return;
    current.records.push(...current.observer.takeRecords());
    current.observer.disconnect();
  }

  /** Restores React-owned text and nodes before Writer projects the committed string. @returns Nothing. */
  private RestoreCompositionDom(): void {
    const current = this.composition;
    if (!current) return;

    // Chromium may replace the empty paragraph placeholder or split a text
    // run. Preserve node identity so the next render can reconcile those runs.
    for (const record of current.records.reverse()) {
      const { target, nextSibling } = record;
      if (record.type === "characterData") target.nodeValue = record.oldValue;
      else {
        for (const node of record.addedNodes)
          if (node.parentNode === target) target.removeChild(node);
        for (const node of record.removedNodes)
          target.insertBefore(node, nextSibling?.parentNode === target ? nextSibling : null);
      }
    }
    if (current.selection && current.records.length) this.RestoreSelection(current.selection);
    current.records.length = 0;
  }

  public readonly HandleCompositionStart =
    /** Starts extended-text input at the synchronized Writer selection. @returns Nothing. */ (): void => {
      if (this.editWindow.IsKeyInputLocked()) return;
      if (!this.rejectedSelection) this.SynchronizeSelection();
      this.suppressNextCommittedInput = false;
      this.BeginCompositionDom();
      this.editWindow.StartExtTextInput();
    };

  public readonly HandleCompositionUpdate =
    /** Updates transient extended text. @param event - React composition event. @returns Nothing. */ (
      event: React.CompositionEvent<HTMLElement>,
    ): void => {
      if (!this.editWindow.IsKeyInputLocked()) this.editWindow.UpdateExtTextInput(event.data);
    };

  public readonly HandleCompositionEnd =
    /** Commits one extended-text-input action. @param event - React composition event. @returns Nothing. */ (
      event: React.CompositionEvent<HTMLElement>,
    ): void => {
      this.FinishCompositionInput();
      this.RestoreCompositionDom();
      this.composition = undefined;
      if (this.editWindow.IsKeyInputLocked()) return;
      this.suppressNextCommittedInput = true;
      this.editWindow.UpdateExtTextInput(event.data);
      this.editWindow.EndExtTextInput();
    };

  public readonly HandleCopy =
    /** Replaces native copy serialization with the Writer transfer. @param event - React clipboard event. @returns Nothing. */ (
      event: React.ClipboardEvent<HTMLElement>,
    ): void => {
      this.WriteTransfer(event, false);
    };

  public readonly HandleCut =
    /** Writes and deletes the current Writer selection. @param event - React clipboard event. @returns Nothing. */ (
      event: React.ClipboardEvent<HTMLElement>,
    ): void => {
      if (this.editWindow.IsKeyInputLocked()) {
        event.preventDefault();
        return;
      }
      this.WriteTransfer(event, true);
    };

  public readonly HandlePaste =
    /** Inserts a sanitized native paste at the canonical Writer PaM. @param event - React clipboard event. @returns Nothing. */ (
      event: React.ClipboardEvent<HTMLElement>,
    ): void => {
      if (this.editWindow.IsKeyInputLocked()) {
        event.preventDefault();
        return;
      }
      if (!this.SynchronizeSelection()) return;
      const paste = readBrowserWriterClipboardPaste(event.clipboardData, this.environment.document);
      event.preventDefault();
      if (paste !== undefined) this.editWindow.PasteTransfer(createWriterTransferDocument(paste));
    };

  public readonly HandleDragStart =
    /** Writes the current Writer transfer into a native drag operation. @param event - React drag event. @returns Nothing. */ (
      event: React.DragEvent<HTMLElement>,
    ): void => {
      if (this.tableCapture) {
        event.preventDefault();
        return;
      }
      if (!this.SynchronizeSelection()) return;
      const payload = this.editWindow.CreateSelectionTransfer();
      if (payload !== undefined) this.SetTransferData(event.dataTransfer, payload);
    };

  public readonly HandleDragOver =
    /** Allows the native drop event to reach the Writer adapter. @param event - React drag event. @returns Nothing. */ (
      event: React.DragEvent<HTMLElement>,
    ): void => event.preventDefault();

  public readonly HandleDrop =
    /** Places the Writer cursor and inserts sanitized drop data. @param event - React drag event. @returns Nothing. */ (
      event: React.DragEvent<HTMLElement>,
    ): void => {
      if (this.editWindow.IsKeyInputLocked()) {
        event.preventDefault();
        return;
      }
      this.pointerSelection.Place(event.clientX, event.clientY);
      if (!this.SynchronizeSelection()) return;
      const paste = readBrowserWriterClipboardPaste(event.dataTransfer, this.environment.document);
      event.preventDefault();
      if (paste !== undefined) this.editWindow.PasteTransfer(createWriterTransferDocument(paste));
    };

  public readonly HandleClick =
    /** Prevents activation of semantic hyperlinks inside the editable surface. @param event - React click event. @returns Nothing. */ (
      event: React.MouseEvent<HTMLElement>,
    ): void => {
      if (this.SelectGraphicAtTarget(event.target)) {
        event.preventDefault();
        return;
      }
      this.editWindow.GetView().GetWrtShell().UnselectFrame();
      if ((event.target as HTMLElement).closest("a[data-writer-hyperlink]") !== null)
        event.preventDefault();
    };

  /** Routes actual mouse geometry through native selection policy before showing the resource selected by the frame. @param event - Original browser context request. @param execute - Final device presenter. @returns Whether handled. */
  public HandleContextMenu(
    event: React.MouseEvent<HTMLElement>,
    execute: (resourceName: string, position: Readonly<{ x: number; y: number }>) => void,
  ): boolean {
    if (this.tableCapture || this.suppressBorderClick) {
      event.preventDefault();
      return true;
    }
    if (
      this.SelectGraphicAtTarget(event.target) ||
      (event.target instanceof Element && event.target.closest("[data-writer-object-selected]"))
    ) {
      const handled = this.editWindow.ContextMenu(
        undefined,
        /** Presents the native object context shelf. @param name - Native popup resource. @returns Nothing. */
        (name) => execute(name, { x: event.clientX, y: event.clientY }),
      );
      if (handled) event.preventDefault();
      return handled;
    }
    const hit = this.GetEditPositionAtPoint(event.clientX, event.clientY);
    if (hit === undefined) return false;
    this.SynchronizeSelection();
    const handled = this.editWindow.ContextMenu(
      hit,
      /** Presents only the resource selected by original native owners. @param name - Original resource. @returns Nothing. */
      (name) => execute(name, { x: event.clientX, y: event.clientY }),
    );
    if (handled) event.preventDefault();
    return handled;
  }

  /** Selects the native fly represented by a floating or inline graphic on the page. @param target - Browser input target. @returns Whether a graphic was found and selected. */
  private SelectGraphicAtTarget(target: EventTarget): boolean {
    if (!(target instanceof Element)) return false;
    const graphic = target.closest<HTMLElement>(
      "[data-writer-graphic-fly], [data-writer-inline-graphic]",
    );
    const name = graphic?.dataset.writerGraphicFly ?? graphic?.dataset.writerInlineGraphic;
    if (name === undefined) return false;
    const shell = this.editWindow.GetView().GetWrtShell();
    const format = shell.GetDoc().GetSpzFrameFormats().FindFormatByName(name);
    return format instanceof SwFlyFrameFormat && shell.SelectFlyFrame(format);
  }

  /** Opens keyboard context input at the live caret rectangle, retaining the original native PaM. @param event - Keyboard device request. @param execute - Final device presenter. @returns Whether handled. */
  public HandleContextMenuKey(
    event: React.KeyboardEvent<HTMLElement>,
    execute: (resourceName: string, position: Readonly<{ x: number; y: number }>) => void,
  ): boolean {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      isInputMethodKey(event.nativeEvent) ||
      !((event.key === "ContextMenu" && !event.shiftKey) || (event.key === "F10" && event.shiftKey))
    )
      return false;
    const object = event.currentTarget.querySelector("[data-writer-object-selected]");
    if (!object) this.SynchronizeSelection();
    const rect =
      object?.getBoundingClientRect() ??
      getWriterCaretRect(event.currentTarget, !SwTextCursor.IsRightMargin()) ??
      event.currentTarget.getBoundingClientRect();
    this.editWindow.ContextMenu(
      undefined,
      /** Uses device geometry only at final presentation. @param name - Original resource. @returns Nothing. */
      (name) => execute(name, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }),
    );
    event.preventDefault();
    return true;
  }

  public readonly HandlePointerDown =
    /** Starts pointer selection stabilization. @param event - React mouse event. @returns Nothing. */ (
      event: React.MouseEvent<HTMLElement>,
    ): void => {
      this.screenTravel.reset();
      this.verticalTravel = undefined;
      this.EndTextDrag();
      if (this.frameCreation?.MouseDown(event.nativeEvent)) {
        this.FocusHost(event.currentTarget);
        event.preventDefault();
        return;
      }
      const marker =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-writer-list-marker]")
          : null;
      if (event.button === 2) {
        this.suppressBorderClick = false;
        if (marker === null) event.preventDefault();
        return;
      }
      this.EndTableCapture(true);
      this.suppressBorderClick = false;
      this.MeasureTableFrames();
      if (
        this.editWindow.MouseButtonDown(
          { x: event.clientX, y: event.clientY },
          event.button,
          event.detail || 1,
          (event.shiftKey ? KEY_SHIFT : 0) |
            (event.ctrlKey ? KEY_MOD1 : 0) |
            (event.altKey ? KEY_MOD2 : 0) |
            (event.metaKey ? KEY_MOD3 : 0),
        )
      ) {
        this.tableCapture = this.editWindow.HasTableCapture();
        if (this.editWindow.GetTableBorderDragPosition() !== undefined) {
          this.suppressBorderClick = true;
          this.FocusHost(event.currentTarget);
          this.PaintColumnGuide();
        } else if (this.tableCapture) {
          const canvas = this.root?.closest<HTMLElement>('[data-layout-mode="paged"]');
          const point = { x: event.clientX, y: event.clientY };
          const hit = this.editWindow.GetView().GetWrtShell().GetBox(point, true);
          if (canvas && hit) {
            this.selectionDrag = new WriterTableSelectionDrag(
              canvas,
              this.editWindow,
              /** Refreshes the frame chain after scrolling. @returns Mounted table frames. */
              () => {
                this.MeasureTableFrames();
                return this.tableFrames;
              },
              point,
              hit.cell,
              hit.row !== Boolean(hit.frame.mouseGeometry?.vertical),
            );
            this.selectionDrag.revealSelection(this.tableFrames);
          }
        }
        event.preventDefault();
        return;
      }
      if (event.button === 0 && marker?.parentElement != null) {
        const parent = marker.parentElement,
          offset = Array.from(parent.childNodes).indexOf(marker) + 1;
        this.FocusHost(event.currentTarget);
        if (
          this.selectionMapper.SetBaseAndExtent(parent, offset, parent, offset) &&
          this.SynchronizeSelection()
        ) {
          event.preventDefault();
          return;
        }
      }
      if (
        event.button === 0 &&
        event.detail >= 2 &&
        !event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        event.target instanceof Element &&
        event.target.closest("[data-writer-paragraph-id]") &&
        !event.target.closest("img,[data-writer-fly-frame]") &&
        this.SelectRepeatedClick(event)
      ) {
        if (this.clickDrag) this.BeginTextDrag(event);
        event.preventDefault();
        return;
      }
      /* istanbul ignore start -- Native text caret geometry retains its isolated adapter and Chromium checks. */
      // SwEditWin calls SttSelect before placing the pointer on Shift-click.
      const selection =
        event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey
          ? this.environment.getSelection()
          : null;
      const base =
        selection?.anchorNode && event.currentTarget.contains(selection.anchorNode)
          ? selection
          : null;
      if (this.pointerSelection.Start(event.button, event.clientX, event.clientY, base)) {
        this.SynchronizeSelection();
        if (
          (!event.shiftKey || base) &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey &&
          event.target instanceof Element &&
          event.target.closest("[data-writer-paragraph-id], [data-writer-covered-cell]") &&
          !event.target.closest("img,a,[draggable=true],[data-writer-fly-frame]") &&
          this.BeginTextDrag(event)
        ) {
          this.FocusHost(event.currentTarget);
          event.preventDefault();
        }
      }
      /* istanbul ignore stop */
    };

  public readonly HandlePointerMove =
    /** Extends pointer selection stabilization. @param event - React mouse event. @returns Nothing. */ (
      event: React.MouseEvent<HTMLElement>,
    ): void => {
      if (this.tableCapture || this.editWindow.IsInsFrame()) return;
      this.MeasureTableFrames();
      this.editWindow.changeMousePointer({ x: event.clientX, y: event.clientY });
      event.currentTarget.style.cursor = browserPointerStyle(this.editWindow.GetPointer());
      /* istanbul ignore start -- Text caret extension is covered by isolated geometry and Chromium. */
      if (!this.textDrag && this.pointerSelection.Move(event.clientX, event.clientY))
        event.preventDefault();
      /* istanbul ignore stop */
    };

  public readonly HandlePointerUp =
    /** Completes pointer selection stabilization. @param event - React mouse event. @returns Nothing. */ (
      event: React.MouseEvent<HTMLElement>,
    ): void => {
      if (this.tableCapture) event.preventDefault();
      /* istanbul ignore start -- Text pointer completion retains isolated geometry and Chromium coverage. */
      if (this.pointerSelection.End()) event.preventDefault();
      /* istanbul ignore stop */
    };

  /** Keeps the measured drag axis in client pixels and translates the cross axis to the owning ruler. @param event - Captured platform point. @returns Ruler tracking coordinates or the unmodified table selection point. */
  private TableTrackingPoint(event: MouseEvent) {
    const { clientX: x, clientY: y } = event;
    const drag = this.editWindow.GetTableBorderDragPosition();
    if (!drag) return { x, y };
    const workspace = this.root?.closest('[aria-label="Writer workspace"]');
    const horizontal = drag.axis === "column";
    const ruler = workspace
      ?.querySelector(
        horizontal
          ? '[aria-label="Writer horizontal ruler"]'
          : '[aria-label="Writer vertical ruler lane"]',
      )
      ?.getBoundingClientRect();
    return horizontal ? { x, y: y - (ruler?.top ?? 0) } : { x: x - (ruler?.left ?? 0), y };
  }

  /** Releases the native draft and its device-only guide together. @param cancelled - Discard the draft. @param point - Final mouse position. @returns Nothing. */
  private EndTableCapture(
    cancelled: boolean,
    point?: { readonly x: number; readonly y: number },
  ): void {
    this.selectionDrag?.stop();
    this.selectionDrag = undefined;
    this.tableCapture = false;
    this.editWindow.MouseButtonUp(cancelled, point);
    this.tableBorderGuide?.remove();
    this.tableBorderGuide = undefined;
  }

  /** Paints only the transient native drag coordinate; table widths remain document-owned. @returns Nothing. */
  private PaintColumnGuide(): void {
    const position = this.editWindow.GetTableBorderDragPosition();
    if (position === undefined) return;
    if (this.tableBorderGuide === undefined) {
      const guide = this.environment.document.createElement("div");
      guide.setAttribute("aria-hidden", "true");
      if (position.axis === "column") guide.dataset.writerTableColumnGuide = "true";
      else guide.dataset.writerTableRowGuide = "true";
      guide.style.cssText =
        "position:fixed;background:white;mix-blend-mode:difference;pointer-events:none;z-index:40";
      this.environment.document.body.append(guide);
      this.tableBorderGuide = guide;
    }
    const canvas = this.root?.closest<HTMLElement>('[aria-label="Writer document canvas"]');
    const rect = canvas?.getBoundingClientRect();
    const column = position.axis === "column";
    const style = this.tableBorderGuide.style;
    style.left = (column ? position.position : (rect?.left ?? 0)) + "px";
    style.top = (column ? (rect?.top ?? 0) : position.position) + "px";
    style.width = column ? "1px" : canvas ? canvas.clientWidth + "px" : "100vw";
    style.height = column ? (canvas ? canvas.clientHeight + "px" : "100vh") : "1px";
    if (canvas && rect) {
      const offset = position.position - (column ? rect.left : rect.top);
      this.tableBorderGuide.hidden =
        offset < 0 || offset >= (column ? canvas.clientWidth : canvas.clientHeight);
    }
  }

  /** Measures live table frames over canonical model boxes; the browser owns only device rectangles. @returns Nothing. */
  private MeasureTableFrames(): void {
    const frames = new Map<HTMLTableElement, SwTabFrame>();
    const geometries = new Map<SwTabFrame, SwTableMouseGeometry>();
    const created: SwTabFrame[] = [];
    let assigned = false;
    try {
      if (this.root !== undefined)
        for (const element of this.root.querySelectorAll<HTMLTableElement>("table")) {
          const doc = this.editWindow.GetDoc(),
            index = element.dataset.writerTableNode,
            node = index === undefined ? undefined : doc.GetNodes().entries()[Number(index)];
          const table =
            index === undefined
              ? doc
                  .GetTables()
                  .find(
                    /** Resolves legacy injected device markup by its table name. @param owner - Canonical table. @returns Whether named by the frame. */ (
                      owner,
                    ) => owner.GetName() === element.getAttribute("aria-label"),
                  )
              : node instanceof SwTableNode
                ? node.GetTable()
                : undefined;
          if (table === undefined) continue;
          const rect = element.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) continue;
          const boxes = table.GetTabLines().flatMap(
              /** Reads original box owners. @param row - Native table row. @returns Native cells. */
              (row) => row.GetTabBoxes(),
            ),
            cells: SwTableMouseCell[] = [];
          for (const cell of element.querySelectorAll<HTMLElement>("[data-writer-table-box]")) {
            const box = boxes.find(
              /** Resolves current section identity. @param owner - Actual box. @returns Whether mounted here. */
              (owner) => owner.GetStartNode().GetIndex() === Number(cell.dataset.writerTableBox),
            );
            if (box !== undefined)
              cells.push({
                box,
                rect: cell.getBoundingClientRect(),
                repeatedHeadline: cell.closest("[data-writer-repeated-headline]") !== null,
              });
          }
          if (cells.length === 0) continue;
          const printArea = {
            left: Math.min(
              ...cells.map(
                /** Reads physical cell-frame left edges. @param cell - Actual measured frame. @returns Device edge. */
                (cell) => cell.rect.left,
              ),
            ),
            right: Math.max(
              ...cells.map(
                /** Reads physical cell-frame right edges. @param cell - Actual measured frame. @returns Device edge. */
                (cell) => cell.rect.right,
              ),
            ),
            top: Math.min(
              ...cells.map(
                /** Reads physical cell-frame top edges. @param cell - Actual measured frame. @returns Device edge. */
                (cell) => cell.rect.top,
              ),
            ),
            bottom: Math.max(
              ...cells.map(
                /** Reads physical cell-frame bottom edges. @param cell - Actual measured frame. @returns Device edge. */
                (cell) => cell.rect.bottom,
              ),
            ),
          };
          const previous = element.parentElement?.previousElementSibling;
          const page = element.closest<HTMLElement>("[data-writer-page]");
          const pageRect = page?.getBoundingClientRect();
          const pageTwips = page ? Number.parseFloat(page.style.width) * 15 : 0;
          const geometry: SwTableMouseGeometry = {
            ...tableSelectionAxes(element),
            rect: printArea,
            cells,
            pageTop: pageRect?.top ?? 0,
            ...(pageRect && pageRect.width > 0 && pageTwips > 0
              ? { pixelsPerTwip: pageRect.width / pageTwips }
              : {}),
            ...(previous === null || previous === undefined
              ? {}
              : { previous: previous.getBoundingClientRect() }),
          };
          let frame = this.tableFrames.get(element);
          if (frame === undefined || !isSwTableFrameModelCurrent(frame, table)) {
            frame = new SwTabFrame(table, this.editWindow.GetView().GetWrtShell().GetLayout());
            created.push(frame);
          }
          frames.set(element, frame);
          geometries.set(frame, geometry);
        }
      const previous = this.tableFrames;
      for (const [frame, geometry] of geometries) frame.mouseGeometry = geometry;
      this.editWindow.SetTableMouseFrames(Array.from(frames.values()));
      this.tableFrames = frames;
      assigned = true;
      for (const [element, frame] of previous)
        if (frames.get(element) !== frame) frame.DestroyImpl();
    } finally {
      if (!assigned) for (const frame of created) frame.DestroyImpl();
    }
  }

  /** Routes one native input intent before browser DOM mutation. @param input - Native input event. @returns Nothing. */
  private HandleBeforeInput(input: InputEvent): void {
    if (
      this.editWindow.IsKeyInputLocked() ||
      this.editWindow.GetView().GetWrtShell().GetSelectedFlyFrame()
    ) {
      input.preventDefault();
      return;
    }
    if (input.inputType === "insertFromComposition" && this.suppressNextCommittedInput) {
      this.suppressNextCommittedInput = false;
      input.preventDefault();
      return;
    }
    const composing =
      input.inputType === "insertCompositionText" || input.inputType === "deleteCompositionText";
    // Chrome can send a separate deletion or commit without compositionend.
    if (
      this.rejectedSelection &&
      input.cancelable &&
      (input.inputType === "deleteContentBackward" || input.inputType === "insertText")
    ) {
      input.preventDefault();
      this.RestoreSelection(this.rejectedSelection);
      return;
    }
    // Cancellation can arrive as noncancelable deleteContentBackward after
    // the protected text was restored. Keep that edit out of Writer too.
    if (
      composing ||
      (!input.cancelable && this.editWindow.GetView().GetWrtShell().HasReadonlySel())
    ) {
      if (this.editWindow.GetView().GetWrtShell().HasReadonlySel()) {
        input.preventDefault();
        if (!input.defaultPrevented && !this.composition) this.BeginCompositionDom();
      }
      if (!input.defaultPrevented && this.root)
        this.composition?.observer.observe(this.root, {
          childList: true,
          characterDataOldValue: true,
          subtree: true,
        });
      return;
    }
    if (!this.SynchronizeSelection()) {
      input.preventDefault();
      return;
    }
    if (input.inputType !== "deleteContentBackward") this.editWindow.ResetNumDown();
    const text = input.data;
    switch (input.inputType) {
      case "insertText":
        if (text !== null && text.length > 0) this.editWindow.InsertText(text);
        break;
      case "insertReplacementText":
        if (text !== null && text.length > 0) this.editWindow.ReplaceSelection(text);
        break;
      case "insertLineBreak":
        this.editWindow.InsertLineBreak();
        break;
      case "insertParagraph":
        this.editWindow.InsertParagraph();
        break;
      case "deleteWordForward":
      case "deleteWordBackward":
        this.editWindow.DeleteWord(input.inputType === "deleteWordForward");
        break;
      case "deleteContentBackward":
        this.editWindow.DeleteLeft();
        break;
      case "deleteContentForward":
        this.editWindow.DeleteRight();
        break;
      case "deleteByCut":
      case "deleteByDrag":
      case "deleteContent":
        this.editWindow.DeleteSelection();
        break;
      case "formatBold":
        this.editWindow.ToggleCharacterFormat("bold");
        break;
      case "formatItalic":
        this.editWindow.ToggleCharacterFormat("italic");
        break;
      case "formatUnderline":
        this.editWindow.ToggleCharacterFormat("underline");
        break;
      case "insertOrderedList":
        this.editWindow.SetParagraphListKind("numbered");
        break;
      case "insertUnorderedList":
        this.editWindow.SetParagraphListKind("bullet");
        break;
      case "historyUndo":
        this.editWindow.Undo();
        break;
      case "historyRedo":
        this.editWindow.Redo();
        break;
      case "insertFromComposition":
      case "insertFromDrop":
      case "insertFromPaste":
        break;
      default:
        input.preventDefault();
        return;
    }
    input.preventDefault();
  }

  /** Applies SwCursor::IsSelOvr to an extending move before publishing either endpoint. @param old - Saved moving point. @param mark - Fixed anchor. @param target - Proposed destination. @param mode - Page hit, vertical line step or other arrow command. @returns Adjusted point or no move. */
  private SelectionTravelEnd(
    old: WriterCursorSelection["point"],
    mark: WriterCursorSelection["point"],
    target: WriterCursorSelection["point"],
    mode: "page" | "line" | "arrow",
  ): WriterCursorSelection["point"] | undefined {
    if (
      mark.nodeIndex === undefined ||
      target.nodeIndex === undefined ||
      old.nodeIndex === undefined
    )
      return;
    const nodes = this.editWindow.GetDoc().GetNodes();
    const anchorTable = nodes.at(mark.nodeIndex)?.FindTableNode();
    const targetTable = nodes.at(target.nodeIndex)?.FindTableNode();
    if (anchorTable === targetTable) {
      // UpdateCursor returns to the mark instead of creating a table cursor
      // in a repeated headline. Restore that point in the DOM as well.
      if (
        anchorTable &&
        (mark.inRepeatedHeadline || target.inRepeatedHeadline) &&
        nodes.at(mark.nodeIndex)?.FindTableBoxStartNode() !==
          nodes.at(target.nodeIndex)?.FindTableBoxStartNode()
      )
        return mark;
      // SwCursorShell::SetCursor ignores a hit inside the active selected box.
      if (
        mode === "page" &&
        this.editWindow.GetView().GetWrtShell().IsTableMode() &&
        nodes.at(old.nodeIndex)?.StartOfSectionNode() ===
          nodes.at(target.nodeIndex)?.StartOfSectionNode()
      )
        return;
      return target;
    }

    // SetCursor uses ChangePos alone. Arrow travel adds Toggle and compares
    // with the saved moving point instead of the fixed anchor.
    const forward = target.nodeIndex > (mode === "page" ? mark.nodeIndex : old.nodeIndex);
    if (anchorTable) {
      // SwCursor::UpDown falls back to the text edge after rejected line travel.
      if (mode !== "line") return;
      const offset = forward ? this.ParagraphText(old)?.length : 0;
      return offset === undefined || offset === old.offset
        ? undefined
        : { ...old, offset, inFrontOfLabel: false };
    }
    const frame = this.resolveParagraph(target.paragraphId, target.offset);
    return frame && writerTableSelectionBoundary(frame, forward);
  }

  /** Synchronizes the current DOM selection through SwNodes coordinates. @returns Whether the selection belongs to Writer. */
  private SynchronizeSelection(): boolean {
    const selection = this.selectionMapper.Read();
    return selection !== undefined && this.ApplySelection(selection, true);
  }

  /** Converts one DOM projection into the edit-window contract. @param selection - Browser selection. @param synchronize - Reading back a projected model range. @returns Whether every endpoint was current. */
  private ApplySelection(selection: WriterCursorSelection, synchronize = false): boolean {
    const point = this.ToEditPosition(selection.point);
    const mark = selection.mark === undefined ? undefined : this.ToEditPosition(selection.mark);
    if (point === undefined || (selection.mark !== undefined && mark === undefined)) return false;
    // A covered endpoint is represented by the nearest visible selected text.
    // DOM Selection also loses its mark if both displayed endpoints coincide.
    if (synchronize) {
      const shell = this.editWindow.GetView().GetWrtShell();
      const range = shell.getShellCursor();
      if (range.HasMark() && (mark || shell.IsTableMode())) {
        const visiblePoint = visibleTableEndpoint(range, range.GetPoint());
        const visibleMark = visibleTableEndpoint(range, range.GetMark());
        const anchor = mark ?? point;
        if (
          (visiblePoint || visibleMark || !mark) &&
          point.nodeIndex === (visiblePoint?.node.GetIndex() ?? range.GetPoint().GetNodeIndex()) &&
          point.contentIndex === (visiblePoint?.offset ?? range.GetPoint().GetContentIndex()) &&
          anchor.nodeIndex === (visibleMark?.node.GetIndex() ?? range.GetMark().GetNodeIndex()) &&
          anchor.contentIndex === (visibleMark?.offset ?? range.GetMark().GetContentIndex())
        )
          return true;
      }
    }
    return this.editWindow.SetSelection({ ...(mark === undefined ? {} : { mark }), point });
  }

  /** Uses the active device's caret hit testing for document positions. @param x - Client x. @param y - Client y. @returns Current Writer model endpoint. */
  private GetEditPositionAtPoint(x: number, y: number): SwEditWindowSelection["point"] | undefined {
    const point = this.GetViewPositionAtPoint(x, y);
    return point === undefined ? undefined : this.ToEditPosition(point);
  }

  /** Resolves a click before mapping hidden changes into model offsets. @param x - Client x. @param y - Client y. @returns Projected endpoint under the pointer. */
  private GetViewPositionAtPoint(x: number, y: number): WriterCursorSelection["point"] | undefined {
    const doc = this.environment.document;
    const caret = getBrowserWriterCaretFromPoint(
      {
        ...(doc.caretRangeFromPoint === undefined
          ? {}
          : { caretRangeFromPoint: doc.caretRangeFromPoint.bind(doc) }),
        ...(doc.elementFromPoint === undefined
          ? {}
          : { elementFromPoint: doc.elementFromPoint.bind(doc) }),
      },
      x,
      y,
    );
    if (!caret || !this.root?.contains(caret.paragraph)) return undefined;
    return getWriterDomPosition(caret.node, caret.offset);
  }

  /** Reads visible text across page breaks and hidden deletions. @param point - Projected endpoint. @returns Complete visible paragraph. */
  private ParagraphText(point: WriterCursorSelection["point"]): string | undefined {
    if (point.nodeIndex === undefined) return;
    const node = this.editWindow.GetDoc().GetNodes().at(point.nodeIndex)?.GetTextNode();
    if (!node) return;
    const merge = GetRedlineMerge(node);
    return merge?.first === node ? merge.text : node.GetText();
  }

  /** Tracks text while the pointer is outside the editing root. @param event - Initial press. @returns Whether the drag owns mouse movement. */
  private BeginTextDrag(event: React.MouseEvent<HTMLElement>): boolean {
    const host = this.root;
    const canvas = host?.closest<HTMLElement>('[data-layout-mode="paged"]');
    if (!host || !canvas?.clientHeight) return false;
    this.textDrag = new WriterTextSelectionDrag(
      canvas,
      host,
      { x: event.clientX, y: event.clientY },
      /** Updates the captured selection unit. @param point - Visible hit. @returns Whether the range was updated. */
      ({ x, y }) =>
        this.clickDrag
          ? this.ExtendRepeatedClick({ clientX: x, clientY: y })
          : this.pointerSelection.Move(x, y, true),
    );
    return true;
  }

  /** Releases mouse tracking even when the editing root missed mouseup. @returns Nothing. */
  private EndTextDrag(): void {
    this.textDrag?.stop();
    this.textDrag = undefined;
    this.clickDrag = undefined;
    this.pointerSelection.End();
  }

  /** Resolves a whole unit in paragraph coordinates even across split frames. @param event - Device hit. @param clicks - Initial click count. @returns Forward range when the hit belongs to text. */
  private ClickUnit(
    event: Pick<MouseEvent, "clientX" | "clientY">,
    clicks: number,
  ): Required<WriterCursorSelection> | undefined {
    const hit = this.GetViewPositionAtPoint(event.clientX, event.clientY);
    if (hit?.nodeIndex === undefined || hit.inFrontOfLabel) return undefined;
    const text = this.ParagraphText(hit);
    if (text === undefined) return;
    const node = this.editWindow.GetDoc().GetNodes().at(hit.nodeIndex)?.GetTextNode();
    const [start, end] = writerClickRange(text, hit.offset, clicks, node ?? undefined);
    return { point: { ...hit, offset: end }, mark: { ...hit, offset: start } };
  }

  /** Starts Writer's word or sentence drag and handles the remaining click cycle. @param event - Primary press over text. @returns Whether the model accepted the range. */
  private SelectRepeatedClick(event: React.MouseEvent<HTMLElement>): boolean {
    const origin = this.ClickUnit(event.nativeEvent, event.detail);
    if (!origin) return false;
    const count = event.detail % 4;
    const collapsed = origin.mark.offset === origin.point.offset;
    if (collapsed && count === 2) return false;
    const selection = collapsed ? { point: origin.point } : origin;
    this.FocusHost(event.currentTarget);
    if (!this.ApplySelection(selection)) return false;
    this.RestoreSelection(selection);
    if (count === 2 || count === 3) this.clickDrag = { clicks: count, origin };
    return true;
  }

  /** Extends from the far end of the initial word or sentence. @param event - Primary drag. @returns Whether the range was updated. */
  private ExtendRepeatedClick(event: Pick<MouseEvent, "clientX" | "clientY">): boolean {
    const drag = this.clickDrag;
    if (!drag || this.editWindow.GetView().GetWrtShell().IsTableMode()) return false;
    const target = this.ClickUnit(event, drag.clicks);
    if (!target) return false;
    // ExtSelWrd restores the saved start word when SelectWord finds no destination.
    const selection =
      drag.clicks === 2 && target.mark.offset === target.point.offset
        ? drag.origin
        : extendWriterClickSelection(drag.origin, target);
    if (!this.ApplySelection(selection)) return false;
    this.RestoreSelection(selection);
    return true;
  }

  /** Converts one DOM endpoint to current SwNodes coordinates. @param position - Browser endpoint. @returns Edit-window endpoint or undefined. */
  private ToEditPosition(
    position: WriterCursorSelection["point"],
  ): SwEditWindowSelection["point"] | undefined {
    if (position.nodeIndex === undefined) return undefined;
    const document = this.editWindow.GetDoc();
    const node = document.GetNodes().entries()[position.nodeIndex]?.GetTextNode();
    const merge = node ? GetRedlineMerge(node) : undefined;
    const mapped =
      merge && merge.first === node ? merge.MapViewToModel(position.offset) : undefined;
    return {
      contentIndex: mapped?.[1] ?? position.offset,
      nodeIndex: mapped?.[0].GetIndex() ?? position.nodeIndex,
      ...(position.inFrontOfLabel === undefined ? {} : { inFrontOfLabel: position.inFrontOfLabel }),
      ...(position.inRepeatedHeadline === undefined
        ? {}
        : { inRepeatedHeadline: position.inRepeatedHeadline }),
    };
  }

  /** Writes a Writer selection into a clipboard event. @param event - React clipboard event. @param cut - Whether to remove the selection after writing. @returns Nothing. */
  private WriteTransfer(event: React.ClipboardEvent<HTMLElement>, cut: boolean): void {
    if (!this.SynchronizeSelection()) return;
    event.preventDefault();
    try {
      const write =
        /** Writes both native MIME representations. @param payload - Writer transfer pair. @returns Nothing. */ (
          payload: Readonly<{ html: string; plainText: string }>,
        ): void => this.SetTransferData(event.clipboardData, payload);
      if (cut) this.editWindow.CutTransfer(write);
      else this.editWindow.CopyTransfer(write);
    } catch (error) {
      if (!(error instanceof WriterTransferError)) throw error;
    }
  }

  /** Writes supported Writer MIME representations. @param data - Native transfer. @param payload - Writer transfer payload. @returns Nothing. */
  private SetTransferData(
    data: DataTransfer,
    payload: Readonly<{ html: string; plainText: string }>,
  ): void {
    data.setData("text/html", payload.html);
    data.setData("text/plain", payload.plainText);
  }
}
