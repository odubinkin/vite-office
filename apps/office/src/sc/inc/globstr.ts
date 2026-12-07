/** @fileoverview Pinned globstr.hrc style resource values at the existing English browser UI boundary. This is resource data,not a ScModule/gettext/locale service. */
export const scStyleNameResourcesEnglish = Object.freeze({
  STR_STYLENAME_HEADING: "Heading",
  STR_STYLENAME_HEADING_1: "Heading 1",
  STR_STYLENAME_HEADING_2: "Heading 2",
  STR_STYLENAME_TEXT: "Text",
  STR_STYLENAME_NOTE: "Note",
  STR_STYLENAME_FOOTNOTE: "Footnote",
  STR_STYLENAME_HYPERLINK: "Hyperlink",
  STR_STYLENAME_STATUS: "Status",
  STR_STYLENAME_GOOD: "Good",
  STR_STYLENAME_NEUTRAL: "Neutral",
  STR_STYLENAME_BAD: "Bad",
  STR_STYLENAME_WARNING: "Warning",
  STR_STYLENAME_ERROR: "Error",
  STR_STYLENAME_ACCENT: "Accent",
  STR_STYLENAME_ACCENT_1: "Accent 1",
  STR_STYLENAME_ACCENT_2: "Accent 2",
  STR_STYLENAME_ACCENT_3: "Accent 3",
  STR_STYLENAME_RESULT: "Result",
  STR_STYLENAME_STANDARD: "Default",
  STR_STYLENAME_RESULT1: "Result2",
  STR_PIVOT_STYLENAME_INNER: "Pivot Table Value",
  STR_PIVOT_STYLENAME_RESULT: "Pivot Table Result",
  STR_PIVOT_STYLENAME_CATEGORY: "Pivot Table Category",
  STR_PIVOT_STYLENAME_TITLE: "Pivot Table Title",
  STR_PIVOT_STYLENAME_FIELDNAME: "Pivot Table Field",
  STR_PIVOT_STYLENAME_TOP: "Pivot Table Corner",
  STR_STYLENAME_REPORT: "Report",
});
/** Actual resolved ScResId values borrowed at native style-name map construction sites. */
export type ScStyleNameResources = Readonly<
  Record<keyof typeof scStyleNameResourcesEnglish, string>
>;

/** Pinned resolved English paste/error resources at the same existing browser boundary;no gettext service is simulated. */
export const scPasteResourcesEnglish = Object.freeze({
  STR_MSSG_PASTEFROMCLIP_0: "Insert into multiple selection not possible",
  STR_PROTECTIONERR: "Protected cells can not be modified.",
  STR_MATRIXFRAGMENTERR: "You cannot change only part of an array.",
  STR_PASTE_FULL: "There is not enough space on the sheet to insert here.",
  STR_PASTE_ERROR: "The contents of the clipboard could not be pasted.",
  STR_PASTE_BIGGER:
    "The content of the clipboard is bigger than the range selected.\nDo you want to insert it anyway?",
});

/** Resolved original English merge command resources. */
export const scMergeResourcesEnglish = Object.freeze({
  STR_UNDO_MERGE: "Merge",
  STR_UNDO_REMERGE: "Split",
  STR_MSSG_MERGECELLS_0: "Cell merge not possible if cells already merged",
  STR_MSSG_MOVEBLOCKTO_0: "Cell merge not possible if cells already merged!",
  STR_NOMULTISELECT: "This function cannot be used with multiple selections.",
});

/** Resolved English message for the original worksheet reference conversion. */
export const STR_ERR_NOREF = "No cell references are found in the selected cells.";

/** Original quick-help text for the worksheet fill handle. */
export const scFillResourcesEnglish = Object.freeze({
  STR_QUICKHELP_DELETE: "Delete contents",
  STR_TIP_RESIZEMATRIX: "Array formula  %1 R × %2 C",
});

/** Original Goal Seek address, target and native question resource text. */
export const scGoalSeekResourcesEnglish = Object.freeze({
  STR_INVALIDFORM: "Undefined name as formula cell.",
  STR_INVALIDVAR: "Undefined name for variable cell.",
  STR_INVALIDVAL: "Invalid target value.",
  STR_NOFORMULA: "Formula cell must contain a formula.",
  STR_MSSG_SOLVE_0: "Goal Seek succeeded. Result: ",
  STR_MSSG_SOLVE_1: "\n\nInsert the result into the variable cell?",
  STR_MSSG_SOLVE_2: "Goal Seek failed.\n\n",
  STR_MSSG_SOLVE_3: "Insert the closest value (",
  STR_MSSG_SOLVE_4: ") into the variable cell anyway?",
});

/** Original Multiple Operations validation message resources. */
export const scTabOpResourcesEnglish = Object.freeze({
  STR_NOFORMULASPECIFIED: "No formula specified.",
  STR_NOCOLROW: "Neither row or column specified.",
  STR_WRONGFORMULA: "Undefined name or range.",
  STR_WRONGROWCOL: "Undefined name or wrong cell reference.",
  STR_NOCOLFORMULA: "Formulas don't form a column.",
  STR_NOROWFORMULA: "Formulas don't form a row.",
  STR_UNDO_TABOP: "Multiple operations",
});
