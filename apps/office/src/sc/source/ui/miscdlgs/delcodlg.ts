/** @fileoverview Native Delete Contents checkbox state and selection flags. */
import { InsertDeleteFlags as F } from "../../../inc/global";

/** The original checkbox group from deletecontents.ui. */
export const deleteContentsChecks = [
  { id: "text", mnemonic: "T", label: "Text", flag: F.STRING },
  { id: "numbers", mnemonic: "N", label: "Numbers", flag: F.VALUE },
  { id: "datetime", mnemonic: "D", label: "Date & time", flag: F.DATETIME },
  { id: "formulas", mnemonic: "F", label: "Formulas", flag: F.FORMULA },
  { id: "comments", mnemonic: "C", label: "Comments", flag: F.NOTE },
  { id: "formats", mnemonic: "M", label: "Formats", flag: F.ATTRIB },
  { id: "objects", mnemonic: "O", label: "Objects", flag: F.OBJECTS },
] as const;

/** Independent master and individual choices retained by the original dialog. */
export interface ScDeleteContentsSelection {
  readonly all: boolean;
  readonly flags: F;
}

/** Port of the native dialog state retained after an accepted request. */
export class ScDeleteContentsDlg {
  private static previous: ScDeleteContentsSelection = {
    all: false,
    flags: F.DATETIME | F.STRING | F.NOTE | F.FORMULA | F.VALUE,
  };
  readonly initial: ScDeleteContentsSelection;

  /** Initializes the original checkboxes and removes Objects on protected sheets. @param objectsDisabled - Active sheet is protected. @returns Dialog model. */
  constructor(readonly objectsDisabled: boolean) {
    const { all, flags } = ScDeleteContentsDlg.previous;
    this.initial = { all, flags: objectsDisabled ? flags & ~F.OBJECTS : flags };
  }

  /** Remembers the accepted choices and resolves the native deletion mask. @param selection - Accepted checkbox values. @returns Selective mask or native ALL. */
  GetDelContentsCmdBits(selection: ScDeleteContentsSelection): F {
    ScDeleteContentsDlg.previous = selection;
    return selection.all ? F.ALL : selection.flags;
  }
}
