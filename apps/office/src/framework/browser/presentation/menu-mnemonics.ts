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

/** Searches enabled matches after the current highlight, wrapping once. @param entries - One menu level. @param key - Input character. @param current - Highlighted entry. @returns Destination and uniqueness. */
export function menuMnemonicMatch(
  entries: readonly HTMLElement[],
  key: string,
  current: HTMLElement,
) {
  const keys = menuMnemonics(entries);
  const matches = entries.filter(
    /** Includes enabled matches only. @param entry - Item. @param index - Resource index. @returns Eligibility. */
    (entry, index) =>
      !entry.matches(":disabled,[aria-disabled=true]") && keys[index] === key.toLowerCase(),
  );
  const start = entries.indexOf(current);
  const entry =
    matches.find(
      /** Searches forward before wrapping. @param candidate - Matching item. @returns Whether after the highlight. */
      (candidate) => entries.indexOf(candidate) > start,
    ) ?? matches[0];
  return entry && { entry, unique: matches.length === 1 };
}
