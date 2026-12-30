/** @fileoverview Browser bridge between the Calc format shell and the active cell edit shell. */
import type { CalcViewController } from "./calc-view-controller";
import { getCalcEditScriptType, getCalcSelectionScriptType } from "./calc-selection-script";
import { GetEditSelection } from "./calc-cell-input";
import {
  calcColorSlots,
  ScFormatShell,
  type CalcColorKind,
  type CalcCharacterFormat,
} from "../../source/ui/view/formatsh";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { SvxFontHeightItem } from "../../../editeng/inc/fhgtitem";
import { SvxFontItem } from "../../../editeng/inc/fontitem";
import { ATTR_FONT_HEIGHT } from "../../inc/scitems";
import {
  ChangeEditFontSize,
  GetEditFontColor,
  GetEditFontFamily,
  GetEditFontSize,
  SetEditFont,
  SetEditFontColor,
} from "../../source/ui/view/editsh.font";
import type { FontLineStyle } from "../../../tools/inc/fontenum";
import type { SvxOverlineItem } from "../../../editeng/source/items/textitem";
import type { SvxCrossedOutItem } from "../../../editeng/inc/crossedoutitem";
import {
  ExecuteEditEmphasis,
  GetEditEmphasis,
  GetEditUnderline,
  type ScEditSelection,
  type ScEditEmphasis,
} from "../../source/ui/view/editsh";

/** Reads real selected character state. @param format - Native operation. @param this - Active Calc controller. @returns Uniform state or mixed. */
export function GetCharacterState(
  this: CalcViewController,
  format: CalcCharacterFormat,
): boolean | undefined {
  const edit = GetEditSelection.call(this);
  if (!edit)
    return new ScFormatShell(this.viewData, this.shell).GetCharacterState(
      format,
      format === "underline" ? undefined : getCalcSelectionScriptType(this.viewData),
    );
  const script =
    format !== "underline" && !edit.input.GetEditEngine() ? getCalcEditScriptType(edit) : undefined;
  return GetEditEmphasis(edit, format, script);
}

/** Queries the native Overline state. @param this - Active Calc controller. @returns Active or mixed. */
export function GetOverlineState(this: CalcViewController): boolean | undefined {
  const edit = GetEditSelection.call(this);
  return edit
    ? GetEditEmphasis(edit, "overline")
    : new ScFormatShell(this.viewData, this.shell).GetOverlineState();
}

/** Routes overline to the owning edit or worksheet shell. @param item - Optional native argument. @param this - Active Calc controller. @returns Whether attributes changed. */
export function SetOverline(this: CalcViewController, item?: SvxOverlineItem): boolean {
  const edit = GetEditSelection.call(this);
  if (edit) return ApplyEditEmphasis.call(this, edit, "overline");
  const changed = new ScFormatShell(this.viewData, this.shell).SetOverline(item);
  this["Changed"]();
  return changed;
}

/** Reads actual native strikeout state. @param this - Active Calc controller. @returns Active or mixed. */
export function GetStrikeoutState(this: CalcViewController): boolean | undefined {
  const edit = GetEditSelection.call(this);
  return edit
    ? GetEditEmphasis(edit, "strikeout")
    : new ScFormatShell(this.viewData, this.shell).GetStrikeoutState();
}

/** Routes strikeout to the owning edit or worksheet shell. @param item - Complete native item. @param this - Active Calc controller. @returns Whether changed. */
export function SetStrikeout(this: CalcViewController, item?: SvxCrossedOutItem): boolean {
  const edit = GetEditSelection.call(this);
  if (edit) return ApplyEditEmphasis.call(this, edit, "strikeout");
  const changed = new ScFormatShell(this.viewData, this.shell).SetStrikeout(item);
  this["Changed"]();
  return changed;
}

/** Publishes the native selected line style. @param this - Active Calc controller. @returns Style or mixed. */
export function GetUnderlineStyle(this: CalcViewController): FontLineStyle | undefined {
  const edit = GetEditSelection.call(this);
  return edit
    ? GetEditUnderline(edit)
    : new ScFormatShell(this.viewData, this.shell).GetUnderlineStyle();
}

/** Routes the original underline variant to the owning shell. @param style - Requested line. @param this - Active Calc controller. @returns Changed. */
export function SetUnderlineStyle(
  this: CalcViewController,
  style: FontLineStyle.LINESTYLE_SINGLE | FontLineStyle.LINESTYLE_DOUBLE,
): boolean {
  const edit = GetEditSelection.call(this);
  if (edit) return ApplyEditEmphasis.call(this, edit, "underline", undefined, style);
  const changed = new ScFormatShell(this.viewData, this.shell).SetUnderlineStyle(style);
  this["Changed"]();
  return changed;
}

/** Routes the original character toggle to the owning shell. @param format - Native operation. @param enabled - Optional explicit value. @param this - Active Calc controller. @returns Changed. */
export function SetCharacterFormat(
  this: CalcViewController,
  format: CalcCharacterFormat,
  enabled?: boolean,
): boolean {
  const edit = GetEditSelection.call(this);
  if (edit) return ApplyEditEmphasis.call(this, edit, format, enabled);
  const changed = new ScFormatShell(this.viewData, this.shell).SetCharacterFormat(format, enabled);
  this["Changed"]();
  return changed;
}

