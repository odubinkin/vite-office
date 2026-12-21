/** @fileoverview Normalizes accelerator identities shared by command registration and browser input. */
const modifierAliases = new Map<string, string>([
  ["alt", "Alt"],
  ["cmd", "Meta"],
  ["command", "Meta"],
  ["control", "Ctrl"],
  ["ctrl", "Ctrl"],
  ["meta", "Meta"],
  ["option", "Alt"],
  ["shift", "Shift"],
]);
const modifierOrder = ["Ctrl", "Alt", "Meta", "Shift"] as const;
// Original VCL keycode names correspond to these actual browser logical keys.
export const keyAliases = new Map([
  ["ArrowDown", "DOWN"],
  [" ", "SPACE"],
  ["+", "ADD"],
  ["-", "SUBTRACT"],
  ["#", "NUMBERSIGN"],
  ["*", "MULTIPLY"],
  ["/", "DIVIDE"],
  ["`", "QUOTELEFT"],
  ["[", "BRACKETLEFT"],
  ["]", "BRACKETRIGHT"],
  [";", "SEMICOLON"],
]);

/** Normalizes accelerator text at the framework accelerator boundary. @param shortcut - Raw shortcut. @returns Canonical shortcut. */
export function normalizeCommandShortcut(shortcut: string): string {
  const parts = shortcut
    .split("+")
    .map(
      /** Trims one segment. @param part - Raw segment. @returns Trimmed segment. */ (part) =>
        part.trim(),
    );
  if (
    parts.some(
      /** Detects an empty segment. @param part - Segment. @returns Whether empty. */ (part) =>
        part.length === 0,
    )
  )
    throw new Error("Command shortcut must not contain empty parts.");
  const modifiers = new Set<string>();
  const keys: string[] = [];
  for (const part of parts) {
    const modifier = modifierAliases.get(part.toLowerCase());
    if (modifier === undefined) keys.push(keyAliases.get(part) ?? part.toUpperCase());
    else if (modifiers.has(modifier))
      throw new Error(`Command shortcut repeats modifier: ${modifier}`);
    else modifiers.add(modifier);
  }
  if (keys.length !== 1)
    throw new Error("Command shortcut must contain exactly one non-modifier key.");
  return [
    ...modifierOrder.filter(
      /** Keeps present modifiers. @param modifier - Canonical modifier. @returns Whether present. */ (
        modifier,
      ) => modifiers.has(modifier),
    ),
    keys[0],
  ].join("+");
}
