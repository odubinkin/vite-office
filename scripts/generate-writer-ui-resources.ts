/** @fileoverview Generates the supported Writer UI resource subset from the pinned LibreOffice checkout. */

import { readFile, readdir, writeFile } from "node:fs/promises";

import { format } from "prettier";
import {
  findEnglishLabel,
  findEnglishLabelProperty,
  findShortcuts,
  escapeRegExp,
  stripMnemonic,
} from "./office-ui-command-catalog";
import {
  assertGeneratedResourceFresh,
  buildResourceGraph,
  collectResourceCommands,
  expandWriterPopupController,
  validateGeneratedClosure,
  type ResourceNode,
} from "./writer-ui-resource-model";

/** One supported command and any explicit browser-bound divergence. */
interface CommandSpec {
  readonly acceleratorOnly?: boolean;
  readonly declarationOnly?: boolean;
  readonly inlineLabelId?: string;
  readonly browserArguments?: readonly string[];
  readonly browserControlLabel?: string;
  readonly browserLabel?: string;
  readonly browserSlotId?: number;
  readonly commandUrl: string;
  readonly internalLabel?: string;
  readonly popupLabelProperty?: "ContextLabel";
  readonly showsDialog?: boolean;
  readonly semantics?: "action" | "check" | "radio";
  readonly sourceUrl?: string;
}

