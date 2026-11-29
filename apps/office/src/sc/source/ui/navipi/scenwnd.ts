/** @fileoverview Reads the original Calc Navigator scenario slot state. */

/** One name, comment, and protection entry from a base sheet. */
export interface ScScenarioEntry {
  readonly name: string;
  readonly comment: string;
  readonly protected: boolean;
}

/** Navigator scenario content for either a scenario sheet or its base. */
export interface ScScenarioWindowState {
  readonly entries: readonly ScScenarioEntry[];
  readonly comment: string;
}

/** Decodes the original empty, comment-only, or name/comment/protection state. @param value - Scenario slot state. @returns Navigator list and fallback comment. */
export function UpdateEntries(value: unknown): ScScenarioWindowState {
  if (!Array.isArray(value)) return { entries: [], comment: "" };
  if (value.length === 1) return { entries: [], comment: String(value[0]) };
  const entries: ScScenarioEntry[] = [];
  for (let index = 0; index + 2 < value.length; index += 3) {
    const [name, comment, protection] = value.slice(index, index + 3);
    entries.push({ name, comment, protected: protection !== "" && protection[0] !== "0" });
  }
  return { entries, comment: "" };
}
