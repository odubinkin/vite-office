/** @fileoverview Browser bridge between the Calc format shell and the active cell edit shell. */
import type { CalcViewController } from "./calc-view-controller";
import { getCalcEditScriptType } from "./calc-selection-script";
import { GetEditSelection } from "./calc-cell-input";
import { ScFormatShell, type CalcCharacterFormat } from "../../source/ui/view/formatsh";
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
  if (!edit) return new ScFormatShell(this.viewData, this.shell).GetCharacterState(format);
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
