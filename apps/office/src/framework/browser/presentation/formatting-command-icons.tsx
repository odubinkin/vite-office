/** @fileoverview Small Colibre command images for formatting and contextual controls. */
import { glyph } from "./colibre-icon";
import alignblock from "../../../icon-themes/colibre_svg/cmd/sc_alignblock.svg";
import alignbottom from "../../../icon-themes/colibre_svg/cmd/sc_alignbottom.svg";
import alignhorizontalcenter from "../../../icon-themes/colibre_svg/cmd/sc_alignhorizontalcenter.svg";
import alignleft from "../../../icon-themes/colibre_svg/cmd/sc_alignleft.svg";
import alignright from "../../../icon-themes/colibre_svg/cmd/sc_alignright.svg";
import aligntop from "../../../icon-themes/colibre_svg/cmd/sc_aligntop.svg";
import alignverticalcenter from "../../../icon-themes/colibre_svg/cmd/sc_alignverticalcenter.svg";
import autosum from "../../../icon-themes/colibre_svg/cmd/sc_autosum.svg";
import backcolor from "../../../icon-themes/colibre_svg/cmd/sc_backcolor.svg";
import backgroundcolor from "../../../icon-themes/colibre_svg/cmd/sc_backgroundcolor.svg";
import bold from "../../../icon-themes/colibre_svg/cmd/sc_bold.svg";
import color from "../../../icon-themes/colibre_svg/cmd/sc_color.svg";
import conditionalformatdialog from "../../../icon-themes/colibre_svg/cmd/sc_conditionalformatdialog.svg";
import continuenumbering from "../../../icon-themes/colibre_svg/cmd/sc_continuenumbering.svg";
import dbviewfunctions from "../../../icon-themes/colibre_svg/cmd/sc_dbviewfunctions.svg";
import decrementindent from "../../../icon-themes/colibre_svg/cmd/sc_decrementindent.svg";
import decrementlevel from "../../../icon-themes/colibre_svg/cmd/sc_decrementlevel.svg";
import defaultbullet from "../../../icon-themes/colibre_svg/cmd/sc_defaultbullet.svg";
import defaultnumbering from "../../../icon-themes/colibre_svg/cmd/sc_defaultnumbering.svg";
import deletecolumns from "../../../icon-themes/colibre_svg/cmd/sc_deletecolumns.svg";
import deleterows from "../../../icon-themes/colibre_svg/cmd/sc_deleterows.svg";
import deletetable from "../../../icon-themes/colibre_svg/cmd/sc_deletetable.svg";
import distributerows from "../../../icon-themes/colibre_svg/cmd/sc_distributerows.svg";
import entirecell from "../../../icon-themes/colibre_svg/cmd/sc_entirecell.svg";
import entirecolumn from "../../../icon-themes/colibre_svg/cmd/sc_entirecolumn.svg";
import entirerow from "../../../icon-themes/colibre_svg/cmd/sc_entirerow.svg";
import formatpaintbrush from "../../../icon-themes/colibre_svg/cmd/sc_formatpaintbrush.svg";
import framelinecolor from "../../../icon-themes/colibre_svg/cmd/sc_framelinecolor.svg";
import grow from "../../../icon-themes/colibre_svg/cmd/sc_grow.svg";
import incrementindent from "../../../icon-themes/colibre_svg/cmd/sc_incrementindent.svg";
import incrementlevel from "../../../icon-themes/colibre_svg/cmd/sc_incrementlevel.svg";
import insertcaptiondialog from "../../../icon-themes/colibre_svg/cmd/sc_insertcaptiondialog.svg";
import insertcolumnsafter from "../../../icon-themes/colibre_svg/cmd/sc_insertcolumnsafter.svg";
import insertcolumnsbefore from "../../../icon-themes/colibre_svg/cmd/sc_insertcolumnsbefore.svg";
import insertrowsafter from "../../../icon-themes/colibre_svg/cmd/sc_insertrowsafter.svg";
import insertrowsbefore from "../../../icon-themes/colibre_svg/cmd/sc_insertrowsbefore.svg";
import italic from "../../../icon-themes/colibre_svg/cmd/sc_italic.svg";
import linestyle from "../../../icon-themes/colibre_svg/cmd/sc_linestyle.svg";
import mergecells from "../../../icon-themes/colibre_svg/cmd/sc_mergecells.svg";
import numberformatcurrency from "../../../icon-themes/colibre_svg/cmd/sc_numberformatcurrency.svg";
import numberformatdate from "../../../icon-themes/colibre_svg/cmd/sc_numberformatdate.svg";
import numberformatdecdecimals from "../../../icon-themes/colibre_svg/cmd/sc_numberformatdecdecimals.svg";
import numberformatdecimal from "../../../icon-themes/colibre_svg/cmd/sc_numberformatdecimal.svg";
import numberformatincdecimals from "../../../icon-themes/colibre_svg/cmd/sc_numberformatincdecimals.svg";
import numberformatpercent from "../../../icon-themes/colibre_svg/cmd/sc_numberformatpercent.svg";
import protect from "../../../icon-themes/colibre_svg/cmd/sc_protect.svg";
import removebullets from "../../../icon-themes/colibre_svg/cmd/sc_removebullets.svg";
import resetattributes from "../../../icon-themes/colibre_svg/cmd/sc_resetattributes.svg";
import selecttable from "../../../icon-themes/colibre_svg/cmd/sc_selecttable.svg";
import setborderstyle from "../../../icon-themes/colibre_svg/cmd/sc_setborderstyle.svg";
import setminimalrowheight from "../../../icon-themes/colibre_svg/cmd/sc_setminimalrowheight.svg";
import setoptimalrowheight from "../../../icon-themes/colibre_svg/cmd/sc_setoptimalrowheight.svg";
import shrink from "../../../icon-themes/colibre_svg/cmd/sc_shrink.svg";
import spacepara15 from "../../../icon-themes/colibre_svg/cmd/sc_spacepara15.svg";
import splitcell from "../../../icon-themes/colibre_svg/cmd/sc_splitcell.svg";
import strikeout from "../../../icon-themes/colibre_svg/cmd/sc_strikeout.svg";
import stylenewbyexample from "../../../icon-themes/colibre_svg/cmd/sc_stylenewbyexample.svg";
import styleupdatebyexample from "../../../icon-themes/colibre_svg/cmd/sc_styleupdatebyexample.svg";
import subscript from "../../../icon-themes/colibre_svg/cmd/sc_subscript.svg";
import superscript from "../../../icon-themes/colibre_svg/cmd/sc_superscript.svg";
import tabledialog from "../../../icon-themes/colibre_svg/cmd/sc_tabledialog.svg";
import tablenumberformatdialog from "../../../icon-themes/colibre_svg/cmd/sc_tablenumberformatdialog.svg";
import togglemergecells from "../../../icon-themes/colibre_svg/cmd/sc_togglemergecells.svg";
import underline from "../../../icon-themes/colibre_svg/cmd/sc_underline.svg";
import unsetcellsreadonly from "../../../icon-themes/colibre_svg/cmd/sc_unsetcellsreadonly.svg";
import wraptext from "../../../icon-themes/colibre_svg/cmd/sc_wraptext.svg";
// Aliases follow icon-themes/colibre/links.txt, including Writer's CellVert commands.
export const formattingCommandIcons = {
  ".uno:InsertRowsBefore": glyph(insertrowsbefore),
  ".uno:InsertRowsAfter": glyph(insertrowsafter),
  ".uno:InsertColumnsBefore": glyph(insertcolumnsbefore),
  ".uno:InsertColumnsAfter": glyph(insertcolumnsafter),
  ".uno:DeleteRows": glyph(deleterows),
  ".uno:DeleteColumns": glyph(deletecolumns),
  ".uno:DeleteTable": glyph(deletetable),
  ".uno:EntireCell": glyph(entirecell),
  ".uno:SelectTable": glyph(selecttable),
  ".uno:MergeCells": glyph(mergecells),
  ".uno:SplitCell": glyph(splitcell),
  ".uno:CellVertTop": glyph(aligntop),
  ".uno:CellVertCenter": glyph(alignverticalcenter),
  ".uno:CellVertBottom": glyph(alignbottom),
  ".uno:TableCellBackgroundColor": glyph(backgroundcolor),
  ".uno:NumberFormatCurrency": glyph(numberformatcurrency),
  ".uno:NumberFormatPercent": glyph(numberformatpercent),
  ".uno:NumberFormatDecimal": glyph(numberformatdecimal),
  ".uno:TableNumberFormatDialog": glyph(tablenumberformatdialog),
  ".uno:InsertCaptionDialog": glyph(insertcaptiondialog),
  ".uno:Protect": glyph(protect),
  ".uno:UnsetCellsReadOnly": glyph(unsetcellsreadonly),
  ".uno:AutoSum": glyph(autosum),
  ".uno:InsertFormula": glyph(dbviewfunctions),
  ".uno:TableDialog": glyph(tabledialog),
  ".uno:EntireColumn": glyph(entirecolumn),
  ".uno:EntireRow": glyph(entirerow),
  ".uno:SetMinimalRowHeight": glyph(setminimalrowheight),
  ".uno:SetOptimalRowHeight": glyph(setoptimalrowheight),
  ".uno:DistributeRows": glyph(distributerows),
  ".uno:DecrementLevel": glyph(decrementlevel),
  ".uno:IncrementLevel": glyph(incrementlevel),
  ".uno:ContinueNumbering": glyph(continuenumbering),
  ".uno:AlignTop": glyph(aligntop),
  ".uno:AlignVCenter": glyph(alignverticalcenter),
  ".uno:AlignBottom": glyph(alignbottom),
  ".uno:WrapText": glyph(wraptext),
  ".uno:ToggleMergeCells": glyph(togglemergecells),
  ".uno:NumberFormatDate": glyph(numberformatdate),
  ".uno:NumberFormatIncDecimals": glyph(numberformatincdecimals),
  ".uno:NumberFormatDecDecimals": glyph(numberformatdecdecimals),
  ".uno:SetBorderStyle": glyph(setborderstyle),
  ".uno:LineStyle": glyph(linestyle),
  ".uno:FrameLineColor": glyph(framelinecolor),
  ".uno:ConditionalFormatMenu": glyph(conditionalformatdialog),
  ".uno:BackgroundColor": glyph(backgroundcolor),
  ".uno:Color": glyph(color),
  ".uno:Bold": glyph(bold),
  ".uno:Italic": glyph(italic),
  ".uno:Underline": glyph(underline),
  ".uno:Strikeout": glyph(strikeout),
  ".uno:SuperScript": glyph(superscript),
  ".uno:SubScript": glyph(subscript),
  ".uno:StartPara": glyph(alignleft),
  ".uno:CenterPara": glyph(alignhorizontalcenter),
  ".uno:EndPara": glyph(alignright),
  ".uno:JustifyPara": glyph(alignblock),
  ".uno:DefaultBullet": glyph(defaultbullet),
  ".uno:DefaultNumbering": glyph(defaultnumbering),
  ".uno:RemoveBullets": glyph(removebullets),
  ".uno:IncrementIndent": glyph(incrementindent),
  ".uno:DecrementIndent": glyph(decrementindent),
  ".uno:AlignLeft": glyph(alignleft),
  ".uno:AlignRight": glyph(alignright),
  ".uno:AlignHorizontalCenter": glyph(alignhorizontalcenter),
  ".uno:LineSpacing": glyph(spacepara15),
  ".uno:CharBackColor": glyph(backcolor),
  ".uno:Grow": glyph(grow),
  ".uno:Shrink": glyph(shrink),
  ".uno:ResetAttributes": glyph(resetattributes),
  ".uno:StyleUpdateByExample": glyph(styleupdatebyexample),
  ".uno:StyleNewByExample": glyph(stylenewbyexample),
  ".uno:FormatPaintbrush": glyph(formatpaintbrush),
} as const;
