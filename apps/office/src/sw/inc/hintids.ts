/**
 * @fileoverview Declares the bounded Writer WhichIds used by the TypeScript core, matching pinned `sw/inc/hintids.hxx` numeric identities.
 */
import {
  XATTR_FILLSTYLE,
  XATTR_FILLCOLOR,
  XATTR_FILLTRANSPARENCE,
  XATTR_FILLUSESLIDEBACKGROUND,
} from "../../svx/inc/xdef";

import { XATTR_END, XATTR_START } from "../../svx/inc/xdef";

/** First Writer character-format WhichId. */
export const RES_CHRATR_BEGIN = 1 as const;

/** Automatic or explicit character color, `RES_CHRATR_BEGIN + 2`. */
export const RES_CHRATR_COLOR = 3 as const;

/** Native crossed-out decoration, RES_CHRATR_BEGIN +4. */
export const RES_CHRATR_CROSSEDOUT = 5 as const;

/** Original text escapement, RES_CHRATR_BEGIN +5. */
export const RES_CHRATR_ESCAPEMENT = 6 as const;

/** Western font family, `RES_CHRATR_BEGIN + 6`. */
export const RES_CHRATR_FONT = 7 as const;

/** Western font height in twips, `RES_CHRATR_BEGIN + 7`. */
export const RES_CHRATR_FONTSIZE = 8 as const;
/** Original western language identity, RES_CHRATR_BEGIN +9. */
export const RES_CHRATR_LANGUAGE = 10 as const;
/** Original Asian language identity, RES_CHRATR_BEGIN +23. */
export const RES_CHRATR_CJK_LANGUAGE = 24 as const;
/** Original complex language identity, RES_CHRATR_BEGIN +28. */
export const RES_CHRATR_CTL_LANGUAGE = 29 as const;

/** Western font posture, `RES_CHRATR_BEGIN + 10`. */
export const RES_CHRATR_POSTURE = 11 as const;

/** Character underline, `RES_CHRATR_BEGIN + 13`. */
export const RES_CHRATR_UNDERLINE = 14 as const;

/** Western font weight, `RES_CHRATR_BEGIN + 14`. */
export const RES_CHRATR_WEIGHT = 15 as const;

/** Original word-only line decorations, RES_CHRATR_BEGIN +15. */
export const RES_CHRATR_WORDLINEMODE = 16 as const;
/** Original automatic pair kerning, RES_CHRATR_BEGIN +16. */
export const RES_CHRATR_AUTOKERN = 17 as const;

/** Original no-hyphen character WhichId. */
export const RES_CHRATR_NOHYPHEN = 19 as const;

/** CJK font posture, `RES_CHRATR_BEGIN + 24`. */
export const RES_CHRATR_CJK_POSTURE = 25 as const;

/** CJK font family, `RES_CHRATR_BEGIN + 21`. */
export const RES_CHRATR_CJK_FONT = 22 as const;

/** CJK font height in twips, `RES_CHRATR_BEGIN + 22`. */
export const RES_CHRATR_CJK_FONTSIZE = 23 as const;

/** CJK font weight, `RES_CHRATR_BEGIN + 25`. */
export const RES_CHRATR_CJK_WEIGHT = 26 as const;

/** Complex-text font posture, `RES_CHRATR_BEGIN + 29`. */
export const RES_CHRATR_CTL_POSTURE = 30 as const;

/** Complex-text font family, `RES_CHRATR_BEGIN + 26`. */
export const RES_CHRATR_CTL_FONT = 27 as const;

/** Complex-text font height in twips, `RES_CHRATR_BEGIN + 27`. */
export const RES_CHRATR_CTL_FONTSIZE = 28 as const;

/** Complex-text font weight, `RES_CHRATR_BEGIN + 30`. */
export const RES_CHRATR_CTL_WEIGHT = 31 as const;

/** Character highlight/background, `RES_CHRATR_BEGIN + 41`. */
export const RES_CHRATR_HIGHLIGHT = 42 as const;
/** Script classification hint, `RES_CHRATR_BEGIN + 45`. */
export const RES_CHRATR_SCRIPT_HINT = 46 as const;

