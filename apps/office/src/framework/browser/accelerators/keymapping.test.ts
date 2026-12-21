/** @fileoverview Verifies browser keyboard event adaptation for typed command shortcuts. */

import { describe, expect, it } from "vitest";

import {
  getBrowserShortcut,
  normalizeCommandShortcut,
  shortcutLabel,
  type BrowserShortcutEvent,
} from "./keymapping";

/** Creates a keyboard event fixture with no modifiers by default. @param event - Partial event override. @returns Complete shortcut fixture. */
function createEvent(event: Partial<BrowserShortcutEvent>): BrowserShortcutEvent {
  return { altKey: false, ctrlKey: false, key: "z", metaKey: false, shiftKey: false, ...event };
}

describe("browser shortcuts" /** Groups browser keyboard shortcut adaptation cases. @returns Nothing; Vitest registers cases. */, function defineShortcutTests(): void {
  it("returns canonical registry inputs and excludes modifier-only events" /** Verifies ordering, modifiers, and modifier-only rejection. @returns Nothing; assertions validate adaptation. */, function adaptsEvents(): void {
    expect(getBrowserShortcut(createEvent({ ctrlKey: true, shiftKey: true }))).toBe("Ctrl+Shift+Z");
    expect(getBrowserShortcut(createEvent({ key: "z", metaKey: true }))).toBe("Meta+Z");
    expect(getBrowserShortcut(createEvent({ altKey: true }))).toBe("Alt+Z");
    expect(getBrowserShortcut(createEvent({}))).toBe("Z");
    expect(getBrowserShortcut(createEvent({ key: " " }))).toBe("SPACE");
    expect(getBrowserShortcut(createEvent({ key: "\u00a0", ctrlKey: true }))).toBeUndefined();
    expect(getBrowserShortcut(createEvent({ key: "+" }))).toBe("ADD");
    expect(getBrowserShortcut(createEvent({ key: "+", ctrlKey: true }))).toBe("Ctrl+ADD");
    expect(getBrowserShortcut(createEvent({ key: "*", ctrlKey: true }))).toBe("Ctrl+MULTIPLY");
    expect(getBrowserShortcut(createEvent({ key: "`", ctrlKey: true }))).toBe("Ctrl+QUOTELEFT");
    expect(getBrowserShortcut(createEvent({ key: "Control" }))).toBeUndefined();
    expect(getBrowserShortcut(createEvent({ key: ";", ctrlKey: true }))).toBe("Ctrl+SEMICOLON");
    expect(getBrowserShortcut(createEvent({ key: ":", ctrlKey: true, shiftKey: true }))).toBe(
      "Ctrl+Shift+SEMICOLON",
    );
    expect(normalizeCommandShortcut("Ctrl+`")).toBe("Ctrl+QUOTELEFT");
    expect(normalizeCommandShortcut("Ctrl+QUOTELEFT")).toBe("Ctrl+QUOTELEFT");
    expect(normalizeCommandShortcut("option + Enter")).toBe("Alt+ENTER");
    expect(
      /** Normalizes an empty part. @returns Invalid shortcut. */ () =>
        normalizeCommandShortcut("Ctrl++K"),
    ).toThrow("empty parts");
    expect(
      /** Normalizes a repeated modifier. @returns Invalid shortcut. */ () =>
        normalizeCommandShortcut("Ctrl+Ctrl+K"),
    ).toThrow("repeats modifier");
    expect(
      /** Normalizes modifier-only input. @returns Invalid shortcut. */ () =>
        normalizeCommandShortcut("Ctrl+Shift"),
    ).toThrow("exactly one");
  });
});

it.each([
  ["[", "BRACKETLEFT"],
  ["]", "BRACKETRIGHT"],
  ["ArrowDown", "DOWN"],
  ["/", "DIVIDE"],
])(
  "keeps browser %s aligned with original VCL %s",
  /** Original source key names and real browser characters must resolve the same native accelerator. @param key - DOM logical key. @param native - Source keycode name. @returns Nothing. */ (
    key,
    native,
  ) => {
    expect(getBrowserShortcut(createEvent({ key: key as string, ctrlKey: true }))).toBe(
      `Ctrl+${native}`,
    );
    expect(getBrowserShortcut(createEvent({ key: key as string, metaKey: true }))).toBe(
      `Meta+${native}`,
    );
    expect(normalizeCommandShortcut(`Ctrl+${key}`)).toBe(
      normalizeCommandShortcut(`Ctrl+${native}`),
    );
  },
);

it.each([
  ["Ctrl+BRACKETRIGHT", "Ctrl+]"],
  ["Ctrl+NUMBERSIGN", "Ctrl+#"],
  ["Ctrl+Shift+SEMICOLON", "Ctrl+Shift+;"],
  ["Ctrl+ADD", "Ctrl++"],
  ["Ctrl+SUBTRACT", "Ctrl+-"],
  ["Alt+PAGEDOWN", "Alt+Page Down"],
  ["Ctrl+Shift+SPACE", "Ctrl+Shift+Space"],
  ["Ctrl+TAB", "Ctrl+Tab"],
  ["Shift+F12", "Shift+F12"],
])(
  "formats registry key %s as %s",
  /** Checks native shortcut notation independently of slot identity. @param raw - XCU shortcut. @param expected - Native name. @returns Nothing. */ (
    raw,
    expected,
  ) => {
    expect(shortcutLabel(raw)).toBe(expected);
  },
);
