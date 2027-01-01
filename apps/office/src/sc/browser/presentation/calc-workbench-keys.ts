/** @fileoverview Dispatches source Calc shortcuts shared by the workspace and its input surfaces. */
import { isInputMethodKey } from "../../../vcl/browser/input-method";
import { useMemo, type ClipboardEvent, type KeyboardEvent } from "react";
import { KEY_MOD1 } from "../../../vcl/keycodes";
import { getBrowserShortcut } from "../../../framework/browser/accelerators/keymapping";
import {
  createBrowserCommandSource,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import type { SfxViewFrame } from "../../../sfx2/source/view/viewfrm";
import type { CalcClipboardWorkflow } from "../workflows/calc-clipboard-workflow";
import { IsCalcCursorSlot } from "../../sdi/cellsh.cursor";
import type { CalcViewController } from "../controller/calc-view-controller";
import { readSelection } from "./cell-input-selection";

const editControls = '[aria-label^="Edit cell "], [aria-label="Input line"]';
const unicodeNotationCommand = ".uno:UnicodeNotationToggle";
const nativeClipboardKeys = new Set([".uno:Cut", ".uno:Copy", ".uno:Paste"]);

/** Routes a shared accelerator after native grid, edit and modal owners have had first refusal. @param event - Workspace key. @param frame - Native dispatch frame. @param source - Browser command projection. @param modal - Whether a dialog owns keys. @returns Nothing. */
export function HandleWorkspaceShortcut(
  event: KeyboardEvent,
  frame: SfxViewFrame<CalcViewController>,
  source: BrowserCommandSource,
  modal: boolean,
): void {
  if (event.defaultPrevented || isInputMethodKey(event.nativeEvent) || modal) return;
  if (event.key === "Escape" && frame.GetActiveView()?.CancelFormatPaintbrush()) {
    event.preventDefault();
    return;
  }
  const dispatcher = frame.GetDispatcher();
  const shortcut = getBrowserShortcut(event);
  if (shortcut === "F2") {
    event.preventDefault();
    dispatcher.Execute(".uno:SetInputMode");
    return;
  }
  // The grid owns platform-specific row and column Space selection.
  if (
    !(
      event.ctrlKey ||
      event.metaKey ||
      event.key === "F9" ||
      shortcut === "F4" ||
      shortcut === "F12" ||
      shortcut === "Alt+F12" ||
      shortcut === "Shift+INSERT" ||
      shortcut === "Shift+F3" ||
      shortcut === "F8" ||
      shortcut === "Shift+F8" ||
      shortcut === "F5" ||
      shortcut === "Shift+F5" ||
      shortcut === "ESCAPE"
    ) ||
    event.code === "Space" ||
    event.key === " "
  )
    return;
  const command = shortcut === undefined ? undefined : dispatcher.FindCommandByShortcut(shortcut);
  if (!command || command.command.id === unicodeNotationCommand) return;
  if (nativeClipboardKeys.has(command.command.id)) {
    // Keep synchronous ClipboardEvents for the platform's own copy, cut and
    // paste keys. The other registered modifier and Insert aliases need Sfx.
    const target = event.target as HTMLElement;
    const platformModifier = /Mac/.test(navigator.platform) ? event.metaKey : event.ctrlKey;
    if (
      (platformModifier && event.key !== "Insert") ||
      !target.closest('[role="grid"]') ||
      target.closest(
        'input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"]',
      )
    )
      return;
  }
  if (
    (command.command.id === ".uno:SelectAll" || IsCalcCursorSlot(command.slot.slotId)) &&
    (event.target as HTMLElement).closest(
      'input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"]',
    )
  )
    return;
  event.preventDefault();
  source.Execute(command.command.id);
}

/** Sends clipboard events from the grid to the cell transfer owner, preserving native editor clipboard events. @param event - Browser copy or paste. @param workflow - Source Calc clipboard. @param modal - Whether a dialog owns input. @returns Nothing. */
export function HandleCellClipboard(
  event: ClipboardEvent,
  workflow: CalcClipboardWorkflow,
  modal: boolean,
): void {
  const target = event.target as HTMLElement;
  const clipboard = event.clipboardData;
  if (modal || event.defaultPrevented || !clipboard) return;
  const editor = target.closest<HTMLElement>(editControls);
  if (editor && workflow.edit.CanExecute()) {
    const selection = readSelection(editor);
    if (selection) workflow.SetEditClipboardSelection(...selection);
    const handled =
      event.type === "paste"
        ? workflow.edit.PasteEvent(clipboard)
        : workflow.edit.CopyEvent(clipboard, event.type === "cut");
    if (handled) event.preventDefault();
    return;
  }
  if (
    !target.closest('[role="grid"]') ||
    target.closest('input, textarea, [contenteditable="true"], [contenteditable="plaintext-only"]')
  )
    return;
  const handled =
    event.type === "cut"
      ? workflow.CutEvent(clipboard)
      : event.type === "copy"
        ? workflow.CopyEvent(clipboard)
        : workflow.PasteEvent(clipboard);
  if (handled) event.preventDefault();
}

/** Connects workspace keyboard and clipboard props to the Calc command owners. @param frame - Active native dispatch frame. @param source - Browser command projection. @param clipboard - Active clipboard workflow. @param modal - Whether a dialog owns the input. @returns React event handlers for the workspace. */
export function getCalcWorkspaceEventHandlers(
  frame: SfxViewFrame<CalcViewController>,
  source: BrowserCommandSource,
  clipboard: CalcClipboardWorkflow,
  modal: boolean,
) {
  /** Routes a clipboard event through the active Calc workflow. @param event - Workspace copy or paste event. @returns Nothing. */
  function onClipboard(event: ClipboardEvent): void {
    HandleCellClipboard(event, clipboard, modal);
  }
  return {
    onKeyDown:
      /** Dispatches a workspace accelerator after the active field handles its own keys. @param event - Workspace keyboard event. @returns Nothing. */
      (event: KeyboardEvent) => HandleWorkspaceShortcut(event, frame, source, modal),
    onCut: onClipboard,
    onCopy: onClipboard,
    onPaste: onClipboard,
  };
}

/** Existing void-slot browser arguments shared by all current Calc command surfaces;typed widgets augment their own payload through the generic controller. @returns Undefined. */
export function resolveCalcCommandArguments(): undefined {
  return undefined;
}

/** Shares one browser command projection for the active native frame. @param frame - Calc frame. @returns Command source. */
export function useCalcCommandSource(
  frame: SfxViewFrame<CalcViewController>,
): BrowserCommandSource {
  return useMemo(
    /** Binds the current native frame to the browser controls. @returns Command source. */ () =>
      createBrowserCommandSource(frame),
    [frame],
  );
}

/** Applies original Escape priority for the active brush and worksheet clipboard. @param event - Grid key. @param controller - Active Calc view. @param clipboard - Clipboard owner. @returns Whether the brush consumed the key. */
export function HandleCalcGridEscape(
  event: KeyboardEvent,
  controller: CalcViewController,
  clipboard: CalcClipboardWorkflow,
): boolean {
  if (event.key !== "Escape") return false;
  if (controller.CancelFormatPaintbrush()) {
    event.preventDefault();
    return true;
  }
  clipboard.CancelPasteMode();
  return false;
}

/** Resolves a grid shortcut through the current native Sfx frame. @param event - Keyboard event. @param frame - Calc view frame. @param cursorOnly - Limit typed reference input to cell motion. @returns Native command identity. */
export function FindCalcGridShortcut(
  event: KeyboardEvent,
  frame: SfxViewFrame<CalcViewController>,
  cursorOnly = false,
): string | undefined {
  const shortcut = getBrowserShortcut(event);
  if (!shortcut) return;
  const command = frame.GetDispatcher().FindCommandByShortcut(shortcut);
  if (command && (!cursorOnly || IsCalcCursorSlot(command.slot.slotId))) return command.command.id;
}
/** Resolves native edit accelerators, including the platform's Unicode notation key. @param event - A key from the cell editor or input line. @param frame - Active frame. @returns The matching edit command, when one owns the key. */
export function FindCalcEditShortcut(
  event: KeyboardEvent<HTMLElement>,
  frame: SfxViewFrame<CalcViewController>,
): string | undefined {
  const shortcut =
    event.altKey && event.code === "KeyX" && !/^[a-z]$/i.test(event.key)
      ? getBrowserShortcut({
          altKey: event.altKey,
          ctrlKey: event.ctrlKey,
          key: "x",
          metaKey: event.metaKey,
          shiftKey: event.shiftKey,
        })
      : getBrowserShortcut(event);
  if (shortcut === undefined) return undefined;
  const command = frame.GetDispatcher().FindCommandByShortcut(shortcut)?.command.id;
  if (command === unicodeNotationCommand) {
    const mac = /Mac/.test(event.currentTarget.ownerDocument.defaultView?.navigator.platform ?? "");
    if (shortcut !== (mac ? "Alt+Meta+X" : "Alt+X")) return undefined;
  }
  return command && editSelectionShortcuts.has(command) ? command : undefined;
}

const editSelectionShortcuts = new Set([
  ".uno:ToggleRelative",
  ".uno:FocusInputLine",
  ".uno:Bold",
  ".uno:Italic",
  ".uno:Underline",
  ".uno:Overline",
  ".uno:Strikeout",
  ".uno:SuperScript",
  ".uno:SubScript",
  ".uno:ResetAttributes",
  ".uno:PasteSpecial",
  ".uno:PasteUnformatted",
  ".uno:FontDialog",
  ".uno:HyperlinkDialog",
  ".uno:InsertCurrentDate",
  ".uno:InsertCurrentTime",
  unicodeNotationCommand,
]);

/** Temporarily borrows ADD mode for ScTabViewShell::TabKeyInput cursor movement. @param event - Grid key. @param frame - Active Calc dispatcher. @param dispatchGridKey - Grid command dispatcher with the keyboard indicator. @returns Whether the shortcut was handled. */
export function HandleKeepSelectionKey(
  event: KeyboardEvent,
  frame: SfxViewFrame<CalcViewController>,
  dispatchGridKey: (command: string, scrollLock: boolean) => void,
): boolean {
  if (
    !event.ctrlKey ||
    !event.altKey ||
    !event.shiftKey ||
    event.metaKey ||
    !(event.key.startsWith("Arrow") || ["Home", "End", "PageDown", "PageUp"].includes(event.key))
  )
    return false;
  const shortcut = getBrowserShortcut({
    key: event.key,
    altKey: false,
    ctrlKey: false,
    shiftKey: false,
    metaKey: false,
  });
  const view = frame.GetActiveView()?.GetViewShell();
  const dispatcher = frame.GetDispatcher();
  const command = shortcut && dispatcher.FindCommandByShortcut(shortcut);
  if (!view || !command) return false;
  event.preventDefault();
  const lock = view.GetLockedModifiers();
  view.LockModifiers(KEY_MOD1);
  try {
    dispatchGridKey(command.command.id, event.getModifierState("ScrollLock"));
  } finally {
    view.LockModifiers(lock);
  }
  return true;
}
