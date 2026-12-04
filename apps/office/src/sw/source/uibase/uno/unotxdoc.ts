/** @fileoverview Consumed SwXTextDocument text/style/service suppliers from pinned sw/source/uibase/uno/unotxdoc.cxx. No browser/shell lifecycle state enters SwDoc. */
import { SwXTextDefaults } from "../../core/unocore/SwXTextDefaults";
import { SwXDocumentSettings } from "./SwXDocumentSettings";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import {
  WID_DOC_CHANGES_RECORD,
  WID_DOC_CHANGES_SHOW,
  WID_DOC_DEFAULT_PAGE_MODE,
  WID_DOC_INTEROP_GRAB_BAG,
} from "../../../inc/unomap";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwUnoTextDocumentPropertyMap, aSwMapProvider } from "../../core/unocore/unomap";
import { scalar, unknown } from "../../core/unocore/unocrsrhelper";
import { SwXAutoStyles } from "../../core/unocore/unostyle-auto";

import {
  SwXDateTimeField,
  SwXDocInfoField,
  SwXDocStatField,
  SwXPageNumberField,
  SwXChapterField,
  SwXSetExpField,
  SwXSetExpFieldMaster,
  SwXGetExpField,
  SwXUserField,
  SwXUserFieldMaster,
  SwXDropDownField,
  SwXHiddenTextField,
  SwXHiddenParaField,
  SwXJumpEditField,
  SwXGetReferenceField,
  SwXTextField,
} from "../../core/unocore/unofield";
import { docInfoServiceSubTypes, docStatServiceSubTypes } from "../../core/fields/docufld";
import { SwGetSetExpType } from "../../core/fields/expfld";
import type { XMLTextFieldMaster, XMLTextFieldMasterFamily } from "../../../../xmloff/inc/txtimp";
import { SwXBookmark } from "../../core/unocore/unobkm";
import { SwXReferenceMark } from "../../core/unocore/unorefmk";
import type { SwDoc } from "../../core/doc/doc";
import { SwXText } from "../../core/unocore/unotext";
import { SwXStyleFamilies, SwXStyle, SwXPageStyle } from "../../core/unocore/unostyle";
import {
  SwXNumberingRules,
  SwXLineNumberingProperties,
  SwXChapterNumbering,
} from "../../core/unocore/unosett";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { text } from "../../core/unocore/unocrsrhelper";
import { invalid } from "../../core/unocore/unocrsrhelper";
/** Import-facing model supplier; canonical document lifetime remains with its actual shell. */
export class SwXTextDocument {
  private readonly body: SwXText;
  private valid = true;
  private chapterNumbering: SwXChapterNumbering | undefined;
  /** Binds the represented native owner and its declared inputs. @param doc - Canonical document owner. @returns Nothing. */
  constructor(private readonly doc: SwDoc) {
    this.body = new SwXText(doc);
  }
  /** Borrows the owning canonical document. @returns The represented native operation result. */
  GetDoc(): SwDoc {
    if (!this.valid) invalid("Text document is disposed");
    return this.doc;
  }
  /** Publishes admitted native document properties, separately from paragraph/cursor maps. @returns Property metadata. */
  getPropertySetInfo(): Reference<XPropertySetInfo> {
    this.GetDoc();
    return new Reference(
      aSwMapProvider.GetPropertySet(PROPERTY_MAP_TEXT_DOCUMENT).getPropertySetInfo().get(),
    );
  }
  /** Reads represented native document properties. @param name - Native property name. @returns Owned Any. */
  getPropertyValue(name: OUStringConstReference): Any {
    const doc = this.GetDoc(),
      property = text(name);
    const which = SwUnoTextDocumentPropertyMap.get(property)?.which;
    if (which === WID_DOC_CHANGES_RECORD || which === WID_DOC_CHANGES_SHOW) {
      const flags = doc.GetIDocumentRedlineAccess().GetRedlineFlags();
      return new Any(
        which === WID_DOC_CHANGES_RECORD
          ? (flags & RedlineFlags.On) !== 0
          : (flags & RedlineFlags.ShowMask) === RedlineFlags.ShowMask,
      );
    }
    if (which === WID_DOC_DEFAULT_PAGE_MODE) return new Any(doc.IsSquaredPageMode());
    if (which !== WID_DOC_INTEROP_GRAB_BAG) return unknown(property);
    const value = new Any();
    doc.interopGrabBag.QueryValue(value);
    return value;
  }
  /** Sets represented document properties through their native owners. @param name - Native property name. @param value - Borrowed Any. @returns Nothing. */
  setPropertyValue(name: OUStringConstReference, value: Any): void {
    const doc = this.GetDoc(),
      property = text(name);
    const which = SwUnoTextDocumentPropertyMap.get(property)?.which;
    if (which === WID_DOC_CHANGES_RECORD || which === WID_DOC_CHANGES_SHOW) {
      const enabled = scalar(value, "bool");
      const access = doc.GetIDocumentRedlineAccess();
      const flags = access.GetRedlineFlags();
      if (which === WID_DOC_CHANGES_SHOW) {
        if (!enabled) access.SetHideRedlines(true);
        access.SetRedlineFlags(flags | RedlineFlags.ShowMask);
      } else {
        access.SetRedlineFlags(enabled ? flags | RedlineFlags.On : flags & ~RedlineFlags.On);
      }
      return;
    }
    if (which === WID_DOC_INTEROP_GRAB_BAG) {
      doc.interopGrabBag.PutValue(value);
      return;
    }
    if (which !== WID_DOC_DEFAULT_PAGE_MODE) unknown(property);
    const mode: [boolean] = [false];
    value.extract(mode, "bool");
    doc.SetDefaultPageMode(mode[0]);
  }
  /** Supplies the represented document Settings service over the native manager. @returns Native settings owner. */
  createDocumentSettings(): SwXDocumentSettings {
    return new SwXDocumentSettings(this.GetDoc());
  }
  /** Supplies the original text defaults over this document's attribute pool. @returns Native defaults owner. */
  createTextDefaults(): SwXTextDefaults {
    return new SwXTextDefaults(this.GetDoc());
  }
  /** Borrows the native parent text owner. @returns The represented native operation result. */
  getText(): SwXText {
    this.GetDoc();
    return this.body;
  }
  /** Finds the current named field master using native SetExpression precedence. @param name - Field identifier. @returns Field family and properties when found. */
  public getTextFieldMaster(name: string): XMLTextFieldMaster | undefined {
    const fields = this.GetDoc().getIDocumentFieldsAccess();
    const set = fields.FindSetExpFieldType(name);
    if (set)
      return {
        family: set.GetType() === SwGetSetExpType.Sequence ? "sequence" : "variable",
        properties: new SwXSetExpFieldMaster(set),
      };
    const user = fields.FindUserFieldType(name);
    return user && { family: "user", properties: new SwXUserFieldMaster(user) };
  }

