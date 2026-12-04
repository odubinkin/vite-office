/** @fileoverview Source Calc Paste Special shift sensitivity from ScCellShell. */
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../../sfx2/source/view/frame";
import { FN_PARAM_1, FN_PARAM_2 } from "../../../../sfx2/source/doc/objserv";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt16Item, SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { InsCellCmd, InsertDeleteFlags as F, ScPasteFunc } from "../../../inc/global";
import { IsClipboardPasteMask } from "../../../inc/clipcontext";
import { ReadCellStringArgument } from "./cellsh1";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScMarkType, type ScViewData } from "../inc/viewdata";
import type { PasteCellShift, PasteCellShiftState } from "../miscdlgs/inscodlg";

/** Reads the original destination geometry and capacity of each shift direction. @param data - Active worksheet. @param clip - Owned clipboard. @returns Native Down and Right sensitivity. */
export function GetPasteSpecialShiftState(data: ScViewData, clip: ScDocument): PasteCellShiftState {
  const doc = data.GetDocument();
  if (doc.GetChangeTrack()) return { down: false, right: false };
  const tab = data.CurrentTabForData();
  if (!data.GetMarkData().GetTableSelect(tab)) return { down: true, right: true };
  const destination = new ScRange();
  if (
    data.GetSimpleArea(destination) !== ScMarkType.SC_MARK_SIMPLE ||
    destination.aStart.Tab() !== destination.aEnd.Tab()
  )
    destination.assign(new ScRange(data.GetCurX(), data.GetCurY(), tab));
  const clipCol: [number] = [0],
    clipRow: [number] = [0];
  const sizeCol: [number] = [0],
    sizeRow: [number] = [0];
  clip.GetClipStart(clipCol, clipRow);
  clip.GetClipArea(sizeCol, sizeRow, true);
  const source = new ScRange(
    clipCol[0],
    clipRow[0],
    destination.aStart.Tab(),
    clipCol[0] + sizeCol[0],
    clipRow[0] + sizeRow[0],
    destination.aStart.Tab(),
  );
  const [col, row, destTab, right, bottom] = destination.GetVars();
  const width = Math.max(sizeCol[0], right - col);
  const height = Math.max(sizeRow[0], bottom - row);
  destination.aEnd.SetCol(col + width);
  destination.aEnd.SetRow(row + height);
  if (clip.GetClipParam().mbCutMode && source.Intersects(destination))
    return { down: false, right: false };
  return {
    down: doc.IsBlockEmpty(col, doc.MaxRow() - height, col + width, doc.MaxRow(), destTab),
    right: doc.IsBlockEmpty(doc.MaxCol() - width, row, doc.MaxCol(), row + height, destTab),
  };
}

/** Original Insert Contents slot. */
export const FID_INS_CELL_CONTENTS = 26265;

const FN_PARAM_3 = FN_PARAM_2 + 1;
const FN_PARAM_4 = FN_PARAM_3 + 1;
const FN_PARAM_5 = FN_PARAM_4 + 1;

const pasteFlags: Readonly<Record<string, F>> = {
  S: F.STRING,
  V: F.VALUE,
  D: F.DATETIME,
  F: F.FORMULA,
  N: F.NOTE,
  T: F.ATTRIB,
};

/** Decodes native cell-shell Flags. @param text - Flag letters. @returns Content and attribute mask. */
export function FlagsFromString(text: string): F {
  const input = text.toUpperCase();
  if (input.includes("A")) return F.ALL;
  let flags = F.NONE;
  for (const code of input) flags |= pasteFlags[code] ?? F.NONE;
  return flags;
}

/** Encodes the native cell-shell Flags record. @param flags - Selection bits. @returns Native flag string. */
export function FlagsToString(flags: F): string {
  if (flags === F.ALL) return "A";
  return Object.entries(pasteFlags)
    .filter(
      /** Selects enabled native options. @param entry - Native letter and mask. @returns Whether selected. */
      ([, flag]) => flags & flag,
    )
    .map(
      /** Projects a native option into its recording letter. @param entry - Native letter and mask. @returns Recording letter. */
      ([code]) => code,
    )
    .join("");
}

/** Resolves a typed scalar item or its named UNO transport equivalent. @param request - Original Sfx request. @param which - Original Which identifier. @param name - SDI parameter name. @returns Native value when present. */
function GetPasteArgument(request: SfxRequest, which: number, name: string): unknown {
  for (const item of request.GetArgs()) {
    if (
      item.Which() === which &&
      (item instanceof SfxBoolItem || item instanceof SfxUInt16Item || item instanceof SfxInt16Item)
    )
      return item.GetValue();
    if (item instanceof SfxUnoAnyItem) {
      const payload = item.GetValue();
      if (payload && typeof payload === "object" && name in payload)
        return (payload as Record<string, unknown>)[name];
    }
  }
}

/** Converts the named URL integer form to the same value returned by a typed item. @param value - Native or URL argument. @returns Integer value, if supplied. */
function AsPasteInteger(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isInteger(value)) return value;
  if (typeof value === "string" && /^[+-]?\d+$/u.test(value)) return Number(value);
}

/** Checks the boolean value in the native item or named URL argument. @param value - Native or URL argument. @returns Whether enabled. */
function AsPasteBoolean(value: unknown): boolean {
  return value === true || value === "true";
}

/** Reads the original typed Insert Contents flags, options and structural mode. @param request - Original Sfx request. @returns Admitted source arguments. */
export function GetInsertContentsOptions(request: SfxRequest):
  | Readonly<{
      flags: F;
      operation: ScPasteFunc;
      skipEmpty: boolean;
      transpose: boolean;
      asLink: boolean;
      move: PasteCellShift;
    }>
  | undefined {
  const text = ReadCellStringArgument(request, FID_INS_CELL_CONTENTS, "Flags") ?? "A";
  const asLink = AsPasteBoolean(GetPasteArgument(request, FN_PARAM_4, "AsLink"));
  const parsed = FlagsFromString(text);
  const flags = parsed === F.ALL && !asLink ? F.CONTENTS | F.ATTRIB : parsed;
  if (!IsClipboardPasteMask(flags) && !(asLink && flags === F.ALL)) return;
  const move =
    AsPasteInteger(GetPasteArgument(request, FN_PARAM_5, "MoveMode")) ?? InsCellCmd.INS_NONE;
  if (
    move !== InsCellCmd.INS_NONE &&
    move !== InsCellCmd.INS_CELLSDOWN &&
    move !== InsCellCmd.INS_CELLSRIGHT
  )
    return;
  const operation = AsPasteInteger(GetPasteArgument(request, FN_PARAM_1, "FormulaCommand"));
  return {
    flags,
    operation:
      typeof operation === "number" && operation >= ScPasteFunc.NONE && operation <= ScPasteFunc.DIV
        ? operation
        : ScPasteFunc.NONE,
    skipEmpty: AsPasteBoolean(GetPasteArgument(request, FN_PARAM_2, "SkipEmptyCells")),
    transpose: AsPasteBoolean(GetPasteArgument(request, FN_PARAM_3, "Transpose")),
    asLink,
    move,
  };
}
