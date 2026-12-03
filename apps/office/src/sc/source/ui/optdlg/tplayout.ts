/** @fileoverview Draft and typed item exchange for the represented ScTpLayoutOptions input group. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import type { ScDirection } from "../../../inc/global";
import {
  IsInputMoveDirection,
  type ScInputOptions,
  type ScInputValues,
} from "../../core/tool/inputopt";

/** SID_SC_INPUT_SELECTIONPOS from sc.hrc. */
export const SID_SC_INPUT_SELECTIONPOS = 26074;

/** SID_SC_INPUT_REPLCELLSWARN from sc.hrc. */
export const SID_SC_INPUT_REPLCELLSWARN = 26092;

/** Source input boolean item mappings in the represented layout page. */
export const inputBooleanItems = [
  ["MoveSelection", 26073],
  ["SwitchToEditMode", 26075],
  ["ExpandReference", 26078],
  ["HighlightSelection", 26079],
  ["ReplaceCellsWarning", SID_SC_INPUT_REPLCELLSWARN],
  ["LegacyCellSelection", 26015],
  ["EnterPasteMode", 26064],
] as const;

/** Bindable boolean properties of the General input group. */
export type ScInputBoolean = (typeof inputBooleanItems)[number][0];

/** Owns the original and editable page values for one Options invocation. */
export class ScTpLayoutOptions {
  private readonly saved: Readonly<ScInputValues>;
  private values: ScInputValues;

  /** Loads the current source input items into the draft. @param options - Original module options. @returns Layout page. */
  constructor(options: ScInputOptions) {
    this.saved = options.values;
    this.values = { ...this.saved };
  }

  /** Reads a represented check box. @param name - Input property. @returns Checked state. */
  GetBool(name: ScInputBoolean): boolean {
    return this.values[name];
  }

  /** Updates a represented check box. @param name - Input property. @param value - Checked state. @returns Nothing. */
  SetBool(name: ScInputBoolean, value: boolean): void {
    this.values[name] = value;
  }

  /** Reads the native direction index. @returns Direction. */
  GetMoveDir(): ScDirection {
    return this.values.MoveSelectionDirection;
  }

  /** Sets the native direction index. @param value - Direction ordinal. @returns Nothing. */
  SetMoveDir(value: number): void {
    if (IsInputMoveDirection(value)) this.values.MoveSelectionDirection = value;
  }

  /** Restores the values from before editing the page. @returns Nothing. */
  Reset(): void {
    this.values = { ...this.saved };
  }

  /** Emits typed source items for changed page controls. @returns Changed items. */
  FillItemSet(): SfxPoolItem[] {
    const items: SfxPoolItem[] = [];
    for (const [name, slot] of inputBooleanItems) {
      if (this.values[name] !== this.saved[name])
        items.push(new SfxBoolItem(slot, this.values[name]));
      if (
        name === "MoveSelection" &&
        this.values.MoveSelectionDirection !== this.saved.MoveSelectionDirection
      )
        items.push(
          new SfxUInt16Item(SID_SC_INPUT_SELECTIONPOS, this.values.MoveSelectionDirection),
        );
    }
    return items;
  }
}