/** Original character identity, RES_CHRATR_BEGIN +0. */
export const RES_CHRATR_CASEMAP = 1 as const;
/** Original character identity, RES_CHRATR_BEGIN +1. */
export const RES_CHRATR_CHARSETCOLOR = 2 as const;
/** Original character identity, RES_CHRATR_BEGIN +3. */
export const RES_CHRATR_CONTOUR = 4 as const;
/** Original character identity, RES_CHRATR_BEGIN +8. */
export const RES_CHRATR_KERNING = 9 as const;
/** Original character identity, RES_CHRATR_BEGIN +11. */
export const RES_CHRATR_UNUSED1 = 12 as const;
/** Original character identity, RES_CHRATR_BEGIN +12. */
export const RES_CHRATR_SHADOWED = 13 as const;
/** Original character identity, RES_CHRATR_BEGIN +17. */
export const RES_CHRATR_BLINK = 18 as const;
/** Original character identity, RES_CHRATR_BEGIN +19. */
export const RES_CHRATR_UNUSED2 = 20 as const;
/** Original character identity, RES_CHRATR_BEGIN +20. */
export const RES_CHRATR_BACKGROUND = 21 as const;
/** Original character identity, RES_CHRATR_BEGIN +31. */
export const RES_CHRATR_ROTATE = 32 as const;
/** Original character identity, RES_CHRATR_BEGIN +32. */
export const RES_CHRATR_EMPHASIS_MARK = 33 as const;
/** Original character identity, RES_CHRATR_BEGIN +33. */
export const RES_CHRATR_TWO_LINES = 34 as const;
/** Original character identity, RES_CHRATR_BEGIN +34. */
export const RES_CHRATR_SCALEW = 35 as const;
/** Original character identity, RES_CHRATR_BEGIN +35. */
export const RES_CHRATR_RELIEF = 36 as const;
/** Original character identity, RES_CHRATR_BEGIN +36. */
export const RES_CHRATR_HIDDEN = 37 as const;
/** Original character identity, RES_CHRATR_BEGIN +37. */
export const RES_CHRATR_OVERLINE = 38 as const;
/** Original character identity, RES_CHRATR_BEGIN +38. */
export const RES_CHRATR_RSID = 39 as const;
/** Original character identity, RES_CHRATR_BEGIN +39. */
export const RES_CHRATR_BOX = 40 as const;
/** Original character identity, RES_CHRATR_BEGIN +40. */
export const RES_CHRATR_SHADOW = 41 as const;
/** Original character identity, RES_CHRATR_BEGIN +42. */
export const RES_CHRATR_GRABBAG = 43 as const;
/** Original character identity, RES_CHRATR_BEGIN +43. */
export const RES_CHRATR_BIDIRTL = 44 as const;
/** Original character identity, RES_CHRATR_BEGIN +44. */
export const RES_CHRATR_UNUSED3 = 45 as const;
/** Original character identity, RES_CHRATR_BEGIN +46. */
export const RES_CHRATR_OPTICAL_SIZING = 47 as const;
/** Original character identity, RES_CHRATR_BEGIN +47. */
export const RES_CHRATR_FONT_VARIATIONS = 48 as const;

/** First WhichId after Writer character-format items. */
export const RES_CHRATR_END = 49 as const;

/** Reference mark attribute, `RES_TXTATR_WITHEND_BEGIN`. */
export const RES_TXTATR_REFMARK = 49 as const;

/** Original non-shareable contents, user or alphabetical index hint. */
export const RES_TXTATR_TOXMARK = 50 as const;

/** Ranged text auto-format attribute, `RES_TXTATR_WITHEND_BEGIN + 4`. */
export const RES_TXTATR_AUTOFMT = 53 as const;

/** Ranged internet-format attribute, `RES_TXTATR_WITHEND_BEGIN + 5`. */
export const RES_TXTATR_INETFMT = 54 as const;

/** Native ranged character-style reference. */
export const RES_TXTATR_CHARFMT = 55 as const;

/** Original Writer phonetic annotation range. */
export const RES_TXTATR_CJK_RUBY = 56 as const;

/** Exclusive upper bound for native ranged text attributes. */
export const RES_TXTATR_WITHEND_END = 60 as const;

/** Original point attribute for an ordinary text field. */
export const RES_TXTATR_FIELD = 60 as const;

/** Point text attribute attached to an as-character fly. */
export const RES_TXTATR_FLYCNT = 61 as const;
/** Original point text identity for an annotation field. */
export const RES_TXTATR_ANNOTATION = 63 as const;
/** Original point attribute carrying the text-wrapping restart location of an LF. */
export const RES_TXTATR_LINEBREAK = 64 as const;
/** Original marker for a line-break text attribute. */
export const CH_TXTATR_NEWLINE = "\n";

