/** @fileoverview Consumed Calc hidden row/column entry of the native ColorConfig. */
import { Color } from "../../../tools/inc/color";

/** Original ColorConfig entry admitted by the worksheet hidden-indicator command. */
export enum ColorConfigEntry {
  CALCHIDDENROWCOL = 30,
}

/** Visibility and resolved color read by the grid layer. */
export interface ColorConfigValue {
  readonly bIsVisible: boolean;
  readonly nColor: Readonly<Color>;
}

/** Browser profile access to the consumed native color scheme entry. */
export interface ColorConfigProfile {
  GetColorValue(): { visible?: boolean; color?: number };
  SetColorVisibility(value: boolean): void;
}

/** Owns the application color configuration entry consumed by Calc. */
export class ColorConfig {
  protected visible: boolean;
  private readonly color: Color;

  /** Loads the active scheme with the original hidden row/column color and visibility. @param profile - Platform color profile. @returns Color configuration. */
  constructor(protected readonly profile?: ColorConfigProfile) {
    const value = profile?.GetColorValue();
    this.visible = value?.visible ?? false;
    this.color = new Color(value?.color ?? 0x2300dc);
  }

  /** Returns the resolved native application entry. @param entry - Consumed color scheme ID. @returns Visibility and color. */
  GetColorValue(entry: ColorConfigEntry.CALCHIDDENROWCOL): ColorConfigValue {
    void entry;
    return { bIsVisible: this.visible, nColor: this.color };
  }
}

/** Editable color configuration for the original indicator visibility command. */
export class EditableColorConfig extends ColorConfig {
  /** Commits the visibility component of the native color entry. @param entry - Consumed color entry. @param visible - Whether to show its overlay. @returns Nothing. */
  SetColorVisibility(entry: ColorConfigEntry.CALCHIDDENROWCOL, visible: boolean): void {
    void entry;
    if (this.visible === visible) return;
    this.visible = visible;
    this.profile?.SetColorVisibility(visible);
  }
}
