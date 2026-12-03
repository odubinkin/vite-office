/** @fileoverview Formula dialog function and argument boundaries from the original FormulaHelper. */

/** UTF-16 source offsets in a formula editor. */
export interface FormulaSpan {
  readonly start: number;
  readonly end: number;
}

/** Source positions of a call and its explicit arguments. */
export interface FormulaCall extends FormulaSpan {
  readonly name: string;
  readonly open: number;
  readonly closed: boolean;
  readonly arguments: readonly FormulaSpan[];
}

/** Open delimiter and the current function argument position, if any. */
interface FormulaLevel {
  readonly delimiter: ")" | "}" | "]";
  readonly call?: {
    readonly start: number;
    readonly open: number;
    readonly name: string;
    readonly args: FormulaSpan[];
    argument: number;
  };
}

/** Finds calls and argument boundaries, ignoring quoted text and separators in nested expressions. @param source - Actual formula draft. @param separator - Native grammar argument separator. @returns Calls ordered by their positions in the draft. */
export function GetFunctionCalls(source: string, separator: string): FormulaCall[] {
  const levels: FormulaLevel[] = [];
  const calls: FormulaCall[] = [];
  let quote = "";
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (char === quote) quote = "";
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    const current = levels.at(-1);
    if (char === "(") {
      const name = /[\p{L}\p{N}._]+\s*$/u.exec(source.slice(0, i));
      const level: FormulaLevel = name
        ? {
            delimiter: ")",
            call: {
              start: name.index,
              open: i,
              name: name[0].trimEnd(),
              args: [],
              argument: i + 1,
            },
          }
        : { delimiter: ")" };
      levels.push(level);
    } else if (char === "{" || char === "[") {
      levels.push({ delimiter: char === "{" ? "}" : "]" });
    } else if (current && char === current.delimiter) {
      levels.pop();
      if (current.call) calls.push(CloseCall(current.call, i, true));
    } else if (current?.call && char === separator) {
      current.call.args.push({ start: current.call.argument, end: i });
      current.call.argument = i + 1;
    }
  }
  for (const level of levels) {
    if (level.call) calls.push(CloseCall(level.call, source.length, false));
  }
  return calls.sort(
    /** Restores original start-offset traversal order. @param left - First call. @param right - Second call. @returns Position comparison. */
    (left, right) => left.start - right.start,
  );
}

/** Captures the final argument and full range of an open or complete call. @param call - Current function scan. @param end - Last offset before the closing parenthesis. @param closed - Whether the delimiter was seen. @returns Original call span. */
function CloseCall(
  call: NonNullable<FormulaLevel["call"]>,
  end: number,
  closed: boolean,
): FormulaCall {
  return {
    start: call.start,
    end: end + Number(closed),
    name: call.name,
    open: call.open,
    closed,
    arguments: [...call.args, { start: call.argument, end }],
  };
}