/** Original word-breaking marker for a text attribute without literal text. */
export const CH_TXTATR_BREAKWORD = "\u0001";

/** Original marker for a text attribute that does not break a word. */
export const CH_TXTATR_INWORD = "\ufff9";

/** Original embedded input field delimiters. */
export const CH_TXT_ATR_INPUTFIELDSTART = "\u0004";
export const CH_TXT_ATR_INPUTFIELDEND = "\u0005";
/** Original form element and field marker characters. */
export const CH_TXT_ATR_FORMELEMENT = "\u0006";
export const CH_TXT_ATR_FIELDSTART = "\u0007";
export const CH_TXT_ATR_FIELDSEP = "\u0003";
export const CH_TXT_ATR_FIELDEND = "\u0008";
/** Native zero-width placeholder for a structural redline with no text. */
export const CH_TXT_TRACKED_DUMMY_CHAR = "\u200d";

/** Paragraph adjustment item, `RES_PARATR_BEGIN + 1`. */
export const RES_PARATR_ADJUST = 67 as const;

/** Paragraph split permission, matching pinned `RES_PARATR_SPLIT`. */
export const RES_PARATR_SPLIT = 68 as const;

/** Minimum lines before a paragraph split, matching pinned `RES_PARATR_ORPHANS`. */
export const RES_PARATR_ORPHANS = 69 as const;

/** Minimum lines after a paragraph split, matching pinned `RES_PARATR_WIDOWS`. */
export const RES_PARATR_WIDOWS = 70 as const;

/** Paragraph tab-stop collection, `RES_PARATR_BEGIN + 5`. */
export const RES_PARATR_TABSTOP = 71 as const;

/** Proportional paragraph line spacing, `RES_PARATR_BEGIN`. */
export const RES_PARATR_LINESPACING = 66 as const;

/** Paragraph hyphenation item, matching pinned RES_PARATR_BEGIN + 6. */
export const RES_PARATR_HYPHENZONE = 72 as const;

/** Paragraph page line-spacing participation, matching pinned RES_PARATR_BEGIN + 8. */
export const RES_PARATR_REGISTER = 74 as const;

/** Paragraph numbering-rule name, `RES_PARATR_BEGIN + 9`. */
export const RES_PARATR_NUMRULE = 75 as const;

/** Automatic spacing between Asian and non-Asian text, `RES_PARATR_BEGIN + 10`. */
export const RES_PARATR_SCRIPTSPACE = 76 as const;

/** Hanging punctuation at line end, `RES_PARATR_BEGIN + 11`. */
export const RES_PARATR_HANGINGPUNCTUATION = 77 as const;

/** Forbidden characters at line boundaries, `RES_PARATR_BEGIN + 12`. */
export const RES_PARATR_FORBIDDEN_RULES = 78 as const;

/** Vertical alignment of the text in a paragraph, RES_PARATR_BEGIN + 13. */
export const RES_PARATR_VERTALIGN = 79 as const;

/** Original paragraph snap-to-grid flag, RES_PARATR_BEGIN + 14. */
export const RES_PARATR_SNAPTOGRID = 80 as const;

/** Original automatic paragraph writing mode flag, RES_PARATR_BEGIN + 17. */
export const RES_PARATR_AUTOFRAMEDIR = 83 as const;

/** Paragraph outline level, matching pinned RES_PARATR_BEGIN + 16. */
export const RES_PARATR_OUTLINELEVEL = 82 as const;
/** Original paragraph interoperability bag. */
export const RES_PARATR_GRABBAG = 85 as const;

/** Whether adjacent paragraph borders connect, matching RES_PARATR_BEGIN + 15. */
export const RES_PARATR_CONNECT_BORDER = 81 as const;

/** Paragraph list identity, first item after regular paragraph attributes. */
export const RES_PARATR_LIST_ID = 86 as const;

/** Paragraph list level. */
export const RES_PARATR_LIST_LEVEL = 87 as const;

/** Paragraph list restart flag. */
export const RES_PARATR_LIST_ISRESTART = 88 as const;

/** Paragraph explicit list restart value. */
export const RES_PARATR_LIST_RESTARTVALUE = 89 as const;

/** Paragraph counted-in-list flag. */
export const RES_PARATR_LIST_ISCOUNTED = 90 as const;
/** Native paragraph-marker/list automatic style handle. */
export const RES_PARATR_LIST_AUTOFMT = 91 as const;

/** Original frame fill order, RES_FRMATR_BEGIN +0. */
export const RES_FILL_ORDER = 92 as const;

