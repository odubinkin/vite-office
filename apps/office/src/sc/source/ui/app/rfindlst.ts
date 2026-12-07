/** @fileoverview Original Calc formula RangeFinder records and eight-color allocation. */
import { ESelection } from "../../../../editeng/inc/ESelection";
import {
  Color,
  COL_BLUE,
  COL_BROWN,
  COL_GREEN,
  COL_LIGHTBLUE,
  COL_LIGHTMAGENTA,
  COL_LIGHTRED,
  COL_MAGENTA,
  COL_RED,
} from "../../../../tools/inc/color";
import { ScRange, type ScRefFlags } from "../../../inc/address";

const light = [
  COL_LIGHTBLUE,
  COL_LIGHTRED,
  COL_LIGHTMAGENTA,
  COL_GREEN,
  COL_BLUE,
  COL_RED,
  COL_MAGENTA,
  COL_BROWN,
];
const dark = [
  COL_LIGHTBLUE,
  COL_LIGHTRED,
  COL_LIGHTMAGENTA,
  COL_GREEN,
  new Color(0xb4c7dc),
  new Color(0xffa6a6),
  new Color(0xffb66c),
  new Color(0xafd095),
];

let darkBackground = false;

/** One original source reference and its native EditEngine text selection. */
export class ScRangeFindData {
  readonly aRef: ScRange;
  readonly maSel: ESelection;
  nColor: Readonly<Color> = COL_LIGHTBLUE;

  /** Copies the source coordinates and paragraph span. @param range - Recognized reference. @param nFlags - Original address and absolute flags. @param selection - Native input text span. @returns Range record. */
  constructor(
    range: ScRange,
    readonly nFlags: ScRefFlags,
    selection: ESelection,
  ) {
    this.aRef = new ScRange(range);
    this.maSel = new ESelection(selection);
  }
}

/** Owns reference marks for one visible workbook edit. */
export class ScRangeFindList {
  private readonly entries: ScRangeFindData[] = [];
  private indexColor = 0;
  private hidden = false;

  /** Captures the original workbook title and palette mode. @param title - Document owner name. @param dark - Native document background mode. @returns Range finder owner. */
  constructor(
    private readonly title: string,
    dark = false,
  ) {
    darkBackground = dark;
  }

  /** Borrows the original document name. @returns Workbook title. */
  GetDocName(): string {
    return this.title;
  }

  /** Reports the original painting admission flag. @returns Whether hidden. */
  IsHidden(): boolean {
    return this.hidden;
  }

  /** Updates the original painting admission flag. @param hidden - Whether to hide marks. @returns Nothing. */
  SetHidden(hidden: boolean): void {
    this.hidden = hidden;
  }

  /** Reads the current ordered references. @returns Original index order. */
  GetEntries(): readonly ScRangeFindData[] {
    return this.entries;
  }

  /** Inserts the next reference and shares its color with previous equal ranges. @param input - Source record. @returns Original assigned color. */
  Insert(input: ScRangeFindData): Readonly<Color> {
    const match = this.entries.find(
      /** Compares the original endpoints. @param entry - Candidate reference. @returns Whether both endpoints match. */
      ({ aRef }) => aRef.aStart.equals(input.aRef.aStart) && aRef.aEnd.equals(input.aRef.aEnd),
    );
    const stored = new ScRangeFindData(input.aRef, input.nFlags, input.maSel);
    stored.nColor = match?.nColor ?? this.GetColorName(this.entries.length);
    this.entries.push(stored);
    this.indexColor = this.entries.length - 1;
    return stored.nColor;
  }

  /** Returns one color from the native repeating palette. @param index - Original ordinal. @returns Palette color. */
  GetColorName(index: number): Readonly<Color> {
    const colors = darkBackground ? dark : light;
    return colors[index % colors.length] ?? COL_LIGHTBLUE;
  }

  /** Keeps, shares, or reallocates the color when an existing reference changes. @param range - New bounds. @param index - Original reference entry index. @returns Native updated color. */
  FindColor(range: ScRange, index: number): Readonly<Color> {
    const original = this.entries[index]?.nColor ?? this.GetColorName(index);
    const preferred = this.GetColorName(index);
    let originalUses = 0;
    let preferredUses = 0;
    for (const { aRef, nColor } of this.entries) {
      if (aRef.aStart.equals(range.aStart) && aRef.aEnd.equals(range.aEnd)) return nColor;
      if (nColor === original) originalUses++;
      if (nColor === preferred) preferredUses++;
    }
    if (originalUses === 1) return original;
    return preferredUses ? this.GetColorName(++this.indexColor) : preferred;
  }
}