/** Publishes edit-shell attribute changes without accepting the draft. @param edit - Live EditView context. @param type - Native emphasis. @param enabled - Explicit toggle state. @param line - Underline variant. @param this - Active Calc controller. @returns Whether the edit accepted the operation. */
function ApplyEditEmphasis(
  this: CalcViewController,
  edit: ScEditSelection,
  type: ScEditEmphasis,
  enabled?: boolean,
  line?: FontLineStyle,
): boolean {
  const applied = ExecuteEditEmphasis(edit, type, enabled, line);
  if (applied) this["Changed"]();
  return applied;
}

/** Reads the state from the active script-aware font command owner. @param this - View controller. @returns Uniform font family or mixed. */
export function GetFontFamily(this: CalcViewController): string | undefined {
  const edit = GetEditSelection.call(this);
  return edit
    ? GetEditFontFamily(edit, edit.input.GetEditEngine() ? undefined : getCalcEditScriptType(edit))
    : new ScFormatShell(this.viewData, this.shell).GetFontFamily(
        getCalcSelectionScriptType(this.viewData),
      );
}

/** Applies a native family item to the active edit or ordinary worksheet selection. @param this - View controller. @param font - Original toolbox item. @returns Whether the request succeeded. */
export function SetFontFamily(this: CalcViewController, font: SvxFontItem): boolean {
  if (!(font instanceof SvxFontItem)) throw new TypeError("CharFontName requires SvxFontItem");
  const edit = GetEditSelection.call(this);
  const changed = edit
    ? SetEditFont(edit, font)
    : new ScFormatShell(this.viewData, this.shell).SetFontFamily(
        font,
        getCalcSelectionScriptType(this.viewData),
      );
  if (changed) this["Changed"]();
  return changed;
}

/** Reports font height from the owning native shell. @param this - View controller. @returns Uniform point size or mixed. */
export function GetFontSize(this: CalcViewController): number | undefined {
  const edit = GetEditSelection.call(this);
  return edit
    ? GetEditFontSize(edit, edit.input.GetEditEngine() ? undefined : getCalcEditScriptType(edit))
    : new ScFormatShell(this.viewData, this.shell).GetFontSize(
        getCalcSelectionScriptType(this.viewData),
      );
}

/** Applies the native typed height to the active edit or worksheet selection. @param this - View controller. @param height - Actual source height item. @returns Whether the request succeeded. */
export function SetFontHeight(this: CalcViewController, height: SvxFontHeightItem): boolean {
  if (!(height instanceof SvxFontHeightItem))
    throw new TypeError("FontHeight requires SvxFontHeightItem");
  const edit = GetEditSelection.call(this);
  const changed = edit
    ? SetEditFont(edit, height)
    : new ScFormatShell(this.viewData, this.shell).SetFontHeight(height);
  if (changed) this["Changed"]();
  return changed;
}

/** Converts the browser point entry into the existing typed Calc request boundary. @param this - View controller. @param points - Font height in points. @returns Whether the request succeeded. */
export function SetFontSize(this: CalcViewController, points: number): boolean {
  ScFormatShell.ValidateFontSize(points);
  return SetFontHeight.call(this, new SvxFontHeightItem(points * 20, 100, ATTR_FONT_HEIGHT));
}

/** Runs the native size step from the active shell. @param this - View controller. @param grow - Step direction. @returns Whether the request was accepted. */
export function ChangeFontSize(this: CalcViewController, grow: boolean): boolean {
  const edit = GetEditSelection.call(this);
  const changed = edit
    ? ChangeEditFontSize(edit, grow)
    : new ScFormatShell(this.viewData, this.shell).ChangeFontSize(
        grow,
        getCalcSelectionScriptType(this.viewData),
      );
  if (changed) this["Changed"]();
  return changed;
}

/** Reads foreground or cell background state at the source toolbar boundary. @param this - View controller. @param kind - Toolbar color slot. @returns Uniform color item or mixed. */
export function GetColor(this: CalcViewController, kind: CalcColorKind): SvxColorItem | undefined {
  const edit = kind === "font" ? GetEditSelection.call(this) : null;
  return edit
    ? GetEditFontColor(edit)
    : new ScFormatShell(this.viewData, this.shell).GetColor(kind);
}

/** Routes the original foreground and cell-background slots. @param this - View controller. @param kind - Native color slot. @param color - Complete optional toolbox item. @returns Whether the request was accepted. */
export function SetColor(
  this: CalcViewController,
  kind: CalcColorKind,
  color?: SvxColorItem,
): boolean {
  if (color !== undefined && !(color instanceof SvxColorItem))
    throw new TypeError("Color requires SvxColorItem");
  const edit = kind === "font" ? GetEditSelection.call(this) : null;
  if (edit) {
    const recent = color ? undefined : this.shell.GetRecentColor(calcColorSlots.font);
    try {
      const complex = recent?.getComplexColor();
      const item =
        color ??
        (complex
          ? new SvxColorItem(complex.getFinalColor(), complex, calcColorSlots.font)
          : undefined);
      const changed = SetEditFontColor(edit, item);
      if (changed) this["Changed"]();
      return changed;
    } finally {
      recent?.Dispose();
    }
  }
  if (!this.Commit()) return false;
  const changed = new ScFormatShell(this.viewData, this.shell).SetColor(kind, color);
  this["Changed"]();
  return changed;
}
