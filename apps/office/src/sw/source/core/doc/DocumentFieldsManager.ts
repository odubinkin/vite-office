/** @fileoverview Native document ownership of Writer system field types. */
import {
  SwDocInfoField,
  SwDocInfoFieldType,
  SwDocInfoSubType,
  SwDocStatFieldType,
  SwHiddenParaField,
  SwHiddenParaFieldType,
  SwHiddenTextField,
  SwHiddenTextFieldType,
  SwPostItFieldType,
} from "../fields/docufld";
import {
  SwGetExpField,
  SwGetExpFieldType,
  SwGetSetExpType,
  SwSetExpField,
  SwSetExpFieldType,
} from "../fields/expfld";
import { SwUserFieldType } from "../fields/usrfld";
import { SwJumpEditFieldType } from "../fields/docufld.jumpedit";
import { SwDropDownFieldType } from "../fields/flddropdown";
import { SwChapterFieldType } from "../fields/chpfld";
import { SwPageNumberFieldType } from "../fields/docufld.pagenumber";
import { SwGetRefField, SwGetRefFieldType } from "../fields/reffld";
import { SwDateTimeFieldType } from "../fields/flddat";
import { SwCalc } from "../bastyp/calc";
import { SwTableCalcPara } from "../fields/cellfml";
import { SwTableBoxFormula } from "../attr/cellatr";
import { SwTableNode } from "../docnode/node";
import type { SwTable } from "../table/swtable";
import { RES_BOXATR_FORMULA } from "../../../inc/hintids";
import type { SwRootFrame } from "../layout/newfrm";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwDoc } from "./doc";
import type { SwTextField, SwTextFieldValue } from "../../../inc/txtfld";
import { SwUndoFieldFromDoc } from "../undo/SwUndoField";

/** Document-owned system fields for the represented Writer field families. */
export class DocumentFieldsManager {
  private readonly setExpressions = new Map<string, SwSetExpFieldType>();
  private readonly users = new Map<string, SwUserFieldType>();
  private readonly getExpression: SwGetExpFieldType;
  private readonly jumpEdit: SwJumpEditFieldType;
  private readonly dropDown: SwDropDownFieldType;
  private readonly hiddenText: SwHiddenTextFieldType;
  private readonly hiddenPara: SwHiddenParaFieldType;
  private readonly chapter: SwChapterFieldType;
  private readonly pageNumber: SwPageNumberFieldType;
  private readonly docStat: SwDocStatFieldType;
  private readonly postIt: SwPostItFieldType;
  private readonly getRef: SwGetRefFieldType;
  private readonly docInfo: SwDocInfoFieldType;
  private readonly dateTime: SwDateTimeFieldType;
  private expFieldsLock = 0;

  /** Creates the system field types for this document. @param document - Actual Writer model. @returns The initialized DocumentFieldsManager instance. */
  public constructor(private readonly document: SwDoc) {
    this.getExpression = new SwGetExpFieldType(document);
    this.jumpEdit = new SwJumpEditFieldType(document);
    this.dropDown = new SwDropDownFieldType(document);
    this.hiddenText = new SwHiddenTextFieldType(document);
    this.hiddenPara = new SwHiddenParaFieldType(document);
    this.chapter = new SwChapterFieldType(document);
    this.pageNumber = new SwPageNumberFieldType(document);
    this.docStat = new SwDocStatFieldType(document);
    this.postIt = new SwPostItFieldType(document);
    this.getRef = new SwGetRefFieldType(document);
    this.docInfo = new SwDocInfoFieldType(document);
    this.dateTime = new SwDateTimeFieldType(document);
    for (const name of ["Illustration", "Table", "Text", "Drawing", "Figure"])
      this.GetSequenceFieldType(name);
  }

  /** Resolves the original named sequence type, creating its default state when first used. @param name - Native master name. @returns Document-owned sequence type. */
  public GetSequenceFieldType(name: string): SwSetExpFieldType {
    return this.GetSetExpFieldType(name, SwGetSetExpType.Sequence);
  }

