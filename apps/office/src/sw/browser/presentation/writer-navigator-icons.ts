/** @fileoverview Navigator images from navigatorpanel.ui, SwContentTree and colibre/links.txt. */
import { glyph } from "../../../framework/browser/presentation/colibre-icon";
import type { CommandIcon } from "../../../framework/browser/presentation/CommandToolbar";
import type { SwNavigatorContentType } from "../../source/uibase/utlui/content";
import outlineImage from "../../../icon-themes/colibre_svg/sw/res/nc20000.svg";
import tableImage from "../../../icon-themes/colibre_svg/cmd/sc_inserttable.svg";
import frameImage from "../../../icon-themes/colibre_svg/cmd/sc_insertframe.svg";
import graphicImage from "../../../icon-themes/colibre_svg/cmd/sc_insertgraphic.svg";
import bookmarkImage from "../../../icon-themes/colibre_svg/cmd/sc_insertbookmark.svg";
import sectionImage from "../../../icon-themes/colibre_svg/cmd/sc_insertsection.svg";
import hyperlinkImage from "../../../icon-themes/colibre_svg/cmd/sc_inserthyperlink.svg";
import referenceImage from "../../../icon-themes/colibre_svg/cmd/sc_insertreferencefield.svg";
import indexImage from "../../../icon-themes/colibre_svg/cmd/sc_insertindexesentry.svg";
import commentImage from "../../../icon-themes/colibre_svg/cmd/sc_shownote.svg";
import levelsImage from "../../../icon-themes/colibre_svg/sw/res/sc20236.svg";
import rootImage from "../../../icon-themes/colibre_svg/sw/res/sc20234.svg";
import promoteImage from "../../../icon-themes/colibre_svg/sw/res/sc20172.svg";
import demoteImage from "../../../icon-themes/colibre_svg/sw/res/sc20173.svg";
import moveUpImage from "../../../icon-themes/colibre_svg/sw/res/sc20174.svg";
import moveDownImage from "../../../icon-themes/colibre_svg/sw/res/sc20171.svg";
import removeImage from "../../../icon-themes/colibre_svg/cmd/sc_delete.svg";
import previousImage from "../../../icon-themes/colibre_svg/cmd/sc_upsearch.svg";
import nextImage from "../../../icon-themes/colibre_svg/cmd/sc_downsearch.svg";
export const categoryIcons = {
  outline: glyph(outlineImage),
  table: glyph(tableImage),
  frame: glyph(frameImage),
  graphic: glyph(graphicImage),
  bookmark: glyph(bookmarkImage),
  section: glyph(sectionImage),
  hyperlink: glyph(hyperlinkImage),
  reference: glyph(referenceImage),
  index: glyph(indexImage),
  comment: glyph(commentImage),
} satisfies Record<SwNavigatorContentType, CommandIcon>;
export const OutlineLevelsIcon = glyph(levelsImage);
export const RootIcon = glyph(rootImage);
export const PromoteIcon = glyph(promoteImage);
export const DemoteIcon = glyph(demoteImage);
export const MoveUpIcon = glyph(moveUpImage);
export const MoveDownIcon = glyph(moveDownImage);
export const RemoveIcon = glyph(removeImage);
export const PreviousIcon = glyph(previousImage);
export const NextIcon = glyph(nextImage);
