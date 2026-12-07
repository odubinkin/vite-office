/** @fileoverview Calc application input configuration with an injected platform storage boundary. */
import type { SvxZoomType } from "../../../../sfx2/inc/zoomitem";
import { ScUserList } from "../../../inc/userlist";
import { ScAppOptions, type ScDuplicateRecordsOptions } from "../../../inc/appoptio";

/** The represented Office.Calc input configuration property. */
export interface ScAppInputConfig {
  /** Reads the configured Calc layout zoom values. @returns Retained preferences. */
  getZoom?(): {
    readonly zoom?: number;
    readonly type?: SvxZoomType;
    readonly synchronize?: boolean;
  };
  /** Stores the original layout zoom percentage. @param value - Source percentage. @returns Nothing. */
  putZoom?(value: number): void;
  /** Stores the original layout zoom kind. @param value - Source kind. @returns Nothing. */
  putZoomType?(value: SvxZoomType): void;
  /** Stores the original synchronized zoom option. @param value - Source checkbox state. @returns Nothing. */
  putSynchronizeZoom?(value: boolean): void;
  /** Reads the original Duplicate Records option overrides. @returns Retained properties. */
  getDuplicateRecords?(): Partial<ScDuplicateRecordsOptions>;
  /** Commits the original Duplicate Records options. @param options - Native profile settings. @returns Nothing. */
  putDuplicateRecords?(options: ScDuplicateRecordsOptions): void;
  /** Reads the original Office.Calc/SortList/List property. @returns Configured list strings or absence. */
  getSortLists?(): readonly string[] | undefined;
  /** Stores the full original ordered list property. @param lists - Configured sort lists. @returns Nothing. */
  putSortLists?(lists: readonly string[]): void;
  /** Reads the native multi-function selection mask. @returns Saved mask. */
  getStatusFunc?(): number | undefined;
  /** Stores the native selection mask. @param mask - New UInt32 value. @returns Nothing. */
  putStatusFunc?(mask: number): void;
  /** Reads the native recently used function IDs. @returns Configured IDs or absence. */
  getLastFunctions?(): readonly number[] | undefined;
  /** Persists the native recently used function IDs. @param ids - Current configuration. @returns Nothing. */
  putLastFunctions?(ids: readonly number[]): void;
  /** Reads the original saved favorite function IDs. @returns Configured IDs or absence. */
  getFavouriteFunctions?(): readonly number[] | undefined;
  /** Persists the original favorite function IDs. @param ids - Favorite function IDs. @returns Nothing. */
  putFavouriteFunctions?(ids: ReadonlySet<number>): void;
  /** Reads the original Input/AutoInput property. @returns Saved flag. */
  getAutoComplete?(): boolean | undefined;
  /** Stores the original Input/AutoInput property. @param enabled - New preference. @returns Nothing. */
  putAutoComplete?(enabled: boolean): void;
  /** Reads the configured value if stored. @returns Configured setting. */
  getDetectiveAuto(): boolean | undefined;
  /** Stores the current value. @param enabled - New preference. @returns Nothing. */
  putDetectiveAuto(enabled: boolean): void;
}

/** Owns the represented application option and synchronizes it with Calc input configuration. */
export class ScAppCfg extends ScAppOptions {
  /** Reads the configuration over the native defaults. @param input - Platform configuration access. @returns App configuration. */
  constructor(private readonly input: ScAppInputConfig) {
    super();
    const zoom = input.getZoom?.();
    if (zoom?.zoom !== undefined) super.SetZoom(zoom.zoom);
    if (zoom?.type !== undefined) super.SetZoomType(zoom.type);
    if (zoom?.synchronize !== undefined) super.SetSynchronizeZoom(zoom.synchronize);
    super.SetDuplicateRecordsOptions({
      ...this.GetDuplicateRecordsOptions(),
      ...input.getDuplicateRecords?.(),
    });
    const sortLists = input.getSortLists?.();
    if (sortLists) {
      const defaults = sortLists.length === 1 && sortLists[0] === "NULL";
      const lists = new ScUserList(defaults);
      if (!defaults) for (const value of sortLists) lists.Append(value);
      super.SetUserList(lists);
    }
    const lastFunctions = input.getLastFunctions?.();
    if (lastFunctions) super.SetLRUFuncList(lastFunctions);
    const favourites = input.getFavouriteFunctions?.();
    if (favourites) super.SetFavouritesList(new Set(favourites));
    const autoComplete = input.getAutoComplete?.();
    if (autoComplete !== undefined) super.SetAutoComplete(autoComplete);
    const enabled = input.getDetectiveAuto();
    if (enabled !== undefined) super.SetDetectiveAuto(enabled);
    // ScAppCfg's shipped layout profile enables the Average and Sum bits.
    super.SetStatusFunc(input.getStatusFunc?.() ?? 514);
  }

  /** Updates the application layout percentage. @param value - Current percentage. @returns Nothing. */
  override SetZoom(value: number): void {
    super.SetZoom(value);
    this.input.putZoom?.(value);
  }

  /** Updates the application layout zoom type. @param value - Current type. @returns Nothing. */
  override SetZoomType(value: SvxZoomType): void {
    super.SetZoomType(value);
    this.input.putZoomType?.(value);
  }

  /** Updates the layout option for synchronized sheet zoom. @param value - Current option. @returns Nothing. */
  override SetSynchronizeZoom(value: boolean): void {
    super.SetSynchronizeZoom(value);
    this.input.putSynchronizeZoom?.(value);
  }

  /** Writes the original Duplicate Records option group to the application profile. @param options - Retained dialog options. @returns Nothing. */
  override SetDuplicateRecordsOptions(options: ScDuplicateRecordsOptions): void {
    super.SetDuplicateRecordsOptions(options);
    this.input.putDuplicateRecords?.(options);
  }

  /** Commits the original new list collection to the application profile. @param lists - Retained ordered list values. @returns Nothing. */
  override SetUserList(lists: ScUserList): void {
    super.SetUserList(lists);
    this.input.putSortLists?.(
      Array.from(
        this.GetUserList(),
        /** Serializes the native list string. @param row - List value. @returns Configuration entry. */
        (row) => row.GetString(),
      ),
    );
  }

  /** Applies and commits native function history. @param ids - Original recent function IDs. @returns Nothing. */
  override SetLRUFuncList(ids: readonly number[]): void {
    super.SetLRUFuncList(ids);
    this.input.putLastFunctions?.(this.GetLRUFuncList());
  }

  /** Applies and commits native favorite functions. @param ids - Configured favorites. @returns Nothing. */
  override SetFavouritesList(ids: ReadonlySet<number>): void {
    super.SetFavouritesList(ids);
    this.input.putFavouriteFunctions?.(this.GetFavouritesList());
  }

  /** Applies and commits the original AutoInput preference. @param enabled - New option value. @returns Nothing. */
  override SetAutoComplete(enabled: boolean): void {
    super.SetAutoComplete(enabled);
    this.input.putAutoComplete?.(enabled);
  }

  /** Applies and commits the source layout figure selection. @param mask - Status function mask. @returns Nothing. */
  override SetStatusFunc(mask: number): void {
    super.SetStatusFunc(mask);
    this.input.putStatusFunc?.(this.GetStatusFunc());
  }

  /** Applies and commits the changed input property. @param enabled - New option value. @returns Nothing. */
  override SetDetectiveAuto(enabled: boolean): void {
    super.SetDetectiveAuto(enabled);
    this.input.putDetectiveAuto(enabled);
  }
}
