/** @fileoverview Browser profile settings organized by LibreOffice registry component and group. */

export const OFFICE_SETTINGS_KEY = "settings";

/** Recognizes a JSON settings group. @param value - Decoded value. @returns Whether it is a group. */
function isGroup(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Decodes the browser profile. @param storage - Active browser storage. @returns Settings groups. */
function readSettings(storage: Storage): Record<string, unknown> {
  const json = storage.getItem(OFFICE_SETTINGS_KEY);
  if (json !== null) {
    try {
      const value: unknown = JSON.parse(json);
      if (isGroup(value)) return value;
    } catch {
      // An unreadable profile can be rebuilt as preferences are saved.
    }
  }
  return {};
}

/** Reads a registry boolean, including former standalone keys. @param path - Slash-separated component, groups and property. @returns The stored boolean, if present. */
export function readOfficeBoolean(path: string): boolean | undefined {
  try {
    const storage = globalThis.localStorage;
    if (!storage) return undefined;
    let value: unknown = readSettings(storage);
    for (const name of path.split("/")) {
      value = isGroup(value) && Object.hasOwn(value, name) ? value[name] : undefined;
    }
    if (typeof value === "boolean") return value;
    const previous = storage.getItem(path);
    return previous === "true" ? true : previous === "false" ? false : undefined;
  } catch {
    return undefined;
  }
}

/** Saves one registry boolean while retaining sibling settings. @param path - Slash-separated component, groups and property. @param value - Updated preference. @returns Nothing. */
export function writeOfficeBoolean(path: string, value: boolean): void {
  try {
    const storage = globalThis.localStorage;
    if (!storage) return;
    const settings = readSettings(storage);
    const names = path.split("/");
    let parent = settings;
    const ancestors: [string, Record<string, unknown>][] = [];
    for (const name of names) {
      ancestors.push([name, parent]);
      const group = parent[name];
      parent = isGroup(group) ? group : {};
    }
    let entry: boolean | Record<string, unknown> = value;
    for (const [name, ancestor] of ancestors.reverse()) {
      entry = { ...ancestor, [name]: entry };
    }
    storage.setItem(OFFICE_SETTINGS_KEY, JSON.stringify(entry));
  } catch {
    // An unavailable profile does not change the chosen dialog response.
  }
}
