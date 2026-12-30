/** @fileoverview Native Delete Contents checkbox state and selection flags. */
import { InsertDeleteFlags as F } from "../../../inc/global";

/** The original checkbox group from deletecontents.ui. */
export const deleteContentsChecks = [
  {
    id: "text",
    description: "Deletes text only. Formats, formulas, numbers and dates are not affected.",
    mnemonic: "T",
    label: "Text",
    flag: F.STRING,
  },
  {
    id: "numbers",
    description: "Deletes numbers only. Formats and formulas remain unchanged.",
    mnemonic: "N",
    label: "Numbers",
    flag: F.VALUE,
  },
  {
    id: "datetime",
    description:
      "Deletes date and time values. Formats, text, numbers and formulas remain unchanged.",
    mnemonic: "D",
    label: "Date & time",
    flag: F.DATETIME,
  },
  {
    id: "formulas",
    description: "Deletes formulas. Text, numbers, formats, dates and times remain unchanged.",
    mnemonic: "F",
    label: "Formulas",
    flag: F.FORMULA,
  },
  {
    id: "comments",
    description: "Deletes comments added to cells. All other elements remain unchanged.",
    mnemonic: "C",
    label: "Comments",
    flag: F.NOTE,
  },
  {
    id: "formats",
    description: "Deletes format attributes applied to cells. All cell content remains unchanged.",
    mnemonic: "M",
    label: "Formats",
    flag: F.ATTRIB,
  },
  {
    id: "objects",
    description: "Deletes objects. All cell content remains unchanged.",
    mnemonic: "O",
    label: "Objects",
    flag: F.OBJECTS,
  },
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
