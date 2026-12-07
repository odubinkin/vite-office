/** @fileoverview Consumed SwLoadOptPage General measurement selector,Reset and metric FillItemSet;other General settings remain unported. */
import { FieldUnit as F } from "../../../../tools/inc/fldunit";
import { STR_ARR_METRIC } from "../../../inc/optload";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SvxNumType } from "../../../../editeng/inc/svxenum";
import type { SwDoc } from "../../core/doc/doc";
import type { SwInsertConfig } from "../../uibase/config/modcfg";
import {
  WRITER_CAPTION_OBJECTS,
  type SwCapObjType,
  type InsCaptionOpt,
} from "../../uibase/config/caption";
import { CaptionNumberSample, DrawChapterSample } from "../frmdlg/cption";
import { SID_ATTR_METRIC } from "../../../../sfx2/inc/sfxsids";
/** Original General-page metric draft;CHAR/LINE remain View/Web-only choices. */
export class SwLoadOptPage {
  private active = -1;
  private saved = -1;
  /** Source metric control initialization. @param set - Native option input. @returns Draft. */
  constructor(set: SfxItemSet) {
    this.Reset(set);
  }
  /** Original allowed units in resource order. @returns Catalog. */
  GetMetricUnits(): readonly (readonly [string, F])[] {
    return STR_ARR_METRIC.filter(
      /** Original constructor switch. @param entry - Resource pair. @returns Allowed entry. */ (
        entry,
      ) => [F.MM, F.CM, F.POINT, F.PICA, F.INCH].includes(entry[1]),
    );
  }
  /** Reads selected unit,if active. @returns Unit or no active row. */
  GetMetricSelection(): F | undefined {
    return this.GetMetricUnits()[this.active]?.[1];
  }
  /** Selects original numeric ID. @param unit - Resource ID. @returns Nothing. */
  SetMetricSelection(unit: F): void {
    this.active = this.GetMetricUnits().findIndex(
      /** Matches resource ID. @param entry - Catalog entry. @returns Whether selected. */ (
        entry,
      ) => entry[1] === unit,
    );
  }
  /** Original saved selection initialization. @param set - Native input. @returns Nothing. */
  Reset(set: SfxItemSet): void {
    this.active = -1;
    const item = set.GetItemIfSet(SID_ATTR_METRIC, false);
    if (item instanceof SfxUInt16Item) this.SetMetricSelection(item.GetValue());
    this.saved = this.active;
  }
  /** Original changed-only metric item emission. @param set - Actual changed-item output. @returns Whether metric changed. */
  FillItemSet(set: SfxItemSet): boolean {
    if (this.active === this.saved) return false;
    set.Put(new SfxUInt16Item(SID_ATTR_METRIC, this.GetMetricSelection() ?? 0));
    return true;
  }
}

/** Original AutoCaption option-page draft with one record per Writer object. */
export class SwCaptionOptPage {
  private readonly options = new Map<SwCapObjType, InsCaptionOpt>();
  private dirty = false;
  private numberingFirst = false;

  /** Captures stored Writer options and the active document preview source. @param configuration - Original insertion settings owner. @param doc - Current Writer document. @returns Option page draft. */
  constructor(
    private readonly configuration: SwInsertConfig,
    private readonly doc: SwDoc,
  ) {
    this.Reset();
  }

  /** Reloads the accepted profile options. @returns Nothing. */
  Reset(): void {
    this.numberingFirst = this.configuration.IsCaptionOrderNumberingFirst();
    this.dirty = false;
    for (const type of WRITER_CAPTION_OBJECTS) {
      const option = this.configuration.GetCapOption(type);
      const category = type === "Frame" ? "Text" : type === "Graphic" ? "Illustration" : "Table";
      this.options.set(type, { ...option, category: option.category || category });
    }
  }

  /** Reads the selected object's current draft. @param type - Object kind. @returns Caption properties. */
  GetEntry(type: SwCapObjType): InsCaptionOpt {
    return this.options.get(type) ?? this.configuration.GetCapOption(type);
  }

  /** Writes the browser control draft for one object. @param type - Object kind. @param option - Updated record. @returns Nothing. */
  SaveEntry(type: SwCapObjType, option: InsCaptionOpt): void {
    this.dirty = true;
    this.options.set(type, option);
  }

  /** Reads the pending caption order. @returns Whether number goes first. */
  IsNumberingFirst(): boolean {
    return this.numberingFirst;
  }

  /** Changes the page's pending numbering order. @param value - Whether number goes first. @returns Nothing. */
  SetNumberingFirst(value: boolean): void {
    this.dirty = true;
    this.numberingFirst = value;
  }

  /** Builds the source preview from the selected category's current document sequence. @param type - Selected object kind. @returns Original preview text. */
  DrawSample(type: SwCapObjType): string {
    const value = this.GetEntry(type);
    if (!value.category || value.category === "[None]") return "";
    let sample = "";
    if (value.numbering !== SvxNumType.SVX_NUM_NUMBER_NONE) {
      if (!this.numberingFirst) sample = value.category + " ";
      sample += DrawChapterSample(this.doc, value.category) + CaptionNumberSample(value.numbering);
    }
    if (this.numberingFirst) sample += value.numberSeparator + value.category;
    return sample + value.caption;
  }

  /** Commits checked objects and caption order to the original profile owner. @returns Whether anything was applied. */
  FillItemSet(): boolean {
    if (!this.dirty || this.doc.GetDocumentSettingManager().get("HTML_MODE")) return false;
    let active = false;
    for (const type of WRITER_CAPTION_OBJECTS) {
      const value = this.GetEntry(type);
      const category = value.category === "[None]" ? "" : value.category.trim();
      const caption = value.enabled && category ? value.caption : "";
      this.configuration.SetCapOption(type, { ...value, category, caption });
      if (value.enabled) active = true;
    }
    this.configuration.SetInsWithCaption(active);
    this.configuration.SetCaptionOrderNumberingFirst(this.numberingFirst);
    this.dirty = false;
    return true;
  }
}