/** Native frame-size item, RES_FRMATR_BEGIN + 1. */
export const RES_FRM_SIZE = 93 as const;

/** Original frame wrap item, RES_FRMATR_BEGIN +19. */
export const RES_SURROUND = 111 as const;
/** Original owning anchor item, RES_FRMATR_BEGIN +22. */
export const RES_ANCHOR = 114 as const;

/** Vertical frame orientation, RES_FRMATR_BEGIN + 20. */
export const RES_VERT_ORIENT = 112 as const;

/** Native horizontal frame orientation, RES_FRMATR_BEGIN +21. */
export const RES_HORI_ORIENT = 113 as const;

/** Native paragraph/frame brush, RES_FRMATR_BEGIN + 23. */
export const RES_BACKGROUND = 115 as const;

/** Native four-sided box item, RES_FRMATR_BEGIN + 24. */
export const RES_BOX = 116 as const;
/** Native paragraph and page shadow, RES_FRMATR_BEGIN + 25. */
export const RES_SHADOW = 117 as const;
/** Original page text grid, RES_FRMATR_BEGIN +33. */
export const RES_TEXTGRID = 125 as const;

/** Original binding direction item, RES_FRMATR_BEGIN + 51. */
export const RES_RTL_GUTTER = 143 as const;

/** Direct paragraph text-left margin, matching `RES_MARGIN_TEXTLEFT`. */
export const RES_MARGIN_TEXTLEFT = 96 as const;

/** First-line paragraph indent, matching `RES_MARGIN_FIRSTLINE`. */
export const RES_MARGIN_FIRSTLINE = 95 as const;

/** Right paragraph margin, matching `RES_MARGIN_RIGHT`. */
export const RES_MARGIN_RIGHT = 97 as const;

/** Original frame left/right spacing, matching RES_LR_SPACE. */
export const RES_LR_SPACE = 101 as const;

/** Upper/lower paragraph spacing, matching `RES_UL_SPACE`. */
export const RES_UL_SPACE = 102 as const;

/** Paragraph page descriptor and number offset, matching pinned `RES_PAGEDESC`. */
export const RES_PAGEDESC = 103 as const;

/** Page or column break mode, matching pinned `RES_BREAK`. */
export const RES_BREAK = 104 as const;

/** Keep paragraph with the following paragraph, matching `RES_KEEP`. */
export const RES_KEEP = 120 as const;

/** Paragraph line-number participation, matching `RES_LINENUMBER`. */
export const RES_LINENUMBER = 126 as const;

/** Native frame/paragraph direction, RES_FRMATR_BEGIN +38. */
export const RES_FRAMEDIR = 130 as const;
/** Original header/footer dynamic spacing item. */
export const RES_HEADER_FOOTER_EAT_SPACING = 131 as const;

/** Table adjacent-border merging, RES_FRMATR_BEGIN + 43. */
export const RES_COLLAPSING_BORDERS = 135 as const;

/** Native table split attribute, RES_FRMATR_BEGIN +31. */
export const RES_LAYOUT_SPLIT = 123 as const;
/** Native row split attribute, RES_FRMATR_BEGIN +40. */
export const RES_ROW_SPLIT = 132 as const;
/** Native splittable fly item, RES_FRMATR_BEGIN +41. */
export const RES_FLY_SPLIT = 133 as const;
/** Native frame containment item, RES_FRMATR_BEGIN +42. */
export const RES_FOLLOW_TEXT_FLOW = 134 as const;
/** Native wrap influence and overlap item, RES_FRMATR_BEGIN +44. */
export const RES_WRAP_INFLUENCE_ON_OBJPOS = 136 as const;

/** Native frame interoperability grab bag, RES_FRMATR_BEGIN +48. */
export const RES_FRMATR_GRABBAG = 140 as const;

/** Native cell formula identity; concrete calculation remains unimplemented. */
export const RES_BOXATR_FORMULA = 161 as const;
/** Native cell numeric value identity; concrete value processing remains unimplemented. */
export const RES_BOXATR_VALUE = 162 as const;

