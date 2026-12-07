/** @fileoverview Original Calc Regula Falsi Goal Seek over actual numeric cells and dependency listeners. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress } from "../../../inc/address";
import { ScCellValue } from "../../../inc/cellvalue";
import type { ScDocument } from "../../../inc/document";
import { CellType } from "../../../inc/global";
import { ScHint } from "../../../inc/brdcst";
import { element_type_numeric, numeric_block } from "../../../inc/mtvelements";
import { AutoCalcSwitch } from "../../../inc/scopetools";

/** Original workbook-owned settings used by the modeless Goal Seek dialog. */
export class ScGoalSeekSettings {
  readonly bDefined: boolean;
  readonly aFormulaCell: ScAddress;
  readonly aVariableCell: ScAddress;
  readonly sTargetValue: string;

  /** Creates the original default or an independent source value. @param source - Optional stored input. @returns Goal Seek settings. */
  constructor(source?: Readonly<ScGoalSeekSettings>) {
    this.bDefined = source?.bDefined ?? false;
    this.aFormulaCell = source ? new ScAddress(source.aFormulaCell) : new ScAddress();
    this.aVariableCell = source ? new ScAddress(source.aVariableCell) : new ScAddress();
    this.sTargetValue = source?.sTargetValue ?? "";
  }
}

/** Borrows the original settings for this document's next dialog. @param this - Native workbook. @returns Remembered input. */
export function GetGoalSeekSettings(this: ScDocument): Readonly<ScGoalSeekSettings> {
  return this["maGoalSeekSettings"];
}

/** Stores the original settings by value. @param this - Native workbook. @param settings - Last parsed addresses and target. @returns Nothing. */
export function SetGoalSeekSettings(
  this: ScDocument,
  settings: Readonly<ScGoalSeekSettings>,
): void {
  this["maGoalSeekSettings"] = new ScGoalSeekSettings(settings);
}

const maxIterations = 100;
const epsilon = 1e-10;
const delta = 1e-6;

/** Invalidates a trial's real dependent formulas without intermediate automatic calculations. @param doc - Actual workbook. @param address - Numeric variable cell. @returns Nothing. */
function setTrialDirty(doc: ScDocument, address: ScAddress): void {
  const calc = new AutoCalcSwitch(doc, false);
  try {
    doc.Broadcast(new ScHint(SfxHintId.ScDataChanged, address));
  } finally {
    calc.Dispose();
  }
}

/** Provides the native trial setter over the numeric element block, without replacing cell format or text metadata. @param doc - Actual workbook. @param position - Allocated numeric variable cell. @returns In-place numeric setter. */
function GetValueCell(doc: ScDocument, position: ScAddress): (value: number) => void {
  const store = doc.FetchTable(position.Tab())?.FetchColumn(position.Col())?.GetCellStore();
  const place = store?.position(position.Row());
  const block = place?.first.get();
  if (!place || block?.type !== element_type_numeric || !block.data)
    throw new Error("Goal Seek requires an allocated numeric variable cell");
  const { data } = block;
  const offset = place.second;
  return /** Writes the trial without changing the original storage block. @param value - Trial input. @returns Nothing. */ (
    value,
  ) => numeric_block.set_value(data, offset, value);
}

/** Searches a discrete plateau in both native horizontal directions. @param x - Current trial. @param difference - Current objective difference. @param previous - Previous objective difference. @param evaluate - Actual formula evaluation. @returns Alternate input/result if the plateau ended. */
function SearchHorizontal(
  x: number,
  difference: number,
  previous: number,
  evaluate: (value: number) => { difference: number; error: boolean },
): { x: number; difference: number } | undefined {
  for (let angle = 5; angle <= 80; angle += 5) {
    const step = Math.abs(difference) * Math.tan((angle / 90) * (Math.PI / 2));
    for (const direction of [1, -1]) {
      const trial = x + direction * step;
      const current = evaluate(trial);
      if (current.error) return undefined;
      difference = current.difference;
      if (difference !== previous) return { x: trial, difference };
    }
  }
  return undefined;
}