const upstreamRoot = "vendor/libreoffice-reference";
const acceleratorPath = "officecfg/registry/data/org/openoffice/Office/Accelerators.xcu";
const outputPath = "apps/office/src/sw/uiconfig/swriter/writer-ui.generated.json";
const specs: readonly CommandSpec[] = [
  { commandUrl: ".uno:OptionsTreeDialog", showsDialog: true },
  { commandUrl: ".uno:LeftRightParaMargin", browserLabel: "Paragraph Indent" },
  { commandUrl: ".uno:ULSpacing", browserLabel: "Paragraph Spacing" },
  { commandUrl: ".uno:TableRowHeight", browserLabel: "Row Height" },
  { commandUrl: ".uno:TableColumWidth", browserLabel: "Column Width" },
  { commandUrl: ".uno:TableAlignment", browserLabel: "Table Alignment" },
  { commandUrl: ".uno:TableLeftSpace", browserLabel: "Table Left Spacing" },
  { commandUrl: ".uno:TableRightSpace", browserLabel: "Table Right Spacing" },
  { commandUrl: ".uno:CenterPara", semantics: "radio" },
  { commandUrl: ".uno:JustifyPara", semantics: "radio" },
  { commandUrl: ".uno:StartPara", semantics: "radio" },
  { commandUrl: ".uno:EndPara", semantics: "radio" },
  { commandUrl: ".uno:Bold", semantics: "check" },
  { browserArguments: ["color:string"], commandUrl: ".uno:Color" },
  { browserArguments: ["color:string"], commandUrl: ".uno:CharBackColor" },
  { commandUrl: ".uno:Copy" },
  { commandUrl: ".uno:Cut" },
  { commandUrl: ".uno:DecrementLevel" },
  { commandUrl: ".uno:DecrementIndent" },
  { commandUrl: ".uno:EditBookmark", internalLabel: "Edit Bookmark", showsDialog: true },
  { commandUrl: ".uno:EditHyperlink", showsDialog: true },
  { commandUrl: ".uno:ExportTo", showsDialog: true },
  {
    browserArguments: ["fontFamily:string"],
    browserControlLabel: "Font name",
    commandUrl: ".uno:CharFontName",
  },
  {
    browserArguments: ["fontSizePt:number"],
    browserControlLabel: "Font size",
    commandUrl: ".uno:FontHeight",
  },
  { commandUrl: ".uno:Grow" },
  { commandUrl: ".uno:Shrink" },
  { commandUrl: ".uno:HyperlinkDialog", showsDialog: true },
  { commandUrl: ".uno:InsertAnnotation" },
  { commandUrl: ".uno:InsertBookmark", showsDialog: true },
  { commandUrl: ".uno:InsertBreak", showsDialog: true },
  { commandUrl: ".uno:InsertPagebreak" },
  { commandUrl: ".uno:EntireCell", showsDialog: false },
  { commandUrl: ".uno:EntireRow", showsDialog: false },
  { commandUrl: ".uno:EntireColumn", showsDialog: false },
  { commandUrl: ".uno:SelectTable", showsDialog: false },
  { commandUrl: ".uno:InsertTable", showsDialog: true },
  { commandUrl: ".uno:InsertRowsBefore", showsDialog: false },
  { commandUrl: ".uno:InsertRowsAfter", showsDialog: false },
  { commandUrl: ".uno:InsertColumnsBefore", showsDialog: false },
  { commandUrl: ".uno:InsertColumnsAfter", showsDialog: false },
  { commandUrl: ".uno:Italic", semantics: "check" },
  { browserArguments: ["percent:number"], commandUrl: ".uno:LineSpacing" },
  { commandUrl: ".uno:LineNumberingDialog", showsDialog: true },
  { commandUrl: ".uno:AddDirect" },
  { commandUrl: ".uno:Open", showsDialog: true, sourceUrl: ".uno:OpenFromWriter" },
  { commandUrl: ".uno:PageDialog", showsDialog: true },
  { commandUrl: ".uno:ParagraphDialog", showsDialog: true },
  { commandUrl: ".uno:DefaultNumbering", semantics: "radio" },
  { commandUrl: ".uno:ContinueNumbering" },
  { commandUrl: ".uno:Paste" },
  { commandUrl: ".uno:Print" },
  { commandUrl: ".uno:IncrementLevel" },
  { commandUrl: ".uno:IncrementIndent" },
  { commandUrl: ".uno:Redo" },
  { commandUrl: ".uno:RemoveBullets", semantics: "radio" },
  { commandUrl: ".uno:RemoveHyperlink" },
  { commandUrl: ".uno:SaveAs", showsDialog: true },
  { commandUrl: ".uno:SelectAll" },
  // The native findbar protocol is dispatched by a component rather than an SDI slot.
  { commandUrl: "vnd.sun.star.findbar:FocusToFindbar", browserSlotId: 65000 },
  { commandUrl: ".uno:SearchDialog", showsDialog: true },
  { commandUrl: ".uno:ExecuteSearch", internalLabel: "Execute Search" },
  { commandUrl: ".uno:SearchProperties", internalLabel: "Search Properties" },
  { commandUrl: ".uno:SearchOptions", internalLabel: "Search Options" },
  { commandUrl: ".uno:SearchOn", internalLabel: "Search On" },
  { commandUrl: ".uno:SearchOff", internalLabel: "Search Off" },
  { commandUrl: ".uno:RepeatSearch", acceleratorOnly: true },
  { commandUrl: ".uno:Ruler", semantics: "check" },
  { commandUrl: ".uno:BaselineGridVisible", semantics: "check" },
  { commandUrl: ".uno:Navigator", semantics: "check" },
  { commandUrl: ".uno:NavElement", internalLabel: "Navigate By" },
  { commandUrl: ".uno:ScrollToPrevious", internalLabel: "Previous" },
  { commandUrl: ".uno:ScrollToNext", internalLabel: "Next" },
  { commandUrl: ".uno:VRuler", semantics: "check" },
  { commandUrl: ".uno:Sidebar", semantics: "check" },
  { commandUrl: ".uno:ShowAnnotations", semantics: "check" },
  { commandUrl: ".uno:ShowResolvedAnnotations", semantics: "check" },
  { commandUrl: ".uno:ResolveComment", semantics: "check" },
  { commandUrl: ".uno:ResolveCommentThread", semantics: "check" },
  { commandUrl: ".uno:DeleteComment" },
  { commandUrl: ".uno:DeleteCommentThread" },
  { commandUrl: ".uno:ReplyComment" },
  { commandUrl: ".uno:PromoteComment" },
  { commandUrl: ".uno:DeleteAuthor" },
  { commandUrl: ".uno:DeleteAllNotes" },
  { commandUrl: ".uno:FormatAllNotes", showsDialog: true },
  { commandUrl: ".uno:FontDialog", showsDialog: true },
  {
    commandUrl: ".uno:FontEffectsDialog",
    internalLabel: "Character Font Effects...",
    showsDialog: true,
  },
  {
    commandUrl: ".uno:FontPositionDialog",
    internalLabel: "Character Font Position...",
    showsDialog: true,
  },
  { commandUrl: ".uno:StatusBarVisible", semantics: "check" },
  { browserControlLabel: "Paragraph style", commandUrl: ".uno:StyleApply", semantics: "radio" },
  { commandUrl: ".uno:ResetAttributes" },
  { commandUrl: ".uno:StyleNewByExample", showsDialog: true },
  { commandUrl: ".uno:StyleUpdateByExample" },
  { commandUrl: ".uno:FormatPaintbrush", semantics: "check" },
  { commandUrl: ".uno:TableDialog", showsDialog: true },
  { commandUrl: ".uno:WrapOff", semantics: "check" },
  { commandUrl: ".uno:WrapOn", semantics: "check" },
  { commandUrl: ".uno:WrapIdeal", semantics: "check" },
  { commandUrl: ".uno:WrapLeft", semantics: "check" },
  { commandUrl: ".uno:WrapRight", semantics: "check" },
  { commandUrl: ".uno:WrapThrough", semantics: "check" },
  { commandUrl: ".uno:WrapThroughTransparencyToggle", semantics: "check" },
  { commandUrl: ".uno:WrapContour", semantics: "check", popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:WrapAnchorOnly", semantics: "check" },
  { commandUrl: ".uno:TextWrap", showsDialog: true },
  { commandUrl: ".uno:InsertFrameInteract", popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:InsertFrame", showsDialog: true },
  { commandUrl: ".uno:UnfloatFrame" },
  { commandUrl: ".uno:FrameDialog", showsDialog: true, popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:AnchorMenu" },
  { commandUrl: ".uno:SetAnchorToPara", semantics: "radio", popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:SetAnchorAtChar", semantics: "radio", popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:SetAnchorToChar", semantics: "radio", popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:SetAnchorToFrame", semantics: "radio", popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:ObjectAlignLeft", semantics: "check" },
  { commandUrl: ".uno:AlignCenter", semantics: "check" },
  { commandUrl: ".uno:ObjectAlignRight", semantics: "check" },
  { commandUrl: ".uno:AlignUp", inlineLabelId: "STR_FRMUI_TOP_BASE" },
  { commandUrl: ".uno:AlignMiddle", inlineLabelId: "STR_FRMUI_CENTER_BASE" },
  { commandUrl: ".uno:AlignDown", inlineLabelId: "STR_FRMUI_BOTTOM_BASE" },
  { commandUrl: ".uno:AlignLeft", declarationOnly: true },
  { commandUrl: ".uno:AlignHorizontalCenter", declarationOnly: true },
  { commandUrl: ".uno:AlignRight", declarationOnly: true },
  { commandUrl: ".uno:AlignTop", inlineLabelId: "STR_FRMUI_TOP_BASE", declarationOnly: true },
  {
    commandUrl: ".uno:AlignVerticalCenter",
    inlineLabelId: "STR_FRMUI_CENTER_BASE",
    declarationOnly: true,
  },
  { commandUrl: ".uno:AlignBottom", inlineLabelId: "STR_FRMUI_BOTTOM_BASE", declarationOnly: true },
  { commandUrl: ".uno:AlignCharTop", declarationOnly: true },
  { commandUrl: ".uno:AlignVerticalCharCenter", declarationOnly: true },
  { commandUrl: ".uno:AlignCharBottom", declarationOnly: true },
  { commandUrl: ".uno:AlignRowTop", declarationOnly: true },
  { commandUrl: ".uno:AlignVerticalRowCenter", declarationOnly: true },
  { commandUrl: ".uno:AlignRowBottom", declarationOnly: true },
  { commandUrl: ".uno:ObjectAlign" },
  { commandUrl: ".uno:DeleteTable" },
  { commandUrl: ".uno:Protect" },
  { commandUrl: ".uno:UnsetCellsReadOnly" },
  { commandUrl: ".uno:SetRowHeight", showsDialog: true },
  { commandUrl: ".uno:SetColumnWidth", showsDialog: true },
  { commandUrl: ".uno:CellVertTop", semantics: "check" },
  { commandUrl: ".uno:CellVertCenter", semantics: "check" },
  { commandUrl: ".uno:CellVertBottom", semantics: "check" },
  { commandUrl: ".uno:HeadingRowsRepeat", semantics: "check" },
  { commandUrl: ".uno:RowSplit", semantics: "check" },
  { commandUrl: ".uno:SetMinimalRowHeight" },
  { commandUrl: ".uno:SetOptimalRowHeight" },
  { commandUrl: ".uno:DistributeRows" },
  { commandUrl: ".uno:SuperScript", semantics: "check" },
  { commandUrl: ".uno:SubScript", semantics: "check" },
  { commandUrl: ".uno:Strikeout", semantics: "check" },
  { commandUrl: ".uno:Underline", semantics: "check" },
  { commandUrl: ".uno:UnderlineSingle", semantics: "check" },
  { commandUrl: ".uno:Undo" },
  { commandUrl: ".uno:DefaultBullet", semantics: "radio" },
];

const commandAliases = {
  paragraphMargins: ".uno:LeftRightParaMargin",
  paragraphSpacing: ".uno:ULSpacing",
  optionsDialog: ".uno:OptionsTreeDialog",
  alignCenter: ".uno:CenterPara",
  alignJustify: ".uno:JustifyPara",
  alignLeft: ".uno:StartPara",
  alignRight: ".uno:EndPara",
  bold: ".uno:Bold",
  color: ".uno:Color",
  charBackColor: ".uno:CharBackColor",
  copy: ".uno:Copy",
  cut: ".uno:Cut",
  defaultParagraphStyle: ".uno:StyleApply?Style:string=Standard&FamilyName:string=ParagraphStyles",
  decreaseIndent: ".uno:DecrementIndent",
  demote: ".uno:DecrementLevel",
  editBookmark: ".uno:EditBookmark",
  editHyperlink: ".uno:EditHyperlink",
  exportText: ".uno:ExportTo",
  fontName: ".uno:CharFontName",
  fontHeight: ".uno:FontHeight",
  growFont: ".uno:Grow",
  shrinkFont: ".uno:Shrink",
  hyperlinkDialog: ".uno:HyperlinkDialog",
  insertAnnotation: ".uno:InsertAnnotation",
  resolveComment: ".uno:ResolveComment",
  resolveCommentThread: ".uno:ResolveCommentThread",
  deleteComment: ".uno:DeleteComment",
  deleteCommentThread: ".uno:DeleteCommentThread",
  replyComment: ".uno:ReplyComment",
  promoteComment: ".uno:PromoteComment",
  deleteAuthor: ".uno:DeleteAuthor",
  deleteAllNotes: ".uno:DeleteAllNotes",
  formatAllNotes: ".uno:FormatAllNotes",
  fontDialog: ".uno:FontDialog",
  fontEffectsDialog: ".uno:FontEffectsDialog",
  fontPositionDialog: ".uno:FontPositionDialog",
  insertBookmark: ".uno:InsertBookmark",
  insertBreak: ".uno:InsertBreak",
  insertPageBreak: ".uno:InsertPagebreak",
  entireCell: ".uno:EntireCell",
  entireRow: ".uno:EntireRow",
  entireColumn: ".uno:EntireColumn",
  selectTable: ".uno:SelectTable",
  focusFindbar: "vnd.sun.star.findbar:FocusToFindbar",
  searchDialog: ".uno:SearchDialog",
  executeSearch: ".uno:ExecuteSearch",
  searchProperties: ".uno:SearchProperties",
  searchOptions: ".uno:SearchOptions",
  searchOn: ".uno:SearchOn",
  searchOff: ".uno:SearchOff",
  repeatSearch: ".uno:RepeatSearch",
  insertTable: ".uno:InsertTable",
  insertRowsBefore: ".uno:InsertRowsBefore",
  insertRowsAfter: ".uno:InsertRowsAfter",
  insertColumnsBefore: ".uno:InsertColumnsBefore",
  insertColumnsAfter: ".uno:InsertColumnsAfter",
  headingOne: ".uno:StyleApply?Style:string=Heading%201&FamilyName:string=ParagraphStyles",
  italic: ".uno:Italic",
  lineSpacing: ".uno:LineSpacing",
  lineNumberingDialog: ".uno:LineNumberingDialog",
  increaseIndent: ".uno:IncrementIndent",
  newDocument: ".uno:AddDirect",
  openOdt: ".uno:Open",
  pageDialog: ".uno:PageDialog",
  paragraphDialog: ".uno:ParagraphDialog",
  orderedList: ".uno:DefaultNumbering",
  continueNumbering: ".uno:ContinueNumbering",
  paste: ".uno:Paste",
  print: ".uno:Print",
  promote: ".uno:IncrementLevel",
  redo: ".uno:Redo",
  removeBullets: ".uno:RemoveBullets",
  removeHyperlink: ".uno:RemoveHyperlink",
  saveOdt: ".uno:SaveAs",
  selectAll: ".uno:SelectAll",
  styleApply: ".uno:StyleApply",
  styleNewByExample: ".uno:StyleNewByExample",
  styleUpdateByExample: ".uno:StyleUpdateByExample",
  formatPaintbrush: ".uno:FormatPaintbrush",
  clearDirectFormatting: ".uno:ResetAttributes",
  tableDialog: ".uno:TableDialog",
  wrapOff: ".uno:WrapOff",
  wrapOn: ".uno:WrapOn",
  wrapIdeal: ".uno:WrapIdeal",
  wrapLeft: ".uno:WrapLeft",
  wrapRight: ".uno:WrapRight",
  wrapThrough: ".uno:WrapThrough",
  wrapThroughToggle: ".uno:WrapThroughTransparencyToggle",
  wrapContour: ".uno:WrapContour",
  wrapAnchorOnly: ".uno:WrapAnchorOnly",
  textWrap: ".uno:TextWrap",
  frameDialog: ".uno:FrameDialog",
  unfloatFrame: ".uno:UnfloatFrame",
  insertFrame: ".uno:InsertFrame",
  insertFrameInteract: ".uno:InsertFrameInteract",
  anchorMenu: ".uno:AnchorMenu",
  anchorToParagraph: ".uno:SetAnchorToPara",
  anchorToCharacter: ".uno:SetAnchorAtChar",
  anchorAsCharacter: ".uno:SetAnchorToChar",
  anchorToFrame: ".uno:SetAnchorToFrame",
  objectAlignLeft: ".uno:ObjectAlignLeft",
  objectAlignCenter: ".uno:AlignCenter",
  objectAlignRight: ".uno:ObjectAlignRight",
  objectAlignTop: ".uno:AlignUp",
  objectAlignMiddle: ".uno:AlignMiddle",
  objectAlignBottom: ".uno:AlignDown",
  frameAlignLeft: ".uno:AlignLeft",
  frameAlignCenter: ".uno:AlignHorizontalCenter",
  frameAlignRight: ".uno:AlignRight",
  frameAlignTop: ".uno:AlignTop",
  frameAlignMiddle: ".uno:AlignVerticalCenter",
  frameAlignBottom: ".uno:AlignBottom",
  frameAlignCharTop: ".uno:AlignCharTop",
  frameAlignCharCenter: ".uno:AlignVerticalCharCenter",
  frameAlignCharBottom: ".uno:AlignCharBottom",
  frameAlignRowTop: ".uno:AlignRowTop",
  frameAlignRowCenter: ".uno:AlignVerticalRowCenter",
  frameAlignRowBottom: ".uno:AlignRowBottom",
  objectAlign: ".uno:ObjectAlign",
  deleteTable: ".uno:DeleteTable",
  protectCells: ".uno:Protect",
  unprotectCells: ".uno:UnsetCellsReadOnly",
  tableRowHeight: ".uno:TableRowHeight",
  tableColumnWidth: ".uno:TableColumWidth",
  tableAlignment: ".uno:TableAlignment",
  tableLeftSpace: ".uno:TableLeftSpace",
  tableRightSpace: ".uno:TableRightSpace",

  setRowHeight: ".uno:SetRowHeight",
  setColumnWidth: ".uno:SetColumnWidth",
  cellVertTop: ".uno:CellVertTop",
  cellVertCenter: ".uno:CellVertCenter",
  cellVertBottom: ".uno:CellVertBottom",
  headingRowsRepeat: ".uno:HeadingRowsRepeat",
  rowSplit: ".uno:RowSplit",
  setMinimalRowHeight: ".uno:SetMinimalRowHeight",
  setOptimalRowHeight: ".uno:SetOptimalRowHeight",
  distributeRows: ".uno:DistributeRows",

  toggleHorizontalRuler: ".uno:Ruler",
  toggleBaselineGrid: ".uno:BaselineGridVisible",
  toggleNavigator: ".uno:Navigator",
  navElement: ".uno:NavElement",
  scrollToPrevious: ".uno:ScrollToPrevious",
  scrollToNext: ".uno:ScrollToNext",
  toggleVerticalRuler: ".uno:VRuler",
  toggleSidebar: ".uno:Sidebar",
  showAnnotations: ".uno:ShowAnnotations",
  showResolvedAnnotations: ".uno:ShowResolvedAnnotations",
  toggleStatusBar: ".uno:StatusBarVisible",
  superscript: ".uno:SuperScript",
  subscript: ".uno:SubScript",
  strikeout: ".uno:Strikeout",
  underline: ".uno:Underline",
  underlineSingle: ".uno:UnderlineSingle",
  undo: ".uno:Undo",
  unorderedList: ".uno:DefaultBullet",
} as const;

const commandCapabilities: Readonly<Record<string, `CAP-${string}`>> = {
  ".uno:AddDirect": "CAP-0114",
  ".uno:Bold": "CAP-0109",
  ".uno:SuperScript": "CAP-0109",
  ".uno:SubScript": "CAP-0109",
  ".uno:Strikeout": "CAP-0109",
  ".uno:Color": "CAP-0109",
  ".uno:CharBackColor": "CAP-0109",
  ".uno:CharFontName": "CAP-0109",
  ".uno:FontHeight": "CAP-0109",
  ".uno:Grow": "CAP-0109",
  ".uno:Shrink": "CAP-0109",
  ".uno:CenterPara": "CAP-0112",
  ".uno:Copy": "CAP-0106",
  ".uno:Cut": "CAP-0110",
  ".uno:DecrementLevel": "CAP-0107",
  ".uno:DecrementIndent": "CAP-0107",
  ".uno:DefaultBullet": "CAP-0105",
  ".uno:DefaultNumbering": "CAP-0105",
  ".uno:ContinueNumbering": "CAP-0105",
  ".uno:EditBookmark": "CAP-0113",
  ".uno:EditHyperlink": "CAP-0135",
  ".uno:EndPara": "CAP-0112",
  ".uno:ExportTo": "CAP-0101",
  ".uno:HyperlinkDialog": "CAP-0135",
  ".uno:InsertAnnotation": "CAP-0111",
  ".uno:InsertBookmark": "CAP-0113",
  ".uno:InsertBreak": "CAP-0112",
  ".uno:InsertPagebreak": "CAP-0112",
  ".uno:EntireCell": "CAP-0137",
  ".uno:EntireRow": "CAP-0137",
  ".uno:EntireColumn": "CAP-0137",
  ".uno:SelectTable": "CAP-0137",
  ".uno:InsertTable": "CAP-0137",
  ".uno:InsertRowsBefore": "CAP-0137",
  ".uno:InsertRowsAfter": "CAP-0137",
  ".uno:InsertColumnsBefore": "CAP-0137",
  ".uno:InsertColumnsAfter": "CAP-0137",
  ".uno:IncrementLevel": "CAP-0107",
  ".uno:IncrementIndent": "CAP-0107",
  ".uno:Italic": "CAP-0109",
  ".uno:LeftRightParaMargin": "CAP-0125",
  ".uno:ULSpacing": "CAP-0125",
  ".uno:LineSpacing": "CAP-0125",
  ".uno:LineNumberingDialog": "CAP-0125",
  ".uno:JustifyPara": "CAP-0112",
  ".uno:Open": "CAP-0113",
  ".uno:OptionsTreeDialog": "CAP-8957da57-63f2-4989-8f91-9bb0b4c6c033",
  ".uno:PageDialog": "CAP-0136",
  ".uno:ParagraphDialog": "CAP-0125",
  ".uno:Paste": "CAP-0110",
  ".uno:Print": "CAP-0101",
  ".uno:Redo": "CAP-0102",
  ".uno:RemoveBullets": "CAP-0105",
  ".uno:RemoveHyperlink": "CAP-0135",
  ".uno:Ruler": "CAP-0104",
  ".uno:BaselineGridVisible": "CAP-0104",
  ".uno:Navigator": "CAP-0104",
  ".uno:NavElement": "CAP-0104",
  ".uno:ScrollToPrevious": "CAP-0104",
  ".uno:ScrollToNext": "CAP-0104",
  ".uno:VRuler": "CAP-0104",
  ".uno:SaveAs": "CAP-0113",
  ".uno:SelectAll": "CAP-0103",
  ".uno:SearchDialog": "CAP-0111",
  ".uno:ExecuteSearch": "CAP-0111",
  ".uno:SearchProperties": "CAP-0111",
  ".uno:SearchOptions": "CAP-0111",
  ".uno:SearchOn": "CAP-0111",
  ".uno:SearchOff": "CAP-0111",
  ".uno:RepeatSearch": "CAP-0111",
  "vnd.sun.star.findbar:FocusToFindbar": "CAP-0111",
  ".uno:Sidebar": "CAP-0104",
  ".uno:ShowAnnotations": "CAP-0104",
  ".uno:ShowResolvedAnnotations": "CAP-0104",
  ".uno:ResolveComment": "CAP-0111",
  ".uno:ResolveCommentThread": "CAP-0111",
  ".uno:DeleteComment": "CAP-0111",
  ".uno:DeleteCommentThread": "CAP-0111",
  ".uno:ReplyComment": "CAP-0111",
  ".uno:PromoteComment": "CAP-0111",
  ".uno:DeleteAuthor": "CAP-0111",
  ".uno:DeleteAllNotes": "CAP-0111",
  ".uno:FormatAllNotes": "CAP-0111",
  ".uno:FontDialog": "CAP-0111",
  ".uno:FontEffectsDialog": "CAP-0111",
  ".uno:FontPositionDialog": "CAP-0111",
  ".uno:StartPara": "CAP-0112",
  ".uno:StatusBarVisible": "CAP-0104",
  ".uno:Underline": "CAP-0109",
  ".uno:UnderlineSingle": "CAP-0109",
  ".uno:TableDialog": "CAP-0137",
  ".uno:WrapOff": "CAP-0112",
  ".uno:WrapOn": "CAP-0112",
  ".uno:WrapIdeal": "CAP-0112",
  ".uno:WrapLeft": "CAP-0112",
  ".uno:WrapRight": "CAP-0112",
  ".uno:WrapThrough": "CAP-0112",
  ".uno:WrapThroughTransparencyToggle": "CAP-0112",
  ".uno:WrapContour": "CAP-0112",
  ".uno:WrapAnchorOnly": "CAP-0112",
  ".uno:TextWrap": "CAP-0112",
  ".uno:FrameDialog": "CAP-0112",
  ".uno:UnfloatFrame": "CAP-0112",
  ".uno:InsertFrame": "CAP-0112",
  ".uno:InsertFrameInteract": "CAP-0112",
  ".uno:AnchorMenu": "CAP-0112",
  ".uno:SetAnchorToPara": "CAP-0112",
  ".uno:SetAnchorAtChar": "CAP-0112",
  ".uno:SetAnchorToChar": "CAP-0112",
  ".uno:SetAnchorToFrame": "CAP-0112",
  ".uno:ObjectAlignLeft": "CAP-0112",
  ".uno:AlignCenter": "CAP-0112",
  ".uno:ObjectAlignRight": "CAP-0112",
  ".uno:AlignUp": "CAP-0112",
  ".uno:AlignMiddle": "CAP-0112",
  ".uno:AlignDown": "CAP-0112",
  ".uno:AlignLeft": "CAP-0112",
  ".uno:AlignHorizontalCenter": "CAP-0112",
  ".uno:AlignRight": "CAP-0112",
  ".uno:AlignTop": "CAP-0112",
  ".uno:AlignVerticalCenter": "CAP-0112",
  ".uno:AlignBottom": "CAP-0112",
  ".uno:AlignCharTop": "CAP-0112",
  ".uno:AlignVerticalCharCenter": "CAP-0112",
  ".uno:AlignCharBottom": "CAP-0112",
  ".uno:AlignRowTop": "CAP-0112",
  ".uno:AlignVerticalRowCenter": "CAP-0112",
  ".uno:AlignRowBottom": "CAP-0112",
  ".uno:ObjectAlign": "CAP-0112",
  ".uno:DeleteTable": "CAP-0137",
  ".uno:Protect": "CAP-0137",
  ".uno:UnsetCellsReadOnly": "CAP-0137",
  ".uno:TableRowHeight": "CAP-0137",
  ".uno:TableColumWidth": "CAP-0137",
  ".uno:TableAlignment": "CAP-0137",
  ".uno:TableLeftSpace": "CAP-0137",
  ".uno:TableRightSpace": "CAP-0137",

  ".uno:SetRowHeight": "CAP-0137",
  ".uno:SetColumnWidth": "CAP-0137",
  ".uno:CellVertTop": "CAP-0137",
  ".uno:CellVertCenter": "CAP-0137",
  ".uno:CellVertBottom": "CAP-0137",
  ".uno:HeadingRowsRepeat": "CAP-0137",
  ".uno:RowSplit": "CAP-0137",
  ".uno:SetMinimalRowHeight": "CAP-0137",
  ".uno:SetOptimalRowHeight": "CAP-0137",
  ".uno:DistributeRows": "CAP-0137",
  ".uno:Undo": "CAP-0102",
  ".uno:StyleApply?Style:string=Standard&FamilyName:string=ParagraphStyles": "CAP-0112",
  ".uno:StyleApply?Style:string=Heading%201&FamilyName:string=ParagraphStyles": "CAP-0112",
};
const inventoryAliasNames = [
  "alignCenter",
  "alignJustify",
  "alignLeft",
  "alignRight",
  "bold",
  "color",
  "charBackColor",
  "copy",
  "cut",
  "defaultParagraphStyle",
  "decreaseIndent",
  "demote",
  "exportText",
  "editHyperlink",
  "headingOne",
  "italic",
  "lineSpacing",
  "lineNumberingDialog",
  "increaseIndent",
  "hyperlinkDialog",
  "insertAnnotation",
  "resolveComment",
  "resolveCommentThread",
  "deleteComment",
  "deleteCommentThread",
  "replyComment",
  "promoteComment",
  "deleteAuthor",
  "deleteAllNotes",
  "formatAllNotes",
  "fontDialog",
  "fontEffectsDialog",
  "fontPositionDialog",
  "insertBookmark",
  "insertBreak",
  "insertPageBreak",
  "entireCell",
  "entireRow",
  "entireColumn",
  "selectTable",
  "insertTable",
  "insertRowsBefore",
  "insertRowsAfter",
  "insertColumnsBefore",
  "insertColumnsAfter",
  "newDocument",
  "openOdt",
  "optionsDialog",
  "pageDialog",
  "paragraphDialog",
  "paragraphMargins",
  "paragraphSpacing",
  "orderedList",
  "continueNumbering",
  "paste",
  "print",
  "promote",
  "redo",
  "removeHyperlink",
  "removeBullets",
  "saveOdt",
  "selectAll",
  "toggleHorizontalRuler",
  "toggleBaselineGrid",
  "toggleNavigator",
  "toggleVerticalRuler",
  "toggleSidebar",
  "showAnnotations",
  "showResolvedAnnotations",
  "toggleStatusBar",
  "superscript",
  "subscript",
  "strikeout",
  "underline",
  "underlineSingle",
  "tableDialog",
  "setRowHeight",
  "undo",
  "unorderedList",
] as const;

const resourcePaths = [
  "sw/uiconfig/swriter/menubar/menubar.xml",
  "sw/uiconfig/swriter/toolbar/standardbar.xml",
  "sw/uiconfig/swriter/toolbar/textobjectbar.xml",
  "sw/uiconfig/swriter/toolbar/numobjectbar.xml",
  "sw/uiconfig/swriter/popupmenu/text.xml",
  "sw/uiconfig/swriter/popupmenu/table.xml",
  "sw/uiconfig/swriter/toolbar/tableobjectbar.xml",
  "sw/uiconfig/swriter/popupmenu/frame.xml",
  "sw/uiconfig/swriter/popupmenu/graphic.xml",
  "sw/uiconfig/swriter/popupmenu/anchor.xml",
] as const;

const sdiPaths = ["sw/sdi/swriter.sdi", "sfx2/sdi/sfx.sdi", "svx/sdi/svx.sdi"] as const;
const macroPaths = [
  "include/svl/solar.hrc",
  "include/sfx2/sfxsids.hrc",
  "include/svx/svxids.hrc",
  "include/editeng/editids.hrc",
  "sw/inc/cmdid.h",
] as const;
const [genericCommands, writerCommands, accelerators, writerStrings, ...remainingTexts] =
  await Promise.all([
    readFile(
      `${upstreamRoot}/officecfg/registry/data/org/openoffice/Office/UI/GenericCommands.xcu`,
      "utf8",
    ),
    readFile(
      `${upstreamRoot}/officecfg/registry/data/org/openoffice/Office/UI/WriterCommands.xcu`,
      "utf8",
    ),
    readFile(`${upstreamRoot}/${acceleratorPath}`, "utf8"),
    readFile(`${upstreamRoot}/sw/inc/strings.hrc`, "utf8"),
    ...resourcePaths.map(
      /** Reads one upstream UI resource. @param path - Relative source path. @returns Resource text promise. */ (
        path,
      ) => readFile(`${upstreamRoot}/${path}`, "utf8"),
    ),
    ...sdiPaths.map(
      /** Reads one upstream SDI declaration. @param path - Relative source path. @returns SDI text promise. */ (
        path,
      ) => readFile(`${upstreamRoot}/${path}`, "utf8"),
    ),
    ...macroPaths.map(
      /** Reads one upstream macro catalog. @param path - Relative source path. @returns Macro text promise. */ (
        path,
      ) => readFile(`${upstreamRoot}/${path}`, "utf8"),
    ),
  ]);
const resourceTexts = remainingTexts.slice(0, resourcePaths.length);
const sdiTexts = remainingTexts.slice(resourcePaths.length, resourcePaths.length + sdiPaths.length);
const macroTexts = remainingTexts.slice(resourcePaths.length + sdiPaths.length);
const macros = parseMacros(macroTexts);
const upstreamIconFiles = new Set(await readdir(`${upstreamRoot}/icon-themes/sifr_dark_svg/cmd`));

const commands = Object.fromEntries(
  specs.map(
    /** Generates one supported command resource. @param spec - Supported command specification. @returns URL and resource pair. */ (
      spec,
    ) => {
      const sourceUrl = spec.sourceUrl ?? spec.commandUrl;
      const label =
        spec.browserLabel ??
        spec.internalLabel ??
        findEnglishLabel(spec.commandUrl, genericCommands, writerCommands);
      const popupLabel =
        spec.browserLabel === undefined
          ? findEnglishLabelProperty(
              spec.commandUrl,
              spec.popupLabelProperty ?? "PopupLabel",
              genericCommands,
              writerCommands,
            )
          : undefined;
      const shortcuts =
        spec.browserLabel === undefined
          ? findShortcuts(spec.commandUrl, accelerators, "com.sun.star.text.TextDocument")
          : [];
      const placements: string[] = resourcePaths.filter(
        /** Detects a command placement in an upstream resource. @param _path - Resource path. @param index - Resource index. @returns Whether placed. */ (
          _,
          index,
        ) => resourceTexts[index]?.includes(sourceUrl),
      );
      if (spec.acceleratorOnly && shortcuts.length > 0) placements.push(acceleratorPath);
      if (spec.declarationOnly || spec.internalLabel !== undefined)
        placements.push(
          ...sdiPaths.filter(
            /** Locates the declaration of an internal slot. @param path - SDI source path. @param index - Source index. @returns Whether the slot is declared here. */ (
              _path,
              index,
            ) => sdiTexts[index]?.includes(` ${spec.commandUrl.slice(5)} `),
          ),
        );
      if (spec.browserLabel === undefined && placements.length === 0)
        throw new Error(
          `Supported upstream command has no Writer resource placement: ${sourceUrl}`,
        );
      const inlineLabel =
        spec.inlineLabelId === undefined
          ? undefined
          : writerStrings.match(new RegExp(`NC_\\("${spec.inlineLabelId}", "([^"]+)"\\)`))?.[1];
      if (spec.inlineLabelId !== undefined && inlineLabel === undefined)
        throw new Error(`Missing Writer inline alignment label: ${spec.inlineLabelId}`);
      const iconName = `lc_${spec.commandUrl.replace(/^\.uno:/, "").toLowerCase()}.svg`;
      return [
        spec.commandUrl,
        {
          browserOwned: spec.browserLabel !== undefined,
          argumentSchema: spec.browserArguments ?? findArgumentSchema(sourceUrl, sdiTexts),
          capabilityId: commandCapabilities[spec.commandUrl],
          controlLabel: spec.browserControlLabel ?? stripMnemonic(label),
          label: stripMnemonic(label),
          ...(popupLabel === undefined ? {} : { popupLabel: stripMnemonic(popupLabel) }),
          ...(inlineLabel === undefined
            ? {}
            : { inlineLabel: stripMnemonic(inlineLabel), labelFromState: true }),
          ...(upstreamIconFiles.has(iconName) ? { iconName } : {}),
          placements:
            spec.browserLabel === undefined ? placements : ["browser-extension:file-menu"],
          semantics: spec.semantics ?? "action",
          showsDialog: spec.showsDialog ?? false,
          shortcuts,
          slotId:
            spec.browserSlotId ??
            resolveMacro(findSlotSymbol(spec.commandUrl, sdiTexts), macros, new Set()),
        },
      ];
    },
  ),
);

const sourceToCommand = new Map(
  specs.map(
    /** Maps one upstream source URL to the public command URL. @param spec - Command specification. @returns Source and public URL pair. */ (
      spec,
    ) => [spec.sourceUrl ?? spec.commandUrl, spec.commandUrl] as const,
  ),
);
const resourceGraphs = Object.fromEntries(
  resourcePaths.map(
    /** Builds one source graph. @param path - Upstream resource path. @param index - Resource-text index. @returns Path and graph pair. */ (
      path,
      index,
    ) => [
      path,
      buildResourceGraph(
        resourceTexts[index] ?? "",
        sourceToCommand,
        /** Resolves a menu label. @param sourceUrl - Menu URL. @returns Pinned label. */ (
          sourceUrl,
        ) => stripMnemonic(findEnglishLabel(sourceUrl, genericCommands, writerCommands)),
      ),
    ],
  ),
);

const menuPath = resourcePaths[0];
const menuGraph = resourceGraphs[menuPath];
if (menuGraph === undefined) throw new Error("Generated Writer menubar graph is missing.");
const anchorPopup = {
  id: commandAliases.anchorMenu,
  kind: "menu",
  label: stripMnemonic(
    findEnglishLabelProperty(
      commandAliases.anchorMenu,
      "ContextLabel",
      genericCommands,
      writerCommands,
    ) ?? findEnglishLabel(commandAliases.anchorMenu, genericCommands, writerCommands),
  ),
  items: resourceGraphs[resourcePaths[9]]?.nodes ?? [],
} as const;
const augmentedMenu = addBrowserMenuExtensions(
  expandWriterPopupController(menuGraph.nodes, anchorPopup),
);
const surfaces = {
  menubar: augmentedMenu,
  numobjectbar: resourceGraphs[resourcePaths[3]]?.nodes ?? [],
  popupText: resourceGraphs[resourcePaths[4]]?.nodes ?? [],
  popupTable: resourceGraphs[resourcePaths[5]]?.nodes ?? [],
  popupFrame: expandWriterPopupController(
    resourceGraphs[resourcePaths[7]]?.nodes ?? [],
    anchorPopup,
  ),
  popupGraphic: expandWriterPopupController(
    resourceGraphs[resourcePaths[8]]?.nodes ?? [],
    anchorPopup,
  ),
  standardbar: resourceGraphs[resourcePaths[1]]?.nodes ?? [],
  textobjectbar: resourceGraphs[resourcePaths[2]]?.nodes ?? [],
  tableobjectbar: resourceGraphs[resourcePaths[6]]?.nodes ?? [],
};
const visibleCommandUrls = [
  ...new Set(
    Object.values(surfaces).flatMap(
      /** Collects commands for one surface. @param nodes - Surface graph. @returns Command URLs. */ (
        nodes,
      ) => collectResourceCommands(nodes),
    ),
  ),
];
validateGeneratedClosure(commands, visibleCommandUrls);
const unsupported = Object.fromEntries(
  resourcePaths.map(
    /** Projects exclusions for one source. @param path - Resource path. @returns Path and exclusions. */ (
      path,
    ) => [path, resourceGraphs[path]?.exclusions ?? []],
  ),
);
const dispositions = [
  ...Object.entries(commands).map(
    /** Records one supported or browser-owned command disposition. @param entry - Command URL and metadata. @returns Reviewable disposition. */ ([
      commandUrl,
      command,
    ]) => ({
      classification: command.browserOwned ? "browser-extension" : "supported-upstream",
      commandUrl,
      sources: command.placements,
    }),
  ),
  ...Object.entries(unsupported).flatMap(
    /** Flattens one resource's explicit X records. @param entry - Resource path and exclusions. @returns Reviewable dispositions. */ ([
      sourcePath,
      exclusions,
    ]) =>
      exclusions.map(
        /** Adds the owning resource path to one exclusion. @param exclusion - Generated X record. @returns Reviewable disposition. */ (
          exclusion,
        ) => ({
          ...exclusion,
          reason: "outside-p1-supported-command-slice",
          sourcePath,
        }),
      ),
  ),
];
const generated = await format(
  JSON.stringify({
    baselineCommit: "9bc445578031fecf56086729d8e4940c77e14d65",
    commandAliases,
    commandInventory: inventoryAliasNames.map(
      /** Projects one public inventory alias. @param alias - Stable alias. @returns Capability mapping. */ (
        alias,
      ) => ({
        capabilityId: commandCapabilities[commandAliases[alias]],
        commandUrl: commandAliases[alias],
      }),
    ),
    commands,
    dispositions,
    locale: "en-US",
    schemaVersion: 3,
    surfaces,
    unsupported,
  }),
  { parser: "json", printWidth: 100 },
);

const runtimeResourcePaths = [
  "apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts",
  "apps/office/src/sw/uiconfig/swriter/toolbar/standardbar.ts",
  "apps/office/src/sw/uiconfig/swriter/toolbar/textobjectbar.ts",
  "apps/office/src/sw/uiconfig/swriter/toolbar/numobjectbar.ts",
  "apps/office/src/sw/uiconfig/swriter/toolbar/tableobjectbar.ts",
  "apps/office/src/sw/uiconfig/swriter/writer-command-resources.ts",
] as const;
for (const [index, text] of (
  await Promise.all(
    runtimeResourcePaths.map(
      /** Reads one runtime adapter. @param path - Adapter path. @returns Source text. */ (path) =>
        readFile(path, "utf8"),
    ),
  )
).entries()) {
  if (/['"]\.uno:/.test(text))
    throw new Error(
      `Handwritten Writer command URL is forbidden in generated resource adapter: ${runtimeResourcePaths[index]}`,
    );
}

if (process.argv.includes("--check")) {
  assertGeneratedResourceFresh(await readFile(outputPath, "utf8"), generated);
} else await writeFile(outputPath, generated);

/** Adds explicitly browser-owned commands and the bounded style collection without changing upstream command identity. @param nodes - Generated upstream menu nodes. @returns Extended menu nodes. */
function addBrowserMenuExtensions(nodes: readonly ResourceNode[]): readonly ResourceNode[] {
  /** Applies browser extensions recursively while retaining generated order. @param node - Generated node. @returns Extended node. */
  function extend(node: ResourceNode): ResourceNode {
    if (node.kind !== "menu") return node;
    let items: readonly ResourceNode[] = node.items.map(extend);
    if (node.id === ".uno:FormatStylesMenu")
      items = [
        { commandUrl: ".uno:StyleApply", kind: "command", visible: true },
        { kind: "separator" },
        ...items,
      ];
    return { ...node, items };
  }
  return nodes.map(extend);
}

/** Finds the SDI macro backing one command. @param commandUrl - UNO command URL. @param catalogs - SDI texts. @returns HRC macro name. */
function findSlotSymbol(commandUrl: string, catalogs: readonly string[]): string {
  const commandName = commandUrl.slice(".uno:".length).split("?", 1)[0] as string;
  for (const catalog of catalogs) {
    const match = catalog.match(
      new RegExp(`^\\S+\\s+${escapeRegExp(commandName)}\\s+([A-Z][A-Z0-9_]+)`, "m"),
    );
    if (match?.[1] !== undefined) return match[1];
  }
  throw new Error(`Missing upstream SDI slot declaration: ${commandUrl}`);
}

/** Reads the typed SDI argument declaration immediately following one command. @param commandUrl - Source UNO command. @param catalogs - Pinned SDI texts. @returns Ordered argument schema. */
function findArgumentSchema(commandUrl: string, catalogs: readonly string[]): readonly string[] {
  const commandName = commandUrl.slice(".uno:".length).split("?", 1)[0] as string;
  for (const catalog of catalogs) {
    const match = catalog.match(
      new RegExp(
        `^\\S+\\s+${escapeRegExp(commandName)}\\s+[A-Z][A-Z0-9_]+\\s*(?:\\(([^\\n]*)\\))?`,
        "m",
      ),
    );
    if (match === null) continue;
    const declaration = match[1];
    if (declaration === undefined || declaration.trim().length === 0) return [];
    return declaration.split(",").map(
      /** Projects one typed SDI parameter. @param parameter - Type/name/slot declaration. @returns Type/name schema. */ (
        parameter,
      ) => {
        const fields = parameter.trim().split(/\s+/u);
        return `${fields[1] as string}:${fields[0] as string}`;
      },
    );
  }
  return [];
}

/** Collects object-like HRC definitions. @param catalogs - HRC source texts. @returns Macro expressions by name. */
function parseMacros(catalogs: readonly string[]): ReadonlyMap<string, string> {
  const macros = new Map<string, string>();
  for (const catalog of catalogs) {
    for (const line of catalog.split("\n")) {
      const definition = line.split("//", 1)[0]?.split("/*", 1)[0];
      const match = definition?.match(/^#define\s+([A-Z][A-Z0-9_]+)\s+(.+)$/);
      if (match?.[1] !== undefined && match[2] !== undefined) macros.set(match[1], match[2].trim());
    }
  }
  return macros;
}

/** Resolves the arithmetic subset used by slot macros. @param name - Macro name. @param macros - Parsed definitions. @param resolving - Recursion guard. @returns Numeric slot identity. */
function resolveMacro(
  name: string,
  macros: ReadonlyMap<string, string>,
  resolving: ReadonlySet<string>,
): number {
  if (resolving.has(name)) throw new Error(`Cyclic upstream slot macro: ${name}`);
  const expression = macros.get(name);
  if (expression === undefined)
    throw new Error(`Missing upstream slot macro: ${name} from ${[...resolving].join(" -> ")}`);
  const nextResolving = new Set(resolving).add(name);
  const unwrapped = expression
    .replace(/^TypedWhichId<[^>]+>\((.*)\)$/, "$1")
    .replace(/[()]/g, "")
    .trim();
  const terms = unwrapped.match(/[+-]?\s*(?:0x[\da-fA-F]+|\d+|[A-Z][A-Z0-9_]*)/g);
  if (terms === null) throw new Error(`Unsupported upstream slot expression: ${expression}`);
  return terms.reduce(
    /** Accumulates one numeric or referenced macro term. @param total - Current value. @param rawTerm - Signed expression term. @returns Updated value. */ (
      total,
      rawTerm,
    ) => {
      const term = rawTerm.replaceAll(" ", "");
      const sign = term.startsWith("-") ? -1 : 1;
      const value = term.replace(/^[+-]/, "");
      const resolved = /^[A-Z]/.test(value)
        ? resolveMacro(value, macros, nextResolving)
        : Number.parseInt(value, 0);
      return total + sign * resolved;
    },
    0,
  );
}
