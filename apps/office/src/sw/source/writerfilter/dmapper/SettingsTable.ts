/** @fileoverview Native SettingsTable scalar state, recursive settings resources and Word compatibility defaults. */
import { DocumentProtection, SetDocumentProtection } from "./DocumentProtection";
import type { DomainMapper } from "./DomainMapper";
import type { Id, Properties, Reference, Sprm, Table, Value } from "../inc/dmapper/resourcemodel";
import { resolveReturnedReference } from "../inc/dmapper/resourcemodel";
import { NS_ooxml as N } from "../inc/ooxml/resourceids";
import { SvxZoomType } from "../../../../sfx2/inc/zoomitem";
import { resolveSprmProps } from "./util";
import { convertTwipToMm100_Limited } from "./ConversionHelper";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import type { ThemeFontLanguages } from "../../../inc/doc";
import { text, unicode } from "../../core/unocore/unocrsrhelper";
import {
  FindWordCompatibilityMode,
  SetCompatSettings,
  wordCompatibilityUri,
  type CompatSetting,
} from "./SettingsTable.compat";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import type { SwXTextDocument } from "../../uibase/uno/unotxdoc";
const initialWordSettings = [
  ["TabsRelativeToIndent", false],
  ["ApplyParagraphMarkFormatToNumbering", true],
  ["TabAtLeftIndentForParagraphsInList", true],
  ["IgnoreTabsAndBlanksForLineCalculation", true],
] as const;

/** Applies native document defaults when the mapper creates a document. @param model - Destination model. @returns Nothing. */
export function initializeMapperDocumentSettings(model: SwXTextDocument): void {
  const settings = model.createDocumentSettings();
  for (const [property, flag] of initialWordSettings) {
    const name = unicode(property);
    const value = new Any(flag);
    try {
      settings.setPropertyValue(name, value);
    } finally {
      name.dispose();
      value.dispose();
    }
  }
}

/** Original source zoom token conversion, with PERCENT for unknown identities. @param type - Native resource token. @returns Native zoom kind. */
function lcl_GetZoomType(type: Id): number {
  switch (type) {
    case N.LN_Value_doc_ST_Zoom_fullPage:
      return SvxZoomType.WHOLEPAGE;
    case N.LN_Value_doc_ST_Zoom_bestFit:
      return SvxZoomType.PAGEWIDTH;
    case N.LN_Value_doc_ST_Zoom_textFit:
      return SvxZoomType.OPTIMAL;
    default:
      return SvxZoomType.PERCENT;
  }
}
/** Native settings state for consumed scalar and nested-resource families; no complete settings service/application is advertised. */
export class SettingsTable implements Properties, Table {
  private readonly m_pDocumentProtection = new DocumentProtection();
  private themeFontLanguages: ThemeFontLanguages | undefined;
  private readonly compatSettings: CompatSetting[] = [];
  private readonly currentCompatSetting: CompatSetting = {};
  private wordCompatibilityMode = -1;
  private m_nDefaultTabStop = 720;
  private m_nZoomFactor = 0;
  private m_nZoomType = 0;
  private m_nView = 0;
  private m_nHyphenationZone = 360;
  private m_nConsecutiveHyphenLimit = 0;
  private m_oLinkStyles: boolean | undefined;
  private readonly m_sDecimalSymbol = unicode(".");
  private readonly m_sListSeparator = unicode(",");
  private m_bEvenAndOddHeaders = false;
  private m_bUsePrinterMetrics = false;
  private embedTrueTypeFonts = false;
  private embedSystemFonts = false;
  private m_bDoNotUseHTMLParagraphAutoSpacing = false;
  private m_bNoColumnBalance = false;
  private m_bSplitPgBreakAndParaMark = false;
  private m_bMirrorMargin = false;
  private m_bDisplayBackgroundShape = false;
  private m_bDoNotExpandShiftReturn = false;
  private m_bBalanceSingleByteDoubleByteWidth = false;
  private m_bNoHyphenateCaps = false;
  private m_bMsWordUlTrailSpace = false;
  private m_bLongerSpaceSequence = false;
  private m_bNoLeading = false;
  private m_bGutterAtTop = false;
  private m_bRecordChanges = false;
  private m_bShowInsDelChanges = true;
  private m_bShowFormattingChanges = false;
  private m_bShowMarkupChanges = true;
  private m_bDoNotVertAlignCellWithSp = false;
  private m_bAdjustLineHeightInTable = false;
  /** Applies the represented table and change-tracking settings at mapper teardown. @param document - Destination model. @returns Nothing. */
  ApplyProperties(document: SwXTextDocument): void {
    const name = unicode("TableRowKeep");
    const value = new Any(true);
    try {
      document.createDocumentSettings().setPropertyValue(name, value);
    } finally {
      name.dispose();
      value.dispose();
    }
    const showChanges =
      (this.m_bShowInsDelChanges && this.m_bShowMarkupChanges) || this.m_bShowFormattingChanges;
    for (const [property, enabled] of [
      ["ShowChanges", showChanges],
      ["RecordChanges", this.m_bRecordChanges],
    ] as const) {
      const key = unicode(property);
      const setting = new Any(enabled);
      try {
        document.setPropertyValue(key, setting);
      } finally {
        key.dispose();
        setting.dispose();
      }
    }
  }