  /** Looks up a named SetExpression type without introducing a new field master. @param name - Native master name. @returns Existing type. */
  public FindSetExpFieldType(name: string): SwSetExpFieldType | undefined {
    return this.setExpressions.get(name);
  }

  /** Resolves the native named SetExpression type. @param name - Native master name. @param subtype - Type for newly registered variables. @returns Document-owned type. */
  public GetSetExpFieldType(name: string, subtype: SwGetSetExpType): SwSetExpFieldType {
    let type = this.setExpressions.get(name);
    if (!type) {
      type = new SwSetExpFieldType(this.document, name, subtype);
      this.setExpressions.set(name, type);
    }
    return type;
  }

  /** Lists sequence types in their native registration order. @returns Document-owned types. */
  public *GetSequenceFieldTypes(): Iterable<SwSetExpFieldType> {
    for (const type of this.setExpressions.values())
      if (type.GetType() === SwGetSetExpType.Sequence) yield type;
  }

  /** Lists original SetExpression types in their registration order. @returns Named masters. */
  public GetSetExpFieldTypes(): Iterable<SwSetExpFieldType> {
    return this.setExpressions.values();
  }

  /** Finds the existing native User field type. @param name - Native master name. @returns Existing type. */
  public FindUserFieldType(name: string): SwUserFieldType | undefined {
    return this.users.get(name);
  }

  /** Resolves the native User field type. @param name - Native master name. @returns Document-owned type. */
  public GetUserFieldType(name: string): SwUserFieldType {
    let type = this.users.get(name);
    if (!type) {
      type = new SwUserFieldType(this.document, name);
      this.users.set(name, type);
    }
    return type;
  }

  /** Lists original user field types in their registration order. @returns Named masters. */
  public GetUserFieldTypes(): Iterable<SwUserFieldType> {
    return this.users.values();
  }

  /** Borrows the original GetExpression system type. @returns Document field type. */
  public GetGetExpFieldType(): SwGetExpFieldType {
    return this.getExpression;
  }

  /** Borrows the original JumpEdit system type. @returns Field type. */
  public GetJumpEditFieldType(): SwJumpEditFieldType {
    return this.jumpEdit;
  }

  /** Borrows the original DropDown system type. @returns Field type. */
  public GetDropDownFieldType(): SwDropDownFieldType {
    return this.dropDown;
  }

  /** Borrows the system type shared by conditional and hidden text. @returns Document field type. */
  public GetHiddenTextFieldType(): SwHiddenTextFieldType {
    return this.hiddenText;
  }

  /** Borrows the original HiddenParagraph system type. @returns Document field type. */
  public GetHiddenParaFieldType(): SwHiddenParaFieldType {
    return this.hiddenPara;
  }

  /** Borrows the original Chapter system type. @returns Field type. */
  public GetChapterFieldType(): SwChapterFieldType {
    return this.chapter;
  }

  /** Borrows the original PageNumber system type. @returns Field type. */
  public GetPageNumberFieldType(): SwPageNumberFieldType {
    return this.pageNumber;
  }

  /** Borrows the original document statistic field type. @returns System field type. */
  public GetDocStatFieldType(): SwDocStatFieldType {
    return this.docStat;
  }

  /** Borrows the original date/time field type. @returns System field type. */
  public GetDateTimeFieldType(): SwDateTimeFieldType {
    return this.dateTime;
  }

  /** Borrows the original document information field type. @returns System field type. */
  public GetDocInfoFieldType(): SwDocInfoFieldType {
    return this.docInfo;
  }

  /** Borrows the original annotation field type. @returns Document type. */
  public GetPostItFieldType(): SwPostItFieldType {
    return this.postIt;
  }

  /** Borrows the original GetReference field type. @returns Document type. */
  public GetReferenceFieldType(): SwGetRefFieldType {
    return this.getRef;
  }

  /** Releases DocInfo fields held temporarily at their imported value. @returns Nothing. */
  public UnlockSoftFixed(): void {
    for (const node of this.document.GetNodes().entries())
      for (const hint of node.GetTextNode()?.GetpSwpHints()?.GetDocInfoFields() ?? []) {
        const field = hint.GetAttr().GetField();
        field.SetSubType(field.GetSubType() & ~SwDocInfoSubType.SubSoftFixed);
      }
  }

