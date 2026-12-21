/** @fileoverview Represented ScInputOptions and Office.Calc/Input configuration from inputopt.cxx. */
import { ScDirection } from "../../../inc/global";

/** Input properties consumed by the represented native worksheet and its General page. */
export interface ScInputValues {
  MoveSelectionDirection: ScDirection;
  MoveSelection: boolean;
  SwitchToEditMode: boolean;
  ShowReference: boolean;
  ExpandReference: boolean;
  HighlightSelection: boolean;
  LegacyCellSelection: boolean;
  ReplaceCellsWarning: boolean;
  EnterPasteMode: boolean;
  SelectRangeBeforeAll: boolean;
}

/** Native configuration property names and their constructor defaults. */
const defaults: Readonly<ScInputValues> = {
  MoveSelectionDirection: ScDirection.DIR_BOTTOM,
  MoveSelection: true,
  SwitchToEditMode: false,
  ShowReference: true,
  ExpandReference: false,
  HighlightSelection: true,
  LegacyCellSelection: false,
  ReplaceCellsWarning: true,
  EnterPasteMode: false,
  SelectRangeBeforeAll: true,
};

/** Original Calc direction values, shared by source UI items and config. @param value - Value read from the input item or profile. @returns Whether this is a native movement direction. */
export function IsInputMoveDirection(value: unknown): value is ScDirection {
  return (
    value === ScDirection.DIR_BOTTOM ||
    value === ScDirection.DIR_RIGHT ||
    value === ScDirection.DIR_TOP ||
    value === ScDirection.DIR_LEFT
  );
}

/** The input options object exposed by ScModule, with configuration-independent defaults. */
export class ScInputOptions {
  /** Creates the represented native options. @param values - Host overrides. @returns Options. */
  constructor(readonly values: Readonly<ScInputValues> = defaults) {}

  /** Returns the configured Enter direction. @returns Native direction ordinal. */
  GetMoveDir(): ScDirection {
    return this.values.MoveSelectionDirection;
  }

  /** Returns whether Enter advances the selection. @returns Whether to move. */
  GetMoveSelection(): boolean {
    return this.values.MoveSelection;
  }

  /** Returns whether Enter starts in-cell editing when input is idle. @returns Whether Enter starts editing. */
  GetEnterEdit(): boolean {
    return this.values.SwitchToEditMode;
  }

  /** Reads the native setting for formula reference highlighting. @returns Whether RangeFinder is shown. */
  GetRangeFinder(): boolean {
    return this.values.ShowReference;
  }

  /** Returns the original expansion policy used by reference edits. @returns Whether to expand references. */
  GetExpandRefs(): boolean {
    return this.values.ExpandReference;
  }

  /** Returns the source header marking preference. @returns Whether to highlight headers. */
  GetMarkHeader(): boolean {
    return this.values.HighlightSelection;
  }

  /** Returns the source cell-selection positioning preference. @returns Whether to use the moving selection corner. */
  GetLegacyCellSelection(): boolean {
    return this.values.LegacyCellSelection;
  }
  /** Returns whether paste and text conversion warn before replacing data. @returns Whether to warn. */
  GetReplaceCellsWarn(): boolean {
    return this.values.ReplaceCellsWarning;
  }

  /** Returns the source setting that consumes the clipboard on Enter in paste mode. @returns Whether Enter pastes. */
  GetEnterPasteMode(): boolean {
    return this.values.EnterPasteMode;
  }
}

/** Platform-backed source configuration properties, independent of document persistence. */
export interface ScInputConfigPort {
  GetProperty(name: keyof ScInputValues): unknown;
  PutProperty(name: keyof ScInputValues, value: boolean | ScDirection): void;
}

/** Loads and commits represented properties from Office.Calc/Input. */
export class ScInputCfg {
  private options: ScInputOptions;

  /** Reads the host profile and retains native defaults for absent or invalid entries. @param port - Browser profile transport. @returns Configuration. */
  constructor(private readonly port?: ScInputConfigPort) {
    // ScInputCfg::ReadCfg reads the Calc.xcs value even on a fresh profile.
    // The standalone ScInputOptions constructor starts with paste mode off.
    const values: ScInputValues = { ...defaults, EnterPasteMode: true };
    for (const name of Object.keys(defaults) as (keyof ScInputValues)[]) {
      const value = port?.GetProperty(name);
      if (name === "MoveSelectionDirection") {
        if (IsInputMoveDirection(value)) values[name] = value;
      } else if (typeof value === "boolean") values[name] = value;
    }
    this.options = new ScInputOptions(values);
  }

  /** Borrows current application input options. @returns Input options. */
  GetOptions(): ScInputOptions {
    return this.options;
  }

  /** Applies changed items to the current input configuration. @param changes - Source property changes. @returns Whether the profile changed. */
  SetOptions(changes: Partial<ScInputValues>): boolean {
    const old = this.options.values;
    const next = { ...old, ...changes };
    const properties = (Object.keys(next) as (keyof ScInputValues)[]).filter(
      /** Compares a represented input property. @param name - Configuration property. @returns Whether changed. */ (
        name,
      ) => old[name] !== next[name],
    );
    if (!properties.length) return false;
    this.options = new ScInputOptions(next);
    for (const name of properties) this.port?.PutProperty(name, next[name]);
    return true;
  }
}
