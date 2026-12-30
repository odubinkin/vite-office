/** @fileoverview Paste Special content and preset state from inscodlg.cxx and Common.xcs. */
import { InsCellCmd, InsertDeleteFlags as F, ScPasteFunc } from "../../../inc/global";

/** Original directions accepted by the Paste Special dialog. */
export type PasteCellShift =
  InsCellCmd.INS_NONE | InsCellCmd.INS_CELLSDOWN | InsCellCmd.INS_CELLSRIGHT;

/** Source widget sensitivity for the live clipboard and worksheet. */
export interface PasteCellShiftState {
  readonly down: boolean;
  readonly right: boolean;
}

/** The represented original Paste Special options. */
export interface ScInsertContentsState {
  readonly all: boolean;
  readonly flags: F;
  readonly skipEmpty: boolean;
  readonly transpose: boolean;
  readonly asLink: boolean;
  readonly operation: ScPasteFunc;
  readonly move: PasteCellShift;
}

/** The dialog returns its option state even when it is closed without pasting. */
export interface ScInsertContentsResponse {
  readonly accepted: boolean;
  readonly selection: ScInsertContentsState;
}

const values = (F.STRING | F.VALUE | F.DATETIME) as F;

/** Original registry defaults for the represented controls. */
export const defaultPasteSpecial: ScInsertContentsState = {
  all: false,
  flags: values,
  skipEmpty: false,
  transpose: false,
  asLink: false,
  operation: ScPasteFunc.NONE,
  move: InsCellCmd.INS_NONE,
};

/** Original preset labels and the options they replace. */
export const pasteSpecialPresets: readonly { label: string; selection: ScInsertContentsState }[] = [
  { label: "Values Only", selection: defaultPasteSpecial },
  { label: "Values & Formats", selection: { ...defaultPasteSpecial, flags: values | F.ATTRIB } },
  { label: "Formats Only", selection: { ...defaultPasteSpecial, flags: F.ATTRIB } },
  {
    label: "Transpose All",
    selection: {
      ...defaultPasteSpecial,
      all: true,
      flags: values | F.FORMULA | F.ATTRIB | F.NOTE,
      transpose: true,
    },
  },
];

/** Gets the native insertion mask from the active All or individual content checks. @param state - Current dialog options. @returns Insertion flags. */
export function GetInsContentsCmdBits(state: ScInsertContentsState): F {
  if (state.all) return state.asLink ? F.ALL : F.CONTENTS | F.ATTRIB;
  return state.flags & F.NOTE ? state.flags | F.ADDNOTES : state.flags;
}