  /** Updates the represented document field families in native order. @param layout - Current native root. @param setModified - Whether to mark a complete update as an edit. @returns Nothing. */
  public UpdateFields(layout?: SwRootFrame, setModified = true): void {
    this.UpdateExpFields(layout);
    this.UpdateTableFields();
    this.getRef.UpdateGetReferences();
    if (setModified) this.document.GetDocumentStateManager().SetModified();
  }

  /** Replaces the value of one attached field, retaining its text anchor and undo. @param hint - Original field attribute. @param source - Borrowed field value. @param layout - Current native root. @returns Whether the field was updated. */
  public UpdateField(
    hint: SwTextField<SwTextFieldValue>,
    source: SwTextFieldValue,
    layout?: SwRootFrame,
  ): boolean {
    const node = hint.GetTextNode();
    const format = hint.GetAttr();
    const old = format.GetField();
    if (
      !node ||
      node.GetDoc() !== this.document ||
      old.GetTyp().constructor !== source.GetTyp().constructor
    )
      return false;
    const undo = this.document.GetUndoManager();
    if (undo.DoesUndo())
      undo.AddUndoAction(new SwUndoFieldFromDoc(node.GetIndex(), hint.GetStart(), old, source));
    format.SetField(source);
    const field = format.GetField();
    if (
      field instanceof SwSetExpField ||
      field instanceof SwGetExpField ||
      field instanceof SwHiddenTextField ||
      field instanceof SwHiddenParaField
    )
      this.UpdateExpFields(layout, field);
    if (field instanceof SwDocInfoField) field.Expand();
    if (field instanceof SwGetRefField) field.UpdateField(layout, node.GetLang(hint.GetStart()));
    layout?.Invalidate(node.GetIndex());
    this.document.NotifyModelChange({ kind: "node-content-changed", nodeIndex: node.GetIndex() });
    return true;
  }

  /** Suspends expression updates during one document operation. @returns Nothing. */
  public LockExpFields(): void {
    this.expFieldsLock++;
  }

  /** Releases one nested expression field lock. @returns Nothing. */
  public UnlockExpFields(): void {
    if (this.expFieldsLock !== 0) this.expFieldsLock--;
  }

  /** Updates the native expression fields in document order. @param layout - Current Writer layout. @param selected - Optional single field requested by the edit shell. @returns Nothing. */
  public UpdateExpFields(layout?: SwRootFrame, selected?: SwTextFieldValue): void {
    if (this.expFieldsLock !== 0) return;
    const calculator = new SwCalc();
    const strings = new Map<string, string>();
    for (const type of this.users.values()) {
      calculator.VarChange(type.name, type.expression ? type.value : type.content);
      if (!type.expression) strings.set(type.name, type.content);
    }
    const outlines = new Map<SwSetExpFieldType, SwTextNode | undefined>();
    for (const node of this.document.GetNodes().entries()) {
      for (const hint of node.GetTextNode()?.GetpSwpHints()?.GetOrdinaryFields() ?? []) {
        const field = hint.GetAttr().GetField();
        if (field instanceof SwGetExpField) {
          const value =
            field.subtype === SwGetSetExpType.Formula
              ? calculator.Calculate(field.formula)
              : (strings.get(field.formula) ?? calculator.GetVariable(field.formula));
          if (value !== undefined && (!selected || field === selected)) field.SetValue(value);
          if (field === selected) return;
          continue;
        }
        if (field instanceof SwHiddenParaField || field instanceof SwHiddenTextField) {
          const condition = field.GetPar1();
          const value = condition === "" ? false : calculator.CalculateCondition(condition);
          if (value !== undefined && (!selected || field === selected)) {
            if (field instanceof SwHiddenParaField) field.SetHidden(value);
            else {
              field.SetValue(!value);
              field.Evaluate();
            }
          }
          if (field === selected) return;
          continue;
        }
        if (!(field instanceof SwSetExpField)) continue;
        if (field === selected) selected = undefined;
        const master = field.GetTyp();
        const name = master.GetName();
        if (master.GetType() === SwGetSetExpType.String) {
          const formula = field.GetFormula();
          const value = strings.get(formula) || formula;
          strings.set(name, value);
          calculator.VarChange(name, value);
          if (!selected) field.ChgExpStr(value);
          continue;
        }
        let heading: SwTextNode | undefined;
        if (field.IsSequenceField() && master.GetOutlineLvl() < 10) {
          heading = node.FindOutlineNodeOfLevel(master.GetOutlineLvl(), layout);
          if (!outlines.has(master) || outlines.get(master) !== heading) {
            outlines.set(master, heading);
            calculator.VarChange(name, 0);
          }
        }
        const value = calculator.Calculate(field.GetFormula());
        if (value === undefined) continue;
        calculator.VarChange(name, value);
        if (!selected) {
          field.SetValue(value);
          const chapter = heading?.GetNumString(false);
          if (chapter) field.ChgExpStr(chapter + master.GetDelimiter() + field.GetExpStr());
        }
      }
    }
  }