/** Runs the original secant/Regula Falsi iteration, including horizontal search and native rounding. @param initial - Current variable value. @param objective - Initial formula result and error state. @param evaluate - Native formula calculation for a trial value. @param result - Original best-value output. @returns Whether the target tolerance was reached. */
function SolveIterations(
  initial: number,
  objective: { difference: number; error: boolean },
  evaluate: (value: number) => { difference: number; error: boolean },
  result: [number],
): boolean {
  let previousX = initial;
  let bestX = initial;
  let previousF = objective.difference;
  let bestF = Math.abs(previousF);
  let done = bestF < delta;
  let x = previousX + epsilon;
  let f = previousF;
  let error = objective.error;
  let horizontalError = false;

  for (let iteration = 0; !done && iteration < maxIterations; iteration++) {
    ({ difference: f, error } = evaluate(x));
    if (f === previousF && !error) {
      const horizontal = SearchHorizontal(x, f, previousF, evaluate);
      if (horizontal) ({ x, difference: f } = horizontal);
      else horizontalError = true;
    }

    if (error) {
      let adjustment = (previousX - x) / 2;
      if (Math.abs(adjustment) < epsilon) adjustment = adjustment < 0 ? -epsilon : epsilon;
      x += adjustment;
    } else if (horizontalError) {
      break;
    } else if (Math.abs(f) < delta) {
      bestX = x;
      done = true;
    } else {
      if (Math.abs(f) + delta < bestF) {
        bestX = x;
        bestF = Math.abs(f);
      }
      let slope = previousX !== x ? (previousF - f) / (previousX - x) : epsilon;
      if (Math.abs(slope) < epsilon) slope = slope < 0 ? -epsilon : epsilon;
      previousX = x;
      previousF = f;
      x -= f / slope;
    }
  }

  const niceDelta = done && Math.abs(bestX) >= 1e-3 ? 1e-3 : delta;
  result[0] = approxFloor(bestX / niceDelta + 0.5) * niceDelta;
  if (done) {
    if (Math.abs(evaluate(result[0]).difference) > Math.abs(f)) result[0] = bestX;
  } else if (error || horizontalError) result[0] = bestX;
  return done;
}

/** Original document Solver reads the format locale, finds an actual formula and restores the variable after all trials. @param this - Native workbook. @param formulaColumn - Formula column. @param formulaRow - Formula row. @param formulaTab - Formula sheet. @param variableColumn - Trial value column. @param variableRow - Trial value row. @param variableTab - Trial value sheet. @param target - Native formatted target text. @param result - Computed value, zero for missing inputs. @returns Whether the original tolerance was reached. */
export function Solver(
  this: ScDocument,
  formulaColumn: number,
  formulaRow: number,
  formulaTab: number,
  variableColumn: number,
  variableRow: number,
  variableTab: number,
  target: OUStringConstReference,
  result: [number],
): boolean {
  result[0] = 0;
  const formula = this.GetFormulaCell(new ScAddress(formulaColumn, formulaRow, formulaTab));
  const targetValue: [number] = [0];
  if (
    !formula ||
    !this.FetchTable(variableTab) ||
    !this.ValidColRow(variableColumn, variableRow) ||
    !this.GetFormatTable().IsNumberFormat(target, [0], targetValue)
  )
    return false;

  const position = new ScAddress(variableColumn, variableRow, variableTab);
  const initial = this.GetValue(position);
  const saved = new ScCellValue(this.GetRefCellValue(position));
  const changeType = saved.getType() !== CellType.CELLTYPE_VALUE;
  let write: ((value: number) => void) | undefined;
  try {
    if (changeType) this.SetValue(position, initial);
    write = GetValueCell(this, position);
    formula.Interpret();
    const objective = {
      error: formula.GetErrCode() !== FormulaError.NONE,
      difference: formula.GetValue() - targetValue[0],
    };
    const writeTrial = write;
    const evaluate =
      /** Writes a trial and reads the original formula cell. @param value - Proposed numeric variable. @returns Difference and error. */
      (value: number) => {
        writeTrial(value);
        setTrialDirty(this, position);
        formula.Interpret();
        return {
          error: formula.GetErrCode() !== FormulaError.NONE,
          difference: formula.GetValue() - targetValue[0],
        };
      };
    return SolveIterations(initial, objective, evaluate, result);
  } finally {
    try {
      if (changeType) saved.commit(this, position);
      else write?.(saved.getDouble());
      setTrialDirty(this, position);
      this.GetFormulaCell(new ScAddress(formulaColumn, formulaRow, formulaTab))?.Interpret();
    } finally {
      saved.clear();
    }
  }
}
