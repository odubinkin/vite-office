/** @fileoverview VCL MnemonicGenerator and MenuItemList::SearchItem for the mounted menu level. */

/** Reserves explicit keys before assigning word initials and then the least frequent available character. @param entries - Direct entries including disabled commands. @returns Lowercase access keys in resource order. */
export function menuMnemonics(entries: readonly HTMLElement[]): (string | undefined)[] {
  const counts = new Map<string, number>();
  const rows = entries.map(
    /** Registers this row before any automatic choices. @param entry - Menu item. @returns Label and pinned key. */
    (entry) => {
      const label = (entry.dataset.menuLabel ?? "").toLowerCase();
      const key = entry.dataset.mnemonic?.toLowerCase();
      if (key && label.includes(key)) {
        counts.set(key, 0);
        return { label, key };
      }
      for (const letter of label) {
        if (!/[0-9a-zа-яα-ϋ]/u.test(letter)) continue;
        const count = counts.get(letter) ?? 1;
        if (count) counts.set(letter, Math.min(count + 1, 255));
      }
      return { label };
    },
  );
  return rows.map(
    /** Assigns each automatic key once. @param row - Registered label. @returns Selected character. */
    (row) => {
      if (row.key) return row.key;
      let best: string | undefined;
      for (const word of row.label.split(" ")) {
        if (word[0] && counts.get(word[0])) {
          best = word[0];
          break;
        }
      }
      if (!best) {
        let minimum = Infinity;
        for (const letter of row.label) {
          const count = counts.get(letter);
          if (count && count < minimum) {
            best = letter;
            minimum = count;
          }
        }
      }
      if (best) counts.set(best, 0);
      return best;
    },
  );
}

/** Searches enabled matches after the current highlight, wrapping once. @param entries - One menu level. @param key - Input character. @param current - Highlighted entry. @param code - Physical letter key for alternate keyboard layouts. @returns Destination and uniqueness. */
export function menuMnemonicMatch(
  entries: readonly HTMLElement[],
  key: string,
  current?: HTMLElement,
  code?: string,
) {
  const keys = menuMnemonics(entries);
  /** Matches character input before trying a physical letter. @param letter - Lowercase character. @returns Enabled matches. */
  function findMatches(letter: string) {
    return entries.filter(
      /** Includes enabled matches only. @param entry - Item. @param index - Resource index. @returns Eligibility. */
      (entry, index) => !entry.matches(":disabled,[aria-disabled=true]") && keys[index] === letter,
    );
  }
  let matches = findMatches(key.toLowerCase());
  if (
    !matches.length &&
    code &&
    /^Key[A-Z]$/.test(code) &&
    /^\p{L}$/u.test(key) &&
    !/^[a-z]$/i.test(key)
  )
    matches = findMatches(code.slice(3).toLowerCase());
  const start = current ? entries.indexOf(current) : -1;
  const entry =
    matches.find(
      /** Searches forward before wrapping. @param candidate - Matching item. @returns Whether after the highlight. */
      (candidate) => entries.indexOf(candidate) > start,
    ) ?? matches[0];
  return entry && { entry, unique: matches.length === 1 };
}

/** Excludes shortcuts and composition from character selection. @param event - Menu input. @returns Whether a letter can select an entry. */
export function isMnemonicKey(event: KeyboardEvent): boolean {
  return (
    event.key.length === 1 &&
    /\S/.test(event.key) &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.isComposing
  );
}