  /** Creates the original named field master. @param name - Resolved identifier. @param family - Field master family. @returns Native property owner. */
  public createTextFieldMaster(name: string, family: XMLTextFieldMasterFamily): XMLTextFieldMaster {
    const fields = this.GetDoc().getIDocumentFieldsAccess();
    if (family === "user")
      return { family, properties: new SwXUserFieldMaster(fields.GetUserFieldType(name)) };
    const subtype = family === "sequence" ? SwGetSetExpType.Sequence : SwGetSetExpType.Expr;
    return {
      family,
      properties: new SwXSetExpFieldMaster(fields.GetSetExpFieldType(name, subtype)),
    };
  }

  /** Original cached chapter-numbering supplier borrows the document outline owner. @returns Native service. */
  getChapterNumberingRules(): SwXChapterNumbering {
    this.GetDoc();
    return (this.chapterNumbering ??= new SwXChapterNumbering(this.GetDoc()));
  }
  /** Supplies the document-owned line numbering property interface. @returns Actual native property owner. */
  getLineNumberingProperties(): SwXLineNumberingProperties {
    return new SwXLineNumberingProperties(this.GetDoc());
  }
  /** Implements the represented native getStyleFamilies operation. @returns The represented native operation result. */
  getAutoStyles(): SwXAutoStyles {
    return new SwXAutoStyles(this.GetDoc());
  }
  /** Supplies the named style families. @returns Native family supplier. */
  getStyleFamilies(): SwXStyleFamilies {
    return new SwXStyleFamilies(this.GetDoc());
  }
  /** Original typed page-style factory validates the actual model lifetime. @returns Unattached page-style descriptor. */
  createPageStyle(): SwXPageStyle {
    return SwXStyleFamilies.CreateStylePage(this.GetDoc());
  }
  /** Original character-style service descriptor over the actual document owner. @returns Detached character style. */
  createCharacterStyle(): SwXStyle {
    return new SwXStyle(this.GetDoc(), "CharacterStyles");
  }
  /** Original typed numbering-style factory over the actual document. @returns Detached numbering descriptor. */
  createNumberingStyle(): SwXStyle {
    return new SwXStyle(this.GetDoc(), "NumberingStyles");
  }
  /** Implements the represented native createInstance operation. @param name - Native property or element name. @returns The represented native operation result. */
  createInstance(
    name: OUStringConstReference,
  ):
    | SwXStyle
    | SwXNumberingRules
    | SwXBookmark
    | SwXReferenceMark
    | SwXTextField
    | SwXGetReferenceField
    | SwXDocInfoField
    | SwXDocStatField
    | SwXChapterField
    | SwXSetExpField
    | SwXGetExpField
    | SwXUserField
    | SwXDropDownField
    | SwXHiddenTextField
    | SwXHiddenParaField
    | SwXJumpEditField
    | SwXPageNumberField
    | SwXDateTimeField {
    const n = text(name),
      doc = this.GetDoc();
    switch (n) {
      case "com.sun.star.text.TextField.Annotation":
      case "com.sun.star.text.textfield.Annotation":
        return new SwXTextField();
      case "com.sun.star.text.TextField.GetReference":
      case "com.sun.star.text.textfield.GetReference":
        return new SwXGetReferenceField();
      case "com.sun.star.text.TextField.SetExpression":
      case "com.sun.star.text.textfield.SetExpression":
        return new SwXSetExpField();
      case "com.sun.star.text.TextField.GetExpression":
      case "com.sun.star.text.textfield.GetExpression":
        return new SwXGetExpField();
      case "com.sun.star.text.TextField.User":
      case "com.sun.star.text.textfield.User":
        return new SwXUserField();
      case "com.sun.star.text.TextField.JumpEdit":
      case "com.sun.star.text.textfield.JumpEdit":
        return new SwXJumpEditField();
      case "com.sun.star.text.TextField.DropDown":
      case "com.sun.star.text.textfield.DropDown":
        return new SwXDropDownField();
      case "com.sun.star.text.TextField.HiddenParagraph":
      case "com.sun.star.text.textfield.HiddenParagraph":
        return new SwXHiddenParaField();
      case "com.sun.star.text.TextField.ConditionalText":
      case "com.sun.star.text.textfield.ConditionalText":
        return new SwXHiddenTextField(true);
      case "com.sun.star.text.TextField.HiddenText":
      case "com.sun.star.text.textfield.HiddenText":
        return new SwXHiddenTextField(false);
      case "com.sun.star.text.TextField.Chapter":
      case "com.sun.star.text.textfield.Chapter":
        return new SwXChapterField();
      case "com.sun.star.text.TextField.PageNumber":
      case "com.sun.star.text.textfield.PageNumber":
        return new SwXPageNumberField();
      case "com.sun.star.text.TextField.DateTime":
      case "com.sun.star.text.textfield.DateTime":
        return new SwXDateTimeField();
      case "com.sun.star.text.Bookmark":
        return new SwXBookmark();
      case "com.sun.star.text.ReferenceMark":
        return new SwXReferenceMark();
      case "com.sun.star.style.CharacterStyle":
        return this.createCharacterStyle();
      case "com.sun.star.style.ParagraphStyle":
        return new SwXStyle(doc, "ParagraphStyles");
      case "com.sun.star.style.NumberingStyle":
        return new SwXStyle(doc, "NumberingStyles");
      case "com.sun.star.style.PageStyle":
        return this.createPageStyle();
      case "com.sun.star.text.NumberingRules":
        return new SwXNumberingRules(doc);
      default:
        if (/^com\.sun\.star\.text\.(TextField|textfield)\./.test(n)) {
          const suffix = n.slice("com.sun.star.text.TextField.".length);
          if (Object.hasOwn(docStatServiceSubTypes, suffix))
            return new SwXDocStatField(
              docStatServiceSubTypes[suffix as keyof typeof docStatServiceSubTypes],
            );
          if (Object.hasOwn(docInfoServiceSubTypes, suffix))
            return new SwXDocInfoField(
              docInfoServiceSubTypes[suffix as keyof typeof docInfoServiceSubTypes],
            );
        }
        invalid(`Unported Writer service: ${n}`);
    }
  }
  /** Ends this API object lifetime and releases its owned resources. @returns Nothing. */
  dispose(): void {
    if (this.valid) {
      this.body.dispose();
      this.chapterNumbering?.release();
      this.chapterNumbering = undefined;
      this.valid = false;
    }
  }
}

import { Reference } from "../../../../cppu/inc/com/sun/star/uno/Reference";
import type { XPropertySetInfo } from "../../../../udkapi/com/sun/star/beans/XPropertySetInfo";
import { PROPERTY_MAP_TEXT_DOCUMENT } from "../../../inc/unomap";