/** WhichIds supported by the current Writer text-node auto-attribute set. */
export const WRITER_TEXT_NODE_WHICH_RANGES = [
  [RES_CHRATR_BEGIN, RES_CHRATR_END - 1],
  [RES_PARATR_LINESPACING, RES_PARATR_WIDOWS],
  [RES_PARATR_TABSTOP, RES_PARATR_HYPHENZONE],
  [RES_PARATR_REGISTER, RES_PARATR_AUTOFRAMEDIR],
  [RES_PARATR_GRABBAG, RES_PARATR_GRABBAG],
  [RES_PARATR_LIST_ID, RES_PARATR_LIST_AUTOFMT],
  [RES_MARGIN_FIRSTLINE, RES_MARGIN_RIGHT],
  [RES_LR_SPACE, RES_LR_SPACE],
  [RES_UL_SPACE, RES_UL_SPACE],
  [RES_PAGEDESC, RES_PAGEDESC],
  [RES_BREAK, RES_BREAK],
  [RES_BACKGROUND, RES_SHADOW],
  [RES_KEEP, RES_KEEP],
  [RES_LINENUMBER, RES_LINENUMBER],
  [RES_FRAMEDIR, RES_FRAMEDIR],
  [XATTR_FILLSTYLE, XATTR_FILLCOLOR],
  [XATTR_FILLTRANSPARENCE, XATTR_FILLTRANSPARENCE],
  [XATTR_FILLUSESLIDEBACKGROUND, XATTR_FILLUSESLIDEBACKGROUND],
] as const;

/** WhichIds supported by the current Writer paragraph-style attribute set. */
export const WRITER_TEXT_FORMAT_COLL_WHICH_RANGES = [
  [RES_CHRATR_BEGIN, RES_CHRATR_END - 1],
  [RES_PARATR_LINESPACING, RES_PARATR_WIDOWS],
  [RES_PARATR_TABSTOP, RES_PARATR_HYPHENZONE],
  [RES_PARATR_REGISTER, RES_PARATR_AUTOFRAMEDIR],
  [RES_PARATR_GRABBAG, RES_PARATR_GRABBAG],
  [RES_PARATR_LIST_LEVEL, RES_PARATR_LIST_LEVEL],
  [RES_MARGIN_FIRSTLINE, RES_MARGIN_RIGHT],
  [RES_LR_SPACE, RES_LR_SPACE],
  [RES_UL_SPACE, RES_UL_SPACE],
  [RES_PAGEDESC, RES_PAGEDESC],
  [RES_BREAK, RES_BREAK],
  [RES_BACKGROUND, RES_SHADOW],
  [RES_KEEP, RES_KEEP],
  [RES_LINENUMBER, RES_LINENUMBER],
  [RES_FRAMEDIR, RES_FRAMEDIR],
  [XATTR_FILLSTYLE, XATTR_FILLCOLOR],
  [XATTR_FILLTRANSPARENCE, XATTR_FILLTRANSPARENCE],
  [XATTR_FILLUSESLIDEBACKGROUND, XATTR_FILLUSESLIDEBACKGROUND],
] as const;

/** WhichIds stored inside the bounded SwFormatAutoFormat item set. */
export const WRITER_CHARACTER_WHICH_RANGES = [[RES_CHRATR_BEGIN, RES_CHRATR_END - 1]] as const;

/** Original RES_TXTATR_BEGIN range boundary from hintids.hxx. */
export const RES_TXTATR_BEGIN = 49 as const;

/** Original RES_TXTATR_END range boundary from hintids.hxx. */
export const RES_TXTATR_END = 66 as const;

/** Original RES_PARATR_BEGIN range boundary from hintids.hxx. */
export const RES_PARATR_BEGIN = 66 as const;

/** Original RES_PARATR_END range boundary from hintids.hxx. */
export const RES_PARATR_END = 86 as const;

/** Original RES_PARATR_LIST_BEGIN range boundary from hintids.hxx. */
export const RES_PARATR_LIST_BEGIN = 86 as const;

/** Original RES_PARATR_LIST_END range boundary from hintids.hxx. */
export const RES_PARATR_LIST_END = 92 as const;

/** Original RES_FRMATR_BEGIN range boundary from hintids.hxx. */
export const RES_FRMATR_BEGIN = 92 as const;

/** Original RES_FRMATR_END range boundary from hintids.hxx. */
export const RES_FRMATR_END = 146 as const;

/** Original RES_GRFATR_BEGIN range boundary from hintids.hxx. */
export const RES_GRFATR_BEGIN = 146 as const;

/** Native graphic mirror item identity. */
export const RES_GRFATR_MIRRORGRF = RES_GRFATR_BEGIN;

/** Native graphic crop item identity. */
export const RES_GRFATR_CROPGRF = 147 as const;

/** Native image rotation item identity. */
export const RES_GRFATR_ROTATION = 148 as const;

/** Original RES_GRFATR_END range boundary from hintids.hxx. */
export const RES_GRFATR_END = 160 as const;

