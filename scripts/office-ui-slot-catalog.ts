/** @fileoverview Reads native SDI command signatures and their HRC slot numbers. */

import { escapeRegExp } from "./office-ui-command-catalog";

/** Finds the SDI macro backing one command. @param commandUrl - UNO command URL. @param catalogs - SDI texts. @returns HRC macro name. */
export function findSlotSymbol(commandUrl: string, catalogs: readonly string[]): string {
  const commandName = commandUrl.slice(".uno:".length).split("?", 1)[0] as string;
  for (const catalog of catalogs) {
    const match = catalog.match(
      new RegExp(`^\\S+\\s+${escapeRegExp(commandName)}\\s+([A-Z][A-Z0-9_]+)`, "m"),
    );
    if (match?.[1] !== undefined) return match[1];
  }
  throw new Error(`Missing upstream SDI slot declaration: ${commandUrl}`);
}

/** Reads the typed SDI argument declaration immediately following one command. @param commandUrl - Source UNO command. @param catalogs - Pinned SDI texts. @returns Ordered argument schema. */
export function findArgumentSchema(
  commandUrl: string,
  catalogs: readonly string[],
): readonly string[] {
  const commandName = commandUrl.slice(".uno:".length).split("?", 1)[0] as string;
  for (const catalog of catalogs) {
    const match = catalog.match(
      new RegExp(
        `^\\S+\\s+${escapeRegExp(commandName)}\\s+[A-Z][A-Z0-9_]+\\s*(?:\\(([^)]*)\\))?`,
        "m",
      ),
    );
    if (match === null) continue;
    const declaration = match[1];
    if (declaration === undefined || declaration.trim().length === 0) return [];
    return Array.from(
      declaration.matchAll(/([^\s,]+)\s+(\w+)\s+([A-Z][A-Z0-9_]*)/gu),
      /** Projects each complete native parameter, including declarations separated only by a newline. @param fields - Type, name and slot. @returns Type/name schema. */
      (fields) => `${fields[2] as string}:${fields[1] as string}`,
    );
  }
  return [];
}

/** Collects object-like HRC definitions. @param catalogs - HRC source texts. @returns Macro expressions by name. */
export function parseMacros(catalogs: readonly string[]): ReadonlyMap<string, string> {
  const macros = new Map<string, string>();
  for (const catalog of catalogs) {
    for (const line of catalog.split("\n")) {
      const definition = line.split("//", 1)[0]?.split("/*", 1)[0];
      const match = definition?.match(/^#define\s+([A-Z][A-Z0-9_]+)\s+(.+)$/);
      if (match?.[1] !== undefined && match[2] !== undefined) macros.set(match[1], match[2].trim());
    }
  }
  return macros;
}

/** Resolves the arithmetic subset used by slot macros. @param name - Macro name. @param macros - Parsed definitions. @param resolving - Recursion guard. @returns Numeric slot identity. */
export function resolveMacro(
  name: string,
  macros: ReadonlyMap<string, string>,
  resolving: ReadonlySet<string>,
): number {
  if (resolving.has(name)) throw new Error(`Cyclic upstream slot macro: ${name}`);
  const expression = macros.get(name);
  if (expression === undefined)
    throw new Error(`Missing upstream slot macro: ${name} from ${[...resolving].join(" -> ")}`);
  const nextResolving = new Set(resolving).add(name);
  const unwrapped = expression
    .replace(/^TypedWhichId<[^>]+>\((.*)\)$/, "$1")
    .replace(/[()]/g, "")
    .trim();
  const terms = unwrapped.match(/[+-]?\s*(?:0x[\da-fA-F]+|\d+|[A-Z][A-Z0-9_]*)/g);
  if (terms === null) throw new Error(`Unsupported upstream slot expression: ${expression}`);
  return terms.reduce(
    /** Accumulates one numeric or referenced macro term. @param total - Current value. @param rawTerm - Signed expression term. @returns Updated value. */ (
      total,
      rawTerm,
    ) => {
      const term = rawTerm.replaceAll(" ", "");
      const sign = term.startsWith("-") ? -1 : 1;
      const value = term.replace(/^[+-]/, "");
      const resolved = /^[A-Z]/.test(value)
        ? resolveMacro(value, macros, nextResolving)
        : Number.parseInt(value, 0);
      return total + sign * resolved;
    },
    0,
  );
}