  /** Native RTF opts into HTML spacing suppression and longer-space handling; OOXML keeps both false. Other native constructor service owners remain unported. @param mapper - Actual fully initialized mapper. @returns Settings owner. */
  constructor(mapper: DomainMapper) {
    if (mapper.IsRTFImport()) {
      this.m_bDoNotUseHTMLParagraphAutoSpacing = true;
      this.m_bLongerSpaceSequence = true;
    }
  }
  /** Original native entry callback. @param position - Entry position. @param reference - Actual properties. @returns Nothing. */
  entry(position: number, reference: Reference<Properties>): void {
    void position;
    reference.resolve(this);
  }
  /** Original scalar attribute conversions occur before dispatch, including unknown attributes. @param id - Resource ID. @param value - Actual value. @returns Nothing. */
  attribute(id: Id, value: Value): void {
    const integer = value.getInt(),
      string = value.getString();
    try {
      switch (id) {
        case N.LN_CT_TrackChangesView_insDel:
          this.m_bShowInsDelChanges = integer !== 0;
          break;
        case N.LN_CT_TrackChangesView_formatting:
          this.m_bShowFormattingChanges = integer !== 0;
          break;
        case N.LN_CT_TrackChangesView_markup:
          this.m_bShowMarkupChanges = integer !== 0;
          break;
        case N.LN_CT_Zoom_percent:
          this.m_nZoomFactor = (integer << 16) >> 16;
          break;
        case N.LN_CT_Zoom_val:
          this.m_nZoomType = lcl_GetZoomType(integer);
          break;
        case N.LN_CT_Language_val:
          this.themeFontLanguages = { ...this.themeFontLanguages, val: text(string) };
          break;
        case N.LN_CT_Language_eastAsia:
          this.themeFontLanguages = { ...this.themeFontLanguages, eastAsia: text(string) };
          break;
        case N.LN_CT_Language_bidi:
          this.themeFontLanguages = { ...this.themeFontLanguages, bidi: text(string) };
          break;
        case N.LN_CT_CompatSetting_name:
          this.currentCompatSetting.name = text(string);
          break;
        case N.LN_CT_CompatSetting_uri:
          this.currentCompatSetting.uri = text(string);
          break;
        case N.LN_CT_CompatSetting_val:
          this.currentCompatSetting.val = text(string);
          break;
        case N.LN_CT_View_val:
          this.m_nView = integer >>> 0;
          break;
      }
    } finally {
      string.dispose();
    }
  }
  /** Original scalar/recursive modifier dispatch preserves native optional-link and sticky-compat rules.  @param modifier - Actual native modifier. @returns Nothing. */
  sprm(modifier: Sprm): void {
    const id = modifier.getId(),
      value = modifier.getValue();
    const integer = value ? value.getInt() : 0,
      string = value ? value.getString() : unicode("");
    try {
      switch (id) {
        case N.LN_CT_Settings_documentProtection:
          resolveSprmProps(this.m_pDocumentProtection, modifier);
          break;
        case N.LN_CT_Settings_zoom:
        case N.LN_CT_Settings_proofState:
        case N.LN_CT_Settings_attachedTemplate:
        case N.LN_CT_Settings_hdrShapeDefaults:
        case N.LN_CT_Settings_footnotePr:
        case N.LN_CT_Settings_endnotePr:
        case N.LN_CT_Settings_compat:
        case N.LN_CT_Settings_themeFontLang:
        case N.LN_CT_Settings_shapeDefaults:
        case N.LN_CT_Settings_view:
        case N.LN_CT_Settings_revisionView:
        case N.LN_CT_Settings_stylePaneFormatFilter:
          resolveSprmProps(this, modifier);
          if (id === N.LN_CT_Settings_attachedTemplate) this.m_oLinkStyles = false;
          break;
        case N.LN_CT_Settings_linkStyles:
          if (this.m_oLinkStyles === undefined) this.m_oLinkStyles = integer !== 0;
          break;
        case N.LN_CT_Compat_compatSetting: {
          const properties = modifier.getProps();
          if (properties) {
            resolveReturnedReference(properties, this);
            this.compatSettings.push({ ...this.currentCompatSetting });
          }
          break;
        }
        case N.LN_CT_Settings_defaultTabStop:
          this.m_nDefaultTabStop = integer;
          break;
        case N.LN_CT_Settings_hyphenationZone:
          this.m_nHyphenationZone = (integer << 16) >> 16;
          break;
        case N.LN_CT_Settings_consecutiveHyphenLimit:
          this.m_nConsecutiveHyphenLimit = (integer << 16) >> 16;
          break;
        case N.LN_CT_Settings_decimalSymbol:
          this.m_sDecimalSymbol.assign(string);
          break;
        case N.LN_CT_Settings_listSeparator:
          this.m_sListSeparator.assign(string);
          break;
        case N.LN_CT_Settings_evenAndOddHeaders:
          this.m_bEvenAndOddHeaders = integer !== 0;
          break;
        case N.LN_CT_Compat_usePrinterMetrics:
          this.m_bUsePrinterMetrics = integer !== 0;
          break;
        case N.LN_CT_Settings_embedTrueTypeFonts:
          this.embedTrueTypeFonts = integer !== 0;
          break;
        case N.LN_CT_Settings_embedSystemFonts:
          this.embedSystemFonts = integer !== 0;
          break;
        case N.LN_CT_Compat_doNotUseHTMLParagraphAutoSpacing:
          this.m_bDoNotUseHTMLParagraphAutoSpacing = integer !== 0;
          break;
        case N.LN_CT_Compat_noColumnBalance:
          this.m_bNoColumnBalance = integer !== 0;
          break;
        case N.LN_CT_Compat_splitPgBreakAndParaMark:
          this.m_bSplitPgBreakAndParaMark = integer !== 0;
          break;
        case N.LN_CT_Settings_mirrorMargins:
          this.m_bMirrorMargin = integer !== 0;
          break;
        case N.LN_CT_Settings_displayBackgroundShape:
          this.m_bDisplayBackgroundShape = integer !== 0;
          break;
        case N.LN_CT_Compat_doNotExpandShiftReturn:
          this.m_bDoNotExpandShiftReturn = true;
          break;
        case N.LN_CT_Compat_balanceSingleByteDoubleByteWidth:
          this.m_bBalanceSingleByteDoubleByteWidth = true;
          break;
        case N.LN_CT_Settings_doNotHyphenateCaps:
          this.m_bNoHyphenateCaps = integer !== 0;
          break;
        case N.LN_CT_Compat_ulTrailSpace:
          this.m_bMsWordUlTrailSpace = true;
          break;
        case N.LN_CT_Settings_longerSpaceSequence:
          this.m_bLongerSpaceSequence = integer !== 0;
          break;
        case N.LN_CT_Compat_noLeading:
          this.m_bNoLeading = integer !== 0;
          break;
        case N.LN_CT_Settings_gutterAtTop:
          this.m_bGutterAtTop = integer !== 0;
          break;
        case N.LN_CT_Settings_trackRevisions:
          this.m_bRecordChanges = integer !== 0;
          break;
        case N.LN_CT_Compat_doNotVertAlignCellWithSp:
          this.m_bDoNotVertAlignCellWithSp = integer !== 0;
          break;
        case N.LN_CT_Compat_adjustLineHeightInTable:
          this.m_bAdjustLineHeightInTable = integer !== 0;
          break;
      }
    } finally {
      string.dispose();
    }
  }
  /** Returns the imported theme language attributes. @returns Source attributes when present. */
  GetThemeFontLangProperties(): ThemeFontLanguages | undefined {
    return this.themeFontLanguages;
  }
  /** Original lazy cache for the greatest supported input declaration. @returns Imported mode or -1 before defaults. */
  GetWordCompatibilityMode(): number {
    if (this.wordCompatibilityMode === -1)
      this.wordCompatibilityMode = FindWordCompatibilityMode(this.compatSettings);
    return this.wordCompatibilityMode;
  }
  /** Original import fallback is mode 12 when no recognized value was supplied. @returns Source-ordered document compatibility settings. */
  GetCompatSettings(): readonly CompatSetting[] {
    if (this.GetWordCompatibilityMode() === -1)
      this.compatSettings.push({ name: "compatibilityMode", uri: wordCompatibilityUri, val: "12" });
    return this.compatSettings;
  }
  /** Applies represented Word compatibility properties to the original UNO settings and interoperability owners. @param model - Actual Writer model. @returns Nothing. */
  ApplyCompatProperties(model: SwXTextDocument): void {
    const settings = model.createDocumentSettings();
    const properties = [
      ["AddParaTableSpacing", this.GetDoNotUseHTMLParagraphAutoSpacing()],
      ["AddExternalLeading", this.GetNoLeading() ? false : undefined],
      ["DoNotJustifyLinesWithManualBreak", this.GetDoNotExpandShiftReturn() ? true : undefined],
    ] as const;
    for (const [property, value] of properties) {
      if (value === undefined) continue;
      const name = unicode(property);
      const member = new Any(value);
      try {
        settings.setPropertyValue(name, member);
      } finally {
        member.dispose();
        name.dispose();
      }
    }
    SetCompatSettings(model, this.GetCompatSettings());
  }
  /** Applies completed document settings to the imported OOXML model. @param model - Actual Writer model. @returns Nothing. */
  ApplyOOXMLProperties(model: SwXTextDocument): void {
    this.ApplyDocumentProtection(model);
    this.ApplyCompatProperties(model);
  }
  /** Applies the original document protection bag entry. @param model - Actual Writer model. @returns Nothing. */
  ApplyDocumentProtection(model: SwXTextDocument): void {
    if (this.m_pDocumentProtection.hasEnforcedEdit())
      throw new Error("Writer does not support this enforced DOCX editing restriction.");
    SetDocumentProtection(model, this.m_pDocumentProtection.toSequence());
  }
  /** Original default tab conversion to mm100, including the native legacy ceiling. @returns Distance. */
  GetDefaultTabStop(): number {
    return convertTwipToMm100_Limited(this.m_nDefaultTabStop);
  }
  /** Original unset/false optional-link query. @returns Whether linked styles are enabled. */
  GetLinkStyles(): boolean {
    return this.m_oLinkStyles !== undefined && this.m_oLinkStyles;
  }
  /** Original stored native scalar. @returns Scalar. */
  GetZoomFactor(): number {
    return this.m_nZoomFactor;
  }
  /** Original stored native scalar. @returns Scalar. */
  GetZoomType(): number {
    return this.m_nZoomType;
  }
  /** Original stored native scalar. @returns Scalar. */
  GetView(): number {
    return this.m_nView;
  }
  /** Original stored native scalar. @returns Scalar. */
  GetHyphenationZone(): number {
    return this.m_nHyphenationZone;
  }
  /** Original stored native scalar. @returns Scalar. */
  GetConsecutiveHyphenLimit(): number {
    return this.m_nConsecutiveHyphenLimit;
  }
  /** Original stored settings flag. @returns Flag. */
  GetEvenAndOddHeaders(): boolean {
    return this.m_bEvenAndOddHeaders;
  }
  /** Original stored settings flag. @returns Flag. */
  GetUsePrinterMetrics(): boolean {
    return this.m_bUsePrinterMetrics;
  }
  /** Original stored settings flag. @returns Flag. */
  GetEmbedTrueTypeFonts(): boolean {
    return this.embedTrueTypeFonts;
  }
  /** Original stored settings flag. @returns Flag. */
  GetEmbedSystemFonts(): boolean {
    return this.embedSystemFonts;
  }
  /** Original stored settings flag. @returns Flag. */
  GetDoNotUseHTMLParagraphAutoSpacing(): boolean {
    return this.m_bDoNotUseHTMLParagraphAutoSpacing;
  }
  /** Original stored settings flag. @returns Flag. */
  GetNoColumnBalance(): boolean {
    return this.m_bNoColumnBalance;
  }
  /** Original stored settings flag. @returns Flag. */
  GetSplitPgBreakAndParaMark(): boolean {
    return this.m_bSplitPgBreakAndParaMark;
  }
  /** Original stored settings flag. @returns Flag. */
  GetMirrorMarginSettings(): boolean {
    return this.m_bMirrorMargin;
  }
  /** Original stored settings flag. @returns Flag. */
  GetDisplayBackgroundShape(): boolean {
    return this.m_bDisplayBackgroundShape;
  }
  /** Original stored settings flag. @returns Flag. */
  GetDoNotExpandShiftReturn(): boolean {
    return this.m_bDoNotExpandShiftReturn;
  }
  /** Original stored settings flag. @returns Flag. */
  GetBalanceSingleByteDoubleByteWidth(): boolean {
    return this.m_bBalanceSingleByteDoubleByteWidth;
  }
  /** Original stored settings flag. @returns Flag. */
  GetNoHyphenateCaps(): boolean {
    return this.m_bNoHyphenateCaps;
  }
  /** Original stored settings flag. @returns Flag. */
  GetMsWordUlTrailSpace(): boolean {
    return this.m_bMsWordUlTrailSpace;
  }
  /** Original stored settings flag. @returns Flag. */
  GetLongerSpaceSequence(): boolean {
    return this.m_bLongerSpaceSequence;
  }
  /** Original stored settings flag. @returns Flag. */
  GetNoLeading(): boolean {
    return this.m_bNoLeading;
  }
  /** Original stored settings flag. @returns Flag. */
  GetGutterAtTop(): boolean {
    return this.m_bGutterAtTop;
  }
  /** Original stored settings flag. @returns Flag. */
  GetRecordChanges(): boolean {
    return this.m_bRecordChanges;
  }
  /** Original stored settings flag. @returns Flag. */
  GetDoNotVertAlignCellWithSp(): boolean {
    return this.m_bDoNotVertAlignCellWithSp;
  }
  /** Original stored settings flag. @returns Flag. */
  GetAdjustLineHeightInTable(): boolean {
    return this.m_bAdjustLineHeightInTable;
  }
  /** Original borrowed decimal symbol. @returns Native string reference. */
  GetDecimalSymbol(): OUStringConstReference {
    return this.m_sDecimalSymbol;
  }
  /** Original borrowed list separator. @returns Native string reference. */
  GetListSeparator(): OUStringConstReference {
    return this.m_sListSeparator;
  }
  /** Destroys native owned string members once; the mapper is borrowed. @returns Nothing. */
  dispose(): void {
    this.m_sListSeparator.dispose();
    this.m_sDecimalSymbol.dispose();
  }
}
