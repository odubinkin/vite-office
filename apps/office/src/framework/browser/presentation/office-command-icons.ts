/** @fileoverview Writer and Calc command images from the pinned Colibre theme. */
import type { CommandIcon } from "./CommandToolbar";
import { glyph } from "./colibre-icon";
import { formattingCommandIcons } from "./formatting-command-icons";
import adddirectIcon from "../../../icon-themes/colibre_svg/cmd/sc_adddirect.svg";
import charmapcontrolIcon from "../../../icon-themes/colibre_svg/cmd/sc_charmapcontrol.svg";
import copyIcon from "../../../icon-themes/colibre_svg/cmd/sc_copy.svg";
import cutIcon from "../../../icon-themes/colibre_svg/cmd/sc_cut.svg";
import datadatapilotrunIcon from "../../../icon-themes/colibre_svg/cmd/sc_datadatapilotrun.svg";
import datafilterautofilterIcon from "../../../icon-themes/colibre_svg/cmd/sc_datafilterautofilter.svg";
import datasortIcon from "../../../icon-themes/colibre_svg/cmd/sc_datasort.svg";
import defineprintareaIcon from "../../../icon-themes/colibre_svg/cmd/sc_defineprintarea.svg";
import drawchartIcon from "../../../icon-themes/colibre_svg/cmd/sc_drawchart.svg";
import editheaderandfooterIcon from "../../../icon-themes/colibre_svg/cmd/sc_editheaderandfooter.svg";
import entirecolumnIcon from "../../../icon-themes/colibre_svg/cmd/sc_entirecolumn.svg";
import entirerowIcon from "../../../icon-themes/colibre_svg/cmd/sc_entirerow.svg";
import exportdirecttopdfIcon from "../../../icon-themes/colibre_svg/cmd/sc_exportdirecttopdf.svg";
import freezepanesIcon from "../../../icon-themes/colibre_svg/cmd/sc_freezepanes.svg";
import insertbookmarkIcon from "../../../icon-themes/colibre_svg/cmd/sc_insertbookmark.svg";
import insertdrawIcon from "../../../icon-themes/colibre_svg/cmd/sc_insertdraw.svg";
import insertfieldctrlIcon from "../../../icon-themes/colibre_svg/cmd/sc_insertfieldctrl.svg";
import insertgraphicIcon from "../../../icon-themes/colibre_svg/cmd/sc_insertgraphic.svg";
import inserthyperlinkIcon from "../../../icon-themes/colibre_svg/cmd/sc_inserthyperlink.svg";
import insertpagebreakIcon from "../../../icon-themes/colibre_svg/cmd/sc_insertpagebreak.svg";
import insertreferencefieldIcon from "../../../icon-themes/colibre_svg/cmd/sc_insertreferencefield.svg";
import inserttableIcon from "../../../icon-themes/colibre_svg/cmd/sc_inserttable.svg";
import openIcon from "../../../icon-themes/colibre_svg/cmd/sc_open.svg";
import paralefttorightIcon from "../../../icon-themes/colibre_svg/cmd/sc_paralefttoright.svg";
import pararighttoleftIcon from "../../../icon-themes/colibre_svg/cmd/sc_pararighttoleft.svg";
import pasteIcon from "../../../icon-themes/colibre_svg/cmd/sc_paste.svg";
import printIcon from "../../../icon-themes/colibre_svg/cmd/sc_print.svg";
import printpreviewIcon from "../../../icon-themes/colibre_svg/cmd/sc_printpreview.svg";
import redoIcon from "../../../icon-themes/colibre_svg/cmd/sc_redo.svg";
import searchdialogIcon from "../../../icon-themes/colibre_svg/cmd/sc_searchdialog.svg";
import shownoteIcon from "../../../icon-themes/colibre_svg/cmd/sc_shownote.svg";
import sortascendingIcon from "../../../icon-themes/colibre_svg/cmd/sc_sortascending.svg";
import sortdescendingIcon from "../../../icon-themes/colibre_svg/cmd/sc_sortdescending.svg";
import spellingIcon from "../../../icon-themes/colibre_svg/cmd/sc_spelling.svg";
import splitwindowIcon from "../../../icon-themes/colibre_svg/cmd/sc_splitwindow.svg";
import textdirectionlefttorightIcon from "../../../icon-themes/colibre_svg/cmd/sc_textdirectionlefttoright.svg";
import textdirectiontoptobottomIcon from "../../../icon-themes/colibre_svg/cmd/sc_textdirectiontoptobottom.svg";
import undoIcon from "../../../icon-themes/colibre_svg/cmd/sc_undo.svg";
// Aliases such as OpenFromCalc and HyperlinkDialog follow icon-themes/colibre/links.txt.
export const standardCommandIcons = {
  ".uno:AddDirect": glyph(adddirectIcon),
  ".uno:Open": glyph(openIcon),
  ".uno:OpenFromCalc": glyph(openIcon),
  ".uno:Print": glyph(printIcon),
  ".uno:InsertPagebreak": glyph(insertpagebreakIcon),
  ".uno:Cut": glyph(cutIcon),
  ".uno:Copy": glyph(copyIcon),
  ".uno:Paste": glyph(pasteIcon),
  ".uno:Undo": glyph(undoIcon),
  ".uno:Redo": glyph(redoIcon),
  ".uno:HyperlinkDialog": glyph(inserthyperlinkIcon),
  ".uno:InsertBookmark": glyph(insertbookmarkIcon),
  ".uno:InsertReferenceField": glyph(insertreferencefieldIcon),
  ".uno:InsertAnnotation": glyph(shownoteIcon),
  ".uno:ExportDirectToPDF": glyph(exportdirecttopdfIcon),
  ".uno:PrintPreview": glyph(printpreviewIcon),
  ".uno:SearchDialog": glyph(searchdialogIcon),
  ".uno:SpellDialog": glyph(spellingIcon),
  ".uno:RowOperations": glyph(entirerowIcon),
  ".uno:ColumnOperations": glyph(entirecolumnIcon),
  ".uno:DataSort": glyph(datasortIcon),
  ".uno:SortAscending": glyph(sortascendingIcon),
  ".uno:SortDescending": glyph(sortdescendingIcon),
  ".uno:DataFilterAutoFilter": glyph(datafilterautofilterIcon),
  ".uno:InsertGraphic": glyph(insertgraphicIcon),
  ".uno:InsertObjectChart": glyph(drawchartIcon),
  ".uno:DataDataPilotRun": glyph(datadatapilotrunIcon),
  ".uno:CharmapControl": glyph(charmapcontrolIcon),
  ".uno:EditHeaderAndFooter": glyph(editheaderandfooterIcon),
  ".uno:DefinePrintArea": glyph(defineprintareaIcon),
  ".uno:FreezePanes": glyph(freezepanesIcon),
  ".uno:SplitWindow": glyph(splitwindowIcon),
  ".uno:InsertDraw": glyph(insertdrawIcon),
  ".uno:ParaLeftToRight": glyph(paralefttorightIcon),
  ".uno:ParaRightToLeft": glyph(pararighttoleftIcon),
  ".uno:TextdirectionLeftToRight": glyph(textdirectionlefttorightIcon),
  ".uno:TextdirectionTopToBottom": glyph(textdirectiontoptobottomIcon),
  ".uno:InsertTable": glyph(inserttableIcon),
  ".uno:InsertFieldCtrl": glyph(insertfieldctrlIcon),
};
export const officeCommandIcons: ReadonlyMap<string, CommandIcon> = new Map([
  ...Object.entries(formattingCommandIcons),
  ...Object.entries(standardCommandIcons),
]);
