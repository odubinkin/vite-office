/** @fileoverview Calc ScEditShell font, height and character foreground commands. */
import { SvxColorItem } from "../../../../editeng/inc/colritem";
import { EE_CHAR_COLOR, EE_CHAR_FONTHEIGHT } from "../../../../editeng/inc/eeitem";
import { SvxFontHeightItem } from "../../../../editeng/inc/fhgtitem";
import type { SvxFontItem } from "../../../../editeng/inc/fontitem";
import { SvxScriptSetItem } from "../../../../editeng/source/items/textitem.scriptset";
import { SvtScriptType } from "../../../../svl/inc/languageoptions";
import { SfxItemState } from "../../../../svl/source/items/itemset";
import { MapUnit } from "../../../../tools/inc/mapunit";
import { LogicToLogic } from "../../../../vcl/source/outdev/map";
import { ScGlobal } from "../../../inc/global";
import { GetEditAttribs, type ScEditSelection } from "./editsh";

const fontSlot = 10007;
const heightSlot = 10015;
const allScripts = SvtScriptType.LATIN | SvtScriptType.ASIAN | SvtScriptType.COMPLEX;

/** Resolves the native selected script mask, with the browser plain-draft fallback. @param view - Active edit selection. @param script - Script flags for unmaterialized input. @returns Source script mask. */
function selectedScript(view: ScEditSelection, script?: SvtScriptType): SvtScriptType {
  return (
    (view.input.GetEditEngine()?.GetItemScriptType(...view.selection) ?? script) ||
    ScGlobal.GetDefaultScriptType()
  );
}

/** Reads edit-shell family state for the native selected scripts. @param view - Actual edit selection. @param script - Script flags for unmaterialized input. @returns Uniform family or mixed. */
export function GetEditFontFamily(
  view: ScEditSelection,
  script?: SvtScriptType,
): string | undefined {
  const items = GetEditAttribs(view);
  try {
    return (
      SvxScriptSetItem.GetItemOfScript(fontSlot, items, selectedScript(view, script)) as
        SvxFontItem | undefined
    )?.GetFamilyName();
  } finally {
    items.Dispose();
  }
}

/** Reads original height through the edit pool's metric. @param view - Actual edit selection. @param script - Script flags for unmaterialized input. @returns Uniform point height or mixed. */
export function GetEditFontSize(view: ScEditSelection, script?: SvtScriptType): number | undefined {
  const items = GetEditAttribs(view);
  try {
    const item = SvxScriptSetItem.GetItemOfScript(heightSlot, items, selectedScript(view, script));
    if (!(item instanceof SvxFontHeightItem)) return undefined;
    return (
      Number(
        LogicToLogic(
          BigInt(item.GetHeight()) * 10n,
          items.GetPool().GetMetric(item.Which()),
          MapUnit.MapPoint,
        ),
      ) / 10
    );
  } finally {
    items.Dispose();
  }
}

/** Applies the original script-set rules for family and absolute font height. @param view - Actual edit selection. @param item - Complete native toolbox value with twip height for Calc. @returns Whether the edit accepted the command. */
export function SetEditFont(view: ScEditSelection, item: SvxFontItem | SvxFontHeightItem): boolean {
  if (view.input.validityAlerts.GetSnapshot()) return false;
  const engine = view.input.EnsureEditEngine(view.doc, view.position, view.draft);
  const pool = view.doc.GetEditEnginePool();
  const height = item instanceof SvxFontHeightItem;
  const output = new SvxScriptSetItem(height ? heightSlot : fontSlot, pool);
  try {
    if (height) {
      const units = pool.GetMetric(EE_CHAR_FONTHEIGHT);
      const native = new SvxFontHeightItem(
        Number(BigInt.asUintN(32, LogicToLogic(BigInt(item.GetHeight()), MapUnit.MapTwip, units))),
        100,
        EE_CHAR_FONTHEIGHT,
      );
      native.SetProp(item.GetProp(), item.GetPropUnit());
      output.PutItemForScriptType(allScripts, native);
    } else output.PutItemForScriptType(selectedScript(view), item);
    engine.SetAttribs(...view.selection, output.GetItemSet());
    view.input.SetModified();
    return true;
  } finally {
    output.GetItemSet().Dispose();
  }
}

/** Runs the original EditView grow/shrink operation. @param view - Actual edit selection. @param grow - Increment direction. @returns Whether the command reached the active edit view. */
export function ChangeEditFontSize(view: ScEditSelection, grow: boolean): boolean {
  if (view.input.validityAlerts.GetSnapshot()) return false;
  view.input
    .EnsureEditEngine(view.doc, view.position, view.draft)
    .ChangeFontSize(...view.selection, grow);
  view.input.SetModified();
  return true;
}

/** Reads uniform native foreground item state. @param view - Actual edit selection. @returns Owned color item or mixed. */
export function GetEditFontColor(view: ScEditSelection): SvxColorItem | undefined {
  const items = GetEditAttribs(view);
  try {
    return items.GetItemState(EE_CHAR_COLOR) === SfxItemState.INVALID
      ? undefined
      : (items.Get(EE_CHAR_COLOR) as SvxColorItem).Clone();
  } finally {
    items.Dispose();
  }
}

/** Applies a resolved explicit or recent foreground item. @param view - Actual edit selection. @param item - Color from the native slot or absent recent value. @returns Whether the command reached the edit view. */
export function SetEditFontColor(view: ScEditSelection, item?: SvxColorItem): boolean {
  if (view.input.validityAlerts.GetSnapshot()) return false;
  if (item) {
    const engine = view.input.EnsureEditEngine(view.doc, view.position, view.draft);
    const items = engine.CreateItemSet();
    try {
      items.PutAsTargetWhich(item, EE_CHAR_COLOR);
      engine.SetAttribs(...view.selection, items);
    } finally {
      items.Dispose();
    }
  }
  view.input.SetModified();
  return true;
}
