/**
 * @fileoverview Adapts browser keyboard events to canonical command-registry shortcut strings.
 */

import { keyAliases, normalizeCommandShortcut } from "../../source/accelerators/keymapping";
export { normalizeCommandShortcut };

/** Describes the browser keyboard fields needed for platform-neutral shortcut adaptation. */
export interface BrowserShortcutEvent {
  /** Whether the Alt modifier is pressed. */
  readonly altKey: boolean;
  /** Whether the Control modifier is pressed. */
  readonly ctrlKey: boolean;
  /** Browser key name for the non-modifier key. */
  readonly key: string;
  /** Physical key for shifted number-row symbols. */
  readonly code?: string;
  /** Whether the Meta modifier is pressed. */
  readonly metaKey: boolean;
  /** Whether the Shift modifier is pressed. */
  readonly shiftKey: boolean;
}

const names = new Map<string, string>([
  ["DOWN", "Down"],
  ["SPACE", "Space"],
  ["TAB", "Tab"],
  ["BACKSPACE", "Backspace"],
  ["DELETE", "Delete"],
  ["INSERT", "Insert"],
  ["ESCAPE", "Escape"],
  ["PAGEUP", "Page Up"],
  ["PAGEDOWN", "Page Down"],
]);
for (const [key, alias] of keyAliases) if (!names.has(alias)) names.set(alias, key);

/** Displays source accelerators with VCL key names and punctuation from WinSalFrame::GetKeyName. @param shortcut - Original command accelerator. @returns Menu label. */
export function shortcutLabel(shortcut: string): string {
  const parts = shortcut.split("+");
  const key = parts.pop() as string;
  return [...parts, names.get(key) ?? key].join("+");
}

/**
 * Converts a browser keyboard event into the command registry's shortcut input.
 *
 * @param event - Browser event fields inspected without mutation.
 * @returns Plus-separated shortcut input, or undefined for modifier-only and blank events.
 */
export function getBrowserShortcut(event: BrowserShortcutEvent): string | undefined {
  if (["Alt", "Control", "Meta", "Shift"].includes(event.key)) return undefined;
  const digit =
    event.shiftKey && (event.ctrlKey || event.metaKey)
      ? event.code?.match(/^Digit([0-9])$/)?.[1]
      : undefined;
  const key =
    digit ??
    (event.shiftKey && event.key === ":" ? "SEMICOLON" : (keyAliases.get(event.key) ?? event.key));
  if (!key.trim()) return undefined;
  return normalizeCommandShortcut(
    [
      event.ctrlKey ? "Ctrl" : undefined,
      event.altKey ? "Alt" : undefined,
      event.shiftKey ? "Shift" : undefined,
      event.metaKey ? "Meta" : undefined,
      key,
    ]
      .filter(
        /** Retains only defined shortcut segments. @param part - Candidate segment. @returns True for text segments. */
        function isDefined(part): part is string {
          return part !== undefined;
        },
      )
      .join("+"),
  );
}
