/** @fileoverview ScDocument ownership of the native track and display settings. */
import type { ScDocument } from "./document";
import type { ScChangeTrack } from "../tool/chgtrack";
import { ScChangeViewSettings } from "../tool/chgviset";

/** Borrows the workbook's native change track. @param this - Actual workbook. @returns Current track. */
export function GetChangeTrack(this: ScDocument): ScChangeTrack | undefined {
  return this["pChangeTrack"];
}

/** Adopts the original workbook-owned change track. @param this - Actual workbook. @param track - New owner. @returns Nothing. */
export function SetChangeTrack(this: ScDocument, track: ScChangeTrack): void {
  if (track === this["pChangeTrack"] || track.GetDocument() !== this) return;
  this["pChangeTrack"]?.Dispose();
  this["pChangeTrack"] = track;
}

/** Copies the settings supplied by the view or ODS reader. @param this - Workbook. @param settings - New criteria. @returns Nothing. */
export function SetChangeViewSettings(this: ScDocument, settings: ScChangeViewSettings): void {
  this["pChangeViewSettings"] = new ScChangeViewSettings(settings);
}
