/** @fileoverview ScCsvGrid fixed-width column transitions in visual character positions. */

/** One preview column, including the first column at position zero. */
export interface CsvColumn {
  readonly start: number;
  readonly type: number;
  readonly selected: boolean;
}

/** Splits a column and extends a selection only between selected neighbors. @param columns - Ordered preview columns. @param at - New boundary. @returns Updated columns. */
export function insertSplit(columns: readonly CsvColumn[], at: number): readonly CsvColumn[] {
  let index = columns.length - 1;
  while (index >= 0 && (columns[index]?.start ?? Infinity) > at) index--;
  const left = columns[index];
  if (!left || left.start === at) return columns;
  const right = {
    start: at,
    type: left.type,
    selected: left.selected && Boolean(columns[index + 1]?.selected),
  };
  return [...columns.slice(0, index + 1), right, ...columns.slice(index + 1)];
}

/** Merges adjacent fields using the left type and either selection. @param columns - Preview columns. @param at - Boundary to remove. @returns Updated columns. */
export function removeSplit(columns: readonly CsvColumn[], at: number): readonly CsvColumn[] {
  const index = columns.findIndex(
    /** Locates the right column. @param column - Source column. @returns Whether the split starts here. */
    (column) => column.start === at,
  );
  const left = columns[index - 1],
    right = columns[index];
  if (!left || !right) return columns;
  return [
    ...columns.slice(0, index - 1),
    { ...left, selected: left.selected || right.selected },
    ...columns.slice(index + 1),
  ];
}

/** Retains both states for a local move and applies merge then split when crossing another boundary. @param columns - Preview columns. @param from - Original boundary. @param to - Destination. @returns Updated columns. */
export function moveSplit(
  columns: readonly CsvColumn[],
  from: number,
  to: number,
): readonly CsvColumn[] {
  const index = columns.findIndex(
    /** Locates the moving boundary. @param column - Source column. @returns Whether the column starts here. */
    (column) => column.start === from,
  );
  const left = columns[index - 1],
    right = columns[index];
  if (!left || !right || from === to) return columns;
  if (to <= left.start || to >= (columns[index + 1]?.start ?? Infinity))
    return insertSplit(removeSplit(columns, from), to);
  const next = [...columns];
  next[index] = { ...right, start: to };
  return next;
}