/** Original RES_BOXATR_BEGIN range boundary from hintids.hxx. */
export const RES_BOXATR_BEGIN = 160 as const;

/** Original RES_BOXATR_END range boundary from hintids.hxx. */
export const RES_BOXATR_END = 163 as const;

/** Original RES_UNKNOWNATR_BEGIN range boundary from hintids.hxx. */
export const RES_UNKNOWNATR_BEGIN = 163 as const;

/** Original RES_UNKNOWNATR_END range boundary from hintids.hxx. */
export const RES_UNKNOWNATR_END = 164 as const;

/** Original format identities follow the pool attribute boundary. */
export const RES_FMT_BEGIN = RES_UNKNOWNATR_END;
/** Original character format identity. */
export const RES_CHRFMT = RES_FMT_BEGIN;
/** Original frame format identity. */
export const RES_FRMFMT = RES_FMT_BEGIN + 1;
/** Original fly frame format identity. */
export const RES_FLYFRMFMT = RES_FMT_BEGIN + 2;
/** Original text collection identity. */
export const RES_TXTFMTCOLL = RES_FMT_BEGIN + 3;
/** Original graphic collection identity. */
export const RES_GRFFMTCOLL = RES_FMT_BEGIN + 4;
/** Original drawing frame format identity. */
export const RES_DRAWFRMFMT = RES_FMT_BEGIN + 5;
/** Original conditional text collection identity. */
export const RES_CONDTXTFMTCOLL = RES_FMT_BEGIN + 6;
/** Original exclusive format identity bound. */
export const RES_FMT_END = RES_FMT_BEGIN + 7;

/** Original frame print identity, RES_FRMATR_BEGIN +16. */
export const RES_PRINT = 108 as const;

/** Original fly content alignment identity, RES_FRMATR_BEGIN +49. */
export const RES_TEXT_VERT_ADJUST = 141 as const;

/** Original frame opacity identity, RES_FRMATR_BEGIN +17. */
export const RES_OPAQUE = 109 as const;

/** Original frame protection identity, RES_FRMATR_BEGIN +18. */
export const RES_PROTECT = 110 as const;

/** Original cell number-format identity, RES_BOXATR_BEGIN. */
export const RES_BOXATR_FORMAT = 160 as const;

/** Original frame content index identity; undo never retains this potentially stale index. */
export const RES_CNTNT = 105 as const;

/** Native page format items for running headers and footers. */
export const RES_HEADER = 106 as const;
export const RES_FOOTER = 107 as const;

/** First identity after native pool attributes. */
export const POOLATTR_END = 164 as const;

/** Original drawing-layer admission deliberately uses the strict upper bound. @param which - Native identity. @returns Drawing-layer membership. */
export function isDrawingLayerAttribute(which: number): boolean {
  return XATTR_START <= which && XATTR_END > which;
}

/** Native format notification discriminants, following RES_UNKNOWNATR_END and seven format IDs. */
export const RES_UPDATEATTR_FMT_CHG = RES_UNKNOWNATR_END + 7;
export const RES_UPDATEATTR_ATTRSET_CHG = RES_UNKNOWNATR_END + 8;
export const RES_UPDATEATTR_OBJECTDYING = RES_UNKNOWNATR_END + 9;

/** Native filter-private attribute range follows seven format IDs and three format messages. */
export const RES_FLTRATTR_BEGIN = RES_UNKNOWNATR_END + 10;
/** Native queued HTML bookmark string, not a document-pool default. */
export const RES_FLTR_BOOKMARK = RES_FLTRATTR_BEGIN;

/** Original exclusive filter-private attribute bound. */
export const RES_FLTRATTR_END = RES_FLTRATTR_BEGIN + 7;
/** Original toolbar dummy and final native Which/hint sentinel. */
export const RES_TBX_DUMMY = RES_FLTRATTR_END + 1;
/** Original HINT_END alias. */
export const HINT_END = RES_TBX_DUMMY;
/** Original invalid hint sentinel. */
export const INVALID_HINT = HINT_END;
/** Original pool-translation range bound. */
export const RES_WHICHHINT_END = HINT_END;

/** Original frame column item identity from hintids.hxx. */
export const RES_COL = 119 as const;

/** Original edit-in-read-only item identity from hintids.hxx. */
export const RES_EDIT_IN_READONLY = 122 as const;

/** Original frame-chain item identity from hintids.hxx. */
export const RES_CHAIN = 124 as const;