  /** Updates native reference fields through their system type. @returns Nothing. */
  public UpdateRefFields(): void {
    this.UpdateExpFields();
    this.getRef.UpdateGetReferences();
  }

  /** Evaluates the original hide condition at its section boundary. @param index - Section node position. @param formula - Writer condition. @returns Whether the section condition hides it. */
  public CalculateSectionCondition(index: number, formula: string): boolean {
    return this.FieldsToCalc(index).CalculateCondition(formula) ?? false;
  }

  /** Builds the native expression environment before a table formula's section. @param index - Table section index. @returns Writer numeric calculator. */
  private FieldsToCalc(index: number): SwCalc {
    const calculator = new SwCalc();
    for (const type of this.users.values())
      if (type.expression) calculator.VarChange(type.name, type.value);
    const outlines = new Map<SwSetExpFieldType, SwTextNode | undefined>();
    for (const node of this.document.GetNodes().entries()) {
      if (node.GetIndex() >= index) break;
      for (const hint of node.GetTextNode()?.GetpSwpHints()?.GetOrdinaryFields() ?? []) {
        const field = hint.GetAttr().GetField();
        if (!(field instanceof SwSetExpField)) continue;
        const type = field.GetTyp();
        if (type.GetType() === SwGetSetExpType.String) continue;
        if (field.IsSequenceField() && type.GetOutlineLvl() < 10) {
          const outline = node.FindOutlineNodeOfLevel(type.GetOutlineLvl());
          if (!outlines.has(type) || outlines.get(type) !== outline) {
            outlines.set(type, outline);
            calculator.VarChange(type.GetName(), 0);
          }
        }
        const value = calculator.Calculate(field.GetFormula());
        if (value !== undefined) calculator.VarChange(type.GetName(), value);
      }
    }
    return calculator;
  }

  /** Invalidates and calculates the original table box items in the document. @param selected - Optional table to refresh. @returns Nothing. */
  public UpdateTableFields(selected?: SwTable): void {
    const tables = new Map<string, SwTable>();
    const formulas: SwTableBoxFormula[] = [];
    for (const node of this.document.GetNodes().entries()) {
      if (!(node instanceof SwTableNode)) continue;
      const table = node.GetTable();
      if (!tables.has(table.GetName())) tables.set(table.GetName(), table);
      for (const box of table.GetTabSortBoxes()) {
        const formula = box.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false);
        if (formula instanceof SwTableBoxFormula && formula.GetDefinedIn()) {
          formula.ChgValid(false);
          formulas.push(formula);
        }
      }
    }
    const calculations = new Map<SwTable, SwTableCalcPara>();
    for (const formula of formulas) {
      if (formula.IsValid()) continue;
      const box = formula.GetTableBox();
      const node = box?.GetSttNd()?.FindTableNode();
      if (!node || !box) continue;
      const table = node.GetTable();
      if (selected && selected !== table) continue;
      let parameter = calculations.get(table);
      if (!parameter) {
        parameter = new SwTableCalcPara(this.FieldsToCalc(node.GetIndex()), tables);
        calculations.set(table, parameter);
      }
      parameter.GetBoxValue(box);
    }
  }
}
