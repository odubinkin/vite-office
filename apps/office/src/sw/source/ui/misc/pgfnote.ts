/** @fileoverview Native Footnote Area tab item exchange and page height bounds from pgfnote.cxx. */
import { getConfiguredSystemLocale } from "../../../../i18nlangtag/source/isolang/mslangid";
import { preparePlatformLocale } from "../../../../i18nlangtag/source/isolang/insys.locale";
import type { SfxItemSet } from "../../../../svl/inc/itemset";
import {
  MeasurementSystem,
  getMeasurementSystemEnum,
} from "../../../../unotools/source/i18n/localedatawrapper";
import { FN_PARAM_FTN_INFO } from "../../../inc/cmdid";
import {
  equalPageFootnoteInfo,
  getDefaultPageFootnoteInfo,
  type SwPageFootnoteInfo,
} from "../../core/layout/pagedesc";
import { SwPageFootnoteInfoItem } from "../../uibase/utlui/uiitems";

/** Physical upper bound of the original 9 pt separator control. */
export const FOOTNOTE_MAX_LINE_WIDTH = 180;

const heights = ["maxHeight", "topDistance", "bottomDistance"] as const;

/** Fields participating in the source footnote area's shared height budget. */
export type SwFootnoteHeight = (typeof heights)[number];

/** Owns the native tab draft apart from the live page descriptor. */
export class SwFootNotePage {
  private readonly original: SwPageFootnoteInfo;
  private draft: SwPageFootnoteInfo;
  private limited: boolean;
  private areaHeight = 0;
  private visited = false;

  /** Initializes the native controls from the descriptor's FN_PARAM_FTN_INFO. @param input - Existing page style dialog input. @returns Native tab. */
  public constructor(input: SfxItemSet) {
    const item = input.GetItemIfSet(FN_PARAM_FTN_INFO, false);
    this.original =
      item instanceof SwPageFootnoteInfoItem
        ? item.GetPageFootnoteInfo()
        : getDefaultPageFootnoteInfo();
    this.limited = this.original.maxHeight !== 0;
    const locale =
      getConfiguredSystemLocale() ??
      preparePlatformLocale(new Intl.DateTimeFormat().resolvedOptions().locale);
    const fallbackHeight =
      getMeasurementSystemEnum(locale) === MeasurementSystem.Metric ? 1134 : 1440;
    this.draft = {
      ...this.original,
      maxHeight: this.original.maxHeight || fallbackHeight,
      lineWidth: Math.min(FOOTNOTE_MAX_LINE_WIDTH, this.original.lineWidth),
      relativeWidth: Math.min(100, Math.trunc(this.original.relativeWidth * 100)) / 100,
    };
  }

  /** Updates the 80 percent height budget after page margins and active header/footer heights. @param height - Available page body height in twips. @returns Nothing. */
  public ActivatePage(height: number): void {
    this.visited = true;
    this.areaHeight = Math.max(0, Math.trunc((height * 8) / 10));
    this.UpdateHeightLimits();
  }

  /** Reads the tab's current physical fields. @returns Draft controls. */
  public GetValue(): SwPageFootnoteInfo {
    return this.draft;
  }

  /** Reports the height radio group choice. @returns Whether a fixed maximum is active. */
  public IsHeightLimited(): boolean {
    return this.limited;
  }

  /** Selects a height mode while retaining the disabled edit value. @param limited - Fixed maximum mode. @returns Nothing. */
  public SetHeightLimited(limited: boolean): void {
    this.limited = limited;
  }

  /** Calculates the bound from the other two live height edits. @param field - Requested metric. @returns Maximum twip value. */
  public GetMaximum(field: SwFootnoteHeight): number {
    return Math.max(
      0,
      this.areaHeight -
        (this.draft.maxHeight +
          this.draft.topDistance +
          this.draft.bottomDistance -
          this.draft[field]),
    );
  }

  /** Updates a native tab field and recomputes all spin bounds. @param field - Footnote metric or separator field. @param value - Native field value. @returns Nothing. */
  public SetValue<K extends keyof SwPageFootnoteInfo>(
    field: K,
    value: SwPageFootnoteInfo[K],
  ): void {
    this.draft = { ...this.draft, [field]: value };
    this.UpdateHeightLimits();
  }

  /** Emits only changes to the original page item and writes zero for automatic height. @param output - Page Style exchange item set. @returns Nothing. */
  public FillItemSet(output: SfxItemSet): void {
    const value = { ...this.draft, maxHeight: this.limited ? this.draft.maxHeight : 0 };
    if (this.visited && !equalPageFootnoteInfo(this.original, value))
      output.Put(new SwPageFootnoteInfoItem(value), true);
  }

  /** Applies the source HeightModify spin clamping order. @returns Nothing. */
  private UpdateHeightLimits(): void {
    for (const field of heights) {
      const value = Math.min(this.GetMaximum(field), Math.max(0, this.draft[field]));
      if (value !== this.draft[field]) this.draft = { ...this.draft, [field]: value };
    }
  }
}
