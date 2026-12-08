/** @fileoverview Calc edit shell character formatting state and attribute dispatch. */
import { ScRefFinder } from "../../core/tool/reffind";
import type { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import type { ESelection } from "../../../../editeng/inc/ESelection";
import { ToggleUnicodeCodepoint } from "../../../../i18nutil/source/utility/unicode";
import * as EE from "../../../../editeng/inc/eeitem";
import { SvxCrossedOutItem } from "../../../../editeng/inc/crossedoutitem";
import { SvxContourItem } from "../../../../editeng/inc/contouritem";
import {
  SvxOverlineItem,
  SvxPostureItem,
  SvxShadowedItem,
  SvxUnderlineItem,
  SvxWeightItem,
  type SvxTextLineItem,
} from "../../../../editeng/source/items/textitem";
import { SvxScriptSetItem } from "../../../../editeng/source/items/textitem.scriptset";
import { SvtScriptType } from "../../../../svl/inc/languageoptions";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import {
  FontItalic,
  FontLineStyle,
  FontStrikeout,
  FontWeight,
} from "../../../../tools/inc/fontenum";
import { ScGlobal } from "../../../inc/global";
import { SvxEscapement } from "../../../../editeng/inc/svxenum";
import type { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScInputHandler } from "../inc/inputhdl";

/** Reads superscript/subscript state from the current edit selection. @param input - Active Calc input handler. @param selection - Browser edit selection. @param mode - Queried writing position. @returns Checked state, or undefined without an active edit view. */
export function GetAttrState(
  input: ScInputHandler,
  selection: readonly [number, number],
  mode: SvxEscapement,
): boolean | undefined {
  if (!input.IsInputMode() || input.validityAlerts.GetSnapshot()) return undefined;
  return (input.GetEditEngine()?.GetEscapement(...selection) ?? SvxEscapement.Off) === mode;
}

/** Applies the original edit-shell position toggle to the current selection or insertion caret. @param input - Active Calc input handler. @param doc - Workbook. @param position - Editing cell. @param draft - Current browser text. @param selection - Edit selection. @param mode - Requested writing position. @returns Whether the edit action was applied. */
export function ExecuteAttr(
  input: ScInputHandler,
  doc: ScDocument,
  position: ScAddress,
  draft: string,
  selection: readonly [number, number],
  mode: SvxEscapement,
): boolean {
  const checked = GetAttrState(input, selection, mode);
  if (checked === undefined) return false;
  input
    .EnsureEditEngine(doc, position, draft)
    .SetEscapement(...selection, checked ? SvxEscapement.Off : mode);
  input.SetModified();
  return true;
}

/** Native character emphasis cases covered by the Calc edit shell. */
export type ScEditEmphasis = "bold" | "italic" | "underline" | "overline" | "strikeout";

/** Active cell edit and actual browser selection, shared with the input handler. */
export interface ScEditSelection {
  readonly input: ScInputHandler;
  readonly doc: ScDocument;
  readonly position: ScAddress;
  readonly draft: string;
  readonly selection: readonly [number, number];
}

const allScripts = SvtScriptType.LATIN | SvtScriptType.ASIAN | SvtScriptType.COMPLEX;
const slots = { bold: 10009, italic: 10008 } as const;

/** Reads effective edit attributes without changing the active text view. @param view - Active edit selection. @returns Owned attributes. */
export function GetEditAttribs(view: ScEditSelection): SfxItemSet {
  const existing = view.input.GetEditEngine();
  if (existing) return existing.GetAttribs(...view.selection);
  const items = new SfxItemSet(view.doc.GetEditEnginePool(), [[EE.EE_ITEMS_START, EE.EE_CHAR_END]]);
  view.doc.GetPattern(view.position)?.FillEditItemSet(items);
  return items;
}

/** Native EditEngine slots for character shadow and contour. */
export type ScEditTextEffect = typeof EE.EE_CHAR_SHADOW | typeof EE.EE_CHAR_OUTLINE;

/** Reads the original uniform or mixed boolean item for an active selection. @param view - Live edit selection. @param which - Original character Which ID. @returns Uniform value or mixed. */
export function GetEditTextEffect(
  view: ScEditSelection,
  which: ScEditTextEffect,
): boolean | undefined {
  const items = GetEditAttribs(view);
  try {
    if (items.GetItemState(which) === SfxItemState.INVALID) return undefined;
    return (items.Get(which) as SvxShadowedItem | SvxContourItem).GetValue();
  } finally {
    items.Dispose();
  }
}

/** Executes the original argument-free edit-shell toggle using the current or edit-pool default value. @param view - Live edit selection. @param which - Original character Which ID. @returns Whether the edit accepted the command. */
export function ToggleEditTextEffect(view: ScEditSelection, which: ScEditTextEffect): boolean {
  if (view.input.validityAlerts.GetSnapshot()) return false;
  const edit = view.input.EnsureEditEngine(view.doc, view.position, view.draft);
  const old = edit.GetAttribs(...view.selection);
  const items = edit.CreateItemSet();
  try {
    const enabled = !(old.Get(which) as SvxShadowedItem | SvxContourItem).GetValue();
    items.Put(
      which === EE.EE_CHAR_SHADOW
        ? new SvxShadowedItem(enabled, which)
        : new SvxContourItem(enabled, which),
      true,
    );
    edit.SetAttribs(...view.selection, items);
    view.input.SetModified();
    return true;
  } finally {
    old.Dispose();
    items.Dispose();
  }
}

/** Resets direct text formatting through the active EditEngine selection. @param view - Live edit selection. @returns Whether the edit accepted the command. */
export function ResetEditAttributes(view: ScEditSelection): boolean {
  if (view.input.validityAlerts.GetSnapshot()) return false;
  view.input.EnsureEditEngine(view.doc, view.position, view.draft).RemoveAttribs(...view.selection);
  view.input.SetModified();
  return true;
}

/** Resolves the original script-sensitive weight or posture toggle. @param items - Effective edit attributes. @param type - Original emphasis. @param script - Selected scripts. @returns Whether the formatting is on or mixed. */
function scriptEmphasis(
  items: SfxItemSet,
  type: "bold" | "italic",
  script: SvtScriptType,
): boolean | undefined {
  const item = SvxScriptSetItem.GetItemOfScript(slots[type], items, script);
  if (item instanceof SvxWeightItem) return item.GetWeight() > FontWeight.WEIGHT_NORMAL;
  if (item instanceof SvxPostureItem) return item.GetPosture() !== FontItalic.ITALIC_NONE;
  return undefined;
}

/** Queries underlying native line styles for all represented decoration commands. @param items - Actual edit attributes. @param type - Native decoration. @param defaults - Use the source default for invalid attributes when executing. @returns Line style or mixed. */
function lineEmphasis(
  items: SfxItemSet,
  type: "underline" | "overline" | "strikeout",
  defaults = false,
): number | undefined {
  const which =
    type === "underline"
      ? EE.EE_CHAR_UNDERLINE
      : type === "overline"
        ? EE.EE_CHAR_OVERLINE
        : EE.EE_CHAR_STRIKEOUT;
  if (!defaults && items.GetItemState(which) === SfxItemState.INVALID) return undefined;
  const item = items.Get(which);
  return item instanceof SvxCrossedOutItem
    ? item.GetStrikeout()
    : (item as SvxTextLineItem).GetLineStyle();
}

/** Reads the selection's original edit-shell emphasis state. @param view - Active edit selection. @param type - Native character operation. @param script - Script projection for unmaterialized browser input. @returns State or mixed. */
export function GetEditEmphasis(
  view: ScEditSelection,
  type: ScEditEmphasis,
  script?: SvtScriptType,
): boolean | undefined {
  if (type === "bold" && view.input.IsFormulaMode()) return undefined;
  const items = GetEditAttribs(view);
  try {
    if (type === "bold" || type === "italic") {
      const flags = view.input.GetEditEngine()?.GetItemScriptType(...view.selection) ?? script;
      return scriptEmphasis(items, type, flags || ScGlobal.GetDefaultScriptType());
    }
    const style = lineEmphasis(items, type);
    return style === undefined ? undefined : style !== 0;
  } finally {
    items.Dispose();
  }
}

/** Reads the native edit underline variant command group state. @param view - Active edit selection. @returns Style or mixed state. */
export function GetEditUnderline(view: ScEditSelection): FontLineStyle | undefined {
  const items = GetEditAttribs(view);
  try {
    return lineEmphasis(items, "underline") as FontLineStyle | undefined;
  } finally {
    items.Dispose();
  }
}

/** Executes an original character emphasis command on the active EditEngine selection. @param view - Active edit selection. @param type - Character command. @param enabled - Optional explicit browser toolbar state. @param line - Optional exact underline variant. @returns Whether the draft accepted the command. */
export function ExecuteEditEmphasis(
  view: ScEditSelection,
  type: ScEditEmphasis,
  enabled?: boolean,
  line?: FontLineStyle,
): boolean {
  if (view.input.validityAlerts.GetSnapshot()) return false;
  const edit = view.input.EnsureEditEngine(view.doc, view.position, view.draft);
  const old = edit.GetAttribs(...view.selection);
  const items = edit.CreateItemSet();
  try {
    if (type === "bold" || type === "italic") {
      const on = enabled ?? !scriptEmphasis(old, type, allScripts);
      const script = new SvxScriptSetItem(slots[type], items.GetPool());
      try {
        script.PutItemForScriptType(
          allScripts,
          type === "bold"
            ? new SvxWeightItem(
                on ? FontWeight.WEIGHT_BOLD : FontWeight.WEIGHT_NORMAL,
                EE.EE_CHAR_WEIGHT,
              )
            : new SvxPostureItem(
                on ? FontItalic.ITALIC_NORMAL : FontItalic.ITALIC_NONE,
                EE.EE_CHAR_ITALIC,
              ),
        );
        items.PutSet(script.GetItemSet(), false);
      } finally {
        script.GetItemSet().Dispose();
      }
    } else {
      const previous = lineEmphasis(old, type, true);
      const on = enabled ?? (line === undefined ? previous === 0 : previous !== line);
      const style = on ? (line ?? FontLineStyle.LINESTYLE_SINGLE) : FontLineStyle.LINESTYLE_NONE;
      if (type === "underline") items.Put(new SvxUnderlineItem(style, EE.EE_CHAR_UNDERLINE), true);
      else if (type === "overline")
        items.Put(new SvxOverlineItem(style, EE.EE_CHAR_OVERLINE), true);
      else
        items.Put(
          new SvxCrossedOutItem(
            on ? FontStrikeout.STRIKEOUT_SINGLE : FontStrikeout.STRIKEOUT_NONE,
            EE.EE_CHAR_STRIKEOUT,
          ),
          true,
        );
    }
    edit.SetAttribs(...view.selection, items);
    view.input.SetModified();
    return true;
  } finally {
    old.Dispose();
    items.Dispose();
  }
}

/** Applies SID_UNICODE_NOTATION_TOGGLE to both projections of the native edit draft. @param view - Active cell editor. @returns New draft and selected replacement. */
export function ExecuteUnicodeNotationToggle(
  view: ScEditSelection,
): readonly [string, readonly [number, number]] | null {
  if (view.input.validityAlerts.GetSnapshot()) return null;
  return view.input
    .EnsureEditEngine(view.doc, view.position, view.draft)
    .ReplaceWithUnicodeNotation(...view.selection, SelectUnicodeNotationReplacement);
}

/** Scans backward from the original paragraph-relative endpoint in the expanded text. @param input - Selected or complete edit text. @param selection - Native replacement selection, updated in place. @returns Glyphs or Unicode notation. */
function SelectUnicodeNotationReplacement(input: string, selection: ESelection): string {
  selection.end.nIndex = Math.max(selection.start.nIndex, selection.end.nIndex);
  let position = 0;
  while (position < input.length && position < selection.end.nIndex) {
    position += (input.codePointAt(position) ?? 0) > 0xffff ? 2 : 1;
    selection.end.nIndex = Math.max(position, selection.end.nIndex);
  }
  const toggle = new ToggleUnicodeCodepoint();
  while (position && toggle.AllowMoreInput(input.charCodeAt(position - 1))) position--;
  const replacement = toggle.ReplacementString();
  if (replacement) selection.start.nIndex = selection.end.nIndex - toggle.StringToReplace().length;
  return replacement;
}

/** Applies ScEditShell::ExecuteTrans to the shared native input engine. @param view - Current edit view. @param mode - Original mode. @returns Native draft and selection. */
export function ExecuteTransliteration(view: ScEditSelection, mode: TransliterationFlags) {
  return view.input
    .EnsureEditEngine(view.doc, view.position, view.draft)
    .TransliterateText(...view.selection, mode);
}

/** Toggles references at the editor's native UTF-16 selection. @param view - Current editor. @returns Draft and converted selection if a reference was found. */
export function ExecuteToggleRelative(
  view: ScEditSelection,
): readonly [string, readonly [number, number]] | undefined {
  const finder = new ScRefFinder(
    view.draft,
    view.position,
    view.doc,
    view.doc.GetAddressConvention(),
  );
  finder.ToggleRel(...view.selection);
  if (finder.GetFound()) return [finder.GetText(), [finder.GetSelStart(), finder.GetSelEnd()]];
  return undefined;
}
