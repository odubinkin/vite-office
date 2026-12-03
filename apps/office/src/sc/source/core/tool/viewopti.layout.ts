/** @fileoverview Native ScViewCfg layout profile values that do not belong to the ODF view sequence. */
import { ScViewOptions, ViewOption } from "./viewopti";

/** Keys from the source ScViewCfg layout property list. */
const layoutProperties = [
  [ViewOption.HSCROLL, "Window/HorizontalScroll"],
  [ViewOption.VSCROLL, "Window/VerticalScroll"],
  [ViewOption.GRID_ONTOP, "Line/GridOnColoredCells"],
  [ViewOption.THEMEDCURSOR, "Window/ThemedCursor"],
] as const;

/** Native layout profile property name. */
export type ScLayoutProperty = (typeof layoutProperties)[number][1];

/** Access to the original Office.Calc/Layout configuration values. */
export interface ScViewLayoutConfig {
  GetBool(name: ScLayoutProperty): boolean | undefined;
  PutBool(name: ScLayoutProperty, value: boolean): void;
}

/** The represented application view configuration, separate from workbook-owned view flags. */
export class ScViewCfg extends ScViewOptions {
  private readonly configured = new Set<ViewOption>();
  /** Loads the platform profile flags with their source defaults. @param config - Layout configuration port. @returns Native options. */
  constructor(private readonly config?: ScViewLayoutConfig) {
    super();
    for (const [flag, name] of layoutProperties) {
      const value = config?.GetBool(name);
      if (value !== undefined) {
        this.SetOption(flag, value);
        this.configured.add(flag);
      }
    }
  }

  /** Applies the layout profile to a new view while retaining its document options. @param target - Actual view options. @returns Nothing. */
  ApplyLayout(target: ScViewOptions): void {
    for (const flag of this.configured) target.SetOption(flag, this.GetOption(flag));
  }

  /** Updates the module options and stores changed profile flags. @param source - Accepted view options. @returns Whether application options changed. */
  SetOptions(source: ScViewOptions): boolean {
    if (this.equals(source)) return false;
    for (const [flag, name] of layoutProperties) {
      const value = source.GetOption(flag);
      if (this.GetOption(flag) !== value) {
        this.config?.PutBool(name, value);
        this.configured.add(flag);
      }
    }
    this.copy_assign(source);
    return true;
  }
}

/** Returns actual layout flags for same-model Worker transfer. @param source - Document options. @returns Layout values in native order. */
export function GetViewLayout(source: ScViewOptions) {
  return layoutProperties.map(
    /** Transfers one native flag. @param property - Source flag and key. @returns Boolean value. */
    ([flag]) => source.GetOption(flag),
  );
}

/** Reads the Worker layout extension without changing values missing in older records. @param target - Document options. @param values - Transferred layout flags. @returns Nothing. */
export function SetViewLayout(target: ScViewOptions, values: unknown): void {
  if (!Array.isArray(values)) return;
  for (const [index, [flag]] of layoutProperties.entries()) {
    const value: unknown = values[index];
    if (typeof value === "boolean") target.SetOption(flag, value);
  }
}
