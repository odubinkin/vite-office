/** @fileoverview Represented Calc application settings shared across documents in a Calc host. */

import { SvxZoomType } from "../../sfx2/inc/zoomitem";
import { OpCode } from "../../formula/inc/opcode";
import { ScSubTotalFunc } from "./global";
import { ScUserList } from "./userlist";

/** Original persisted options for the Duplicate Records dialog. */
export interface ScDuplicateRecordsOptions {
  readonly bIncludesHeaders: boolean;
  readonly bDuplicateRows: boolean;
  readonly bRemove: boolean;
}

/** The application-level Detective refresh option. */
export class ScAppOptions {
  private zoom = 100;
  private zoomType = SvxZoomType.PERCENT;
  private synchronizeZoom = true;

  /** Reads the original application zoom default. @returns Percentage. */
  GetZoom(): number {
    return this.zoom;
  }

  /** Updates the percentage used for subsequent Calc views. @param value - Original percentage. @returns Nothing. */
  SetZoom(value: number): void {
    this.zoom = value;
  }

  /** Reads the original application default zoom kind. @returns Source mode. */
  GetZoomType(): SvxZoomType {
    return this.zoomType;
  }

  /** Updates the zoom kind used for subsequent Calc views. @param value - Original type. @returns Nothing. */
  SetZoomType(value: SvxZoomType): void {
    this.zoomType = value;
  }

  /** Reads the native option to synchronize all worksheet zooms. @returns Synchronization state. */
  GetSynchronizeZoom(): boolean {
    return this.synchronizeZoom;
  }

  /** Enables or disables native synchronization of sheet zooms. @param value - Configuration state. @returns Nothing. */
  SetSynchronizeZoom(value: boolean): void {
    this.synchronizeZoom = value;
  }

  private detectiveAuto = true;
  private userLists: ScUserList | undefined;

  /** Borrows the original application list owner, defaulted from the system locale. @returns Current sort lists. */
  GetUserList(): ScUserList {
    return (this.userLists ??= new ScUserList());
  }

  /** Copies the entire user list configuration on acceptance. @param lists - Current configured lists. @returns Nothing. */
  SetUserList(lists: ScUserList): void {
    this.userLists = new ScUserList(lists);
  }

  private duplicateRecords: ScDuplicateRecordsOptions = {
    bIncludesHeaders: false,
    bDuplicateRows: true,
    bRemove: true,
  };

  /** Reads the current original Duplicate Records settings. @returns Independent options. */
  GetDuplicateRecordsOptions(): ScDuplicateRecordsOptions {
    return { ...this.duplicateRecords };
  }

  /** Retains the native form controls when the dialog closes. @param options - Original choices. @returns Nothing. */
  SetDuplicateRecordsOptions(options: ScDuplicateRecordsOptions): void {
    this.duplicateRecords = { ...options };
  }

  private autoComplete = true;
  private favourites: ReadonlySet<number> = new Set();
  private lastFunctions: readonly number[] = [
    OpCode.ocSum,
    OpCode.ocAverage,
    OpCode.ocMin,
    OpCode.ocMax,
    OpCode.ocIf,
  ];

  /** Borrows native recently used function IDs in application configuration order. @returns Native IDs. */
  GetLRUFuncList(): readonly number[] {
    return this.lastFunctions;
  }

  /** Copies original configured recently used function IDs. @param ids - Configured function IDs. @returns Nothing. */
  SetLRUFuncList(ids: readonly number[]): void {
    this.lastFunctions = [...ids];
  }

  /** Borrows the native application-wide favorite function set. @returns Favorite IDs. */
  GetFavouritesList(): ReadonlySet<number> {
    return this.favourites;
  }

  /** Copies the source favorite function set. @param ids - Favorite function IDs. @returns Nothing. */
  SetFavouritesList(ids: ReadonlySet<number>): void {
    this.favourites = new Set(ids);
  }

  /** Reads the original AutoInput preference. @returns Whether AutoInput is enabled. */
  GetAutoComplete(): boolean {
    return this.autoComplete;
  }

  /** Sets the original AutoInput preference. @param enabled - New preference. @returns Nothing. */
  SetAutoComplete(enabled: boolean): void {
    this.autoComplete = enabled;
  }
  private statusFunc = 1 << ScSubTotalFunc.SUM;

  /** Reads the original status bar function bitset. @returns Unsigned mask. */
  GetStatusFunc(): number {
    return this.statusFunc;
  }

  /** Sets the original status bar function bitset. @param mask - Unsigned preference. @returns Nothing. */
  SetStatusFunc(mask: number): void {
    this.statusFunc = mask >>> 0;
  }

  /** Returns the native automatic refresh preference. @returns Whether refresh follows edits. */
  GetDetectiveAuto(): boolean {
    return this.detectiveAuto;
  }

  /** Sets the native automatic refresh preference. @param enabled - Explicit checked state. @returns Nothing. */
  SetDetectiveAuto(enabled: boolean): void {
    this.detectiveAuto = enabled;
  }
}
